let users = [
  {
    name: "Aarav Sharma",
    pic: "https://i.pinimg.com/736x/20/4e/02/204e02f00bbdbfc0e61c284c141a9de8.jpg",
    profession: "Frontend Developer",
    location: "Delhi, India",
    bio: "Builds polished web experiences and enjoys exploring new UI ideas.",
  },
  {
    name: "Ananya Verma",
    pic: "https://i.pinimg.com/736x/d0/ec/ed/d0ecededcf713a9d2d73bf63c9795bbe.jpg",
    profession: "UI/UX Designer",
    location: "Mumbai, India",
    bio: "Turns complex ideas into simple, thoughtful digital experiences.",
  },
  {
    name: "Rohan Mehta",
    pic: "https://i.pinimg.com/736x/6c/a8/08/6ca80896a389c16ac899f6a969e55aea.jpg",
    profession: "Full Stack Developer",
    location: "Pune, India",
    bio: "Enjoys bringing frontend creativity and backend logic together.",
  },
  {
    name: "Priya Singh",
    pic: "https://i.pinimg.com/736x/6a/06/11/6a06119c5a17b2979d4b8094a3ae9873.jpg",
    profession: "Data Analyst",
    location: "Bangalore, India",
    bio: "Finds the stories hidden in data and makes them easy to understand.",
  },
  {
    name: "Kabir Malhotra",
    pic: "https://i.pinimg.com/1200x/bf/36/3f/bf363f91b38116da971126814241b539.jpg",
    profession: "Software Engineer",
    location: "Hyderabad, India",
    bio: "Creates reliable software and likes solving tricky problems.",
  },
  {
    name: "Meera Kapoor",
    pic: "https://i.pinimg.com/736x/db/a5/31/dba5316c90380faab2b08bd44829b950.jpg",
    profession: "Graphic Designer",
    location: "Jaipur, India",
    bio: "Draws inspiration from color, typography, and everyday life.",
  },
  {
    name: "Dev Patel",
    pic: "https://i.pinimg.com/736x/1b/02/ed/1b02ed4ba388cf113442fd473a5f5030.jpg",
    profession: "Backend Developer",
    location: "Ahmedabad, India",
    bio: "Builds dependable APIs and enjoys making systems work smoothly.",
  },
];

function showUsers(arr) {
  const cardsContainer = document.querySelector(".cards");
  cardsContainer.innerHTML = "";

  arr.forEach(function (user) {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");

    const blurredLayer = document.createElement("div");
    blurredLayer.style.backgroundImage = `url(${user.pic})`;
    blurredLayer.classList.add("blurred-layer");

    const content = document.createElement("div");
    content.classList.add("content");

    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const profession = document.createElement("p");
    profession.textContent = user.profession;

    const location = document.createElement("p");
    location.textContent = user.location;

    const bio = document.createElement("p");
    bio.textContent = user.bio;

    content.appendChild(heading);
    content.appendChild(profession);
    content.appendChild(location);
    content.appendChild(bio);

    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    cardsContainer.appendChild(card);
  });
  cardsContainer.scrollLeft = 0;
}
showUsers(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input", function () {
  let newUsers = users.filter((user) => {
    let searchValue = inp.value.toLowerCase();

    return (
      user.name.toLocaleLowerCase().includes(searchValue) ||
      user.profession.toLocaleLowerCase().includes(searchValue) ||
      user.location.toLocaleLowerCase().includes(searchValue)
    );
  });
  showUsers(newUsers);

  if (newUsers.length === 0) {
    noResults.style.display = "block";
    leftBtn.style.display = "none";
    rightBtn.style.display = "none";
  } else {
    noResults.style.display = "none";
    leftBtn.style.display = "block";
    rightBtn.style.display = "block";
  }

});

// navigation buttons

const leftBtn = document.querySelector("#leftBtn");
const rightBtn = document.querySelector("#rightBtn");
const cardsContainer = document.querySelector(".cards");

rightBtn.addEventListener("click", () => {
  cardsContainer.scrollBy({
    left: 260,
    behaviour: "smooth",
  });
});

leftBtn.addEventListener("click", () => {
  cardsContainer.scrollBy({
    left: -260,
    behaviour: "smooth",
  });
});

// theme toggle

const themeBtn = document.querySelector("#themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeBtn.textContent = "☾";
  } else {
    themeBtn.textContent = "☀";
  }
});
