// ===================== DATA (swap weekly) =====================
const NFL_CSV = `/*NFLCSV*/`;
const CFB_ROWS = /*CFBROWS*/; // [team, conf, offPPA, defPPA, offSR, defSR, offPassPPA, defPassPPA, offPlays]

// Game rows: [dateYYYY-MM-DD, timeET "HH:MM", away, home, homeSpread, total, mlAway, mlHome, tv, extra]
// homeSpread: home team's line (negative = home favored).
const NFL_GAMES = [
  ["2026-12-17", "20:15", "SF", "LAC", 10.5, 50.5, -680, 492, "Prime"],
  ["2026-12-19", "17:00", "SEA", "PHI", 11.5, 38.5, -650, 474, "Fox"],
  ["2026-12-19", "20:20", "CHI", "BUF", -3, 56.5, 135, -160, "CBS"],
  ["2026-12-20", "13:00", "ATL", "WAS", -5.5, 41.5, 206, -249, ""],
  ["2026-12-20", "13:00", "BAL", "PIT", -2.5, 39.5, 116, -137, ""],
  ["2026-12-20", "13:00", "CIN", "CAR", 3.5, 55.5, -189, 158, ""],
  ["2026-12-20", "13:00", "CLE", "NYG", -3, 41.5, 126, -149, ""],
  ["2026-12-20", "13:00", "IND", "TEN", 1.5, 48.5, -116, -101, ""],
  ["2026-12-20", "13:00", "JAX", "HOU", -3, 41.5, 144, -171, ""],
  ["2026-12-20", "13:00", "MIA", "GB", -13.5, 42.5, 596, -870, ""],
  ["2026-12-20", "13:00", "NO", "TB", -6.5, 42.5, 264, -327, ""],
  ["2026-12-20", "16:05", "NYJ", "ARI", 5.5, 43.5, -236, 196, ""],
  ["2026-12-20", "16:25", "DAL", "LA", -3.5, 51.5, 174, -208, ""],
  ["2026-12-20", "16:25", "DEN", "LV", 7, 45.5, -303, 246, ""],
  ["2026-12-20", "20:20", "DET", "MIN", -4.5, 44.5, 175, -210, "NBC"],
  ["2026-12-21", "20:15", "NE", "KC", -10.5, 37.5, 444, -597, "ESPN"],
];
const NFL_VENUES={"BAL": "M&T Bank Stadium", "NO": "Caesars Superdome", "IND": "Lucas Oil Stadium", "CAR": "Bank of America Stadium", "MIA": "Hard Rock Stadium", "WAS": "Northwest Stadium", "PHI": "Lincoln Financial Field", "KC": "GEHA Field at Arrowhead Stadium", "LAC": "SoFi Stadium", "SF": "Levi's Stadium", "NE": "Gillette Stadium", "SEA": "Lumen Field", "CHI": "Soldier Field", "MIN": "U.S. Bank Stadium"};

const CFB_GAMES = [
  ["2026-12-12", "15:00", "Navy", "Army", 2.5, 37.5, -142, 120, "CBS", {"hfa": 0, "note": "Army–Navy Game — neutral site"}],
  ["2026-12-15", "17:30", "Kennesaw State", "Tulsa", -6, 53.5, 190, -230, "", {"hfa": 0, "note": "Salute to Veterans Bowl (Montgomery) — neutral site"}],
  ["2026-12-15", "21:00", "Buffalo", "North Texas", -11.5, 57.5, 340, -440, "", {"hfa": 0, "note": "Frisco Football Classic — neutral site"}],
  ["2026-12-16", "19:30", "South Alabama", "Fresno State", -4, 55.5, 150, -180, "", {"hfa": 0, "note": "San Juan Bowl — neutral site"}],
  ["2026-12-18", "11:00", "UConn", "Florida Atlantic", 2.5, 65.5, -142, 120, "", {"note": "Boca Raton Bowl — played at FAU's home stadium"}],
  ["2026-12-18", "14:30", "Cincinnati", "Alabama", -14, 54.5, 410, -550, "", {"hfa": 0, "note": "Gasparilla Bowl (Tampa) — neutral site"}],
  ["2026-12-18", "20:00", "Indiana", "BYU", -1.5, 44.5, 105, -125, "", {"note": "College Football Playoff first round — on campus"}],
  ["2026-12-19", "12:00", "Iowa", "Tennessee", -4, 36.5, 164, -198, "", {"note": "College Football Playoff first round — on campus"}],
  ["2026-12-19", "15:30", "Boise State", "Texas", -18.5, 51.5, 750, -1200, "", {"note": "College Football Playoff first round — on campus"}],
  ["2026-12-19", "19:30", "Texas Tech", "Miami", -7, 64.5, 215, -265, "", {"note": "College Football Playoff first round — on campus"}],
  ["2026-12-21", "11:00", "App State", "Middle Tennessee", 4.5, 52.5, -192, 160, "", {"hfa": 0, "note": "Myrtle Beach Bowl — neutral site"}],
  ["2026-12-21", "14:30", "Western Michigan", "Texas State", -12.5, 56.5, 330, -425, "", {"hfa": 0, "note": "Idaho Potato Bowl — neutral site"}],
  ["2026-12-22", "13:30", "Delaware", "Miami (OH)", 3, 55.5, -142, 120, "", {"hfa": 0, "note": "Puerto Rico Bowl — neutral site"}],
  ["2026-12-22", "17:00", "Toledo", "Georgia Southern", -7.5, 51.5, 235, -290, "", {"hfa": 0, "note": "Cure Bowl — neutral site"}],
  ["2026-12-22", "20:30", "Arizona State", "Washington", -6, 49.5, 190, -230, "", {"hfa": 0, "note": "Independence Bowl — neutral site"}],
  ["2026-12-23", "14:00", "Louisiana", "Jacksonville State", 2.5, 50.5, -135, 114, "", {"hfa": 0, "note": "New Orleans Bowl — neutral site"}],
  ["2026-12-23", "17:30", "UTSA", "Air Force", -8.5, 53.5, 245, -305, "", {"hfa": 0, "note": "Armed Forces Bowl (Fort Worth) — neutral site"}],
  ["2026-12-23", "19:30", "Stanford", "Oregon State", -2.5, 65.5, 110, -130, "", {"hfa": 0, "note": "Poinsettia Bowl — neutral site"}],
  ["2026-12-23", "21:00", "Liberty", "New Mexico", 3, 41.5, -155, 130, "", {"hfa": 0, "note": "Frisco Bowl — neutral site"}],
  ["2026-12-24", "14:30", "Wyoming", "Tulane", 2.5, 45.5, -130, 110, "", {"hfa": 0, "note": "New Mexico Bowl — neutral site"}],
  ["2026-12-24", "19:00", "San Diego State", "UNLV", -2.5, 51.5, 114, -135, "", {"hfa": 0, "note": "Hawai'i Bowl — neutral site"}],
  ["2026-12-26", "12:00", "Virginia", "Northwestern", -1.5, 42.5, 100, -120, "", {"hfa": 0, "note": "Pinstripe Bowl — neutral site"}],
  ["2026-12-26", "14:00", "James Madison", "Pittsburgh", 3.5, 51.5, -180, 150, "", {"hfa": 0, "note": "Fenway Bowl — neutral site"}],
  ["2026-12-26", "15:30", "Illinois", "North Carolina", -6.5, 47.5, 205, -250, "", {"hfa": 0, "note": "Duke's Mayo Bowl (Charlotte) — neutral site"}],
  ["2026-12-26", "17:30", "Marshall", "Central Michigan", 3, 48.5, -155, 130, "", {"hfa": 0, "note": "68 Ventures Bowl — neutral site"}],
  ["2026-12-26", "19:30", "Minnesota", "UCF", -3.5, 41.5, 136, -162, "", {"hfa": 0, "note": "Cactus Bowl — neutral site"}],
  ["2026-12-28", "14:00", "Army", "Virginia Tech", -3.5, 49.5, 140, -166, "", {"hfa": 0, "note": "Military Bowl — neutral site"}],
  ["2026-12-28", "17:00", "Duke", "Arizona", -4.5, 51.5, 170, -205, "", {"hfa": 0, "note": "Holiday Bowl — neutral site"}],
  ["2026-12-29", "14:00", "East Carolina", "South Carolina", -12.5, 45.5, 370, -485, "", {"hfa": 0, "note": "Birmingham Bowl — neutral site"}],
  ["2026-12-29", "17:30", "Oklahoma State", "Clemson", -2.5, 51.5, 110, -130, "", {"hfa": 0, "note": "Pop-Tarts Bowl — neutral site"}],
  ["2026-12-29", "21:00", "Houston", "Oregon", -4, 55.5, 154, -185, "", {"hfa": 0, "note": "Alamo Bowl — neutral site"}],
  ["2026-12-30", "11:30", "Louisville", "Auburn", -7.5, 49.5, 220, -270, "", {"hfa": 0, "note": "Gator Bowl — neutral site"}],
  ["2026-12-30", "15:00", "Penn State", "Kentucky", -3, 46.5, 124, -148, "", {"hfa": 0, "note": "Music City Bowl — neutral site"}],
  ["2026-12-31", "12:00", "Florida", "Nebraska", 3, 47.5, -142, 120, "", {"hfa": 0, "note": "ReliaQuest Bowl — neutral site"}],
  ["2026-12-31", "14:00", "SMU", "UCLA", -4.5, 49.5, 164, -198, "", {"hfa": 0, "note": "Sun Bowl — neutral site"}],
  ["2026-12-31", "15:45", "USC", "Ole Miss", 1.5, 60.5, -118, -102, "", {"hfa": 0, "note": "Las Vegas Bowl — neutral site"}],
  ["2026-12-31", "19:30", "Baylor", "Missouri", -3, 41.5, 130, -155, "", {"hfa": 0, "note": "Texas Bowl — neutral site"}],
  ["2027-01-02", "12:00", "Oklahoma", "Wisconsin", 4, 37.5, -198, 164, "", {"hfa": 0, "note": "Citrus Bowl — neutral site"}],
  ["2027-01-02", "15:30", "Memphis", "Louisiana Tech", 4, 56.5, -175, 145, "", {"hfa": 0, "note": "First Responder Bowl — neutral site"}],
  ["2027-01-02", "16:30", "Ohio", "North Dakota State", -10, 44.5, 300, -380, "", {"hfa": 0, "note": "Arizona Bowl — neutral site"}],
  ["2027-01-02", "19:30", "Iowa State", "LSU", -6.5, 51.5, 200, -245, "", {"hfa": 0, "note": "Liberty Bowl — neutral site"}],
];

// NBA injury adjustments, applied to the team's ratings until the return date (pts per 100 possessions).
// ortg: change to offensive rating (negative = worse); drtg: change to points allowed per 100 (positive = worse)
const NBA_INJ = [
  {team:"GSW", player:"Stephen Curry", until:"2026-12-05", ortg:-5.0, drtg:1.0},
];
function nbaRowsAdj(rows){
  const today=new Date().toISOString().slice(0,10);
  return rows.map(r=>{const adj=NBA_INJ.filter(x=>x.team===r[0]&&today<x.until);
    if(!adj.length) return r; const o=r.slice(); adj.forEach(x=>{o[2]+=x.ortg; o[3]+=x.drtg;}); return o;});
}
// NBA: Dunks & Threes team stats (SRS-adjusted), games through Thu Dec 3 2026.
// [abbr, name, aORTG, aDRTG, pace, gamesPlayed] — aORTG/aDRTG are points per 100 possessions scored/allowed, opponent-adjusted
const NBA_ROWS = [
  ["SAS", "Spurs", 117.2, 108.4, 98.7, 27],
  ["BOS", "Celtics", 115.7, 107.8, 96.4, 26],
  ["HOU", "Rockets", 119.0, 112.1, 97.4, 26],
  ["MIN", "Timberwolves", 114.2, 108.8, 100.4, 27],
  ["OKC", "Thunder", 114.7, 110.7, 98.7, 25],
  ["MEM", "Grizzlies", 116.5, 112.6, 98.3, 27],
  ["LAL", "Lakers", 116.5, 113.0, 99.1, 25],
  ["POR", "Trail Blazers", 114.8, 111.4, 99.9, 26],
  ["DET", "Pistons", 113.0, 109.8, 97.1, 25],
  ["NYK", "Knicks", 113.8, 111.5, 95.7, 26],
  ["MIA", "Heat", 116.5, 115.0, 100.9, 25],
  ["GSW", "Warriors", 114.2, 112.9, 98.8, 25],
  ["DEN", "Nuggets", 116.5, 115.2, 99.0, 24],
  ["TOR", "Raptors", 115.3, 114.2, 97.0, 25],
  ["ATL", "Hawks", 112.0, 111.1, 101.5, 25],
  ["DAL", "Mavericks", 113.1, 112.2, 99.6, 24],
  ["ORL", "Magic", 113.0, 112.2, 96.2, 24],
  ["IND", "Pacers", 112.9, 113.6, 100.4, 25],
  ["PHI", "76ers", 113.0, 113.9, 98.9, 27],
  ["PHX", "Suns", 114.9, 116.1, 97.2, 25],
  ["CLE", "Cavaliers", 114.4, 117.0, 99.6, 26],
  ["UTA", "Jazz", 110.7, 113.6, 100.5, 27],
  ["LAC", "Clippers", 110.6, 114.3, 99.1, 24],
  ["CHA", "Hornets", 109.8, 115.0, 94.8, 24],
  ["NOP", "Pelicans", 111.5, 116.7, 100.6, 27],
  ["CHI", "Bulls", 112.0, 117.3, 100.8, 25],
  ["BKN", "Nets", 111.9, 118.0, 97.8, 25],
  ["WAS", "Wizards", 110.7, 117.0, 98.3, 26],
  ["MIL", "Bucks", 110.8, 118.8, 100.2, 27],
  ["SAC", "Kings", 108.5, 116.9, 99.8, 24],
];
// tip times ET
const NBA_GAMES = [
  ["2026-12-21", "19:00", "NYK", "CLE", -2.5, 219.5, 110, -130, "NBCSN"],
  ["2026-12-21", "19:00", "PHI", "CHA", 1.5, 210.5, -111, -107, "Peacock"],
  ["2026-12-21", "19:00", "SAC", "ORL", -11.5, 217.5, 402, -534, ""],
  ["2026-12-21", "19:30", "POR", "BKN", 6.5, 221.5, -253, 204, ""],
  ["2026-12-21", "19:30", "CHI", "MIA", -8.5, 234.5, 255, -315, ""],
  ["2026-12-21", "20:00", "MIL", "SAS", -15.5, 224.5, 616, -941, ""],
  ["2026-12-21", "20:00", "MEM", "NOP", 4.5, 228.5, -191, 159, ""],
  ["2026-12-21", "20:00", "PHX", "MIN", -9.5, 222.5, 288, -362, ""],
  ["2026-12-21", "22:00", "IND", "LAL", -10.5, 228.5, 331, -428, ""],
  ["2026-12-21", "22:30", "DEN", "LAC", 8.5, 230.5, -350, 281, ""],
];
const NBA_VENUES={NYK:"Madison Square Garden",MIN:"Target Center",CHI:"United Center",DEN:"Ball Arena",PHX:"Mortgage Matchup Center",ATL:"State Farm Arena",DAL:"American Airlines Center",CLE:"Rocket Arena",MIL:"Fiserv Forum",BOS:"TD Garden",CHA:"Spectrum Center",IND:"Gainbridge Fieldhouse",UTA:"Delta Center",GSW:"Chase Center",SAC:"Golden 1 Center",PHI:"Xfinity Mobile Arena",OKC:"Paycom Center",DET:"Little Caesars Arena",NYK:"Madison Square Garden",SAS:"Frost Bank Center",ORL:"Kia Center",WAS:"Capital One Arena",BKN:"Barclays Center",MIA:"Kaseya Center",TOR:"Scotiabank Arena",MEM:"FedExForum",NOP:"Smoothie King Center",HOU:"Toyota Center",LAL:"Crypto.com Arena",POR:"Moda Center",LAC:"Intuit Dome"};

// CBB: KenPom ratings (pasted from kenpom.com, Nov 5). [team, conf, W-L, AdjO, AdjD, AdjT, AdjEM]
const CBB_ROWS = /*CBBROWS*/;
// tip times ET. [date, time, away, home, homeSpread, total, mlAway, mlHome, tv, extra]; null moneyline = not posted
const CBB_GAMES = [
  ["2026-12-21", "12:00", "LSU New Orleans", "Incarnate Word", -2.5, 143.5, 107, -129, "ESPN+"],
  ["2026-12-21", "13:00", "USC Upstate", "Miami", -41.5, 149.5, null, null, "ACCN+"],
  ["2026-12-21", "14:00", "App State", "Grambling State", 4.5, 134.5, -177, 146, ""],
  ["2026-12-21", "14:00", "Merrimack", "Maine", 6.5, 129.5, -287, 232, "ESPN+"],
  ["2026-12-21", "14:00", "North Florida", "Texas A&M", -32.5, 179.5, 3000, -9900, "SEC+"],
  ["2026-12-21", "14:00", "Le Moyne", "Notre Dame", -27.5, 146.5, 4000, -10000, "ACCN+"],
  ["2026-12-21", "15:00", "Illinois Chicago", "Missouri State", 9.5, 133.5, -416, 327, "ESPN+"],
  ["2026-12-21", "15:00", "SIUE", "Kansas City", -2.5, 138.5, 137, -166, ""],
  ["2026-12-21", "15:00", "UNC Asheville", "UAB", -11.5, 151.5, 610, -840, "ESPN+"],
  ["2026-12-21", "15:00", "Eastern Kentucky", "Air Force", -5.5, 167.5, 206, -253, ""],
  ["2026-12-21", "16:00", "Detroit Mercy", "Michigan", -37.5, 162.5, null, null, "BTN"],
  ["2026-12-21", "16:00", "San Francisco", "Tulsa", -3.5, 136.5, 140, null, "CBSSN", {"venue": "Fifth Third Arena, Cincinnati", "hfa": 0, "note": "Neutral-site event — neutral site"}],
  ["2026-12-21", "17:00", "Milwaukee", "Vanderbilt", -32.5, 155.5, null, null, "SEC+"],
  ["2026-12-21", "17:30", "Boise State", "Santa Clara", 4.5, 165.5, -184, 151, "YouTube", {"venue": "JSerra Pavilion, San Juan Capistrano", "hfa": 0, "note": "Neutral-site event — neutral site"}],
  ["2026-12-21", "18:00", "VMI", "Virginia Tech", -24.5, 146.5, 3000, -9600, "ACCN+"],
  ["2026-12-21", "18:00", "Cal Baptist", "Purdue", -23.5, 135.5, 2200, -5100, "BTN"],
  ["2026-12-21", "18:00", "Northern Arizona", "Iowa State", -28.5, 137.5, null, null, "ESPN+"],
  ["2026-12-21", "18:30", "George Washington", "Utah State", -8.5, 157.5, 357, -458, "CBSSN", {"venue": "Fifth Third Arena, Cincinnati", "hfa": 0, "note": "Neutral-site event — neutral site"}],
  ["2026-12-21", "19:00", "Bucknell", "Hofstra", -7.5, 132.5, 221, -273, "FloHoops"],
  ["2026-12-21", "19:00", "Quinnipiac", "Pepperdine", -15.5, 143.5, 920, -1400, "ESPN+"],
  ["2026-12-21", "19:00", "Cornell", "Monmouth", 1.5, 156.5, -111, -108, "FloHoops"],
  ["2026-12-21", "19:00", "Bradley", "Northern Iowa", -5.5, 136.5, 168, -205, "ESPN+"],
  ["2026-12-21", "19:00", "West Florida", "North Alabama", -4.5, 146.5, 157, -191, "ESPN+"],
  ["2026-12-21", "19:00", "Tarleton State", "Stetson", 1.5, 146.5, -125, 104, "ESPN+"],
  ["2026-12-21", "19:00", "South Carolina State", "West Virginia", -35.5, 138.5, null, null, "ESPN+"],
  ["2026-12-21", "19:00", "Loyola MD", "High Point", -31.5, 144.5, null, null, "ESPN+"],
  ["2026-12-21", "19:00", "Jacksonville State", "Wichita State", -15.5, 143.5, 970, -1500, "ESPN+"],
  ["2026-12-21", "19:00", "Abilene Christian", "Florida Gulf Coast", -5.5, 149.5, 186, -227, "ESPN+"],
  ["2026-12-21", "19:00", "Queens", "West Georgia", 8.5, 165.5, -268, 217, "ESPN+"],
  ["2026-12-21", "19:00", "Lafayette", "Richmond", -13.5, 146.5, 690, -980, "ESPN+"],
  ["2026-12-21", "19:00", "Cleveland State", "Pittsburgh", -25.5, 149.5, 3200, -10000, "ACCN+"],
  ["2026-12-21", "19:00", "Texas Tech", "Duke", -1.5, 140.5, 146, -177, "Amazon", {"venue": "Madison Square Garden, New York", "hfa": 0, "note": "MSG showcase — neutral site"}],
  ["2026-12-21", "19:00", "Florida A&M", "Florida", -47.5, 147.5, null, null, "SECN"],
  ["2026-12-21", "19:00", "Alabama", "Iowa", 2.5, 154.5, -134, 111, "NBCSN", {"venue": "Casey's Center, Des Moines", "hfa": 0, "note": "Des Moines game — neutral site"}],
  ["2026-12-21", "19:30", "Lamar", "UT Rio Grande Valley", -2.5, 157.5, 120, -145, "ESPN+"],
  ["2026-12-21", "19:30", "McNeese", "East Texas A&M", 10.5, 145.5, -562, 429, "ESPN+"],
  ["2026-12-21", "19:30", "Southeastern Louisiana", "Northwestern State", -2.5, 135.5, 114, -138, "ESPN+"],
  ["2026-12-21", "20:00", "New Mexico", "Oregon State", 1.5, 167.5, -122, 101, "", {"venue": "JSerra Pavilion, San Juan Capistrano", "hfa": 0, "note": "Neutral-site event — neutral site"}],
  ["2026-12-21", "20:00", "Green Bay", "South Dakota State", -8.5, 143.5, 198, -244, "", {"venue": "Sanford Pentagon, Sioux Falls", "hfa": 0, "note": "Sanford Pentagon — neutral site"}],
  ["2026-12-21", "20:00", "Stephen F. Austin", "Texas A&M Corpus Chris", 1.5, 143.5, -116, -104, "ESPN+"],
  ["2026-12-21", "20:00", "Lipscomb", "Austin Peay", -5.5, 161.5, 181, -221, "ESPN+"],
  ["2026-12-21", "20:00", "The Citadel", "North Carolina", -27.5, 150.5, 3500, -10000, "CW"],
  ["2026-12-21", "20:00", "Lindenwood", "Kansas State", -17.5, 152.5, 1280, -2200, "ESPN+"],
  ["2026-12-21", "20:00", "Prairie View A&M", "Texas", -38.5, 149.5, null, null, "SEC+"],
  ["2026-12-21", "21:00", "Belmont", "Illinois State", -7.5, 139.5, 273, -341, "ESPN+"],
  ["2026-12-21", "21:00", "Northern Illinois", "Arizona", -26.5, 151.5, 3500, -10000, "CBSSN"],
];

// NHL (beta): team stats per game (Kalshi team stats page) and goalie stats (hockey-reference).
// [abbr, nickname, gp, goalsFor/gp, goalsAgainst/gp, shotsFor/gp, shotsAgainst/gp, PP%, PK%]
const NHL_TEAMS = [
  ["CAR", "Hurricanes", 35, 4.06, 2.06, 33.9, 22.9, 24.6, 84.0],
  ["NJ", "Devils", 36, 4.06, 2.78, 31.7, 25.9, 21.9, 73.3],
  ["COL", "Avalanche", 35, 3.77, 2.77, 31.4, 26.9, 23.7, 83.7],
  ["ANA", "Ducks", 37, 3.65, 3.7, 26.6, 25.5, 33.3, 74.2],
  ["EDM", "Oilers", 38, 3.58, 2.63, 25.4, 26.3, 29.3, 79.7],
  ["WSH", "Capitals", 33, 3.58, 3.39, 28.8, 25.6, 25.3, 78.4],
  ["MIN", "Wild", 38, 3.47, 2.53, 29.2, 25.0, 24.4, 76.0],
  ["VGK", "Golden Knights", 35, 3.43, 2.91, 29.1, 25.5, 29.3, 80.9],
  ["BOS", "Bruins", 35, 3.4, 3.14, 27.2, 28.7, 22.7, 79.7],
  ["SEA", "Kraken", 34, 3.35, 3.62, 24.5, 30.9, 20.0, 71.1],
  ["FLA", "Panthers", 36, 3.28, 2.81, 28.7, 26.1, 22.4, 84.0],
  ["STL", "Blues", 37, 3.27, 3.22, 26.0, 30.1, 21.1, 77.0],
  ["NSH", "Predators", 35, 3.23, 2.91, 27.3, 28.7, 24.8, 89.8],
  ["TB", "Lightning", 35, 3.23, 2.91, 28.8, 24.7, 19.4, 79.1],
  ["BUF", "Sabres", 35, 3.2, 3.26, 27.1, 27.5, 14.5, 75.0],
  ["UTA", "Mammoth", 38, 3.18, 3.24, 28.4, 25.8, 26.4, 75.2],
  ["OTT", "Senators", 37, 3.11, 2.76, 25.5, 26.1, 11.2, 80.7],
  ["WPG", "Jets", 37, 3.05, 3.08, 26.9, 29.1, 21.0, 75.5],
  ["PIT", "Penguins", 36, 3.03, 3.39, 27.7, 28.0, 17.3, 79.1],
  ["DAL", "Stars", 33, 3.0, 2.61, 26.3, 23.9, 24.1, 86.9],
  ["LA", "Kings", 33, 2.94, 3.27, 28.4, 28.0, 22.8, 73.3],
  ["MTL", "Canadiens", 37, 2.86, 3.0, 27.2, 27.2, 17.0, 78.8],
  ["TOR", "Maple Leafs", 37, 2.84, 3.3, 26.8, 29.4, 24.2, 79.8],
  ["NYI", "Islanders", 34, 2.82, 2.82, 27.0, 29.4, 14.6, 82.7],
  ["NYR", "Rangers", 36, 2.78, 3.14, 25.9, 27.8, 22.6, 82.6],
  ["SJ", "Sharks", 39, 2.77, 3.69, 27.6, 30.2, 22.6, 69.5],
  ["PHI", "Flyers", 37, 2.7, 3.16, 25.0, 27.4, 18.6, 77.4],
  ["CBJ", "Blue Jackets", 34, 2.62, 3.24, 26.8, 28.7, 17.5, 76.4],
  ["DET", "Red Wings", 35, 2.54, 3.09, 28.3, 25.0, 20.7, 72.7],
  ["VAN", "Canucks", 38, 2.53, 4.32, 23.1, 29.6, 19.8, 58.4],
  ["CHI", "Blackhawks", 35, 2.51, 3.77, 22.7, 30.1, 21.6, 81.7],
  ["CGY", "Flames", 37, 2.49, 3.59, 28.0, 30.2, 18.5, 81.8],
];
// MoneyPuck team expected goals (flurry + score/venue adjusted), loaded with nhl_moneypuck.py.
// [abbr, gp, evSec, evXGF, evXGA, ppSec, ppXGF, ppXGA, pkSec, pkXGF, pkXGA, goalsFor, goalsAgainst]  (5on5 = ev, 5on4 = pp, 4on5 = pk)
const NHL_XG = [
  ["ANA", 24, 68417.0, 45.88, 55.09, 6683.0, 13.94, 0.7, 7278.0, 2.13, 12.33, 87, 92],
  ["BOS", 23, 67625.0, 50.55, 44.53, 6836.0, 12.03, 2.48, 6238.0, 0.71, 12.88, 82, 61],
  ["BUF", 24, 69575.0, 47.78, 48.56, 6988.0, 14.09, 2.34, 7129.0, 1.55, 16.57, 73, 82],
  ["CAR", 24, 70040.0, 64.16, 39.61, 7166.0, 16.61, 0.66, 6782.0, 3.06, 10.6, 100, 54],
  ["CBJ", 21, 63747.0, 41.73, 46.67, 5104.0, 9.41, 0.95, 5284.0, 0.83, 10.08, 52, 68],
  ["CGY", 24, 71355.0, 45.82, 52.35, 5108.0, 8.26, 1.36, 7162.0, 1.84, 12.98, 60, 84],
  ["CHI", 24, 71077.0, 40.45, 55.74, 6019.0, 10.43, 1.65, 7256.0, 1.88, 15.6, 64, 95],
  ["COL", 23, 66979.0, 49.03, 42.82, 7569.0, 15.76, 1.82, 6626.0, 1.21, 11.76, 90, 67],
  ["DAL", 23, 67813.0, 41.07, 41.91, 5708.0, 14.97, 1.44, 8296.0, 1.86, 12.15, 63, 54],
  ["DET", 23, 68569.0, 44.08, 45.71, 6583.0, 14.29, 1.79, 6135.0, 0.66, 13.87, 58, 69],
  ["EDM", 26, 75985.0, 41.87, 45.5, 7370.0, 17.1, 1.08, 7591.0, 1.17, 15.82, 100, 74],
  ["FLA", 24, 66586.0, 41.14, 40.44, 8498.0, 22.57, 1.8, 8176.0, 1.67, 14.38, 76, 71],
  ["LA", 21, 61210.0, 39.44, 38.57, 6131.0, 11.82, 0.97, 5915.0, 1.43, 11.38, 57, 70],
  ["MIN", 25, 72721.0, 53.88, 44.4, 7316.0, 15.45, 2.06, 7345.0, 1.12, 13.0, 90, 55],
  ["MTL", 24, 68262.0, 49.5, 47.03, 6468.0, 11.62, 1.71, 8217.0, 2.68, 17.15, 75, 71],
  ["NJ", 23, 69473.0, 52.35, 42.2, 7164.0, 17.08, 0.91, 4919.0, 1.08, 9.49, 87, 73],
  ["NSH", 23, 68918.0, 47.42, 51.06, 6756.0, 12.57, 2.37, 6448.0, 1.26, 11.16, 69, 66],
  ["NYI", 22, 65625.0, 48.17, 46.26, 6119.0, 9.7, 1.14, 6250.0, 1.71, 13.94, 70, 61],
  ["NYR", 23, 66733.0, 47.96, 43.52, 6080.0, 14.32, 1.31, 6489.0, 1.15, 10.67, 69, 63],
  ["OTT", 24, 67793.0, 47.26, 37.92, 7725.0, 12.95, 1.88, 7394.0, 1.56, 14.94, 77, 70],
  ["PHI", 26, 75603.0, 43.26, 55.81, 7894.0, 15.69, 2.56, 7815.0, 2.31, 13.86, 67, 87],
  ["PIT", 23, 68200.0, 52.02, 48.7, 6021.0, 8.35, 1.47, 6257.0, 1.88, 13.34, 65, 80],
  ["SEA", 20, 60104.0, 37.84, 45.68, 5749.0, 10.33, 1.4, 4291.0, 0.19, 10.23, 65, 71],
  ["SJ", 25, 71911.0, 43.67, 56.48, 8877.0, 14.32, 2.6, 7509.0, 2.16, 19.27, 66, 87],
  ["STL", 24, 71364.0, 51.11, 50.94, 6358.0, 11.44, 1.29, 6682.0, 1.54, 12.95, 80, 77],
  ["TB", 23, 67172.0, 54.32, 40.76, 7403.0, 14.79, 1.23, 5860.0, 1.37, 11.74, 84, 67],
  ["TOR", 25, 73660.0, 42.73, 50.76, 6081.0, 13.76, 1.35, 7936.0, 1.37, 16.68, 78, 88],
  ["UTA", 24, 70351.0, 54.1, 41.08, 6942.0, 17.58, 0.7, 6642.0, 0.81, 15.45, 80, 79],
  ["VAN", 26, 76180.0, 40.71, 65.18, 7699.0, 14.23, 1.3, 7045.0, 1.25, 21.5, 73, 114],
  ["VGK", 25, 76550.0, 54.02, 47.8, 7061.0, 17.41, 3.26, 5745.0, 2.94, 10.59, 83, 72],
  ["WPG", 24, 72419.0, 45.9, 50.98, 6340.0, 14.66, 1.14, 6225.0, 1.85, 16.31, 74, 81],
  ["WSH", 21, 60149.0, 48.7, 43.88, 5625.0, 10.34, 1.11, 6504.0, 1.59, 15.19, 72, 83],
];
// [goalie, team, gp, gs, shotsAgainst, sv%, GSAA (goals saved above average)]
const NHL_GOALIES = [
  ["Jesper Wallstedt", "MIN", 31, 30, 777, 0.907, 12.3],
  ["Yaroslav Askarov", "SJ", 27, 26, 733, 0.887, -3.5],
  ["Joel Hofer", "STL", 27, 27, 795, 0.918, 21.3],
  ["Jake Oettinger", "DAL", 27, 26, 615, 0.907, 9.7],
  ["Juuse Saros", "NSH", 27, 26, 758, 0.908, 12.2],
  ["Spencer Knight", "CHI", 26, 26, 741, 0.884, -5.6],
  ["Leevi Merilainen", "VAN", 26, 24, 716, 0.877, -10.3],
  ["Ilya Sorokin", "NYI", 26, 25, 735, 0.918, 19.7],
  ["Jeremy Swayman", "BOS", 26, 26, 701, 0.886, -3.9],
  ["Logan Thompson", "WSH", 26, 26, 631, 0.889, -1.5],
  ["Karel Vejmelka", "UTA", 26, 25, 637, 0.889, -2.9],
  ["Stuart Skinner", "WPG", 25, 25, 681, 0.893, 0.9],
  ["Andrei Vasilevskiy", "TB", 25, 25, 581, 0.897, 3.0],
  ["Dylan Garand", "NYR", 23, 20, 565, 0.901, 4.3],
  ["Devon Levi", "EDM", 23, 23, 604, 0.907, 8.5],
  ["Linus Ullmark", "OTT", 23, 23, 555, 0.928, 20.2],
  ["Jacob Fowler", "MTL", 22, 22, 624, 0.909, 10.7],
  ["Jacob Markstrom", "FLA", 22, 22, 566, 0.906, 8.4],
  ["Dustin Wolf", "CGY", 22, 19, 608, 0.882, -6.0],
  ["Joseph Woll", "PHI", 22, 22, 617, 0.896, 2.9],
  ["Pyotr Kochetkov", "CAR", 21, 21, 437, 0.913, 9.4],
  ["Darcy Kuemper", "LA", 21, 21, 562, 0.888, -2.0],
  ["Ukko-Pekka Luukkonen", "BUF", 21, 20, 546, 0.888, -1.8],
  ["Arturs Silovs", "PIT", 21, 21, 551, 0.88, -6.2],
  ["Mackenzie Blackwood", "COL", 20, 19, 512, 0.906, 7.5],
  ["Connor Hellebuyck", "NJ", 20, 20, 498, 0.912, 10.0],
  ["Joey Daccord", "SEA", 19, 16, 468, 0.874, -8.2],
  ["Lukas Dostal", "ANA", 19, 18, 442, 0.848, -19.0],
  ["John Gibson", "DET", 19, 18, 410, 0.856, -14.5],
  ["Philipp Grubauer", "SEA", 19, 16, 504, 0.895, 1.7],
  ["Carter Hart", "VGK", 19, 19, 475, 0.884, -3.5],
  ["Anthony Stolarz", "TOR", 19, 19, 558, 0.907, 8.5],
  ["Cam Talbot", "CBJ", 19, 17, 488, 0.898, 2.9],
  ["Sergei Bobrovsky", "TOR", 18, 18, 523, 0.881, -6.3],
  ["Jet Greaves", "CBJ", 18, 17, 483, 0.888, -1.6],
  ["Adin Hill", "VGK", 18, 17, 443, 0.898, 3.1],
  ["Devin Cooley", "CGY", 17, 17, 471, 0.894, 1.1],
  ["Daniil Tarasov", "DET", 16, 14, 367, 0.894, 0.8],
  ["Nico Daws", "NJ", 4, 4, 86, 0.872, -1.7],
  ["Nico Daws", "WPG", 12, 9, 308, 0.916, 7.4],
  ["Jakub Dobes", "MTL", 15, 15, 377, 0.873, -7.1],
  ["Ville Husso", "ANA", 15, 12, 319, 0.868, -7.4],
  ["Kevin Lankinen", "VAN", 15, 12, 350, 0.837, -20.0],
  ["Sergei Murashov", "PIT", 15, 15, 447, 0.897, 2.5],
  ["Alex Nedeljkovic", "SJ", 15, 13, 436, 0.883, -3.7],
  ["Daniel Vladar", "PHI", 15, 15, 391, 0.88, -5.6],
  ["Jake Allen", "NJ", 14, 13, 375, 0.88, -4.3],
  ["Brandon Bussi", "CAR", 14, 14, 364, 0.909, 6.5],
  ["Sebastian Cossa", "UTA", 14, 13, 338, 0.87, -7.3],
  ["Samuel Ersson", "OTT", 14, 11, 327, 0.881, -3.5],
  ["Anton Forsberg", "LA", 14, 12, 351, 0.903, 3.1],
  ["Tristan Jarry", "EDM", 14, 14, 378, 0.91, 6.0],
  ["Akira Schmid", "FLA", 14, 13, 348, 0.885, -2.2],
  ["Colten Ellis", "BUF", 13, 12, 307, 0.876, -4.7],
  ["Semyon Varlamov", "NYI", 13, 11, 324, 0.895, 1.2],
  ["Michael DiPietro", "BOS", 12, 10, 325, 0.92, 9.3],
  ["Scott Wedgewood", "COL", 12, 12, 320, 0.891, -0.3],
  ["Justus Annunen", "NSH", 11, 9, 249, 0.871, -5.0],
  ["Jordan Binnington", "STL", 11, 10, 315, 0.848, -14.8],
  ["Dennis Hildeby", "TB", 11, 10, 273, 0.883, -2.4],
  ["Joonas Korpisalo", "NYR", 11, 11, 320, 0.888, -1.3],
  ["Casey DeSmith", "DAL", 10, 9, 220, 0.873, -4.1],
  ["Laurent Brossoit", "ANA", 8, 8, 200, 0.87, -4.3],
  ["Drew Commesso", "CHI", 8, 6, 195, 0.908, 3.2],
  ["Charlie Lindgren", "WSH", 8, 6, 185, 0.849, -7.9],
  ["Michal Postava", "DET", 6, 4, 116, 0.948, 6.6],
  ["Clay Stevenson", "WPG", 5, 4, 123, 0.87, -2.7],
  ["Clay Stevenson", "WSH", 1, 1, 16, 0.938, 0.7],
  ["Filip Gustavsson", "MIN", 5, 5, 96, 0.875, -1.6],
  ["Alex Lyon", "BUF", 5, 4, 136, 0.897, 0.8],
  ["Ilya Nabokov", "COL", 5, 5, 137, 0.898, 0.9],
  ["Igor Shesterkin", "NYR", 5, 5, 109, 0.927, 3.8],
  ["Arvid Soderblom", "CHI", 5, 4, 133, 0.842, -6.6],
  ["Jonas Johansson", "OTT", 4, 4, 105, 0.848, -4.6],
  ["Niklas Kokko", "SEA", 4, 3, 106, 0.887, -0.5],
  ["Calvin Pickard", "MIN", 3, 3, 76, 0.855, -2.8],
  ["Nikita Tolopilo", "VAN", 2, 2, 48, 0.875, -0.8],
  ["Matt Tomkins", "EDM", 2, 2, 50, 0.88, -0.6],
  ["Cooper Black", "FLA", 1, 1, 21, 0.857, -0.7],
  ["Carter George", "LA", 1, 1, 29, 0.897, 0.1],
  ["Aleksei Kolosov", "PHI", 1, 1, 24, 0.958, 1.6],
  ["Spencer Martin", "NYR", 1, 0, 18, 0.833, -1.0],
  ["Matt Murray", "NSH", 1, 1, 20, 0.9, 0.2],
  ["James Reimer", "NYR", 1, 1, 8, 0.625, -2.1],
  ["Arsenii Sergeev", "CGY", 1, 1, 34, 0.853, -1.3],
  ["Mads Sogaard", "TB", 1, 1, 27, 0.889, -0.1],
];
// puck drop ET. [date, time, away, home, homePuckLine(-1.5/+1.5), total, mlAway, mlHome, tv, extra]
// extra: plAway/plHome puck line prices, over/under prices, gA/gH starting goalies, gsA/gsH status (Confirmed/Likely/Unconfirmed)
const NHL_GAMES = [
  ["2026-12-21", "14:00", "WSH", "TOR", 1.5, 6.5, -148, 124, "", {"plAway": 170, "plHome": -205, "over": 102, "under": -122, "gA": "Logan Thompson", "gH": "Anthony Stolarz", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-21", "19:00", "STL", "FLA", -1.5, 6.5, 185, -225, "", {"plAway": -135, "plHome": 114, "over": -122, "under": 102, "gA": "Joel Hofer", "gH": "Jacob Markstrom", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-21", "19:00", "CBJ", "PHI", 1.5, 5.5, -112, -108, "", {"plAway": 220, "plHome": -270, "over": -130, "under": 110, "gA": "Jet Greaves", "gH": "Joseph Woll", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-21", "21:00", "UTA", "VAN", 1.5, 6.5, -290, 235, "", {"plAway": -112, "plHome": -108, "over": -105, "under": -115, "gA": "Karel Vejmelka", "gH": "Leevi Merilainen", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-21", "22:00", "CAR", "VGK", 1.5, 6.5, -162, 136, "", {"plAway": 154, "plHome": -185, "over": 102, "under": -122, "gA": "Pyotr Kochetkov", "gH": "Carter Hart", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
];
const NHL_VENUES={ANA:"Honda Center",BOS:"TD Garden",BUF:"KeyBank Center",CGY:"Scotiabank Saddledome",CAR:"Lenovo Center",CHI:"United Center",COL:"Ball Arena",CBJ:"Nationwide Arena",DAL:"American Airlines Center",DET:"Little Caesars Arena",EDM:"Rogers Place",FLA:"Amerant Bank Arena",LA:"Crypto.com Arena",MIN:"Grand Casino Arena",MTL:"Bell Centre",NSH:"Bridgestone Arena",NJ:"Prudential Center",NYI:"UBS Arena",NYR:"Madison Square Garden",OTT:"Canadian Tire Centre",PHI:"Xfinity Mobile Arena",PIT:"PPG Paints Arena",SJ:"SAP Center",SEA:"Climate Pledge Arena",STL:"Enterprise Center",TB:"Benchmark International Arena",TOR:"Scotiabank Arena",UTA:"Delta Center",VAN:"Rogers Arena",VGK:"T-Mobile Arena",WSH:"Capital One Arena",WPG:"Canada Life Centre"};

const NFL_NAMES={ARI:"Cardinals",ATL:"Falcons",BAL:"Ravens",BUF:"Bills",CAR:"Panthers",CHI:"Bears",CIN:"Bengals",CLE:"Browns",DAL:"Cowboys",DEN:"Broncos",DET:"Lions",GB:"Packers",HOU:"Texans",IND:"Colts",JAX:"Jaguars",KC:"Chiefs",LA:"Rams",LAC:"Chargers",LV:"Raiders",MIA:"Dolphins",MIN:"Vikings",NE:"Patriots",NO:"Saints",NYG:"Giants",NYJ:"Jets",PHI:"Eagles",PIT:"Steelers",SEA:"Seahawks",SF:"49ers",TB:"Buccaneers",TEN:"Titans",WAS:"Commanders"};

// ===================== MODEL =====================
const LEAGUES = {
  nfl: { key:"nfl", label:"NFL", weekLabel:"Week 15", dataDate:"2026-12-15", linesAt:"2026-12-18T00:56Z",
    cfg:{basePts:22.0, plays:62, regress:0.55, sdMargin:13.5, sdTotal:13.0, srScale:2.4, passScale:0.65, wModel:0.40, hfa:1.5, keys:[3,7]},
    footer:"Lines: DraftKings via ESPN, Dec 17 at 6:56 PM CT. No byes this week. 49ers–Chargers is Thursday night; Seahawks–Eagles and Bears–Bills are Saturday. Team ratings do not account for injuries. Finished games drop off once they end.",
  },
  cfb: { key:"cfb", label:"CFB", weekLabel:"Bowls + CFP", dataDate:"2026-12-06", linesAt:"2026-12-14T17:41Z",
    cfg:{basePts:28.0, plays:68, regress:0.40, sdMargin:15.5, sdTotal:15.0, srScale:2.5, passScale:0.65, wModel:0.30, hfa:2.5, keys:[3,7], calibrateTotals:true},
    footer:"Lines: DraftKings via ESPN, Dec 14 at 11:40 AM CT. Team stats (EPA per play, success rate, pass EPA) through conference championship week. Army–Navy and bowl games at neutral sites get no home edge; College Football Playoff first-round games are on campus. Bowl lines can move a lot on opt-outs and transfers, which the model does not see. Finished games drop off once they end.",
  },
  nba: { key:"nba", label:"NBA", weekLabel:"Mon Dec 21", dataDate:"2026-12-15", linesAt:"2026-12-21T16:43Z",
    cfg:{basePts:115, plays:100, regress:0.85, sdMargin:12.5, sdTotal:18.0, wModel:0.40, hfa:2.0, keys:[], anchorTotals:false, wTotal:0.25},
    footer:"Lines from DraftKings via ESPN, FanDuel via RawChili and FantasyData consensus, Dec 21. Finished games drop off once they end.",
  },
  nhl: { key:"nhl", label:"NHL", beta:true, weekLabel:"Mon Dec 21", dataDate:"2026-12-20", xgDate:"2026-11-23", linesAt:"2026-12-21T22:54Z",
    cfg:{regressGP:8, wShots:0.5, hfa:0.20, wModel:0.65, goaliePrior:600, maxGoals:12, tieBoost:1.35, wXG:0.75, otGoals:0.08},
    footer:"Beta. Lines from DraftKings via ESPN, Dec 21 4:55 PM CT. Starting goalies from Daily Faceoff. Finished games drop off once they end.",
  },
  cbb: { key:"cbb", label:"CBB", weekLabel:"Mon Dec 21", dataDate:"2026-12-17", linesAt:"2026-12-21T16:43Z",
    cfg:{basePts:70, plays:68, regress:1.0, sdMargin:10.5, sdGrow:0.12, sdTotal:12.0, wModel:0.35, bigStart:20, bigK:0.027, wTotal:0.33, hfa:3.2, keys:[]},
    footer:"Lines from DraftKings via ESPN, Dec 21. Games without a posted line are left off. Finished games drop off once they end.",
  },
};

function parseNFL(csv){
  const t={};
  csv.trim().split(/\r?\n/).slice(1).map(l=>l.split(",")).forEach(r=>{
    t[r[1]]={team:r[1], short:r[1], name:NFL_NAMES[r[1]]||r[1], offEPA:+r[2], defEPA:+r[3], offSR:+r[4], defSR:+r[5], offPass:+r[6], defPass:+r[7]};
  });
  return t;
}
function parseNBA(rows){
  const t={}, avg=k=>rows.reduce((s,r)=>s+r[k],0)/rows.length;
  const lgO=avg(2), lgD=avg(3), lgP=avg(4);
  rows.forEach(r=>{ const [ab,name,o,d,p,gp]=r;
    const ortg=o-lgO, drtg=lgD-d; // both: points per 100 vs league average, + = better
    t[ab]={team:ab, short:ab, name, aORTG:o, aDRTG:d, pace:p, gp, ortg, drtg, net:ortg+drtg,
      paceAdj:lgP+(p-lgP)*gp/(gp+6), // tiny samples: lean on league-average pace until games pile up
      offRating:ortg/100, defRating:-drtg/100}; });
  const T=Object.values(t);
  [...T].sort((a,b)=>b.net-a.net).forEach((x,i)=>x.powerRank=i+1);
  [...T].sort((a,b)=>b.ortg-a.ortg).forEach((x,i)=>x.offRank=i+1);
  [...T].sort((a,b)=>b.drtg-a.drtg).forEach((x,i)=>x.defRank=i+1);
  [...T].sort((a,b)=>b.pace-a.pace).forEach((x,i)=>x.paceRank=i+1);
  t.__lg={lgO,lgD,lgP};
  return t;
}
function parseCBB(rows){
  const t={}, avg=k=>rows.reduce((s,r)=>s+r[k],0)/rows.length;
  const lgO=avg(3), lgD=avg(4), lgP=avg(5);
  rows.forEach(r=>{ const [team,conf,wl,o,d,p]=r; const gp=wl.split("-").reduce((s,x)=>s+(+x||0),0);
    const ortg=o-lgO, drtg=lgD-d;
    t[team]={team, short:team, name:team, conf, rec:wl, aORTG:o, aDRTG:d, pace:p, gp, ortg, drtg, net:ortg+drtg,
      paceAdj:p, offRating:ortg/100, defRating:-drtg/100}; });
  const T=Object.values(t);
  [...T].sort((a,b)=>b.net-a.net).forEach((x,i)=>x.powerRank=i+1);
  [...T].sort((a,b)=>b.ortg-a.ortg).forEach((x,i)=>x.offRank=i+1);
  [...T].sort((a,b)=>b.drtg-a.drtg).forEach((x,i)=>x.defRank=i+1);
  [...T].sort((a,b)=>b.pace-a.pace).forEach((x,i)=>x.paceRank=i+1);
  t.__lg={lgO,lgD,lgP};
  return t;
}
function parseCFB(rows){
  const t={};
  rows.forEach(r=>{ t[r[0]]={team:r[0], short:r[0], name:r[1], conf:r[1], offEPA:r[2], defEPA:r[3], offSR:r[4], defSR:r[5], offPass:r[6], defPass:r[7], plays:r[8]}; });
  return t;
}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;

function buildRatings(teams,cfg){
  const T=Object.values(teams), m=k=>mean(T.map(t=>t[k]));
  const avg={offEPA:m("offEPA"),defEPA:m("defEPA"),offSR:m("offSR"),defSR:m("defSR"),offPass:m("offPass"),defPass:m("defPass")};
  T.forEach(t=>{
    // composite: 45% EPA/play, 30% pass EPA, 25% success rate (deviations from league average)
    t.offRating=0.45*(t.offEPA-avg.offEPA)+0.30*(t.offPass-avg.offPass)*cfg.passScale+0.25*(t.offSR-avg.offSR)*cfg.srScale;
    t.defRating=0.45*(t.defEPA-avg.defEPA)+0.30*(t.defPass-avg.defPass)*cfg.passScale+0.25*(t.defSR-avg.defSR)*cfg.srScale; // + = bad D
    t.net=t.offRating-t.defRating;
  });
  [...T].sort((a,b)=>b.net-a.net).forEach((t,i)=>t.powerRank=i+1);
  [...T].sort((a,b)=>b.offRating-a.offRating).forEach((t,i)=>t.offRank=i+1);
  [...T].sort((a,b)=>a.defRating-b.defRating).forEach((t,i)=>t.defRank=i+1);
  return avg;
}

function Phi(x){const t=1/(1+0.2316419*Math.abs(x));const d=0.3989423*Math.exp(-x*x/2);
  const p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return x>0?1-p:p;}
const mlToProb=ml=>ml<0?-ml/(-ml+100):100/(ml+100);
const mlPayout=ml=>ml<0?100/-ml:ml/100;
const evOf=(p,ml)=>p*mlPayout(ml)-(1-p);
function edgeScore(p,be,mult,bonus){const s=(p-be)*100*mult+(bonus||0);return Math.max(0,Math.min(10,+s.toFixed(1)));}
function tier(s){return s>=8?"Strong":s>=6?"Solid":s>=4?"Lean":s>0?"Thin":"Pass";}
function crossesKey(a,b){const lo=Math.min(Math.abs(a),Math.abs(b)),hi=Math.max(Math.abs(a),Math.abs(b));let k=0;if(lo<3&&hi>3)k+=0.6;if(lo<7&&hi>7)k+=0.4;return k;}
function fmtLine(x){return x===0?"PK":(x>0?"+":"")+x;}
function fmtML(x){return x==null?"—":(x>0?"+":"")+x;}

function toGame(row,i,league){
  const [date,time,away,home,spread,total,mlAway,mlHome,tv,extra]=row; const x=extra||{};
  return {id:league+"-"+(i+1), league, date, time, away, home, spread, total, mlAway, mlHome, tv,
    kickoff:new Date(`${date}T${time}:00${date>="2026-11-01"&&date<"2027-03-14"?"-05:00":"-04:00"}`), // listed in Eastern (EST from Nov 1)
    x, venue:x.venue||(league==="nfl"?NFL_VENUES[home]:league==="nba"?NBA_VENUES[home]:league==="nhl"?NHL_VENUES[home]:""), hfa:x.hfa, adjAway:x.adjAway||0, adjHome:x.adjHome||0, note:x.note||(spread===0?"Pick'em line":""), noTotal:!!x.noTotal};
}

function project(g,teams,cfg){
  const A=teams[g.away],H=teams[g.home];
  const hfa=g.hfa??cfg.hfa, ptsPer=(g.poss||cfg.plays)*cfg.regress;
  const base=cfg.anchorTotals?g.total/2:(g.basePts??cfg.basePts); // NBA: per-game base from expected possessions
  const rawAway=base+(A.offRating+H.defRating)*ptsPer-hfa/2+(g.adjAway||0);
  const rawHome=base+(H.offRating+A.defRating)*ptsPer+hfa/2+(g.adjHome||0);
  const rawMargin=rawHome-rawAway, rawTotal=rawHome+rawAway;
  const mktMargin=-g.spread;
  // CBB: trust the ratings less on huge spreads (early-season blowouts outrun them)
  const big=Math.max(0,Math.abs(g.spread)-(cfg.bigStart??99)), wM=cfg.wModel/(1+(cfg.bigK||0)*big);
  const margin=wM*rawMargin+(1-wM)*mktMargin;
  const wT=cfg.wTotal??cfg.wModel; const total=wT*rawTotal+(1-wT)*g.total;
  const away=total/2-margin/2, home=total/2+margin/2;

  // spread
  const sEdge=margin-mktMargin, sideHome=sEdge>=0;
  const sdM=cfg.sdMargin+(cfg.sdGrow||0)*Math.abs(g.spread); // CBB: bigger spreads, wider outcomes
  const pHomeCover=1-Phi((mktMargin-margin)/sdM);
  const pCover=sideHome?pHomeCover:1-pHomeCover;
  const sScore=edgeScore(pCover,0.5238,1.4,(cfg.keys&&cfg.keys.length?crossesKey(margin,mktMargin):0));
  const spreadPick=sideHome?`${g.home} ${fmtLine(g.spread)}`:`${g.away} ${fmtLine(-g.spread)}`;
  // total
  const tEdge=total-g.total, pOver=1-Phi((g.total-total)/cfg.sdTotal), isOver=tEdge>=0, pT=isOver?pOver:1-pOver;
  const tScore=g.noTotal?0:edgeScore(pT,0.5238,1.4,0);
  // moneyline
  const pHomeWin=Phi(margin/sdM);
  const hasML=g.mlHome!=null&&g.mlAway!=null;
  const ih=hasML?mlToProb(g.mlHome):pHomeWin, ia=hasML?mlToProb(g.mlAway):1-pHomeWin, vig=ih+ia, nvHome=ih/vig, nvAway=ia/vig;
  const evH=hasML?evOf(pHomeWin,g.mlHome):0, evA=hasML?evOf(1-pHomeWin,g.mlAway):0;
  const mlHome=evH>=evA, mlEV=Math.max(evH,evA), mlPrice=mlHome?g.mlHome:g.mlAway;
  const longshot=mlPrice>250?(mlPrice-250)/150:0;
  const mScore=!hasML?0:edgeScore(mlHome?pHomeWin:1-pHomeWin,mlToProb(mlPrice),1.1,-longshot);

  return {away,home,margin,total,rawAway,rawHome,rawMargin,rawTotal,
    spread:{pick:spreadPick,edgePts:Math.abs(sEdge),prob:pCover,ev:evOf(pCover,-110),score:sScore,tier:tier(sScore),modelLine:-margin},
    totals:{pick:`${isOver?"Over":"Under"} ${g.total}`,edgePts:Math.abs(tEdge),prob:pT,ev:evOf(pT,-110),score:tScore,tier:tier(tScore),pOver},
    ml:{pick:!hasML?"No moneyline posted":mlHome?`${g.home} ${fmtML(g.mlHome)}`:`${g.away} ${fmtML(g.mlAway)}`,prob:mlHome?pHomeWin:1-pHomeWin,implied:mlHome?nvHome:nvAway,
        probEdge:mlHome?pHomeWin-nvHome:(1-pHomeWin)-nvAway,ev:mlEV,score:mScore,tier:tier(mScore),pHomeWin,nvHome,nvAway}};
}

// ===================== NHL (beta): Poisson goals model =====================
function parseNHL(rows,goalies,cfg){
  const t={}, gpSum=rows.reduce((s,r)=>s+r[2],0);
  const lg=rows.reduce((s,r)=>s+r[3]*r[2],0)/gpSum;                        // league goals per team-game
  const lgSh=rows.reduce((s,r)=>s+r[3]*r[2],0)/rows.reduce((s,r)=>s+r[5]*r[2],0); // goals per shot on goal
  const lgPP=rows.reduce((s,r)=>s+r[7],0)/rows.length, lgPK=rows.reduce((s,r)=>s+r[8],0)/rows.length;
  const G={}; goalies.forEach(([name,team,gp,gs,sa,sv,gsaa])=>{
    (G[team]=G[team]||[]).push({name,team,gp,gs,sa,sv,gsaa,perShot:gsaa/(sa+cfg.goaliePrior)}); });
  rows.forEach(([ab,name,gp,gf,ga,sf,sa,pp,pk])=>{
    const gl=(G[ab]||[]).sort((a,b)=>b.gs-a.gs), gsaaTeam=gl.reduce((s,x)=>s+x.gsaa,0);
    const shrink=gp/(gp+cfg.regressGP);
    const offRaw=cfg.wShots*sf*lgSh+(1-cfg.wShots)*gf;                     // shot volume and actual goals
    const gaNeutral=ga+gsaaTeam/gp;                                         // goals allowed with average goaltending
    const defRaw=cfg.wShots*sa*lgSh+(1-cfg.wShots)*gaNeutral;
    const off=lg+(offRaw-lg)*shrink, def=lg+(defRaw-lg)*shrink;
    t[ab]={team:ab, short:ab, name, gp, gf, ga, sf, sa, pp, pk, gaNeutral, gsaaTeam, goalies:gl,
      off, def, offRating:off-lg, defRating:def-lg, net:(off-lg)-(def-lg)};
  });
  const T=Object.values(t);
  [...T].sort((a,b)=>b.net-a.net).forEach((x,i)=>x.powerRank=i+1);
  [...T].sort((a,b)=>b.offRating-a.offRating).forEach((x,i)=>x.offRank=i+1);
  [...T].sort((a,b)=>a.defRating-b.defRating).forEach((x,i)=>x.defRank=i+1);
  // MoneyPuck expected goals: per-60 rates at 5-on-5, on the power play and on the penalty kill, regressed like the rest
  const X=(typeof NHL_XG!=="undefined"?NHL_XG:[]).filter(r=>t[r[0]]);
  let xg=null;
  if(X.length===rows.length){
    const S=(i)=>X.reduce((s,r)=>s+r[i],0), per60=(g,sec)=>sec>0?g/sec*3600:0;
    xg={ev:per60(S(3),S(2)), pp:per60(S(6),S(5)), sh:per60(S(9),S(8)), gp:S(1)};
    xg.evMin=S(2)/xg.gp/60; xg.ppMin=S(5)/xg.gp/60;
    X.forEach(([ab,gp,evS,evF,evA,ppS,ppF,ppA,pkS,pkF,pkA,gf,ga])=>{
      const T=t[ab], k=gp/(gp+cfg.regressGP), reg=(v,l)=>l+(v-l)*k;
      T.xg={gp, evF:reg(per60(evF,evS),xg.ev), evA:reg(per60(evA,evS),xg.ev), ppF:reg(per60(ppF,ppS),xg.pp), pkA:reg(per60(pkA,pkS),xg.pp),
        pkF:reg(per60(pkF,pkS),xg.sh), ppA:reg(per60(ppA,ppS),xg.sh),
        evMin:evS/gp/60, ppMin:ppS/gp/60, pkMin:pkS/gp/60,
        evF60:per60(evF,evS), evA60:per60(evA,evS), ppF60:per60(ppF,ppS), pkA60:per60(pkA,pkS), xgf:(evF+ppF+pkF)/gp, xga:(evA+ppA+pkA)/gp};
    });
  }
  t.__lg={lg,lgSh,lgPP,lgPK,xg};
  return t;
}
// expected regulation goals for team A against team B from MoneyPuck rates, relative to an average matchup
function nhlXGRatio(A,B,XG){
  const a=A.xg,b=B.xg; if(!a||!b||!XG) return null;
  const ev=(a.evMin+b.evMin)/2, pp=(a.ppMin+b.pkMin)/2, sh=(a.pkMin+b.ppMin)/2;
  const g=ev/60*a.evF*b.evA/XG.ev + pp/60*a.ppF*b.pkA/XG.pp + sh/60*a.pkF*b.ppA/(XG.sh||1);
  const avg=XG.evMin/60*XG.ev + XG.ppMin/60*XG.pp + XG.ppMin/60*XG.sh;
  return g/avg;
}
function nhlGoalie(team,name){
  const g=(team.goalies||[]).find(x=>x.name===name);
  if(g) return g;
  if(!name&&team.goalies&&team.goalies.length) return team.goalies[0];      // no starter listed: the team's top goalie
  return {name:name||"Unknown", team:team.team, gp:0, gs:0, sa:0, sv:null, gsaa:0, perShot:0, unknown:true};
}
let EN_SHARE=0.30;
function poisArr(l,n){const a=[Math.exp(-l)];for(let k=1;k<=n;k++)a.push(a[k-1]*l/k);return a;}
// regulation goals are Poisson; tied scores are weighted up (tieBoost) because real NHL games reach OT more often (~22%)
// than independent Poisson says (~16%). A regulation tie goes to OT/shootout, won by the home side with share lh/(la+lh).
function nhlProbs(la,lh,n,tb){
  const A=poisArr(la,n),H=poisArr(lh,n), q=lh/(la+lh), k=tb||1.35; let pHome=0,pTie=0,Z=0; const cells=[];
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const p=A[i]*H[j]*(i===j?k:1); Z+=p; cells.push([i,j,p]);}
  cells.forEach(c=>{c[2]/=Z;});
  // empty-net goals: a share of one-goal regulation results end as two-goal wins (adds a goal to the total too)
  const en=EN_SHARE; if(en>0){ const add=[]; cells.forEach(c=>{const d=c[1]-c[0]; if(Math.abs(d)===1){const m=c[2]*en; c[2]-=m; add.push(d>0?[c[0],c[1]+1,m]:[c[0]+1,c[1],m]);}}); cells.push(...add); }
  cells.forEach(c=>{ if(c[1]>c[0])pHome+=c[2]; else if(c[0]===c[1])pTie+=c[2];});
  pHome+=pTie*q;
  const over=L=>cells.reduce((s,[i,j,p])=>s+(i+j+(i===j?1:0)>L?p:0),0);
  const homeCover=line=>cells.reduce((s,[i,j,p])=>{ if(i===j) return s+p*((1+line>0?q:0)+(-1+line>0?1-q:0)); return s+(j-i+line>0?p:0); },0);
  return {pHome,pTie,q,over,homeCover};
}
// market goals: find (away, home) expected goals whose Poisson odds match the no-vig moneyline and total
function nhlMarket(pHomeNV,pOverNV,L,n){
  let lo=3,hi=10,la=3,lh=3;
  for(let it=0;it<28;it++){ const T=(lo+hi)/2;
    let a=0.2,b=0.8; for(let k=0;k<28;k++){const s=(a+b)/2; nhlProbs(T*(1-s),T*s,n).pHome<pHomeNV?a=s:b=s;}
    const s=(a+b)/2; la=T*(1-s); lh=T*s; nhlProbs(la,lh,n).over(L)<pOverNV?lo=T:hi=T; }
  return [la,lh];
}
function projectNHL(g,teams,cfg,LG){
  const A=teams[g.away],H=teams[g.home], x=g.x||{}, n=cfg.maxGoals;
  const gA=nhlGoalie(A,x.gA), gH=nhlGoalie(H,x.gH);
  const shotsOnH=(A.sf+H.sa)/2, shotsOnA=(H.sf+A.sa)/2;                  // shots each goalie should face
  const hfa=g.hfa??cfg.hfa;
  // blend MoneyPuck expected goals (wXG) with the shots-and-goals ratings; level = league regulation goals per team
  const gRatA=(A.off/LG.lg)*(H.def/LG.lg), gRatH=(H.off/LG.lg)*(A.def/LG.lg);
  const xA=nhlXGRatio(A,H,LG.xg), xH=nhlXGRatio(H,A,LG.xg), wx=xA!=null&&xH!=null?cfg.wXG:0;
  const lvl=LG.lg-cfg.otGoals, ratA=wx*(xA||0)+(1-wx)*gRatA, ratH=wx*(xH||0)+(1-wx)*gRatH;
  const rawAway=Math.max(0.8,lvl*ratA-gH.perShot*shotsOnH-hfa/2);
  const rawHome=Math.max(0.8,lvl*ratH-gA.perShot*shotsOnA+hfa/2);
  const nv=(a,b)=>{const ia=mlToProb(a),ib=mlToProb(b);return [ia/(ia+ib),ib/(ia+ib)];};
  const [nvAway,nvHome]=nv(g.mlAway,g.mlHome), [nvOver]=nv(x.over??-110,x.under??-110);
  const [mA,mH]=nhlMarket(nvHome,nvOver,g.total,n);
  const w=cfg.wModel, away=w*rawAway+(1-w)*mA, home=w*rawHome+(1-w)*mH;
  const P=nhlProbs(away,home,n), R=nhlProbs(rawAway,rawHome,n);
  const longshot=pr=>pr>250?(pr-250)/150:0;
  // puck line
  const plH=x.plHome??-110, plA=x.plAway??-110, lineH=g.spread, lineA=-g.spread;
  const pcH=P.homeCover(lineH), pcA=1-pcH, evPH=evOf(pcH,plH), evPA=evOf(pcA,plA), plHome=evPH>=evPA;
  const plPrice=plHome?plH:plA, pPL=plHome?pcH:pcA;
  const sScore=edgeScore(pPL,mlToProb(plPrice),1.1,-longshot(plPrice));
  // total
  const pOver=P.over(g.total), oP=x.over??-110, uP=x.under??-110, evO=evOf(pOver,oP), evU=evOf(1-pOver,uP), isOver=evO>=evU;
  const tPrice=isOver?oP:uP, pT=isOver?pOver:1-pOver, tScore=edgeScore(pT,mlToProb(tPrice),1.2,0);
  // moneyline
  const pHomeWin=P.pHome, evH=evOf(pHomeWin,g.mlHome), evA=evOf(1-pHomeWin,g.mlAway), mlHome=evH>=evA, mlPrice=mlHome?g.mlHome:g.mlAway;
  const mScore=edgeScore(mlHome?pHomeWin:1-pHomeWin,mlToProb(mlPrice),1.1,-longshot(mlPrice));
  const total=away+home, margin=home-away;
  return {away,home,margin,total,rawAway,rawHome,rawMargin:rawHome-rawAway,rawTotal:rawAway+rawHome,mktAway:mA,mktHome:mH,xgUsed:wx>0,goalies:{away:gA,home:gH},
    spread:{pick:plHome?`${g.home} ${fmtLine(lineH)} ${fmtML(plH)}`:`${g.away} ${fmtLine(lineA)} ${fmtML(plA)}`,side:plHome?"home":"away",line:plHome?lineH:lineA,price:plPrice,
      edgePts:Math.abs(margin-(mH-mA)),prob:pPL,ev:Math.max(evPH,evPA),score:sScore,tier:tier(sScore),modelLine:-margin,pHomeCover:pcH,implied:mlToProb(plPrice)},
    totals:{pick:`${isOver?"Over":"Under"} ${g.total}`,side:isOver?"over":"under",price:tPrice,edgePts:Math.abs(total-(mA+mH)),prob:pT,ev:Math.max(evO,evU),score:tScore,tier:tier(tScore),pOver,rawPOver:R.over(g.total),implied:mlToProb(tPrice)},
    ml:{pick:mlHome?`${g.home} ${fmtML(g.mlHome)}`:`${g.away} ${fmtML(g.mlAway)}`,prob:mlHome?pHomeWin:1-pHomeWin,implied:mlHome?nvHome:nvAway,
      probEdge:mlHome?pHomeWin-nvHome:(1-pHomeWin)-nvAway,ev:Math.max(evH,evA),score:mScore,tier:tier(mScore),pHomeWin,nvHome,nvAway,pTie:P.pTie}};
}

function buildLeague(key){
  const L=LEAGUES[key];
  if(key==="nhl"){
    const teams=parseNHL(NHL_TEAMS,NHL_GOALIES,L.cfg), LG=teams.__lg; delete teams.__lg; L.cfg.lg=LG;
    const missing=[];
    const games=NHL_GAMES.map((r,i)=>toGame(r,i,key)).filter(g=>{const ok=teams[g.away]&&teams[g.home]; if(!ok)missing.push(g.away+" @ "+g.home); return ok;});
    const rows=games.map(g=>{const p=projectNHL(g,teams,L.cfg,LG);return {g,p,best:Math.max(p.spread.score,p.totals.score,p.ml.score)};});
    return {L,teams,rows,missing,teamCount:Object.keys(teams).length};
  }
  const hoops=key==="nba"||key==="cbb";
  const teams=key==="nfl"?parseNFL(NFL_CSV):key==="nba"?parseNBA(nbaRowsAdj(NBA_ROWS)):key==="cbb"?parseCBB(CBB_ROWS):parseCFB(CFB_ROWS);
  const LG=teams.__lg; delete teams.__lg;
  if(!hoops) buildRatings(teams,L.cfg);
  const src=key==="nfl"?NFL_GAMES:key==="nba"?NBA_GAMES:key==="cbb"?CBB_GAMES:CFB_GAMES;
  const missing=[];
  const games=src.map((r,i)=>toGame(r,i,key)).filter(g=>{const ok=teams[g.away]&&teams[g.home]; if(!ok)missing.push(g.away+" @ "+g.home); return ok;});
  if(L.cfg.calibrateTotals){ // match the model's average scoring level to the market's for this slate
    const ptsPer=L.cfg.plays*L.cfg.regress;
    const dev=mean(games.map(g=>(teams[g.away].offRating+teams[g.home].defRating+teams[g.home].offRating+teams[g.away].defRating)*ptsPer));
    L.cfg.basePts=(mean(games.map(g=>g.total))-dev)/2;
  }
  if(hoops){ // possessions from both teams' pace; base points at league-average efficiency, then calibrated to the slate's market totals
    games.forEach(g=>{const A=teams[g.away],H=teams[g.home]; g.poss=key==="cbb"?A.pace*H.pace/LG.lgP:(A.paceAdj+H.paceAdj)/2; g.basePts=LG.lgO/100*g.poss;});
    const raw=g=>{const A=teams[g.away],H=teams[g.home];return 2*g.basePts+(A.offRating+H.defRating+H.offRating+A.defRating)*g.poss*L.cfg.regress;};
    if(games.length){const shift=mean(games.map(g=>g.total))-mean(games.map(raw)); games.forEach(g=>g.basePts+=shift/2); L.cfg.calShift=shift;}
    L.cfg.lg=LG;
  }
  const rows=games.map(g=>{const p=project(g,teams,L.cfg);return {g,p,best:Math.max(p.spread.score,p.totals.score,p.ml.score)};});
  return {L,teams,rows,missing,teamCount:Object.keys(teams).length};
}
