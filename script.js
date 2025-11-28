document.addEventListener("DOMContentLoaded", function() {
  let selectedCategory = null;
  let players = [];
  let currentIndex = 0;
  let sharedPlayer = null;

  const nflPlayers = {
    QB: [
      {name: "Lamar Jackson", hint: "Fast and elusive, hard to catch."},
      {name: "Joe Burrow", hint: "Cool under pressure, big-play maker."},
      {name: "Deshaun Watson", hint: "Sharp and confident in the pocket."},
      {name: "Kenny Pickett", hint: "Young QB, loves risky throws."},
      {name: "C.J. Stroud", hint: "Smart, precise, and aggressive."},
      {name: "Matt Ryan", hint: "Experienced, reliable, calm under pressure."},
      {name: "Trevor Lawrence", hint: "Strong arm, loves to scramble."},
      {name: "Ryan Tannehill", hint: "Accurate and consistent."},
      {name: "Russell Wilson", hint: "Elusive with a quick release."},
      {name: "Patrick Mahomes", hint: "Can make impossible throws look easy."},
      {name: "Jimmy Garoppolo", hint: "Precise and calculated."},
      {name: "Justin Herbert", hint: "Strong arm, loves deep passes."},
      {name: "Dak Prescott", hint: "Reliable with good pocket awareness."},
      {name: "Daniel Jones", hint: "Athletic and creative under pressure."},
      {name: "Jalen Hurts", hint: "Dual-threat, loves to scramble."},
      {name: "Sam Howell", hint: "Young and ready to shine."},
      {name: "Justin Fields", hint: "Explosive on the run and in the pocket."},
      {name: "Jared Goff", hint: "Calm and precise with reads."},
      {name: "Jordan Love", hint: "Fast, smart, and confident."},
      {name: "Kirk Cousins", hint: "Precise and confident on deep throws."},
      {name: "Desmond Ridder", hint: "Scrappy and creative."},
      {name: "Bryce Young", hint: "Young and explosive."},
      {name: "Derek Carr", hint: "Strong arm, smart decisions."},
      {name: "Baker Mayfield", hint: "Confident and tricky under pressure."},
      {name: "Kyler Murray", hint: "Quick and dual-threat."},
      {name: "Matthew Stafford", hint: "Accurate and experienced."},
      {name: "Brock Purdy", hint: "Precise, calm, and calculated."},
      {name: "Geno Smith", hint: "Smart and creative."},
      {name: "Zach Wilson", hint: "Young and unpredictable."},
      {name: "Jimmy Garoppolo", hint: "Precise and calculated."},
      {name: "Joe Burrow", hint: "Cool under pressure, big-play maker."},
      {name: "Lamar Jackson", hint: "Fast and elusive, hard to catch."}
    ],
    RB: [
      {name:"J.K. Dobbins", hint:"Explosive and hard to tackle."},
      {name:"Joe Mixon", hint:"Strong and versatile runner."},
      {name:"Nick Chubb", hint:"Quiet but dominant between the tackles."},
      {name:"Najee Harris", hint:"Powerful runner with good vision."},
      {name:"Dameon Pierce", hint:"Hard to stop once he gets going."},
      {name:"Jonathan Taylor", hint:"Strong legs, can break tackles easily."},
      {name:"Christian Kirksey", hint:"Quick and agile in open field."},
      {name:"Derrick Henry", hint:"Bulldozes defenders and unstoppable in short-yardage."},
      {name:"Austin Ekeler", hint:"Fast and versatile in the passing game."},
      {name:"David Montgomery", hint:"Reliable and tough runner."},
      {name:"Aaron Jones", hint:"Fast with great vision on the field."},
      {name:"Tony Pollard", hint:"Explosive and loves the highlight plays."},
      {name:"Rhamondre Stevenson", hint:"Strong, consistent, and hard to tackle."},
      {name:"Cam Akers", hint:"Quick cuts and sudden bursts of speed."},
      {name:"Breece Hall", hint:"Powerful legs and creative runner."},
      {name:"Kenneth Gainwell", hint:"Slippery and tricky in open space."},
      {name:"Saquon Barkley", hint:"Explosive, hard to tackle, always a highlight."},
      {name:"Dalvin Cook", hint:"Fast and tough to bring down."},
      {name:"Alexander Mattison", hint:"Reliable and consistent."},
      {name:"Rachaad White", hint:"Small but explosive."},
      {name:"Javonte Williams", hint:"Powerful, hard to stop."},
      {name:"Chris Thompson", hint:"Creative in open field."},
      {name:"David Johnson", hint:"Strong and reliable."},
      {name:"Mike Davis", hint:"Quick and consistent."},
      {name:"Josh Jacobs", hint:"Powerful runner, punishing contact."},
      {name:"Kenneth Walker III", hint:"Fast, loves big plays."},
      {name:"D’Onta Foreman", hint:"Strong, hard to tackle."},
      {name:"Isiah Pacheco", hint:"Explosive in space."},
      {name:"Rashaad Penny", hint:"Fast and athletic."},
      {name:"James Conner", hint:"Powerful, reliable back."}
    ],
    WR: [
      {name:"Odell Beckham Jr.", hint:"Known for spectacular catches."},
      {name:"Zay Flowers", hint:"Fast and tricky in open field."},
      {name:"Ja'Marr Chase", hint:"Explosive and hard to cover."},
      {name:"Tee Higgins", hint:"Reliable on deep routes."},
      {name:"Amari Cooper", hint:"Great hands and consistent."},
      {name:"Donovan Peoples-Jones", hint:"Can break a play at any time."},
      {name:"Diontae Johnson", hint:"Always ready for the big catch."},
      {name:"George Pickens", hint:"Known for athletic, highlight plays."},
      {name:"Nico Collins", hint:"Young and quick off the line."},
      {name:"Tank Dell", hint:"Can make defenders miss easily."},
      {name:"Michael Pittman Jr.", hint:"Strong and physical on routes."},
      {name:"Alec Pierce", hint:"Fast and hard to cover."},
      {name:"Calvin Ridley", hint:"Sharp route runner with big plays."},
      {name:"Christian Kirk", hint:"Quick and can score from anywhere."},
      {name:"DeAndre Hopkins", hint:"Reliable hands, always a threat."},
      {name:"Treylon Burks", hint:"Big-play ability and speed."},
      {name:"Jerry Jeudy", hint:"Smooth routes and quick cuts."},
      {name:"Courtland Sutton", hint:"Tall and strong with great catches."},
      {name:"Marquez Valdes-Scantling", hint:"Fast and explosive downfield."},
      {name:"Kadarius Toney", hint:"Creative and unpredictable with the ball."},
      {name:"Davante Adams", hint:"Sticky hands, makes everything look easy."},
      {name:"Jakobi Meyers", hint:"Reliable and consistent."},
      {name:"Keenan Allen", hint:"Great route runner and precise."},
      {name:"Mike Williams", hint:"Big and fast, loves end zone catches."},
      {name:"CeeDee Lamb", hint:"Explosive with speed and skill."},
      {name:"Michael Gallup", hint:"Reliable on medium and deep passes."},
      {name:"Darius Slayton", hint:"Fast and can score anytime."},
      {name:"Isaiah Hodgins", hint:"Precise routes and good hands."},
      {name:"A.J. Brown", hint:"Powerful and makes contested catches."},
      {name:"DeVonta Smith", hint:"Quick and agile, loves the highlight play."},
      {name:"Terry McLaurin", hint:"Always makes a play when it counts."},
      {name:"Jahan Dotson", hint:"Fast and sharp with routes."}
    ],
    DEF: [
      {name:"Baltimore Ravens Defense", hint:"Aggressive and hard to run against."},
      {name:"Cincinnati Bengals Defense", hint:"Fast and punishing, loves turnovers."},
      {name:"Cleveland Browns Defense", hint:"Strong front seven, hard to move."},
      {name:"Pittsburgh Steelers Defense", hint:"Physical and opportunistic."},
      {name:"Houston Texans Defense", hint:"Quick and disruptive."},
      {name:"Indianapolis Colts Defense", hint:"Disciplined, smart, hard to break."},
      {name:"Jacksonville Jaguars Defense", hint:"Aggressive and fast, loves sacks."},
      {name:"Tennessee Titans Defense", hint:"Strong and tough to run on."},
      {name:"Denver Broncos Defense", hint:"Hard-hitting and fast."},
      {name:"Kansas City Chiefs Defense", hint:"Quick, disruptive, likes interceptions."},
      {name:"Las Vegas Raiders Defense", hint:"Physical and opportunistic."},
      {name:"Los Angeles Chargers Defense", hint:"Fast and aggressive, loves turnovers."},
      {name:"Dallas Cowboys Defense", hint:"Always looking to sack the QB."},
      {name:"New York Giants Defense", hint:"Strong and aggressive on every down."},
      {name:"Philadelphia Eagles Defense", hint:"Dominant front seven, loves big plays."},
      {name:"Washington Commanders Defense", hint:"Tough and disciplined."},
      {name:"Chicago Bears Defense", hint:"Aggressive and punishing."},
      {name:"Detroit Lions Defense", hint:"Fast and physical, hard to beat."},
      {name:"Green Bay Packers Defense", hint:"Smart, opportunistic, loves turnovers."},
      {name:"Minnesota Vikings Defense", hint:"Strong front, fast secondary."},
      {name:"Atlanta Falcons Defense", hint:"Quick, aggressive, loves big hits."},
      {name:"Carolina Panthers Defense", hint:"Strong, hard to move off the line."},
      {name:"New Orleans Saints Defense", hint:"Disciplined and opportunistic."},
      {name:"Tampa Bay Buccaneers Defense", hint:"Aggressive, loves sacks and turnovers."},
      {name:"Arizona Cardinals Defense", hint:"Fast and athletic."},
      {name:"Los Angeles Rams Defense", hint:"Strong, disciplined, physical."},
      {name:"San Francisco 49ers Defense", hint:"Dominant pass rush and lockdown secondary."},
      {name:"Seattle Seahawks Defense", hint:"Fast and opportunistic."},
      {name:"New York Jets Defense", hint:"Aggressive, loves turnovers."},
      {name:"Las Vegas Raiders Defense", hint:"Physical, punishing, and disruptive."},
      {name:"Cincinnati Bengals Defense", hint:"Fast and punishing, loves turnovers."},
      {name:"Baltimore Ravens Defense", hint:"Aggressive and hard to run against."}
    ]
  };

  // === Functions for game setup and flow ===
  function enableStartIfReady() {
    const formFilled = document.querySelectorAll("#namesForm input").length === Number(document.getElementById("playerCount").value);
    document.getElementById("startBtn").disabled = !(selectedCategory && formFilled);
  }

  function makeNameInputs() {
    const count = Number(document.getElementById("playerCount").value);
    const form = document.getElementById("namesForm");
    form.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = "Player " + (i + 1);
      input.addEventListener("input", enableStartIfReady);
      form.appendChild(input);
    }
    enableStartIfReady();
  }

  function startGame() {
    const names = Array.from(document.querySelectorAll("#namesForm input")).map(i=>i.value);

    // Create players
    players = names.map(name => ({name, role:"Normal", display:null}));

    // Pick shared player
    const categoryList = nflPlayers[selectedCategory];
    sharedPlayer = categoryList[Math.floor(Math.random() * categoryList.length)];

    // Assign one impostor
    const impostorIndex = Math.floor(Math.random() * players.length);
    players[impostorIndex].role = "Impostor";

    // Assign display: everyone sees shared player except impostor sees hint
    players.forEach(p => {
      p.display = p.role === "Impostor" ? sharedPlayer.hint : sharedPlayer.name;
    });

    currentIndex = 0;
    showRevealScreen();
  }

  function showRevealScreen() {
    document.getElementById("setup").classList.add("hidden");
    document.getElementById("doneScreen").classList.add("hidden");
    document.getElementById("revealScreen").classList.remove("hidden");
    updateRevealTitle();
  }

  function updateRevealTitle() {
    document.getElementById("currentPlayerName").textContent = players[currentIndex].name;
    document.getElementById("promptArea").classList.remove("hidden");
    document.getElementById("resultArea").classList.add("hidden");
  }

  function revealRole() {
    const player = players[currentIndex];
    document.getElementById("roleBox").textContent = player.role;
    document.getElementById("detailBox").textContent = player.display;
    document.getElementById("promptArea").classList.add("hidden");
    document.getElementById("resultArea").classList.remove("hidden");
  }

  function hideRole() {
    currentIndex++;
    if(currentIndex >= players.length){
      document.getElementById("revealScreen").classList.add("hidden");
      document.getElementById("doneScreen").classList.remove("hidden");
      document.getElementById("finalLog").textContent = JSON.stringify(players, null, 2);
    } else {
      updateRevealTitle();
    }
  }

  function skipPlayer() { hideRole(); }
  function resetGame() {
    document.getElementById("setup").classList.remove("hidden");
    document.getElementById("revealScreen").classList.add("hidden");
    document.getElementById("doneScreen").classList.add("hidden");
    document.getElementById("namesForm").innerHTML = "";
    document.getElementById("startBtn").disabled = true;
    players = [];
    sharedPlayer = null;
    currentIndex = 0;
    selectedCategory = null;
  }

  function exportGame() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(players));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", "impostor_game.json");
    dlAnchor.click();
  }

  // === Event Listeners ===
  document.querySelectorAll(".catBtn").forEach(btn => btn.addEventListener("click", function() {
    selectedCategory = btn.dataset.cat;
    // Highlight the selected button
    document.querySelectorAll(".catBtn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    enableStartIfReady();
  }));

  document.getElementById("makeInputsBtn").addEventListener("click", makeNameInputs);
  document.getElementById("startBtn").addEventListener("click", startGame);
  document.getElementById("resetBtn").addEventListener("click", resetGame);
  document.getElementById("revealBtn").addEventListener("click", revealRole);
  document.getElementById("hideBtn").addEventListener("click", hideRole);
  document.getElementById("skipBtn").addEventListener("click", skipPlayer);
  document.getElementById("exportBtn").addEventListener("click", exportGame);
  document.getElementById("restartBtn").addEventListener("click", resetGame);
});
