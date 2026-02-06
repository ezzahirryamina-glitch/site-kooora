function showSection(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav button').forEach(b => b.classList.remove('active'));

  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

const teamsData = {
  raja: {
    name: "الرجاء الرياضي",
    coach: "جوزيف زينباور",
    players: ["الزنيتي", "زريدة", "مدكور", "خابا"],
    titles: ["البطولة ×13", "كأس العرش ×8", "أبطال إفريقيا ×3"]
  },
  wydad: {
    name: "الوداد الرياضي",
    coach: "فوزي البنزرتي",
    players: ["مطيع", "عطية الله", "الداودي"],
    titles: ["البطولة ×22", "أبطال إفريقيا ×3"]
  },
  far: {
    name: "الجيش الملكي",
    coach: "نصير الشاذلي",
    players: ["الحمياني", "الراوي", "الخالقي"],
    titles: ["البطولة ×13", "كأس العرش ×12"]
  },
  berkane: {
    name: "نهضة بركان",
    coach: "معين الشعباني",
    players: ["الدايو", "يوسف مهري"],
    titles: ["الكونفدرالية ×2", "كأس العرش ×3"]
  }
};

function showTeam(key) {
  const team = teamsData[key];

  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('team-details').classList.add('active');

  document.getElementById('team-name').innerText = team.name;
  document.getElementById('coach').innerText = team.coach;

  const players = document.getElementById('players');
  players.innerHTML = "";
  team.players.forEach(p => players.innerHTML += `<li>${p}</li>`);

  const titles = document.getElementById('titles');
  titles.innerHTML = "";
  team.titles.forEach(t => titles.innerHTML += `<li>${t}</li>`);
}

function backToTeams() {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('league').classList.add('active');
}
