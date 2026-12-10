// ===================== DATA (swap weekly) =====================
const NFL_CSV = `/*NFLCSV*/`;
const CFB_ROWS = /*CFBROWS*/; // [team, conf, offPPA, defPPA, offSR, defSR, offPassPPA, defPassPPA, offPlays]

// Game rows: [dateYYYY-MM-DD, timeET "HH:MM", away, home, homeSpread, total, mlAway, mlHome, tv, extra]
// homeSpread: home team's line (negative = home favored).
const NFL_GAMES = [
  ["2026-12-10", "20:15", "MIN", "NE", 4.5, 39.5, -224, 186, "Prime"],
  ["2026-12-13", "13:00", "ATL", "CLE", -3.5, 36.5, 170, -203, ""],
  ["2026-12-13", "13:00", "CHI", "MIA", 16.5, 42.5, -1920, 1020, ""],
  ["2026-12-13", "13:00", "DEN", "NYJ", 3, 42.5, -154, 130, ""],
  ["2026-12-13", "13:00", "HOU", "WAS", 3, 44.5, -148, 125, ""],
  ["2026-12-13", "13:00", "IND", "PHI", -2.5, 41.5, 122, -145, ""],
  ["2026-12-13", "13:00", "NO", "CAR", -5.5, 45.5, 205, -248, ""],
  ["2026-12-13", "13:00", "TB", "BAL", -2.5, 43.5, 115, -136, ""],
  ["2026-12-13", "13:00", "TEN", "DET", -7.5, 54.5, 377, -490, ""],
  ["2026-12-13", "13:00", "KC", "CIN", 2.5, 46.5, -144, 122, ""],
  ["2026-12-13", "16:05", "LAC", "LV", -3, 43.5, 137, -163, ""],
  ["2026-12-13", "16:25", "LA", "SF", -5.5, 46.5, 222, -270, ""],
  ["2026-12-13", "16:25", "NYG", "SEA", -7, 40.5, 261, -323, ""],
  ["2026-12-13", "20:20", "BUF", "GB", 2.5, 49.5, -144, 121, "NBC"],
  ["2026-12-14", "20:15", "PIT", "JAX", -6.5, 39.5, 244, -300, "ESPN"],
];
const NFL_VENUES={"BAL": "M&T Bank Stadium", "NO": "Caesars Superdome", "IND": "Lucas Oil Stadium", "CAR": "Bank of America Stadium", "MIA": "Hard Rock Stadium", "WAS": "Northwest Stadium", "PHI": "Lincoln Financial Field", "KC": "GEHA Field at Arrowhead Stadium", "LAC": "SoFi Stadium", "SF": "Levi's Stadium", "NE": "Gillette Stadium", "SEA": "Lumen Field", "CHI": "Soldier Field", "MIN": "U.S. Bank Stadium"};

const CFB_GAMES = [
  ["2026-12-04", "18:00", "Jacksonville State", "Liberty", -13.5, 50.5, 410, -550, "", {"note": "Conference USA Championship"}],
  ["2026-12-04", "19:00", "Louisiana Tech", "Georgia Southern", -3, 51.5, 136, -162, "", {"note": "Sun Belt Championship"}],
  ["2026-12-04", "20:00", "Texas Tech", "Utah", -2.5, 61.5, 114, -135, "", {"venue": "AT&T Stadium, Arlington", "hfa": 0, "note": "Big 12 Championship — neutral site"}],
  ["2026-12-04", "20:00", "San Diego State", "Boise State", -17.5, 57.5, 550, -800, "", {"note": "Pac-12 Championship"}],
  ["2026-12-04", "21:00", "North Dakota State", "New Mexico", -7, 39.5, 230, -285, "", {"note": "Mountain West Championship"}],
  ["2026-12-05", "12:00", "Wake Forest", "Miami", -3, 56.5, 136, -162, "", {"venue": "Bank of America Stadium, Charlotte", "hfa": 0, "note": "ACC Championship — neutral site"}],
  ["2026-12-05", "12:00", "Toledo", "Buffalo", 7.5, 49.5, -290, 235, "", {"venue": "Ford Field, Detroit", "hfa": 0, "note": "MAC Championship — neutral site"}],
  ["2026-12-05", "16:00", "Texas", "Georgia", -8.5, 43.5, 275, -345, "", {"venue": "Mercedes-Benz Stadium, Atlanta", "hfa": 0, "note": "SEC Championship — neutral site"}],
  ["2026-12-05", "20:00", "North Texas", "UTSA", -6.5, 54.5, 215, -265, "", {"note": "American Championship"}],
  ["2026-12-05", "20:00", "UCLA", "Indiana", -14, 38.5, 470, -650, "", {"venue": "Lucas Oil Stadium, Indianapolis", "hfa": 0, "adjAway": -5, "note": "Big Ten Championship — neutral site. UCLA starting a backup QB: model takes 5 points off UCLA"}],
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
  ["SAS", "Spurs", 118.2, 109.2, 98.7, 24],
  ["HOU", "Rockets", 119.5, 112.1, 97.1, 23],
  ["BOS", "Celtics", 115.1, 108.5, 96.4, 23],
  ["MIN", "Timberwolves", 113.7, 108.1, 100.5, 24],
  ["POR", "Trail Blazers", 115.8, 110.8, 99.6, 23],
  ["LAL", "Lakers", 116.7, 113.0, 98.9, 23],
  ["MEM", "Grizzlies", 115.9, 112.2, 98.4, 24],
  ["OKC", "Thunder", 114.2, 110.5, 98.9, 23],
  ["DET", "Pistons", 112.9, 109.4, 97.4, 22],
  ["NYK", "Knicks", 113.9, 111.6, 95.7, 23],
  ["TOR", "Raptors", 115.2, 113.5, 97.0, 22],
  ["DEN", "Nuggets", 116.0, 114.5, 98.5, 21],
  ["ATL", "Hawks", 111.9, 110.7, 101.7, 22],
  ["PHI", "76ers", 113.8, 112.8, 99.2, 24],
  ["GSW", "Warriors", 112.5, 112.1, 99.1, 22],
  ["MIA", "Heat", 116.1, 115.8, 101.2, 22],
  ["ORL", "Magic", 112.4, 112.6, 96.2, 21],
  ["DAL", "Mavericks", 112.3, 112.8, 99.7, 22],
  ["IND", "Pacers", 112.6, 113.5, 100.7, 23],
  ["PHX", "Suns", 114.0, 115.0, 97.4, 22],
  ["CLE", "Cavaliers", 115.1, 116.6, 99.6, 23],
  ["UTA", "Jazz", 110.3, 113.1, 100.0, 24],
  ["LAC", "Clippers", 110.7, 114.7, 99.1, 22],
  ["NOP", "Pelicans", 112.0, 117.3, 100.7, 24],
  ["CHA", "Hornets", 109.8, 115.2, 95.2, 21],
  ["WAS", "Wizards", 110.9, 116.7, 98.7, 23],
  ["CHI", "Bulls", 111.5, 117.5, 101.3, 22],
  ["BKN", "Nets", 111.3, 118.3, 98.2, 22],
  ["MIL", "Bucks", 110.7, 117.8, 100.5, 24],
  ["SAC", "Kings", 108.4, 117.1, 99.5, 22],
];
// tip times ET
const NBA_GAMES = [
  ["2026-12-10", "19:00", "NYK", "CHA", 4.5, 208.5, -197, 165, ""],
  ["2026-12-10", "19:00", "CHI", "ORL", -8.5, 221.5, 276, -344, ""],
  ["2026-12-10", "19:00", "IND", "WAS", 4.5, 232.5, -197, 164, ""],
  ["2026-12-10", "19:00", "DET", "PHI", -5.5, 213.5, 171, -205, ""],
  ["2026-12-10", "19:30", "NOP", "BKN", -1.5, 231.5, -107, -111, ""],
  ["2026-12-10", "19:30", "CLE", "MIA", -1.5, 235.5, 106, -125, ""],
  ["2026-12-10", "20:00", "TOR", "MIL", 6.5, 226.5, -277, 227, ""],
  ["2026-12-10", "20:00", "POR", "DAL", -1.5, 226.5, 101, -119, ""],
  ["2026-12-10", "21:00", "OKC", "PHX", 3.5, 220.5, -161, 136, ""],
  ["2026-12-10", "22:00", "DEN", "GSW", 1.5, 231.5, -115, -103, "Peacock"],
  ["2026-12-10", "22:00", "UTA", "LAL", -6.5, 222.5, 205, -248, ""],
  ["2026-12-10", "22:00", "MIN", "SAC", 9.5, 216.5, -424, 331, "Peacock"],
  ["2026-12-10", "22:30", "HOU", "LAC", 9.5, 220.5, -405, 319, ""],
];
const NBA_VENUES={NYK:"Madison Square Garden",MIN:"Target Center",CHI:"United Center",DEN:"Ball Arena",PHX:"Mortgage Matchup Center",ATL:"State Farm Arena",DAL:"American Airlines Center",CLE:"Rocket Arena",MIL:"Fiserv Forum",BOS:"TD Garden",CHA:"Spectrum Center",IND:"Gainbridge Fieldhouse",UTA:"Delta Center",GSW:"Chase Center",SAC:"Golden 1 Center",PHI:"Xfinity Mobile Arena",OKC:"Paycom Center",DET:"Little Caesars Arena",NYK:"Madison Square Garden",SAS:"Frost Bank Center",ORL:"Kia Center",WAS:"Capital One Arena",BKN:"Barclays Center",MIA:"Kaseya Center",TOR:"Scotiabank Arena",MEM:"FedExForum",NOP:"Smoothie King Center",HOU:"Toyota Center",LAL:"Crypto.com Arena",POR:"Moda Center",LAC:"Intuit Dome"};

// CBB: KenPom ratings (pasted from kenpom.com, Nov 5). [team, conf, W-L, AdjO, AdjD, AdjT, AdjEM]
const CBB_ROWS = /*CBBROWS*/;
// tip times ET. [date, time, away, home, homeSpread, total, mlAway, mlHome, tv, extra]; null moneyline = not posted
const CBB_GAMES = [
  ["2026-12-10", "16:00", "Lamar", "Portland", 1.5, 162.5, -116, -104, ""],
  ["2026-12-10", "19:00", "Long Beach State", "Illinois State", -14.5, 140.5, 850, -1280, ""],
  ["2026-12-10", "19:00", "Mount St. Mary's", "Coppin State", 1.5, 134.5, -118, -102, ""],
  ["2026-12-10", "19:00", "Vermont", "Merrimack", -4.5, 126.5, 156, -189, ""],
  ["2026-12-10", "19:00", "Maryland Eastern Shore", "Virginia Tech", -36.5, 132.5, null, null, ""],
  ["2026-12-10", "19:00", "William & Mary", "Delaware", 2.5, 154.5, -135, 112, ""],
  ["2026-12-10", "19:00", "Bryant", "Fordham", -12.5, 138.5, 680, -960, ""],
  ["2026-12-10", "19:00", "Iowa State", "Iowa", 1.5, 133.5, -123, 102, ""],
  ["2026-12-10", "19:30", "Southern Miss", "McNeese", -11.5, 152.5, null, null, ""],
  ["2026-12-10", "20:00", "Loyola Chicago", "Howard", 1.5, 145.5, -131, 109, ""],
  ["2026-12-10", "20:00", "Nicholls", "Rice", -11.5, 147.5, null, null, ""],
  ["2026-12-10", "20:00", "UNC Asheville", "St. Thomas", -11.5, 151.5, 500, -670, ""],
  ["2026-12-10", "20:00", "Air Force", "Austin Peay", -7.5, 166.5, 248, -308, ""],
  ["2026-12-10", "21:00", "Cal State Fullerton", "Idaho State", 1.5, 166.5, -127, 105, ""],
  ["2026-12-10", "22:00", "Southeastern Louisiana", "California", -20.5, 143.5, 1660, -3200, ""],
];

// NHL (beta): team stats per game (Kalshi team stats page) and goalie stats (hockey-reference).
// [abbr, nickname, gp, goalsFor/gp, goalsAgainst/gp, shotsFor/gp, shotsAgainst/gp, PP%, PK%]
const NHL_TEAMS = [
  ["NJ", "Devils", 32, 4.13, 2.84, 32.4, 26.0, 22.4, 71.6],
  ["CAR", "Hurricanes", 30, 4.1, 2.1, 34.3, 22.4, 26.2, 83.1],
  ["COL", "Avalanche", 31, 3.94, 2.74, 31.4, 26.7, 24.5, 83.1],
  ["EDM", "Oilers", 33, 3.73, 2.79, 25.4, 26.9, 29.4, 78.6],
  ["ANA", "Ducks", 32, 3.72, 3.84, 26.6, 25.6, 34.3, 76.1],
  ["WSH", "Capitals", 28, 3.71, 3.54, 28.8, 26.3, 27.3, 80.0],
  ["MIN", "Wild", 33, 3.52, 2.42, 27.9, 25.8, 23.1, 77.2],
  ["VGK", "Golden Knights", 32, 3.5, 2.81, 29.2, 26.1, 28.6, 80.5],
  ["BOS", "Bruins", 29, 3.48, 3.0, 27.3, 28.1, 22.6, 79.2],
  ["STL", "Blues", 31, 3.32, 3.06, 26.1, 30.1, 21.0, 77.8],
  ["FLA", "Panthers", 31, 3.29, 2.87, 28.8, 25.5, 22.2, 83.3],
  ["SEA", "Kraken", 29, 3.24, 3.55, 24.3, 29.9, 18.2, 69.0],
  ["UTA", "Mammoth", 32, 3.22, 3.53, 29.1, 26.0, 28.0, 72.8],
  ["OTT", "Senators", 33, 3.21, 2.73, 25.9, 26.6, 12.4, 78.8],
  ["TB", "Lightning", 29, 3.21, 2.9, 28.4, 24.4, 18.9, 78.4],
  ["BUF", "Sabres", 30, 3.2, 3.33, 26.9, 27.8, 16.3, 73.4],
  ["NSH", "Predators", 31, 3.16, 2.9, 27.1, 29.1, 24.0, 90.1],
  ["WPG", "Jets", 33, 3.09, 3.21, 26.7, 28.7, 22.3, 75.3],
  ["PIT", "Penguins", 31, 3.06, 3.55, 28.1, 27.5, 18.5, 77.2],
  ["LA", "Kings", 28, 3.04, 3.21, 27.4, 27.8, 23.9, 71.4],
  ["DAL", "Stars", 30, 2.97, 2.47, 26.3, 23.9, 23.7, 87.8],
  ["TOR", "Maple Leafs", 32, 2.94, 3.28, 27.4, 28.8, 27.1, 81.1],
  ["NYI", "Islanders", 30, 2.87, 2.77, 26.1, 29.1, 16.3, 83.5],
  ["NYR", "Rangers", 31, 2.81, 3.13, 25.9, 28.1, 22.7, 83.8],
  ["MTL", "Canadiens", 32, 2.72, 3.03, 27.9, 26.8, 14.3, 78.4],
  ["SJ", "Sharks", 35, 2.66, 3.89, 27.9, 30.2, 22.2, 69.7],
  ["VAN", "Canucks", 33, 2.64, 4.42, 22.4, 30.3, 20.2, 58.3],
  ["CGY", "Flames", 32, 2.56, 3.59, 27.8, 29.5, 21.3, 80.0],
  ["PHI", "Flyers", 33, 2.55, 3.33, 24.9, 27.0, 19.2, 78.1],
  ["CHI", "Blackhawks", 32, 2.5, 3.72, 22.4, 30.2, 23.5, 81.2],
  ["CBJ", "Blue Jackets", 28, 2.43, 2.96, 26.9, 28.3, 16.7, 75.6],
  ["DET", "Red Wings", 30, 2.4, 3.1, 28.0, 25.3, 20.8, 71.4],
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
  ["Jesper Wallstedt", "MIN", 27, 27, 711, 0.911, 14.3],
  ["Spencer Knight", "CHI", 25, 25, 710, 0.889, -1.8],
  ["Yaroslav Askarov", "SJ", 23, 22, 639, 0.887, -2.5],
  ["Leevi Merilainen", "VAN", 23, 21, 653, 0.879, -8.0],
  ["Jake Oettinger", "DAL", 23, 22, 513, 0.908, 8.8],
  ["Juuse Saros", "NSH", 23, 22, 658, 0.91, 12.5],
  ["Joel Hofer", "STL", 22, 22, 645, 0.922, 20.1],
  ["Stuart Skinner", "WPG", 22, 22, 589, 0.886, -3.0],
  ["Jeremy Swayman", "BOS", 22, 22, 603, 0.894, 1.6],
  ["Andrei Vasilevskiy", "TB", 22, 22, 523, 0.899, 3.9],
  ["Ilya Sorokin", "NYI", 21, 21, 611, 0.918, 16.4],
  ["Logan Thompson", "WSH", 21, 21, 526, 0.886, -2.8],
  ["Karel Vejmelka", "UTA", 21, 20, 514, 0.875, -9.1],
  ["Mackenzie Blackwood", "COL", 20, 19, 512, 0.906, 7.7],
  ["Jacob Fowler", "MTL", 20, 20, 555, 0.91, 10.3],
  ["Dylan Garand", "NYR", 20, 17, 483, 0.901, 3.5],
  ["Devon Levi", "EDM", 19, 19, 502, 0.902, 4.6],
  ["Linus Ullmark", "OTT", 19, 19, 457, 0.932, 18.7],
  ["Lukas Dostal", "ANA", 18, 17, 419, 0.847, -18.4],
  ["Pyotr Kochetkov", "CAR", 18, 18, 369, 0.913, 8.1],
  ["Ukko-Pekka Luukkonen", "BUF", 18, 17, 465, 0.884, -3.4],
  ["Jacob Markstrom", "FLA", 18, 18, 435, 0.899, 3.3],
  ["Arturs Silovs", "PIT", 18, 18, 467, 0.874, -8.2],
  ["Dustin Wolf", "CGY", 18, 16, 479, 0.873, -8.9],
  ["Joseph Woll", "PHI", 18, 18, 495, 0.885, -3.2],
  ["Joey Daccord", "SEA", 17, 14, 396, 0.876, -5.9],
  ["John Gibson", "DET", 17, 17, 378, 0.862, -10.9],
  ["Carter Hart", "VGK", 17, 17, 429, 0.888, -1.4],
  ["Darcy Kuemper", "LA", 17, 17, 458, 0.889, -1.2],
  ["Sergei Bobrovsky", "TOR", 16, 16, 469, 0.881, -5.0],
  ["Adin Hill", "VGK", 16, 15, 402, 0.905, 5.7],
  ["Cam Talbot", "CBJ", 16, 15, 424, 0.908, 7.1],
  ["Devin Cooley", "CGY", 15, 15, 426, 0.899, 3.3],
  ["Philipp Grubauer", "SEA", 15, 12, 367, 0.894, 0.9],
  ["Connor Hellebuyck", "NJ", 15, 15, 372, 0.911, 7.4],
  ["Anthony Stolarz", "TOR", 15, 15, 427, 0.906, 6.4],
  ["Daniel Vladar", "PHI", 15, 15, 391, 0.88, -5.5],
  ["Jet Greaves", "CBJ", 14, 13, 364, 0.893, 0.6],
  ["Jake Allen", "NJ", 13, 12, 345, 0.875, -5.5],
  ["Sebastian Cossa", "UTA", 13, 12, 311, 0.868, -7.2],
  ["Samuel Ersson", "OTT", 13, 10, 307, 0.886, -1.6],
  ["Sergei Murashov", "PIT", 13, 13, 379, 0.889, -0.8],
  ["Alex Nedeljkovic", "SJ", 13, 12, 379, 0.873, -6.8],
  ["Akira Schmid", "FLA", 13, 12, 329, 0.888, -1.2],
  ["Daniil Tarasov", "DET", 13, 11, 315, 0.921, 9.2],
  ["Nico Daws", "NJ", 4, 4, 86, 0.872, -1.7],
  ["Nico Daws", "WPG", 9, 7, 232, 0.914, 5.2],
  ["Brandon Bussi", "CAR", 12, 12, 302, 0.901, 2.8],
  ["Jakub Dobes", "MTL", 12, 12, 295, 0.861, -8.9],
  ["Tristan Jarry", "EDM", 12, 12, 332, 0.907, 4.1],
  ["Kevin Lankinen", "VAN", 12, 10, 288, 0.826, -19.7],
  ["Anton Forsberg", "LA", 11, 10, 282, 0.904, 3.7],
  ["Colten Ellis", "BUF", 10, 9, 229, 0.873, -4.1],
  ["Ville Husso", "ANA", 10, 7, 196, 0.857, -6.7],
  ["Semyon Varlamov", "NYI", 10, 9, 256, 0.895, 0.8],
  ["Scott Wedgewood", "COL", 10, 10, 268, 0.896, 1.1],
  ["Justus Annunen", "NSH", 9, 8, 224, 0.871, -4.6],
  ["Jordan Binnington", "STL", 9, 9, 283, 0.855, -10.2],
  ["Laurent Brossoit", "ANA", 8, 8, 200, 0.87, -4.3],
  ["Casey DeSmith", "DAL", 8, 7, 168, 0.875, -2.7],
  ["Michael DiPietro", "BOS", 8, 7, 205, 0.917, 5.3],
  ["Joonas Korpisalo", "NYR", 8, 8, 246, 0.894, 0.7],
  ["Charlie Lindgren", "WSH", 8, 6, 185, 0.849, -7.9],
  ["Dennis Hildeby", "TB", 7, 7, 177, 0.864, -4.8],
  ["Clay Stevenson", "WPG", 5, 4, 123, 0.87, -2.6],
  ["Clay Stevenson", "WSH", 1, 1, 16, 0.938, 0.7],
  ["Drew Commesso", "CHI", 5, 3, 113, 0.92, 3.3],
  ["Alex Lyon", "BUF", 5, 4, 136, 0.897, 0.8],
  ["Igor Shesterkin", "NYR", 5, 5, 109, 0.927, 3.8],
  ["Arvid Soderblom", "CHI", 5, 4, 133, 0.842, -6.5],
  ["Jonas Johansson", "OTT", 4, 4, 105, 0.848, -4.6],
  ["Filip Gustavsson", "MIN", 3, 3, 63, 0.905, 0.8],
  ["Niklas Kokko", "SEA", 3, 3, 100, 0.89, -0.1],
  ["Calvin Pickard", "MIN", 3, 3, 76, 0.855, -2.7],
  ["Ilya Nabokov", "COL", 2, 2, 44, 0.886, -0.2],
  ["Michal Postava", "DET", 2, 1, 35, 0.886, -0.2],
];
// puck drop ET. [date, time, away, home, homePuckLine(-1.5/+1.5), total, mlAway, mlHome, tv, extra]
// extra: plAway/plHome puck line prices, over/under prices, gA/gH starting goalies, gsA/gsH status (Confirmed/Likely/Unconfirmed)
const NHL_GAMES = [
  ["2026-12-10", "19:00", "EDM", "BUF", 1.5, 6.5, -118, -102, "", {"plAway": 200, "plHome": -245, "over": -105, "under": -115, "gA": "Devon Levi", "gH": "Colten Ellis", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-10", "19:00", "ANA", "MTL", -1.5, 6.5, 136, -162, "", {"plAway": -170, "plHome": 142, "over": -135, "under": 114, "gA": "Ville Husso", "gH": "Jacob Fowler", "gsA": "Unconfirmed", "gsH": "Confirmed"}],
  ["2026-12-10", "19:00", "VGK", "OTT", -1.5, 5.5, 105, -125, "", {"plAway": -238, "plHome": 195, "over": -122, "under": 102, "gA": "Carter Hart", "gH": "Linus Ullmark", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-10", "19:00", "BOS", "TB", -1.5, 5.5, 130, -155, "", {"plAway": -198, "plHome": 164, "over": -130, "under": 110, "gA": "Jeremy Swayman", "gH": "Andrei Vasilevskiy", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-10", "19:00", "PIT", "FLA", -1.5, 6.5, 150, -180, "", {"plAway": -162, "plHome": 136, "over": -115, "under": -105, "gA": "Sergei Murashov", "gH": "Jacob Markstrom", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-10", "19:00", "CGY", "NYI", -1.5, 5.5, 145, -175, "", {"plAway": -180, "plHome": 150, "over": -135, "under": 114, "gA": "Dustin Wolf", "gH": "Ilya Sorokin", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-10", "19:00", "MIN", "CBJ", 1.5, 5.5, -162, 136, "", {"plAway": 170, "plHome": -205, "over": -125, "under": 105, "gA": "Jesper Wallstedt", "gH": "Cam Talbot", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-10", "19:00", "CHI", "WPG", -1.5, 6.5, 190, -230, "", {"plAway": -135, "plHome": 114, "over": 114, "under": -135, "gA": "Spencer Knight", "gH": "Stuart Skinner", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-10", "21:00", "STL", "UTA", -1.5, 6.5, 110, -130, "", {"plAway": -230, "plHome": 190, "over": -102, "under": -118, "gA": "Joel Hofer", "gH": "Karel Vejmelka", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-10", "21:00", "NSH", "VAN", 1.5, 6.5, -225, 185, "", {"plAway": 114, "plHome": -135, "over": -108, "under": -112, "gA": "Juuse Saros", "gH": "Leevi Merilainen", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-10", "21:30", "WSH", "SEA", 1.5, 6.5, -180, 150, "", {"plAway": 130, "plHome": -155, "over": -122, "under": 102, "gA": "Logan Thompson", "gH": "Niklas Kokko", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
];
const NHL_VENUES={ANA:"Honda Center",BOS:"TD Garden",BUF:"KeyBank Center",CGY:"Scotiabank Saddledome",CAR:"Lenovo Center",CHI:"United Center",COL:"Ball Arena",CBJ:"Nationwide Arena",DAL:"American Airlines Center",DET:"Little Caesars Arena",EDM:"Rogers Place",FLA:"Amerant Bank Arena",LA:"Crypto.com Arena",MIN:"Grand Casino Arena",MTL:"Bell Centre",NSH:"Bridgestone Arena",NJ:"Prudential Center",NYI:"UBS Arena",NYR:"Madison Square Garden",OTT:"Canadian Tire Centre",PHI:"Xfinity Mobile Arena",PIT:"PPG Paints Arena",SJ:"SAP Center",SEA:"Climate Pledge Arena",STL:"Enterprise Center",TB:"Benchmark International Arena",TOR:"Scotiabank Arena",UTA:"Delta Center",VAN:"Rogers Arena",VGK:"T-Mobile Arena",WSH:"Capital One Arena",WPG:"Canada Life Centre"};

const NFL_NAMES={ARI:"Cardinals",ATL:"Falcons",BAL:"Ravens",BUF:"Bills",CAR:"Panthers",CHI:"Bears",CIN:"Bengals",CLE:"Browns",DAL:"Cowboys",DEN:"Broncos",DET:"Lions",GB:"Packers",HOU:"Texans",IND:"Colts",JAX:"Jaguars",KC:"Chiefs",LA:"Rams",LAC:"Chargers",LV:"Raiders",MIA:"Dolphins",MIN:"Vikings",NE:"Patriots",NO:"Saints",NYG:"Giants",NYJ:"Jets",PHI:"Eagles",PIT:"Steelers",SEA:"Seahawks",SF:"49ers",TB:"Buccaneers",TEN:"Titans",WAS:"Commanders"};

// ===================== MODEL =====================
const LEAGUES = {
  nfl: { key:"nfl", label:"NFL", weekLabel:"Week 14", dataDate:"2026-12-08", linesAt:"2026-12-09T15:39Z",
    cfg:{basePts:22.0, plays:62, regress:0.55, sdMargin:13.5, sdTotal:13.0, srScale:2.4, passScale:0.65, wModel:0.40, hfa:1.5, keys:[3,7]},
    footer:"Lines: DraftKings via ESPN, Dec 9. Byes: ARI, DAL. Vikings–Patriots is Thursday night. Team ratings do not account for injuries. Finished games drop off once they end.",
  },
  cfb: { key:"cfb", label:"CFB", weekLabel:"Championship Week", dataDate:"2026-11-29", linesAt:"2026-12-03T16:57Z",
    cfg:{basePts:28.0, plays:68, regress:0.40, sdMargin:15.5, sdTotal:15.0, srScale:2.5, passScale:0.65, wModel:0.30, hfa:2.5, keys:[3,7], calibrateTotals:true},
    footer:"Lines: DraftKings via ESPN, Dec 3 at 11 AM CT. Team stats (EPA per play, success rate, pass EPA) through Nov 28. Conference title games at neutral sites get no home edge. UCLA is starting a backup QB; the model takes 5 points off UCLA. Finished games drop off once they end.",
  },
  nba: { key:"nba", label:"NBA", weekLabel:"Thu Dec 10", dataDate:"2026-12-07", linesAt:"2026-12-10T13:44Z",
    cfg:{basePts:115, plays:100, regress:0.85, sdMargin:12.5, sdTotal:18.0, wModel:0.40, hfa:2.0, keys:[], anchorTotals:false, wTotal:0.25},
    footer:"Lines from DraftKings via ESPN, Dec 10. Finished games drop off once they end.",
  },
  nhl: { key:"nhl", label:"NHL", beta:true, weekLabel:"Thu Dec 10", dataDate:"2026-12-10", xgDate:"2026-11-23", linesAt:"2026-12-10T13:44Z",
    cfg:{regressGP:8, wShots:0.5, hfa:0.20, wModel:0.65, goaliePrior:600, maxGoals:12, tieBoost:1.35, wXG:0.75, otGoals:0.08},
    footer:"Beta. Lines from DraftKings via ESPN, Dec 10. Starting goalies from Daily Faceoff. Finished games drop off once they end.",
  },
  cbb: { key:"cbb", label:"CBB", weekLabel:"Thu Dec 10", dataDate:"2026-12-04", linesAt:"2026-12-10T13:44Z",
    cfg:{basePts:70, plays:68, regress:1.0, sdMargin:10.5, sdGrow:0.12, sdTotal:12.0, wModel:0.35, bigStart:20, bigK:0.027, wTotal:0.33, hfa:3.2, keys:[]},
    footer:"Lines from DraftKings via ESPN, Dec 10. Games without a posted line are left off. Finished games drop off once they end.",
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
