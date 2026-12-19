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
  ["2026-12-19", "18:00", "POR", "CHA", 4.5, 211.5, -179, 150, ""],
  ["2026-12-19", "19:00", "ORL", "ATL", -4.5, 216.5, 154, -184, "Prime Video"],
  ["2026-12-19", "20:00", "CHI", "DAL", -6.5, 227.5, 190, -229, "KFAA"],
  ["2026-12-19", "21:00", "LAL", "DEN", -5.5, 233.5, 169, -203, ""],
];
const NBA_VENUES={NYK:"Madison Square Garden",MIN:"Target Center",CHI:"United Center",DEN:"Ball Arena",PHX:"Mortgage Matchup Center",ATL:"State Farm Arena",DAL:"American Airlines Center",CLE:"Rocket Arena",MIL:"Fiserv Forum",BOS:"TD Garden",CHA:"Spectrum Center",IND:"Gainbridge Fieldhouse",UTA:"Delta Center",GSW:"Chase Center",SAC:"Golden 1 Center",PHI:"Xfinity Mobile Arena",OKC:"Paycom Center",DET:"Little Caesars Arena",NYK:"Madison Square Garden",SAS:"Frost Bank Center",ORL:"Kia Center",WAS:"Capital One Arena",BKN:"Barclays Center",MIA:"Kaseya Center",TOR:"Scotiabank Arena",MEM:"FedExForum",NOP:"Smoothie King Center",HOU:"Toyota Center",LAL:"Crypto.com Arena",POR:"Moda Center",LAC:"Intuit Dome"};

// CBB: KenPom ratings (pasted from kenpom.com, Nov 5). [team, conf, W-L, AdjO, AdjD, AdjT, AdjEM]
const CBB_ROWS = /*CBBROWS*/;
// tip times ET. [date, time, away, home, homeSpread, total, mlAway, mlHome, tv, extra]; null moneyline = not posted
const CBB_GAMES = [
  ["2026-12-19", "12:00", "Seton Hall", "Georgetown", -2.5, 142.5, 128, -155, "truTV"],
  ["2026-12-19", "12:00", "Kansas", "Ohio State", 6.5, 160.5, -265, 215, "CBS", {"venue": "Madison Square Garden, New York", "hfa": 0, "note": "CBS Sports Classic — neutral site"}],
  ["2026-12-19", "12:00", "Syracuse", "Providence", -4.5, 142.5, 169, -206, "FOX", {"venue": "TD Garden, Boston", "hfa": 0, "note": "TD Garden event — neutral site"}],
  ["2026-12-19", "12:00", "Chicago State", "South Dakota", -8.5, 141.5, 306, -387, ""],
  ["2026-12-19", "13:00", "Rhode Island", "Northeastern", 3.5, 147.5, -165, 136, ""],
  ["2026-12-19", "13:00", "South Carolina", "Maryland", -4.5, 139.5, 178, -218, "FS1"],
  ["2026-12-19", "13:00", "Monmouth", "Penn", -7.5, 150.5, 311, -394, ""],
  ["2026-12-19", "13:00", "Murray State", "Indiana State", 16.5, 154.5, -1800, 1120, ""],
  ["2026-12-19", "13:00", "Ball State", "Miami (OH)", -12.5, 152.5, 610, -850, ""],
  ["2026-12-19", "13:30", "Eastern Michigan", "Louisville", -23.5, 139.5, 2300, -5800, ""],
  ["2026-12-19", "14:00", "Wright State", "Temple", -1.5, 151.5, -106, -114, ""],
  ["2026-12-19", "14:00", "Tarleton State", "Florida Gulf Coast", -3.5, 147.5, 142, -172, ""],
  ["2026-12-19", "14:00", "Presbyterian", "Navy", 4.5, 133.5, -206, 169, ""],
  ["2026-12-19", "14:00", "Kennesaw State", "South Florida", -9.5, 163.5, 375, -483, ""],
  ["2026-12-19", "14:00", "Abilene Christian", "Stetson", 1.5, 150.5, -129, 107, ""],
  ["2026-12-19", "14:00", "West Florida", "West Georgia", -4.5, 148.5, 172, -210, ""],
  ["2026-12-19", "14:00", "Mercer", "Chattanooga", -3.5, 158.5, 149, -181, ""],
  ["2026-12-19", "14:00", "Buffalo", "Ohio", -5.5, 154.5, 195, -240, ""],
  ["2026-12-19", "14:00", "Radford", "UNC Wilmington", -10.5, 144.5, 442, -581, ""],
  ["2026-12-19", "14:30", "North Carolina", "Kentucky", -1.5, 150.5, 100, -121, "CBS", {"venue": "Madison Square Garden, New York", "hfa": 0, "note": "CBS Sports Classic — neutral site"}],
  ["2026-12-19", "15:00", "Rice", "Denver", 1.5, 148.5, -116, -104, ""],
  ["2026-12-19", "15:00", "VCU", "Mississippi State", 1.5, 146.5, -117, -103, "SECN+"],
  ["2026-12-19", "15:00", "Bellarmine", "Austin Peay", -5.5, 141.5, 208, -256, ""],
  ["2026-12-19", "15:00", "James Madison", "Southern Miss", 3.5, 150.5, -168, 138, ""],
  ["2026-12-19", "15:00", "Butler", "Georgia Tech", 7.5, 163.5, -372, 295, "FS1", {"venue": "Gainbridge Fieldhouse, Indianapolis", "hfa": 0, "note": "Indianapolis doubleheader — neutral site"}],
  ["2026-12-19", "15:30", "Towson", "George Mason", -5.5, 130.5, 181, -221, "", {"venue": "CFG Bank Arena, Baltimore", "hfa": 0, "note": "Baltimore doubleheader — neutral site"}],
  ["2026-12-19", "15:30", "SMU", "UNLV", 7.5, 155.5, -296, 239, "CW", {"venue": "Mortgage Matchup Center, Phoenix", "hfa": 0, "note": "Phoenix event — neutral site"}],
  ["2026-12-19", "15:45", "West Virginia", "Wake Forest", 6.5, 141.5, -290, 234, "ESPN2", {"venue": "First Horizon Coliseum, Greensboro", "hfa": 0, "note": "Greensboro event — neutral site"}],
  ["2026-12-19", "16:00", "Albany", "Drexel", -9.5, 138.5, 323, -410, ""],
  ["2026-12-19", "16:00", "Wisconsin", "Auburn", -6.5, 145.5, 232, -287, "ESPN", {"venue": "Bridgestone Arena, Nashville", "hfa": 0, "note": "Nashville event — neutral site"}],
  ["2026-12-19", "16:00", "Marshall", "Louisiana", 2.5, 134.5, -159, 131, ""],
  ["2026-12-19", "16:00", "App State", "Louisiana Tech", -3.5, 130.5, 138, -168, ""],
  ["2026-12-19", "16:00", "Western Carolina", "Furman", -6.5, 149.5, 224, -277, ""],
  ["2026-12-19", "16:00", "UNC Greensboro", "East Tennessee State", -9.5, 142.5, 349, -447, ""],
  ["2026-12-19", "16:30", "McNeese", "Northwestern State", 8.5, 135.5, -375, 297, ""],
  ["2026-12-19", "16:30", "Lamar", "Texas A&M Corpus Chris", -1.5, 158.5, 102, -123, ""],
  ["2026-12-19", "16:30", "LSU New Orleans", "Houston Christian", -7.5, 151.5, 263, -328, ""],
  ["2026-12-19", "16:30", "Morehead State", "UNC Asheville", -5.5, 144.5, 187, -229, ""],
  ["2026-12-19", "16:30", "Virginia Tech", "UCF", 1.5, 154.5, -133, 110, ""],
  ["2026-12-19", "16:30", "Sacramento State", "Fresno State", -5.5, 154.5, 216, -267, ""],
  ["2026-12-19", "16:30", "Old Dominion", "South Alabama", 1.5, 131.5, -124, 102, ""],
  ["2026-12-19", "16:30", "Coastal Carolina", "Troy", -1.5, 137.5, 107, -129, ""],
  ["2026-12-19", "17:00", "Nicholls", "Incarnate Word", -4.5, 139.5, 166, -202, ""],
  ["2026-12-19", "17:00", "Gonzaga", "Michigan State", -1.5, 148.5, -105, -115, "", {"venue": "Acrisure Arena, Palm Desert", "hfa": 0, "note": "Palm Desert event — neutral site"}],
  ["2026-12-19", "17:00", "Southeast Missouri", "Lipscomb", -4.5, 156.5, 179, -219, ""],
  ["2026-12-19", "17:00", "Wofford", "Samford", -4.5, 157.5, 165, -202, ""],
  ["2026-12-19", "17:30", "Stephen F. Austin", "UT Rio Grande Valley", 2.5, 141.5, -155, 128, ""],
  ["2026-12-19", "17:30", "Colorado", "Purdue", -7.5, 140.5, 235, -291, "FS1", {"venue": "Gainbridge Fieldhouse, Indianapolis", "hfa": 0, "note": "Indianapolis doubleheader — neutral site"}],
  ["2026-12-19", "18:00", "Southeastern Louisiana", "East Texas A&M", -1.5, 140.5, 106, -128, ""],
  ["2026-12-19", "18:00", "San Francisco", "George Washington", -6.5, 140.5, 234, -290, "CBSSN", {"venue": "Fifth Third Arena, Cincinnati", "hfa": 0, "note": "Cincinnati doubleheader — neutral site"}],
  ["2026-12-19", "18:00", "Dayton", "Liberty", -1.5, 140.5, -108, -111, ""],
  ["2026-12-19", "18:30", "Xavier", "Marquette", -6.5, 148.5, 226, -280, ""],
  ["2026-12-19", "18:30", "Arkansas", "Arizona", -6.5, 158.5, 245, -305, "ESPN", {"venue": "Mortgage Matchup Center, Phoenix", "hfa": 0, "note": "Phoenix event — neutral site"}],
  ["2026-12-19", "19:00", "Sam Houston", "Utah", -4.5, 149.5, 179, -218, ""],
  ["2026-12-19", "19:00", "NC State", "Ole Miss", -5.5, 144.5, 219, -270, "ESPNU", {"venue": "Mississippi Coliseum, Jackson", "hfa": 0, "note": "Jackson event — neutral site"}],
  ["2026-12-19", "19:30", "Washington State", "Seattle", -4.5, 142.5, 169, -206, ""],
  ["2026-12-19", "20:00", "Villanova", "Creighton", -5.5, 149.5, 206, -253, "FOX"],
  ["2026-12-19", "20:00", "Central Arkansas", "Oral Roberts", 1.5, 151.5, -133, 110, ""],
  ["2026-12-19", "20:00", "Wyoming", "Portland", 10.5, 149.5, -535, 411, ""],
  ["2026-12-19", "20:30", "Utah State", "Tulsa", 12.5, 153.5, -800, 583, "CBSSN", {"venue": "Fifth Third Arena, Cincinnati", "hfa": 0, "note": "Cincinnati doubleheader — neutral site"}],
  ["2026-12-19", "20:30", "DePaul", "St. John's", -11.5, 145.5, 516, -700, ""],
  ["2026-12-19", "21:00", "Clemson", "Cincinnati", -7.5, 139.5, 276, -346, "ESPNU"],
  ["2026-12-19", "21:00", "Cal State Bakersfield", "Loyola Marymount", -7.5, 148.5, 249, -310, ""],
  ["2026-12-19", "22:00", "BYU", "San Diego State", 5.5, 157.5, -246, 201, "USA", {"venue": "Acrisure Arena, Palm Desert", "hfa": 0, "note": "Palm Desert event — neutral site"}],
  ["2026-12-19", "22:00", "Baylor", "Washington", 7.5, 148.5, -351, 279, "FS1"],
];

// NHL (beta): team stats per game (Kalshi team stats page) and goalie stats (hockey-reference).
// [abbr, nickname, gp, goalsFor/gp, goalsAgainst/gp, shotsFor/gp, shotsAgainst/gp, PP%, PK%]
const NHL_TEAMS = [
  ["CAR", "Hurricanes", 35, 4.06, 2.06, 33.9, 22.9, 24.6, 84.0],
  ["NJ", "Devils", 35, 4.03, 2.8, 31.5, 25.8, 21.3, 73.5],
  ["COL", "Avalanche", 35, 3.77, 2.77, 31.4, 26.9, 23.7, 83.7],
  ["ANA", "Ducks", 37, 3.65, 3.7, 26.6, 25.5, 33.3, 74.2],
  ["WSH", "Capitals", 32, 3.63, 3.34, 28.7, 25.6, 25.3, 78.8],
  ["EDM", "Oilers", 37, 3.59, 2.65, 25.4, 26.5, 29.2, 79.1],
  ["MIN", "Wild", 37, 3.49, 2.49, 28.8, 25.1, 23.9, 75.8],
  ["BOS", "Bruins", 34, 3.44, 3.09, 27.2, 28.4, 22.4, 80.3],
  ["VGK", "Golden Knights", 35, 3.43, 2.91, 29.1, 25.5, 29.3, 80.9],
  ["SEA", "Kraken", 34, 3.35, 3.62, 24.5, 30.9, 20.0, 71.1],
  ["FLA", "Panthers", 35, 3.26, 2.86, 28.7, 26.0, 22.6, 83.6],
  ["NSH", "Predators", 35, 3.23, 2.91, 27.3, 28.7, 24.8, 89.8],
  ["STL", "Blues", 36, 3.22, 3.25, 26.0, 30.1, 20.7, 77.1],
  ["UTA", "Mammoth", 37, 3.22, 3.24, 28.7, 25.8, 27.1, 75.4],
  ["BUF", "Sabres", 35, 3.2, 3.26, 27.1, 27.5, 14.5, 75.0],
  ["TB", "Lightning", 34, 3.18, 2.97, 28.7, 24.4, 18.4, 78.7],
  ["OTT", "Senators", 37, 3.11, 2.76, 25.5, 26.1, 11.2, 80.7],
  ["PIT", "Penguins", 36, 3.03, 3.39, 27.7, 28.0, 17.3, 79.1],
  ["WPG", "Jets", 36, 3.03, 3.11, 26.9, 29.1, 21.6, 76.8],
  ["DAL", "Stars", 33, 3.0, 2.61, 26.3, 23.9, 24.1, 86.9],
  ["TOR", "Maple Leafs", 36, 2.89, 3.25, 26.6, 29.3, 24.7, 80.7],
  ["LA", "Kings", 32, 2.88, 3.22, 28.1, 27.9, 22.2, 73.0],
  ["MTL", "Canadiens", 36, 2.83, 3.0, 27.4, 26.7, 17.1, 79.4],
  ["NYI", "Islanders", 34, 2.82, 2.82, 27.0, 29.4, 14.6, 82.7],
  ["SJ", "Sharks", 38, 2.79, 3.76, 27.8, 30.3, 22.9, 69.2],
  ["NYR", "Rangers", 36, 2.78, 3.14, 25.9, 27.8, 22.6, 82.6],
  ["PHI", "Flyers", 37, 2.7, 3.16, 25.0, 27.4, 18.6, 77.4],
  ["VAN", "Canucks", 37, 2.57, 4.38, 22.9, 29.9, 20.0, 57.7],
  ["CBJ", "Blue Jackets", 33, 2.55, 3.18, 26.6, 28.5, 17.7, 77.0],
  ["DET", "Red Wings", 35, 2.54, 3.09, 28.3, 25.0, 20.7, 72.7],
  ["CGY", "Flames", 36, 2.53, 3.58, 27.9, 30.3, 19.1, 81.7],
  ["CHI", "Blackhawks", 35, 2.51, 3.77, 22.7, 30.1, 21.6, 81.7],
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
  ["Jesper Wallstedt", "MIN", 30, 29, 757, 0.91, 14.3],
  ["Juuse Saros", "NSH", 27, 26, 758, 0.908, 12.4],
  ["Yaroslav Askarov", "SJ", 26, 25, 732, 0.887, -3.4],
  ["Joel Hofer", "STL", 26, 26, 765, 0.918, 20.2],
  ["Spencer Knight", "CHI", 26, 26, 741, 0.884, -5.4],
  ["Jake Oettinger", "DAL", 26, 25, 588, 0.908, 9.9],
  ["Leevi Merilainen", "VAN", 25, 23, 695, 0.876, -10.4],
  ["Ilya Sorokin", "NYI", 25, 24, 713, 0.919, 19.5],
  ["Jeremy Swayman", "BOS", 25, 25, 672, 0.885, -3.9],
  ["Logan Thompson", "WSH", 25, 25, 608, 0.89, -0.9],
  ["Andrei Vasilevskiy", "TB", 25, 25, 581, 0.897, 3.2],
  ["Karel Vejmelka", "UTA", 25, 24, 610, 0.889, -2.7],
  ["Stuart Skinner", "WPG", 23, 23, 624, 0.891, -0.2],
  ["Dylan Garand", "NYR", 22, 19, 535, 0.903, 5.2],
  ["Devon Levi", "EDM", 22, 22, 568, 0.905, 6.8],
  ["Linus Ullmark", "OTT", 22, 22, 526, 0.928, 19.2],
  ["Joseph Woll", "PHI", 22, 22, 617, 0.896, 3.1],
  ["Jacob Fowler", "MTL", 21, 21, 579, 0.907, 8.9],
  ["Pyotr Kochetkov", "CAR", 21, 21, 437, 0.913, 9.5],
  ["Darcy Kuemper", "LA", 21, 21, 562, 0.888, -1.9],
  ["Jacob Markstrom", "FLA", 21, 21, 535, 0.903, 6.2],
  ["Arturs Silovs", "PIT", 21, 21, 551, 0.88, -6.1],
  ["Dustin Wolf", "CGY", 21, 19, 591, 0.88, -6.7],
  ["Mackenzie Blackwood", "COL", 20, 19, 512, 0.906, 7.7],
  ["Ukko-Pekka Luukkonen", "BUF", 20, 19, 518, 0.886, -2.7],
  ["Joey Daccord", "SEA", 19, 16, 468, 0.874, -8.1],
  ["John Gibson", "DET", 19, 18, 410, 0.856, -14.4],
  ["Carter Hart", "VGK", 19, 19, 475, 0.884, -3.4],
  ["Connor Hellebuyck", "NJ", 19, 19, 469, 0.913, 10.0],
  ["Cam Talbot", "CBJ", 19, 17, 488, 0.898, 3.1],
  ["Sergei Bobrovsky", "TOR", 18, 18, 523, 0.881, -6.1],
  ["Lukas Dostal", "ANA", 18, 17, 419, 0.847, -18.4],
  ["Philipp Grubauer", "SEA", 18, 15, 471, 0.898, 3.2],
  ["Adin Hill", "VGK", 18, 17, 443, 0.898, 3.2],
  ["Anthony Stolarz", "TOR", 18, 18, 527, 0.909, 9.3],
  ["Jet Greaves", "CBJ", 17, 16, 446, 0.89, -0.5],
  ["Devin Cooley", "CGY", 16, 16, 459, 0.898, 2.9],
  ["Daniil Tarasov", "DET", 16, 14, 367, 0.894, 0.9],
  ["Jakub Dobes", "MTL", 15, 15, 377, 0.873, -7.0],
  ["Ville Husso", "ANA", 15, 12, 319, 0.868, -7.3],
  ["Kevin Lankinen", "VAN", 15, 12, 350, 0.837, -19.9],
  ["Sergei Murashov", "PIT", 15, 15, 447, 0.897, 2.6],
  ["Daniel Vladar", "PHI", 15, 15, 391, 0.88, -5.5],
  ["Nico Daws", "NJ", 4, 4, 86, 0.872, -1.7],
  ["Nico Daws", "WPG", 11, 9, 296, 0.916, 7.2],
  ["Brandon Bussi", "CAR", 14, 14, 364, 0.909, 6.6],
  ["Sebastian Cossa", "UTA", 14, 13, 338, 0.87, -7.3],
  ["Samuel Ersson", "OTT", 14, 11, 327, 0.881, -3.4],
  ["Alex Nedeljkovic", "SJ", 14, 13, 409, 0.878, -5.5],
  ["Akira Schmid", "FLA", 14, 13, 348, 0.885, -2.2],
  ["Jake Allen", "NJ", 13, 12, 346, 0.876, -5.4],
  ["Colten Ellis", "BUF", 13, 12, 307, 0.876, -4.6],
  ["Anton Forsberg", "LA", 13, 11, 320, 0.906, 4.8],
  ["Tristan Jarry", "EDM", 13, 13, 358, 0.911, 5.9],
  ["Semyon Varlamov", "NYI", 12, 11, 319, 0.897, 1.7],
  ["Scott Wedgewood", "COL", 12, 12, 320, 0.891, -0.2],
  ["Jordan Binnington", "STL", 11, 10, 315, 0.848, -14.8],
  ["Michael DiPietro", "BOS", 11, 9, 287, 0.923, 9.2],
  ["Joonas Korpisalo", "NYR", 11, 11, 320, 0.888, -1.2],
  ["Justus Annunen", "NSH", 10, 8, 228, 0.868, -5.2],
  ["Dennis Hildeby", "TB", 10, 9, 239, 0.87, -5.0],
  ["Casey DeSmith", "DAL", 9, 8, 194, 0.871, -3.9],
  ["Laurent Brossoit", "ANA", 8, 8, 200, 0.87, -4.3],
  ["Charlie Lindgren", "WSH", 8, 6, 185, 0.849, -7.9],
  ["Drew Commesso", "CHI", 7, 5, 168, 0.917, 4.3],
  ["Clay Stevenson", "WPG", 5, 4, 123, 0.87, -2.6],
  ["Clay Stevenson", "WSH", 1, 1, 16, 0.938, 0.7],
  ["Filip Gustavsson", "MIN", 5, 5, 96, 0.875, -1.6],
  ["Alex Lyon", "BUF", 5, 4, 136, 0.897, 0.8],
  ["Michal Postava", "DET", 5, 3, 93, 0.946, 5.1],
  ["Igor Shesterkin", "NYR", 5, 5, 109, 0.927, 3.9],
  ["Arvid Soderblom", "CHI", 5, 4, 133, 0.842, -6.5],
  ["Jonas Johansson", "OTT", 4, 4, 105, 0.848, -4.6],
  ["Niklas Kokko", "SEA", 4, 3, 106, 0.887, -0.5],
  ["Ilya Nabokov", "COL", 4, 4, 106, 0.906, 1.5],
  ["Calvin Pickard", "MIN", 3, 3, 76, 0.855, -2.7],
  ["Nikita Tolopilo", "VAN", 2, 2, 48, 0.875, -0.8],
  ["Matt Tomkins", "EDM", 2, 2, 50, 0.88, -0.6],
  ["Cooper Black", "FLA", 1, 1, 21, 0.857, -0.7],
  ["Spencer Martin", "NYR", 1, 0, 18, 0.833, -1.0],
  ["Matt Murray", "NSH", 1, 1, 20, 0.9, 0.2],
  ["James Reimer", "NYR", 1, 1, 8, 0.625, -2.1],
  ["Arsenii Sergeev", "CGY", 1, 1, 34, 0.853, -1.3],
];
// puck drop ET. [date, time, away, home, homePuckLine(-1.5/+1.5), total, mlAway, mlHome, tv, extra]
// extra: plAway/plHome puck line prices, over/under prices, gA/gH starting goalies, gsA/gsH status (Confirmed/Likely/Unconfirmed)
const NHL_GAMES = [
  ["2026-12-19", "12:00", "BOS", "NJ", -1.5, 6.5, 154, -185, "", {"plAway": -155, "plHome": 130, "over": -122, "under": 102, "gA": "Michael DiPietro", "gH": "Connor Hellebuyck", "gsA": "Confirmed", "gsH": "Unconfirmed"}],
  ["2026-12-19", "13:00", "CGY", "FLA", -1.5, 6.5, 215, -265, "", {"plAway": -120, "plHome": 100, "over": 114, "under": -135, "gA": "Devin Cooley", "gH": "Jacob Markstrom", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-19", "15:30", "UTA", "EDM", -1.5, 6.5, 100, -120, "", {"plAway": -245, "plHome": 200, "over": 105, "under": -125, "gA": "Karel Vejmelka", "gH": "Tristan Jarry", "gsA": "Unconfirmed", "gsH": "Confirmed"}],
  ["2026-12-19", "19:00", "TB", "TOR", 1.5, 6.5, -148, 124, "", {"plAway": 180, "plHome": -218, "over": 110, "under": -130, "gA": "Andrei Vasilevskiy", "gH": "Anthony Stolarz", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-19", "19:00", "STL", "WSH", -1.5, 6.5, 145, -175, "", {"plAway": -175, "plHome": 145, "over": -105, "under": -115, "gA": "Joel Hofer", "gH": "Logan Thompson", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-19", "19:00", "LA", "CBJ", -1.5, 5.5, -105, -115, "", {"plAway": -278, "plHome": 225, "over": -125, "under": 105, "gA": "Anton Forsberg", "gH": "Cam Talbot", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-19", "19:00", "MTL", "MIN", -1.5, 5.5, 130, -155, "", {"plAway": -205, "plHome": 170, "over": -130, "under": 110, "gA": "Jacob Fowler", "gH": "Jesper Wallstedt", "gsA": "Unconfirmed", "gsH": "Confirmed"}],
  ["2026-12-19", "19:00", "DAL", "WPG", 1.5, 5.5, -142, 120, "", {"plAway": 180, "plHome": -218, "over": -118, "under": -102, "gA": "Jake Oettinger", "gH": "Stuart Skinner", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-19", "22:00", "SJ", "VAN", 1.5, 6.5, -162, 136, "", {"plAway": 142, "plHome": -170, "over": -135, "under": 114, "gA": "Yaroslav Askarov", "gH": "Leevi Merilainen", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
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
  nba: { key:"nba", label:"NBA", weekLabel:"Sat Dec 19", dataDate:"2026-12-15", linesAt:"2026-12-19T16:41Z",
    cfg:{basePts:115, plays:100, regress:0.85, sdMargin:12.5, sdTotal:18.0, wModel:0.40, hfa:2.0, keys:[], anchorTotals:false, wTotal:0.25},
    footer:"Lines from DraftKings via ESPN, Dec 19. Finished games drop off once they end.",
  },
  nhl: { key:"nhl", label:"NHL", beta:true, weekLabel:"Sat Dec 19", dataDate:"2026-12-19", xgDate:"2026-11-23", linesAt:"2026-12-19T16:41Z",
    cfg:{regressGP:8, wShots:0.5, hfa:0.20, wModel:0.65, goaliePrior:600, maxGoals:12, tieBoost:1.35, wXG:0.75, otGoals:0.08},
    footer:"Beta. Lines from DraftKings via ESPN, Dec 19. Starting goalies from Daily Faceoff. Finished games drop off once they end.",
  },
  cbb: { key:"cbb", label:"CBB", weekLabel:"Sat Dec 19", dataDate:"2026-12-17", linesAt:"2026-12-19T16:41Z",
    cfg:{basePts:70, plays:68, regress:1.0, sdMargin:10.5, sdGrow:0.12, sdTotal:12.0, wModel:0.35, bigStart:20, bigK:0.027, wTotal:0.33, hfa:3.2, keys:[]},
    footer:"Lines from DraftKings via ESPN, Dec 19. Games without a posted line are left off. Finished games drop off once they end.",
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
