// ===================== DATA (swap weekly) =====================
const NFL_CSV = `/*NFLCSV*/`;
const CFB_ROWS = /*CFBROWS*/; // [team, conf, offPPA, defPPA, offSR, defSR, offPassPPA, defPassPPA, offPlays]

// Game rows: [dateYYYY-MM-DD, timeET "HH:MM", away, home, homeSpread, total, mlAway, mlHome, tv, extra]
// homeSpread: home team's line (negative = home favored).
const NFL_GAMES = [
  ["2026-12-31", "20:15", "BAL", "CIN", -8.5, 51.5, 360, -465, "Prime"],
  ["2027-01-02", "16:30", "WAS", "JAX", -7, 45.5, 248, -304, ""],
  ["2027-01-02", "20:00", "KC", "LAC", 7, 43.5, -337, 271, ""],
  ["2027-01-03", "13:00", "LA", "TB", 3.5, 40.5, -189, 159, ""],
  ["2027-01-03", "13:00", "BUF", "MIA", 17.5, 43.5, -1580, 900, ""],
  ["2027-01-03", "13:00", "IND", "CLE", -4.5, 40.5, 189, -227, ""],
  ["2027-01-03", "13:00", "MIN", "NYJ", 4.5, 37.5, -210, 175, ""],
  ["2027-01-03", "13:00", "NO", "ATL", 3, 44.5, -159, 134, ""],
  ["2027-01-03", "13:00", "NYG", "DAL", -3, 53.5, 135, -160, "Fox"],
  ["2027-01-03", "13:00", "PIT", "TEN", 1.5, 37.5, -124, 105, ""],
  ["2027-01-03", "13:00", "SEA", "CAR", 3, 45.5, -172, 145, ""],
  ["2027-01-03", "16:05", "LV", "ARI", 5.5, 46.5, -272, 223, ""],
  ["2027-01-03", "16:25", "DET", "CHI", -4.5, 50.5, 168, -201, ""],
  ["2027-01-03", "16:25", "PHI", "SF", -17.5, 41.5, 900, -1580, ""],
  ["2027-01-03", "20:20", "DEN", "NE", 3, 38.5, -153, 129, "NBC"],
  ["2027-01-04", "20:15", "HOU", "GB", -3.5, 42.5, 151, -180, "ESPN"],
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
  ["2026-12-23", "14:00", "Louisiana", "Jacksonville State", 3.5, 48.5, -175, 145, "", {"hfa": 0, "note": "New Orleans Bowl — neutral site"}],
  ["2026-12-23", "17:30", "UTSA", "Air Force", -10, 53.5, 285, -360, "", {"hfa": 0, "note": "Armed Forces Bowl (Fort Worth) — neutral site"}],
  ["2026-12-23", "19:30", "Stanford", "Oregon State", -1.5, 64.5, -102, -118, "", {"hfa": 0, "note": "Poinsettia Bowl — neutral site"}],
  ["2026-12-23", "21:00", "Liberty", "New Mexico", 3.5, 45.5, -170, 142, "", {"hfa": 0, "note": "Frisco Bowl — neutral site"}],
  ["2026-12-24", "14:30", "Wyoming", "Tulane", 1.5, 46.5, -122, 102, "", {"hfa": 0, "note": "New Mexico Bowl — neutral site"}],
  ["2026-12-24", "19:00", "San Diego State", "UNLV", -2.5, 50.5, 124, -148, "", {"hfa": 0, "note": "Hawai'i Bowl — neutral site"}],
  ["2026-12-26", "12:00", "Virginia", "Northwestern", -2.5, 42.5, 114, -135, "", {"hfa": 0, "note": "Pinstripe Bowl — neutral site"}],
  ["2026-12-26", "14:00", "James Madison", "Pittsburgh", 4.5, 51.5, -198, 164, "", {"hfa": 0, "note": "Fenway Bowl — neutral site"}],
  ["2026-12-26", "15:30", "Illinois", "North Carolina", -6.5, 47.5, 195, -238, "", {"hfa": 0, "note": "Duke's Mayo Bowl (Charlotte) — neutral site"}],
  ["2026-12-26", "17:30", "Marshall", "Central Michigan", 3.5, 45.5, -175, 145, "", {"hfa": 0, "note": "68 Ventures Bowl — neutral site"}],
  ["2026-12-26", "19:30", "Minnesota", "UCF", -3, 41.5, 136, -162, "", {"hfa": 0, "note": "Cactus Bowl — neutral site"}],
  ["2026-12-28", "14:00", "Army", "Virginia Tech", -1.5, 49.5, 110, -130, "", {"hfa": 0, "note": "Military Bowl — neutral site"}],
  ["2026-12-28", "17:00", "Duke", "Arizona", -5.5, 51.5, 170, -205, "", {"hfa": 0, "note": "Holiday Bowl — neutral site"}],
  ["2026-12-29", "14:00", "East Carolina", "South Carolina", -14.5, 46.5, 470, -650, "", {"hfa": 0, "note": "Birmingham Bowl — neutral site"}],
  ["2026-12-29", "17:30", "Oklahoma State", "Clemson", -2.5, 51.5, 114, -135, "", {"hfa": 0, "note": "Pop-Tarts Bowl — neutral site"}],
  ["2026-12-29", "21:00", "Houston", "Oregon", -3.5, 57.5, 140, -166, "", {"hfa": 0, "note": "Alamo Bowl — neutral site"}],
  ["2026-12-30", "11:30", "Louisville", "Auburn", -7.5, 50.5, 220, -270, "", {"hfa": 0, "note": "Gator Bowl — neutral site"}],
  ["2026-12-30", "15:00", "Penn State", "Kentucky", -3, 45.5, 130, -155, "", {"hfa": 0, "note": "Music City Bowl — neutral site"}],
  ["2026-12-31", "12:00", "Florida", "Nebraska", 3, 47.5, -148, 124, "", {"hfa": 0, "note": "ReliaQuest Bowl — neutral site"}],
  ["2026-12-31", "14:00", "SMU", "UCLA", -4.5, 49.5, 164, -198, "", {"hfa": 0, "note": "Sun Bowl — neutral site"}],
  ["2026-12-31", "15:45", "USC", "Ole Miss", 1.5, 61.5, -118, -102, "", {"hfa": 0, "note": "Las Vegas Bowl — neutral site"}],
  ["2026-12-31", "19:30", "Baylor", "Missouri", -3, 42.5, 124, -148, "", {"hfa": 0, "note": "Texas Bowl — neutral site"}],
  ["2027-01-02", "12:00", "Oklahoma", "Wisconsin", 3, 37.5, -162, 136, "", {"hfa": 0, "note": "Citrus Bowl — neutral site"}],
  ["2027-01-02", "15:30", "Memphis", "Louisiana Tech", 8.5, 55.5, -325, 260, "", {"hfa": 0, "note": "First Responder Bowl — neutral site"}],
  ["2027-01-02", "16:30", "Ohio", "North Dakota State", -10.5, 44.5, 310, -395, "", {"hfa": 0, "note": "Arizona Bowl — neutral site"}],
  ["2027-01-02", "19:30", "Iowa State", "LSU", -7, 52.5, 225, -278, "", {"hfa": 0, "note": "Liberty Bowl — neutral site"}],
  ["2026-12-30", "19:30", "Miami", "Utah", 1.5, 59.5, -120, 100, "", {"hfa": 0, "note": "CFP quarterfinal — neutral site"}],
  ["2027-01-01", "12:00", "Iowa", "Notre Dame", -9.5, 43.5, 300, -380, "", {"hfa": 0, "note": "CFP quarterfinal — neutral site"}],
  ["2027-01-01", "16:00", "BYU", "Georgia", -17.5, 49.5, 600, -900, "", {"hfa": 0, "note": "CFP quarterfinal — neutral site"}],
  ["2027-01-01", "20:00", "Texas", "Wake Forest", 3, 51.5, -166, 140, "", {"hfa": 0, "note": "CFP quarterfinal — neutral site"}],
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
  ["BOS", "Celtics", 116.3, 107.4, 97.2, 31],
  ["SAS", "Spurs", 115.4, 107.4, 98.2, 33],
  ["HOU", "Rockets", 119.5, 111.7, 97.4, 30],
  ["MIN", "Timberwolves", 113.7, 109.9, 100.3, 32],
  ["MEM", "Grizzlies", 115.9, 112.2, 98.1, 32],
  ["OKC", "Thunder", 115.7, 112.4, 97.8, 31],
  ["POR", "Trail Blazers", 113.9, 111.1, 99.4, 30],
  ["DET", "Pistons", 114.1, 111.4, 97.1, 30],
  ["LAL", "Lakers", 116.4, 113.9, 99.2, 31],
  ["DEN", "Nuggets", 116.4, 114.2, 99.5, 29],
  ["ATL", "Hawks", 112.8, 110.7, 100.9, 29],
  ["NYK", "Knicks", 113.5, 111.6, 95.6, 31],
  ["DAL", "Mavericks", 114.6, 113.2, 99.0, 29],
  ["IND", "Pacers", 113.9, 112.8, 99.9, 30],
  ["ORL", "Magic", 113.3, 113.0, 95.9, 29],
  ["TOR", "Raptors", 114.7, 114.7, 97.0, 30],
  ["MIA", "Heat", 115.2, 115.3, 101.2, 31],
  ["GSW", "Warriors", 114.0, 114.3, 98.7, 31],
  ["PHI", "76ers", 113.1, 113.7, 98.4, 31],
  ["PHX", "Suns", 114.6, 115.6, 97.1, 30],
  ["CLE", "Cavaliers", 115.5, 116.9, 99.1, 31],
  ["CHI", "Bulls", 113.4, 116.4, 101.1, 30],
  ["CHA", "Hornets", 111.8, 115.0, 94.1, 29],
  ["UTA", "Jazz", 111.2, 115.0, 100.6, 31],
  ["BKN", "Nets", 111.6, 116.3, 97.5, 30],
  ["WAS", "Wizards", 110.5, 115.8, 98.5, 31],
  ["LAC", "Clippers", 109.5, 115.1, 99.1, 29],
  ["NOP", "Pelicans", 110.7, 116.8, 100.1, 32],
  ["MIL", "Bucks", 110.5, 118.4, 100.0, 32],
  ["SAC", "Kings", 108.5, 117.8, 99.7, 29],
];
// tip times ET
const NBA_GAMES = [
  ["2026-12-29", "19:00", "CHI", "ATL", -4.5, 231.5, 180, -216, ""],
  ["2026-12-29", "19:00", "ORL", "CHA", -1.5, 205.5, -103, -115, ""],
  ["2026-12-29", "19:00", "LAC", "IND", -6.5, 224.5, 226, -277, ""],
  ["2026-12-29", "20:00", "MIA", "DAL", 1.5, 230.5, -122, 103, ""],
  ["2026-12-29", "20:00", "SAS", "MEM", 5.5, 217.5, -160, 135, ""],
  ["2026-12-29", "20:00", "MIL", "OKC", -12.5, 224.5, 453, -620, ""],
  ["2026-12-29", "22:00", "BKN", "POR", -6.5, 222.5, 262, -325, ""],
  ["2026-12-29", "22:00", "PHI", "SAC", 8.5, 226.5, -397, 313, ""],
  ["2026-12-29", "22:30", "HOU", "LAL", 1.5, 225.5, -147, 124, ""],
];
const NBA_VENUES={NYK:"Madison Square Garden",MIN:"Target Center",CHI:"United Center",DEN:"Ball Arena",PHX:"Mortgage Matchup Center",ATL:"State Farm Arena",DAL:"American Airlines Center",CLE:"Rocket Arena",MIL:"Fiserv Forum",BOS:"TD Garden",CHA:"Spectrum Center",IND:"Gainbridge Fieldhouse",UTA:"Delta Center",GSW:"Chase Center",SAC:"Golden 1 Center",PHI:"Xfinity Mobile Arena",OKC:"Paycom Center",DET:"Little Caesars Arena",NYK:"Madison Square Garden",SAS:"Frost Bank Center",ORL:"Kia Center",WAS:"Capital One Arena",BKN:"Barclays Center",MIA:"Kaseya Center",TOR:"Scotiabank Arena",MEM:"FedExForum",NOP:"Smoothie King Center",HOU:"Toyota Center",LAL:"Crypto.com Arena",POR:"Moda Center",LAC:"Intuit Dome"};

// CBB: KenPom ratings (pasted from kenpom.com, Nov 5). [team, conf, W-L, AdjO, AdjD, AdjT, AdjEM]
const CBB_ROWS = /*CBBROWS*/;
// tip times ET. [date, time, away, home, homeSpread, total, mlAway, mlHome, tv, extra]; null moneyline = not posted
const CBB_GAMES = [
  ["2026-12-29", "12:00", "Virginia", "Clemson", 10.5, 140.5, -569, 434, ""],
  ["2026-12-29", "14:00", "Texas A&M Corpus Chris", "Houston", -34.5, 138.5, 9500, null, ""],
  ["2026-12-29", "14:00", "Harvard", "Bryant", 1.5, 131.5, -121, 100, ""],
  ["2026-12-29", "14:00", "Stonehill", "Dartmouth", -6.5, 140.5, 213, -263, ""],
  ["2026-12-29", "14:00", "Houston Christian", "Oklahoma State", -23.5, 157.5, 2200, -5300, ""],
  ["2026-12-29", "17:00", "Bethune Cookman", "Cincinnati", -23.5, 147.5, 2700, -7700, ""],
  ["2026-12-29", "18:00", "Delaware State", "Rutgers", -28.5, 149.5, 4000, -10000, ""],
  ["2026-12-29", "18:00", "South Carolina State", "South Carolina", -25.5, 141.5, 3000, -9400, ""],
  ["2026-12-29", "18:00", "Coppin State", "UMBC", -5.5, 136.5, 198, -243, ""],
  ["2026-12-29", "18:00", "Syracuse", "Florida State", 2.5, 153.5, -137, 113, ""],
  ["2026-12-29", "18:00", "Maine", "Brown", -9.5, 135.5, 397, -515, ""],
  ["2026-12-29", "18:00", "LIU", "Florida", -42.5, 148.5, 10000, null, ""],
  ["2026-12-29", "18:30", "Columbia", "Albany", 7.5, 146.5, -289, 233, ""],
  ["2026-12-29", "18:30", "Radford", "Maryland", -21.5, 144.5, 2400, -5900, ""],
  ["2026-12-29", "19:00", "Fairleigh Dickinson", "Villanova", -25.5, 144.5, 3200, -10000, ""],
  ["2026-12-29", "19:00", "Quinnipiac", "Rider", 6.5, 141.5, -256, 208, ""],
  ["2026-12-29", "19:00", "Siena", "Fairfield", 3.5, 168.5, -151, 125, ""],
  ["2026-12-29", "19:00", "Northern Iowa", "Belmont", -6.5, 144.5, 209, -257, ""],
  ["2026-12-29", "19:00", "Drake", "Indiana State", 4.5, 139.5, -191, 157, ""],
  ["2026-12-29", "19:00", "Iona", "Merrimack", -3.5, 127.5, 149, -181, ""],
  ["2026-12-29", "19:00", "Marist", "Mount St. Mary's", 1.5, 125.5, -129, 107, ""],
  ["2026-12-29", "19:00", "Seattle", "Illinois", -28.5, 168.5, 3100, -10000, ""],
  ["2026-12-29", "19:00", "Mississippi Valley State", "Baylor", -38.5, 146.5, 9900, null, ""],
  ["2026-12-29", "19:00", "Norfolk State", "Tennessee", -29.5, 140.5, 6000, null, ""],
  ["2026-12-29", "19:00", "North Florida", "Georgia", -25.5, 167.5, 2500, -6400, ""],
  ["2026-12-29", "19:30", "Northwestern State", "Stephen F. Austin", -7.5, 138.5, 239, -296, ""],
  ["2026-12-29", "20:00", "UT Rio Grande Valley", "Arkansas", -23.5, 144.5, 2700, -7900, ""],
  ["2026-12-29", "20:00", "Illinois Chicago", "Murray State", -11.5, 149.5, 582, -800, ""],
  ["2026-12-29", "20:00", "Illinois State", "Evansville", 6.5, 146.5, -292, 236, ""],
  ["2026-12-29", "20:00", "Alcorn State", "Vanderbilt", -49.5, 166.5, 10000, null, ""],
  ["2026-12-29", "20:00", "Penn", "Michigan State", -24.5, 151.5, 2400, -6200, ""],
  ["2026-12-29", "20:00", "Prairie View A&M", "Texas A&M", -36.5, 162.5, 8100, null, ""],
  ["2026-12-29", "20:00", "Chicago State", "Northwestern", -15.5, 134.5, 1060, -1660, ""],
  ["2026-12-29", "20:00", "Oral Roberts", "TCU", -23.5, 152.5, 2300, -5700, ""],
  ["2026-12-29", "20:00", "NC State", "Miami", -8.5, 153.5, 364, -468, ""],
  ["2026-12-29", "20:00", "UTSA", "Minnesota", -21.5, 147.5, 1980, -4200, ""],
  ["2026-12-29", "20:00", "Nebraska Omaha", "Kansas State", -17.5, 148.5, 1260, -2200, ""],
  ["2026-12-29", "20:00", "LSU New Orleans", "Kansas", -37.5, 157.5, 9200, null, ""],
  ["2026-12-29", "20:00", "New Hampshire", "Iowa State", -36.5, 135.5, 9900, null, ""],
  ["2026-12-29", "20:00", "Denver", "Colorado", -15.5, 145.5, 1000, -1560, ""],
  ["2026-12-29", "20:00", "East Texas A&M", "Texas", -36.5, 155.5, 10000, null, ""],
  ["2026-12-29", "20:30", "Morgan State", "Auburn", -39.5, 155.5, 10000, null, ""],
  ["2026-12-29", "20:30", "South Dakota", "Iowa", -22.5, 135.5, 2500, -6400, ""],
  ["2026-12-29", "21:00", "Fresno State", "UC Irvine", -11.5, 148.5, 534, -720, ""],
  ["2026-12-29", "21:00", "Lamar", "Boise State", -18.5, 170.5, 1260, -2100, ""],
  ["2026-12-29", "21:00", "Valparaiso", "Bradley", 5.5, 138.5, -227, 185, ""],
  ["2026-12-29", "21:00", "Southern Illinois", "Arizona State", -17.5, 147.5, 1220, -2100, ""],
  ["2026-12-29", "21:00", "Pacific", "Utah State", -22.5, 152.5, 2200, -5200, ""],
  ["2026-12-29", "22:00", "San Diego State", "UCLA", -9.5, 148.5, 361, -463, ""],
  ["2026-12-29", "22:00", "Yale", "San Francisco", -6.5, 134.5, 203, -250, ""],
  ["2026-12-29", "22:00", "Pepperdine", "Loyola Marymount", 2.5, 145.5, -136, 112, ""],
  ["2026-12-29", "22:00", "Princeton", "Saint Mary's", -14.5, 154.5, 890, -1340, ""],
  ["2026-12-29", "22:00", "South Dakota State", "Nevada", -19.5, 149.5, 1560, -2900, ""],
  ["2026-12-29", "22:00", "Air Force", "Utah", -12.5, 162.5, 585, -800, ""],
  ["2026-12-29", "22:00", "Samford", "Alabama", -26.5, 168.5, 2900, -8700, ""],
];

// NHL (beta): team stats per game (Kalshi team stats page) and goalie stats (hockey-reference).
// [abbr, nickname, gp, goalsFor/gp, goalsAgainst/gp, shotsFor/gp, shotsAgainst/gp, PP%, PK%]
const NHL_TEAMS = [
  ["CAR", "Hurricanes", 37, 4.08, 2.11, 33.9, 22.8, 25.8, 83.8],
  ["NJ", "Devils", 40, 3.8, 2.88, 31.2, 25.6, 20.6, 74.2],
  ["COL", "Avalanche", 37, 3.78, 2.84, 31.6, 26.9, 23.3, 84.1],
  ["WSH", "Capitals", 35, 3.63, 3.31, 29.0, 25.6, 25.5, 79.2],
  ["ANA", "Ducks", 40, 3.6, 3.6, 26.9, 25.7, 30.3, 75.2],
  ["EDM", "Oilers", 40, 3.58, 2.63, 25.4, 26.6, 28.7, 80.2],
  ["MIN", "Wild", 41, 3.44, 2.71, 29.3, 25.0, 24.0, 73.8],
  ["BOS", "Bruins", 39, 3.36, 3.13, 26.6, 28.7, 23.9, 77.9],
  ["FLA", "Panthers", 38, 3.34, 2.87, 29.3, 25.9, 23.4, 82.6],
  ["SEA", "Kraken", 36, 3.33, 3.69, 24.8, 30.7, 20.4, 69.6],
  ["VGK", "Golden Knights", 40, 3.33, 2.9, 28.8, 26.0, 28.9, 79.4],
  ["BUF", "Sabres", 38, 3.32, 3.16, 27.1, 27.7, 14.0, 75.9],
  ["STL", "Blues", 40, 3.27, 3.23, 26.3, 30.1, 22.3, 76.6],
  ["NSH", "Predators", 38, 3.18, 2.82, 27.8, 28.5, 22.6, 89.4],
  ["LA", "Kings", 36, 3.11, 3.22, 28.3, 28.2, 25.7, 74.3],
  ["OTT", "Senators", 39, 3.1, 2.72, 25.7, 26.3, 11.3, 81.7],
  ["DAL", "Stars", 37, 3.05, 2.65, 26.8, 24.3, 24.2, 86.8],
  ["TB", "Lightning", 38, 3.05, 2.92, 28.3, 25.4, 18.3, 77.6],
  ["UTA", "Mammoth", 40, 3.05, 3.3, 28.6, 25.8, 25.6, 74.4],
  ["WPG", "Jets", 40, 3.02, 3.08, 27.3, 29.5, 21.7, 76.4],
  ["PIT", "Penguins", 38, 3.0, 3.53, 27.6, 27.8, 17.3, 78.4],
  ["MTL", "Canadiens", 40, 2.88, 2.98, 27.1, 27.2, 15.8, 78.5],
  ["NYI", "Islanders", 39, 2.87, 2.79, 27.1, 29.3, 17.3, 81.1],
  ["SJ", "Sharks", 41, 2.83, 3.63, 27.4, 30.1, 23.2, 69.6],
  ["NYR", "Rangers", 39, 2.82, 3.1, 25.6, 27.8, 23.2, 83.9],
  ["TOR", "Maple Leafs", 40, 2.75, 3.35, 26.8, 29.5, 23.2, 79.8],
  ["CBJ", "Blue Jackets", 38, 2.74, 3.32, 26.9, 28.4, 18.4, 75.3],
  ["PHI", "Flyers", 40, 2.7, 3.13, 24.9, 27.4, 19.0, 78.2],
  ["DET", "Red Wings", 38, 2.63, 3.03, 28.2, 25.3, 22.1, 74.7],
  ["VAN", "Canucks", 40, 2.55, 4.17, 23.0, 29.6, 20.2, 59.7],
  ["CHI", "Blackhawks", 37, 2.51, 3.73, 23.0, 29.8, 20.6, 81.9],
  ["CGY", "Flames", 39, 2.46, 3.56, 27.9, 30.2, 19.2, 82.8],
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
  ["Jesper Wallstedt", "MIN", 33, 32, 822, 0.904, 9.9],
  ["Joel Hofer", "STL", 29, 29, 843, 0.918, 22.2],
  ["Jake Oettinger", "DAL", 29, 28, 671, 0.908, 10.6],
  ["Juuse Saros", "NSH", 29, 28, 815, 0.91, 15.1],
  ["Logan Thompson", "WSH", 29, 29, 707, 0.893, 0.5],
  ["Leevi Merilainen", "VAN", 28, 26, 774, 0.882, -7.3],
  ["Stuart Skinner", "WPG", 28, 28, 753, 0.891, -0.6],
  ["Andrei Vasilevskiy", "TB", 28, 28, 666, 0.896, 3.0],
  ["Karel Vejmelka", "UTA", 28, 27, 681, 0.885, -5.3],
  ["Yaroslav Askarov", "SJ", 27, 26, 733, 0.887, -3.7],
  ["Spencer Knight", "CHI", 27, 27, 762, 0.886, -4.6],
  ["Jeremy Swayman", "BOS", 27, 27, 725, 0.883, -6.6],
  ["Ilya Sorokin", "NYI", 26, 25, 735, 0.918, 19.5],
  ["Jacob Fowler", "MTL", 24, 24, 672, 0.906, 9.7],
  ["Devon Levi", "EDM", 24, 24, 634, 0.907, 8.6],
  ["Jacob Markstrom", "FLA", 24, 24, 610, 0.902, 6.0],
  ["Linus Ullmark", "OTT", 24, 24, 584, 0.928, 21.2],
  ["Dustin Wolf", "CGY", 24, 21, 668, 0.883, -5.8],
  ["Joseph Woll", "PHI", 24, 24, 673, 0.896, 2.8],
  ["Dylan Garand", "NYR", 23, 20, 565, 0.901, 4.1],
  ["Pyotr Kochetkov", "CAR", 23, 23, 471, 0.911, 8.9],
  ["Connor Hellebuyck", "NJ", 22, 22, 545, 0.905, 6.9],
  ["Arturs Silovs", "PIT", 22, 22, 581, 0.873, -11.2],
  ["Carter Hart", "VGK", 21, 21, 532, 0.885, -3.5],
  ["Darcy Kuemper", "LA", 21, 21, 562, 0.888, -2.2],
  ["Ukko-Pekka Luukkonen", "BUF", 21, 20, 546, 0.888, -1.9],
  ["Cam Talbot", "CBJ", 21, 19, 538, 0.894, 1.2],
  ["Mackenzie Blackwood", "COL", 20, 19, 512, 0.906, 7.4],
  ["Sergei Bobrovsky", "TOR", 20, 20, 587, 0.882, -6.5],
  ["Lukas Dostal", "ANA", 20, 18, 453, 0.85, -19.0],
  ["Jet Greaves", "CBJ", 20, 19, 535, 0.884, -4.1],
  ["Philipp Grubauer", "SEA", 20, 17, 525, 0.891, -0.2],
  ["Adin Hill", "VGK", 20, 19, 501, 0.902, 5.2],
  ["Anthony Stolarz", "TOR", 20, 20, 585, 0.906, 8.3],
  ["Joey Daccord", "SEA", 19, 16, 468, 0.874, -8.4],
  ["John Gibson", "DET", 19, 18, 410, 0.856, -14.7],
  ["Alex Nedeljkovic", "SJ", 18, 16, 520, 0.892, 0.2],
  ["Devin Cooley", "CGY", 17, 17, 471, 0.894, 0.9],
  ["Anton Forsberg", "LA", 17, 15, 431, 0.91, 6.6],
  ["Ville Husso", "ANA", 17, 14, 370, 0.878, -5.0],
  ["Jakub Dobes", "MTL", 16, 16, 409, 0.878, -5.8],
  ["Colten Ellis", "BUF", 16, 15, 389, 0.882, -3.9],
  ["Kevin Lankinen", "VAN", 16, 13, 377, 0.841, -20.2],
  ["Sergei Murashov", "PIT", 16, 16, 468, 0.893, 0.6],
  ["Daniil Tarasov", "DET", 16, 14, 367, 0.894, 0.7],
  ["Semyon Varlamov", "NYI", 16, 14, 393, 0.896, 1.5],
  ["Nico Daws", "NJ", 4, 4, 86, 0.872, -1.7],
  ["Nico Daws", "WPG", 12, 9, 308, 0.916, 7.3],
  ["Jake Allen", "NJ", 15, 14, 391, 0.875, -6.7],
  ["Brandon Bussi", "CAR", 15, 15, 388, 0.907, 6.0],
  ["Sebastian Cossa", "UTA", 15, 13, 342, 0.871, -7.0],
  ["Tristan Jarry", "EDM", 15, 15, 407, 0.909, 6.0],
  ["Akira Schmid", "FLA", 15, 14, 380, 0.889, -0.9],
  ["Daniel Vladar", "PHI", 15, 15, 391, 0.88, -5.7],
  ["Michael DiPietro", "BOS", 14, 12, 385, 0.925, 12.6],
  ["Samuel Ersson", "OTT", 14, 11, 327, 0.881, -3.6],
  ["Joonas Korpisalo", "NYR", 13, 13, 375, 0.893, 0.6],
  ["Scott Wedgewood", "COL", 13, 13, 345, 0.887, -1.7],
  ["Justus Annunen", "NSH", 12, 10, 293, 0.881, -3.3],
  ["Jordan Binnington", "STL", 12, 11, 354, 0.85, -15.7],
  ["Dennis Hildeby", "TB", 12, 10, 292, 0.887, -1.4],
  ["Casey DeSmith", "DAL", 10, 9, 220, 0.873, -4.2],
  ["Michal Postava", "DET", 9, 7, 207, 0.937, 9.4],
  ["Laurent Brossoit", "ANA", 8, 8, 200, 0.87, -4.4],
  ["Drew Commesso", "CHI", 8, 6, 195, 0.908, 3.1],
  ["Charlie Lindgren", "WSH", 8, 6, 185, 0.849, -8.0],
  ["Filip Gustavsson", "MIN", 7, 6, 125, 0.84, -6.5],
  ["Clay Stevenson", "WPG", 5, 4, 123, 0.87, -2.7],
  ["Clay Stevenson", "WSH", 1, 1, 16, 0.938, 0.7],
  ["Alex Lyon", "BUF", 5, 4, 136, 0.897, 0.7],
  ["Ilya Nabokov", "COL", 5, 5, 137, 0.898, 0.8],
  ["Igor Shesterkin", "NYR", 5, 5, 109, 0.927, 3.8],
  ["Arvid Soderblom", "CHI", 5, 4, 133, 0.842, -6.6],
  ["Jonas Johansson", "OTT", 4, 4, 105, 0.848, -4.6],
  ["Niklas Kokko", "SEA", 4, 3, 106, 0.887, -0.5],
  ["Calvin Pickard", "MIN", 3, 3, 76, 0.855, -2.8],
  ["Nikita Tolopilo", "VAN", 2, 2, 48, 0.875, -0.8],
  ["Matt Tomkins", "EDM", 2, 2, 50, 0.88, -0.6],
  ["Cooper Black", "FLA", 1, 1, 21, 0.857, -0.7],
  ["Domenic Divincentiis", "WPG", 1, 0, 10, 1.0, 1.1],
  ["Carter George", "LA", 1, 1, 29, 0.897, 0.1],
  ["Aleksei Kolosov", "PHI", 1, 1, 24, 0.958, 1.6],
  ["Joshua Kotai", "NYI", 1, 0, 6, 0.833, -0.4],
  ["Spencer Martin", "NYR", 1, 0, 18, 0.833, -1.1],
  ["Matt Murray", "NSH", 1, 1, 20, 0.9, 0.2],
  ["James Reimer", "NYR", 1, 1, 8, 0.625, -2.1],
  ["Arsenii Sergeev", "CGY", 1, 1, 34, 0.853, -1.3],
  ["Mads Sogaard", "TB", 1, 1, 27, 0.889, -0.1],
];
// puck drop ET. [date, time, away, home, homePuckLine(-1.5/+1.5), total, mlAway, mlHome, tv, extra]
// extra: plAway/plHome puck line prices, over/under prices, gA/gH starting goalies, gsA/gsH status (Confirmed/Likely/Unconfirmed)
const NHL_GAMES = [
  ["2026-12-29", "19:00", "CBJ", "MTL", -1.5, 5.5, 130, -155, "", {"plAway": -205, "plHome": 170, "over": -125, "under": 105, "gA": "Jet Greaves", "gH": "Jacob Fowler", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-29", "19:00", "DAL", "OTT", -1.5, 5.5, 120, -142, "", {"plAway": -218, "plHome": 180, "over": -108, "under": -112, "gA": "Jake Oettinger", "gH": "Linus Ullmark", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-29", "19:00", "NSH", "TB", -1.5, 6.5, 150, -180, "", {"plAway": -175, "plHome": 145, "over": 114, "under": -135, "gA": "Juuse Saros", "gH": "Andrei Vasilevskiy", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-29", "19:00", "DET", "NYR", -1.5, 5.5, 130, -155, "", {"plAway": -198, "plHome": 164, "over": -125, "under": 105, "gA": "Michal Postava", "gH": "Joonas Korpisalo", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-29", "19:00", "CAR", "PIT", 1.5, 6.5, -205, 170, "", {"plAway": 124, "plHome": -148, "over": -105, "under": -115, "gA": "Pyotr Kochetkov", "gH": "Sergei Murashov", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-29", "20:00", "VGK", "CHI", 1.5, 6.5, -185, 154, "", {"plAway": 130, "plHome": -155, "over": -102, "under": -118, "gA": "Carter Hart", "gH": "Spencer Knight", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-29", "20:00", "SJ", "CGY", -1.5, 6.5, 105, -125, "", {"plAway": -238, "plHome": 195, "over": -115, "under": -105, "gA": "Alex Nedeljkovic", "gH": "Dustin Wolf", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-29", "21:00", "STL", "COL", -1.5, 6.5, 170, -205, "", {"plAway": -142, "plHome": 120, "over": -115, "under": -105, "gA": "Joel Hofer", "gH": "Scott Wedgewood", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-29", "21:00", "NJ", "UTA", 1.5, 6.5, -115, -105, "", {"plAway": 235, "plHome": -290, "over": -108, "under": -112, "gA": "Jake Allen", "gH": "Karel Vejmelka", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-29", "21:40", "PHI", "SEA", 1.5, 6.5, -125, 105, "", {"plAway": 195, "plHome": -238, "over": -105, "under": -115, "gA": "Joseph Woll", "gH": "Philipp Grubauer", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-29", "22:00", "TOR", "ANA", -1.5, 6.5, 102, -122, "", {"plAway": -238, "plHome": 195, "over": -118, "under": -102, "gA": "Anthony Stolarz", "gH": "Laurent Brossoit", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
];
const NHL_VENUES={ANA:"Honda Center",BOS:"TD Garden",BUF:"KeyBank Center",CGY:"Scotiabank Saddledome",CAR:"Lenovo Center",CHI:"United Center",COL:"Ball Arena",CBJ:"Nationwide Arena",DAL:"American Airlines Center",DET:"Little Caesars Arena",EDM:"Rogers Place",FLA:"Amerant Bank Arena",LA:"Crypto.com Arena",MIN:"Grand Casino Arena",MTL:"Bell Centre",NSH:"Bridgestone Arena",NJ:"Prudential Center",NYI:"UBS Arena",NYR:"Madison Square Garden",OTT:"Canadian Tire Centre",PHI:"Xfinity Mobile Arena",PIT:"PPG Paints Arena",SJ:"SAP Center",SEA:"Climate Pledge Arena",STL:"Enterprise Center",TB:"Benchmark International Arena",TOR:"Scotiabank Arena",UTA:"Delta Center",VAN:"Rogers Arena",VGK:"T-Mobile Arena",WSH:"Capital One Arena",WPG:"Canada Life Centre"};

const NFL_NAMES={ARI:"Cardinals",ATL:"Falcons",BAL:"Ravens",BUF:"Bills",CAR:"Panthers",CHI:"Bears",CIN:"Bengals",CLE:"Browns",DAL:"Cowboys",DEN:"Broncos",DET:"Lions",GB:"Packers",HOU:"Texans",IND:"Colts",JAX:"Jaguars",KC:"Chiefs",LA:"Rams",LAC:"Chargers",LV:"Raiders",MIA:"Dolphins",MIN:"Vikings",NE:"Patriots",NO:"Saints",NYG:"Giants",NYJ:"Jets",PHI:"Eagles",PIT:"Steelers",SEA:"Seahawks",SF:"49ers",TB:"Buccaneers",TEN:"Titans",WAS:"Commanders"};

// ===================== MODEL =====================
const LEAGUES = {
  nfl: { key:"nfl", label:"NFL", weekLabel:"Week 17", dataDate:"2026-12-29", linesAt:"2026-12-29T14:40Z",
    cfg:{basePts:22.0, plays:62, regress:0.55, sdMargin:13.5, sdTotal:13.0, srScale:2.4, passScale:0.65, wModel:0.40, hfa:1.5, keys:[3,7]},
    footer:"Lines: DraftKings via ESPN, Dec 29 morning. No byes this week. Ravens–Bengals is Thursday (New Year's Eve); Commanders–Jaguars and Chiefs–Chargers are Saturday. Team ratings do not account for injuries or late-season rest. Finished games drop off once they end.",
  },
  cfb: { key:"cfb", label:"CFB", weekLabel:"Bowls + CFP", dataDate:"2026-12-06", linesAt:"2026-12-23T15:05Z",
    cfg:{basePts:28.0, plays:68, regress:0.40, sdMargin:15.5, sdTotal:15.0, srScale:2.5, passScale:0.65, wModel:0.30, hfa:2.5, keys:[3,7], calibrateTotals:true},
    footer:"Lines: DraftKings via ESPN, Dec 23 at 9:05 AM CT. Team stats (EPA per play, success rate, pass EPA) through conference championship week. Army–Navy and bowl games at neutral sites get no home edge; College Football Playoff first-round games are on campus. Bowl lines can move a lot on opt-outs and transfers, which the model does not see. Finished games drop off once they end.",
  },
  nba: { key:"nba", label:"NBA", weekLabel:"Tue Dec 29", dataDate:"2026-12-25", linesAt:"2026-12-29T16:43Z",
    cfg:{basePts:115, plays:100, regress:0.85, sdMargin:12.5, sdTotal:18.0, wModel:0.40, hfa:2.0, keys:[], anchorTotals:false, wTotal:0.25},
    footer:"Lines from DraftKings via ESPN, Dec 29. Finished games drop off once they end.",
  },
  nhl: { key:"nhl", label:"NHL", beta:true, weekLabel:"Tue Dec 29", dataDate:"2026-12-28", xgDate:"2026-11-23", linesAt:"2026-12-29T13:49Z",
    cfg:{regressGP:8, wShots:0.5, hfa:0.20, wModel:0.65, goaliePrior:600, maxGoals:12, tieBoost:1.35, wXG:0.75, otGoals:0.08},
    footer:"Beta. Lines from DraftKings via ESPN, Dec 29. Starting goalies from Daily Faceoff. Finished games drop off once they end.",
  },
  cbb: { key:"cbb", label:"CBB", weekLabel:"Tue Dec 29", dataDate:"2026-12-29", linesAt:"2026-12-29T13:48Z",
    cfg:{basePts:70, plays:68, regress:1.0, sdMargin:10.5, sdGrow:0.12, sdTotal:12.0, wModel:0.35, bigStart:20, bigK:0.027, wTotal:0.33, hfa:3.2, keys:[]},
    footer:"Lines from DraftKings via ESPN, Dec 29. Games without a posted line are left off. Finished games drop off once they end.",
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
