const users = [
  {
    name: "Golden Retriever",
    pic: "https://images.unsplash.com/photo-1507149833265-60c372daea22",
    bio: "🐶 Loyal, friendly, always loves playtime 🎾",
  },
  {
    name: "German Shepherd",
    pic: "https://images.unsplash.com/photo-1619983081563-d3c46b91a5a6",
    bio: "🛡️ Brave protector, intelligent and hardworking 💪",
  },
  {
    name: "Beagle",
    pic: "https://images.unsplash.com/photo-1601979039733-3c453e1d3b8d",
    bio: "🔎 Curious nose, playful and full energy ⚡",
  },
  {
    name: "Bulldog",
    pic: "https://images.unsplash.com/photo-1602067340370-28a5a03c7d7a",
    bio: "😌 Calm buddy, stubborn but very loving ❤️",
  },
  {
    name: "Siberian Husky",
    pic: "https://images.unsplash.com/photo-1601758003122-58cbe1fc182a",
    bio: "❄️ Energetic sled dog, loves snowy adventures 🐺",
  },
  {
    name: "Pug",
    pic: "https://images.unsplash.com/photo-1558788353-f76d92427f16",
    bio: "🥰 Wrinkled cutie, playful and affectionate 🐾",
  },
  {
    name: "Dalmatian",
    pic: "https://images.unsplash.com/photo-1601972599720-dc850d6d0f5e",
    bio: "⚫ White coat with stylish black spots 🤍",
  },
  {
    name: "Labrador",
    pic: "https://images.unsplash.com/photo-1602848599561-03c2d248f82a",
    bio: "🍗 Food lover, cheerful, loyal family friend 👨‍👩‍👧‍👦",
  },
];

function showUsers(arr) {
  arr.forEach(function (user) {
    // Create card container
    const card = document.createElement("div");
    card.classList.add("card");

    // Create image
    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");

    // Create blurred layer
    const blurredLayer = document.createElement("div");
    blurredLayer.style.backgroundImage = `url(${user.pic})`;
    blurredLayer.classList.add("blurred-layer");

    // Create content container
    const content = document.createElement("div");
    content.classList.add("content");

    // Create heading
    const h3 = document.createElement("h3");
    h3.textContent = user.name;

    // Create paragraph
    const p = document.createElement("p");
    p.textContent = user.bio;

    // Append heading and paragraph to content
    content.appendChild(h3);
    content.appendChild(p);

    // Append children to card
    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    // Finally, append card to body (or another container)
    document.querySelector(".cards").appendChild(card);
  });
}

showUsers(users);
