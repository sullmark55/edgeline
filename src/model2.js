// ===================== DATA (swap weekly) =====================
const NFL_CSV = `/*NFLCSV*/`;
const CFB_ROWS = /*CFBROWS*/; // [team, conf, offPPA, defPPA, offSR, defSR, offPassPPA, defPassPPA, offPlays]

// Game rows: [dateYYYY-MM-DD, timeET "HH:MM", away, home, homeSpread, total, mlAway, mlHome, tv, extra]
// homeSpread: home team's line (negative = home favored).
const NFL_GAMES = [
  ["2026-12-03", "20:15", "KC", "LA", 2.5, 42.5, -126, 106, "Prime"],
  ["2026-12-06", "13:00", "SF", "NYG", 6.5, 45.5, -299, 244, ""],
  ["2026-12-06", "13:00", "CIN", "CLE", 7, 42.5, -330, 266, ""],
  ["2026-12-06", "13:00", "DET", "ATL", 5.5, 54.5, -262, 215, ""],
  ["2026-12-06", "13:00", "GB", "NO", 6, 43.5, -286, 234, ""],
  ["2026-12-06", "13:00", "JAX", "CHI", -3, 45.5, 134, -159, ""],
  ["2026-12-06", "13:00", "LAC", "TB", -6.5, 40.5, 265, -328, ""],
  ["2026-12-06", "13:00", "WAS", "TEN", 4.5, 44.5, -217, 181, ""],
  ["2026-12-06", "16:05", "MIA", "DEN", -16.5, 36.5, 800, -1340, "", {"note": "Miami starting a backup QB"}],
  ["2026-12-06", "16:05", "PHI", "ARI", 4.5, 38.5, -203, 170, ""],
  ["2026-12-06", "16:25", "BUF", "NE", 9.5, 42.5, -520, 396, ""],
  ["2026-12-06", "16:25", "CAR", "MIN", -7, 44.5, 261, -323, ""],
  ["2026-12-06", "20:20", "HOU", "PIT", 2.5, 38.5, -135, 116, "NBC"],
  ["2026-12-07", "20:15", "DAL", "SEA", -6.5, 51.5, 241, -295, "ESPN"],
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
  ["SAS", "Spurs", 117.9, 108.9, 98.6, 23],
  ["HOU", "Rockets", 119.3, 112.1, 97.1, 22],
  ["BOS", "Celtics", 114.7, 108.4, 96.5, 22],
  ["MIN", "Timberwolves", 113.9, 108.0, 100.6, 23],
  ["POR", "Trail Blazers", 116.3, 111.0, 99.9, 22],
  ["DET", "Pistons", 112.8, 108.9, 97.7, 21],
  ["OKC", "Thunder", 114.1, 110.4, 98.8, 22],
  ["LAL", "Lakers", 116.6, 113.0, 98.9, 22],
  ["MEM", "Grizzlies", 115.9, 112.9, 98.6, 23],
  ["NYK", "Knicks", 114.0, 111.0, 95.7, 22],
  ["TOR", "Raptors", 115.1, 113.1, 97.0, 21],
  ["DEN", "Nuggets", 116.0, 114.6, 98.6, 20],
  ["PHI", "76ers", 114.0, 112.7, 99.3, 23],
  ["MIA", "Heat", 116.3, 115.1, 101.3, 21],
  ["ATL", "Hawks", 112.0, 110.9, 101.9, 21],
  ["GSW", "Warriors", 112.4, 112.0, 98.9, 21],
  ["ORL", "Magic", 112.3, 112.8, 96.2, 20],
  ["DAL", "Mavericks", 111.9, 112.6, 99.6, 21],
  ["CLE", "Cavaliers", 115.3, 116.2, 99.8, 22],
  ["PHX", "Suns", 113.8, 115.0, 97.5, 21],
  ["IND", "Pacers", 112.0, 113.5, 100.7, 22],
  ["UTA", "Jazz", 109.6, 113.2, 100.0, 23],
  ["LAC", "Clippers", 110.6, 115.0, 99.1, 21],
  ["CHI", "Bulls", 112.2, 117.2, 101.6, 21],
  ["CHA", "Hornets", 109.5, 115.0, 95.3, 20],
  ["NOP", "Pelicans", 111.7, 117.3, 100.6, 23],
  ["WAS", "Wizards", 110.6, 116.6, 98.8, 22],
  ["MIL", "Bucks", 110.8, 117.1, 100.4, 23],
  ["BKN", "Nets", 111.1, 118.9, 98.4, 21],
  ["SAC", "Kings", 108.5, 117.0, 99.7, 21],
];
// tip times ET
const NBA_GAMES = [
  ["2026-12-05", "19:30", "BOS", "DET", 4.5, 206.5, -185, 155, ""],
  ["2026-12-05", "22:00", "MEM", "POR", -3.5, 224.5, 145, -173, ""],
];
const NBA_VENUES={NYK:"Madison Square Garden",MIN:"Target Center",CHI:"United Center",DEN:"Ball Arena",PHX:"Mortgage Matchup Center",ATL:"State Farm Arena",DAL:"American Airlines Center",CLE:"Rocket Arena",MIL:"Fiserv Forum",BOS:"TD Garden",CHA:"Spectrum Center",IND:"Gainbridge Fieldhouse",UTA:"Delta Center",GSW:"Chase Center",SAC:"Golden 1 Center",PHI:"Xfinity Mobile Arena",OKC:"Paycom Center",DET:"Little Caesars Arena",NYK:"Madison Square Garden",SAS:"Frost Bank Center",ORL:"Kia Center",WAS:"Capital One Arena",BKN:"Barclays Center",MIA:"Kaseya Center",TOR:"Scotiabank Arena",MEM:"FedExForum",NOP:"Smoothie King Center",HOU:"Toyota Center",LAL:"Crypto.com Arena",POR:"Moda Center",LAC:"Intuit Dome"};

// CBB: KenPom ratings (pasted from kenpom.com, Nov 5). [team, conf, W-L, AdjO, AdjD, AdjT, AdjEM]
const CBB_ROWS = /*CBBROWS*/;
// tip times ET. [date, time, away, home, homeSpread, total, mlAway, mlHome, tv, extra]; null moneyline = not posted
const CBB_GAMES = [
  ["2026-12-05", "12:00", "Louisville", "Michigan", 5.5, 164.5, -230, 190, ""],
  ["2026-12-05", "12:00", "Memphis", "Baylor", -10.5, 158.5, 425, -575, ""],
  ["2026-12-05", "12:00", "Arizona", "St. John's", -3.5, 167.5, 130, -155, ""],
  ["2026-12-05", "12:00", "Dayton", "Florida State", -10.5, 153.5, 410, -550, ""],
  ["2026-12-05", "12:00", "Providence", "Rhode Island", 5.5, 140.5, -238, 195, ""],
  ["2026-12-05", "12:00", "Arizona State", "Oklahoma", 1.5, 141.5, -125, 105, ""],
  ["2026-12-05", "12:30", "Florida Atlantic", "St. Bonaventure", -6.5, 150.5, 230, -285, ""],
  ["2026-12-05", "13:00", "App State", "Kentucky", -17.5, 143.5, 1400, -3200, ""],
  ["2026-12-05", "13:00", "Nebraska", "Creighton", -1.5, 155.5, 102, -122, ""],
  ["2026-12-05", "14:00", "Western Kentucky", "Evansville", 9.5, 150.5, -425, 330, ""],
  ["2026-12-05", "14:00", "Hofstra", "LSU", -25.5, 142.5, 2200, -8000, ""],
  ["2026-12-05", "14:00", "St. Thomas", "Bucknell", 9.5, 145.5, -440, 340, ""],
  ["2026-12-05", "14:00", "LIU", "George Washington", -20.5, 149.5, 1600, -4000, ""],
  ["2026-12-05", "14:00", "Illinois State", "Chicago State", 13.5, 138.5, -1100, 700, ""],
  ["2026-12-05", "14:00", "Wright State", "Green Bay", 5.5, 145.5, -230, 190, ""],
  ["2026-12-05", "14:00", "TCU", "Notre Dame", 1.5, 152.5, -110, -110, ""],
  ["2026-12-05", "14:00", "Furman", "UNC Greensboro", 7.5, 151.5, -325, 260, ""],
  ["2026-12-05", "14:00", "Richmond", "Old Dominion", -1.5, 140.5, -108, -112, ""],
  ["2026-12-05", "14:00", "Western Michigan", "Bowling Green", -1.5, 144.5, -108, -112, ""],
  ["2026-12-05", "14:00", "Wisconsin", "Marquette", -6.5, 143.5, 220, -270, ""],
  ["2026-12-05", "14:15", "New Mexico State", "New Mexico", -18.5, 149.5, 1400, -3200, ""],
  ["2026-12-05", "14:30", "Drake", "Michigan State", -23.5, 142.5, 2000, -6500, ""],
  ["2026-12-05", "15:00", "Washington", "Utah", -1.5, 142.5, -105, -115, ""],
  ["2026-12-05", "15:00", "Tarleton State", "Pittsburgh", -22.5, 147.5, 2000, -6500, ""],
  ["2026-12-05", "15:15", "Saint Mary's", "Oklahoma State", -6.5, 159.5, 220, -270, ""],
  ["2026-12-05", "16:00", "Oral Roberts", "Arkansas", -23.5, 151.5, 2000, -6500, ""],
  ["2026-12-05", "16:00", "USC", "Oregon", 4.5, 154.5, -218, 180, ""],
  ["2026-12-05", "16:00", "Northwestern", "BYU", -14.5, 149.5, 800, -1350, ""],
  ["2026-12-05", "16:00", "San Diego", "Wyoming", -9.5, 143.5, 370, -485, ""],
  ["2026-12-05", "16:00", "Sacramento State", "Utah Valley", -7.5, 154.5, 260, -325, ""],
  ["2026-12-05", "16:00", "North Dakota", "UTEP", -12.5, 144.5, 600, -900, ""],
  ["2026-12-05", "16:30", "UNLV", "San Diego State", -8.5, 155.5, 310, -395, ""],
  ["2026-12-05", "16:30", "Virginia Tech", "West Virginia", -7.5, 146.5, 280, -355, ""],
  ["2026-12-05", "16:45", "Temple", "Penn", 2.5, 152.5, -125, 105, ""],
  ["2026-12-05", "17:00", "Houston Christian", "McNeese", -10.5, 142.5, 440, -600, ""],
  ["2026-12-05", "17:00", "Stetson", "Miami", -36.5, 152.5, null, null, ""],
  ["2026-12-05", "17:00", "Samford", "Tennessee Tech", -8.5, 171.5, 280, -355, ""],
  ["2026-12-05", "17:00", "Miami (OH)", "Buffalo", 6.5, 155.5, -278, 225, ""],
  ["2026-12-05", "17:30", "Texas State", "Houston", -22.5, 136.5, 2000, -6500, ""],
  ["2026-12-05", "17:30", "SMU", "DePaul", -7.5, 146.5, 250, -310, ""],
  ["2026-12-05", "18:00", "Tennessee State", "Florida A&M", 19.5, 150.5, -2800, 1300, "", {"venue": "Washington, D.C.", "hfa": 0, "note": "Chris Paul HBCU Classic — neutral site"}],
  ["2026-12-05", "18:00", "Kent State", "Toledo", -2.5, 152.5, 124, -148, ""],
  ["2026-12-05", "18:30", "Montana", "Utah State", -25.5, 151.5, 3000, -10000, ""],
  ["2026-12-05", "19:00", "Valparaiso", "UNC Wilmington", -5.5, 154.5, 210, -258, ""],
  ["2026-12-05", "19:00", "Kansas City", "Duquesne", -10.5, 140.5, 400, -535, ""],
  ["2026-12-05", "19:00", "Bethune Cookman", "Marshall", -6.5, 153.5, 215, -265, ""],
  ["2026-12-05", "19:00", "Boise State", "Wichita State", -5.5, 160.5, 205, -250, ""],
  ["2026-12-05", "19:00", "Long Beach State", "Cal State Fullerton", -8.5, 158.5, 300, -380, ""],
  ["2026-12-05", "19:00", "UMass Lowell", "Boston College", -17.5, 133.5, 1200, -2400, ""],
  ["2026-12-05", "19:30", "Saint Joseph's", "Villanova", -10.5, 144.5, 390, -520, ""],
  ["2026-12-05", "20:00", "East Texas A&M", "Stephen F. Austin", -11.5, 142.5, 500, -700, ""],
  ["2026-12-05", "20:00", "Montana State", "Northern Arizona", 7.5, 141.5, -325, 260, ""],
  ["2026-12-05", "20:00", "Santa Clara", "Grand Canyon", -7.5, 164.5, 260, -325, ""],
  ["2026-12-05", "20:00", "Purdue", "Iowa State", -8.5, 139.5, 285, -360, ""],
  ["2026-12-05", "20:00", "Xavier", "Cincinnati", -4.5, 152.5, 170, -205, ""],
  ["2026-12-05", "20:30", "Southern Miss", "Oregon State", -17.5, 158.5, 1200, -2400, ""],
  ["2026-12-05", "21:00", "Cal Poly", "UC Santa Barbara", -11.5, 158.5, 550, -800, ""],
  ["2026-12-05", "21:00", "Seattle", "San José State", 2.5, 146.5, -142, 120, ""],
  ["2026-12-05", "22:00", "UC San Diego", "UC Irvine", -7.5, 152.5, 260, -325, ""],
  ["2026-12-05", "22:00", "Colorado State", "Colorado", -4.5, 149.5, 154, -185, ""],
  ["2026-12-05", "23:30", "Gonzaga", "UCLA", -1.5, 151.5, 105, -125, "", {"venue": "Honda Center, Anaheim", "hfa": 0, "note": "Gonzaga–UCLA series — neutral site"}],
];

// NHL (beta): team stats per game (Kalshi team stats page) and goalie stats (hockey-reference).
// [abbr, nickname, gp, goalsFor/gp, goalsAgainst/gp, shotsFor/gp, shotsAgainst/gp, PP%, PK%]
const NHL_TEAMS = [
  ["COL", "Avalanche", 28, 4.11, 2.71, 30.5, 27.3, 23.7, 82.9],
  ["CAR", "Hurricanes", 28, 4.04, 2.14, 33.9, 22.6, 25.0, 83.7],
  ["NJ", "Devils", 29, 3.76, 2.9, 32.2, 25.9, 21.1, 69.7],
  ["ANA", "Ducks", 29, 3.69, 3.79, 26.7, 25.9, 33.7, 76.5],
  ["EDM", "Oilers", 31, 3.68, 2.87, 24.9, 27.2, 29.8, 79.0],
  ["MIN", "Wild", 31, 3.65, 2.39, 28.5, 25.8, 22.9, 77.5],
  ["VGK", "Golden Knights", 30, 3.47, 2.83, 29.0, 25.8, 28.7, 81.3],
  ["WSH", "Capitals", 26, 3.46, 3.62, 29.1, 26.7, 24.3, 77.6],
  ["BOS", "Bruins", 27, 3.41, 2.85, 27.6, 27.6, 21.8, 80.6],
  ["TB", "Lightning", 27, 3.37, 2.89, 28.1, 24.8, 19.5, 77.5],
  ["UTA", "Mammoth", 31, 3.29, 3.52, 29.3, 25.6, 28.9, 72.4],
  ["STL", "Blues", 28, 3.21, 3.18, 26.1, 29.8, 21.9, 81.3],
  ["FLA", "Panthers", 29, 3.21, 2.83, 28.6, 25.3, 21.8, 84.1],
  ["NSH", "Predators", 28, 3.14, 2.75, 26.8, 29.1, 21.8, 90.1],
  ["OTT", "Senators", 30, 3.13, 2.93, 26.4, 26.4, 11.4, 78.0],
  ["SEA", "Kraken", 26, 3.12, 3.38, 24.8, 29.3, 18.8, 68.8],
  ["BUF", "Sabres", 28, 3.11, 3.25, 26.8, 28.0, 15.9, 73.3],
  ["WPG", "Jets", 30, 3.1, 3.2, 27.2, 28.2, 22.6, 75.0],
  ["TOR", "Maple Leafs", 30, 3.03, 3.27, 27.4, 28.8, 27.2, 83.3],
  ["NYI", "Islanders", 28, 2.96, 2.82, 25.9, 28.8, 16.4, 84.0],
  ["PIT", "Penguins", 28, 2.96, 3.5, 28.1, 27.4, 18.7, 77.8],
  ["NYR", "Rangers", 28, 2.93, 2.79, 26.7, 26.9, 22.2, 86.0],
  ["DAL", "Stars", 28, 2.89, 2.57, 26.3, 24.1, 22.5, 89.1],
  ["LA", "Kings", 26, 2.88, 3.31, 27.0, 27.9, 22.8, 70.7],
  ["MTL", "Canadiens", 29, 2.72, 3.03, 27.2, 27.1, 12.3, 77.7],
  ["VAN", "Canucks", 30, 2.63, 4.37, 22.7, 30.9, 19.0, 59.4],
  ["CHI", "Blackhawks", 29, 2.59, 3.69, 22.4, 30.3, 24.7, 81.1],
  ["PHI", "Flyers", 31, 2.58, 3.35, 24.7, 27.4, 19.8, 78.3],
  ["SJ", "Sharks", 31, 2.58, 3.9, 27.3, 30.5, 20.4, 70.6],
  ["CBJ", "Blue Jackets", 26, 2.46, 3.08, 27.2, 28.3, 17.5, 75.0],
  ["CGY", "Flames", 30, 2.43, 3.33, 27.7, 29.4, 22.9, 81.3],
  ["DET", "Red Wings", 28, 2.43, 2.86, 28.0, 25.4, 21.1, 73.0],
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
  ["Jesper Wallstedt", "MIN", 26, 26, 679, 0.915, 15.7],
  ["Spencer Knight", "CHI", 23, 23, 670, 0.891, -0.3],
  ["Jake Oettinger", "DAL", 22, 21, 501, 0.91, 9.3],
  ["Leevi Merilainen", "VAN", 21, 19, 614, 0.884, -4.4],
  ["Juuse Saros", "NSH", 21, 20, 600, 0.915, 14.1],
  ["Stuart Skinner", "WPG", 21, 21, 561, 0.888, -2.1],
  ["Yaroslav Askarov", "SJ", 20, 19, 572, 0.888, -2.0],
  ["Mackenzie Blackwood", "COL", 20, 19, 512, 0.906, 7.5],
  ["Joel Hofer", "STL", 20, 20, 581, 0.917, 15.0],
  ["Ilya Sorokin", "NYI", 20, 20, 575, 0.915, 13.4],
  ["Jeremy Swayman", "BOS", 20, 20, 534, 0.899, 3.9],
  ["Andrei Vasilevskiy", "TB", 20, 20, 486, 0.901, 4.7],
  ["Karel Vejmelka", "UTA", 20, 19, 478, 0.874, -9.1],
  ["Logan Thompson", "WSH", 19, 19, 482, 0.886, -2.7],
  ["Jacob Fowler", "MTL", 18, 18, 503, 0.913, 10.6],
  ["Dylan Garand", "NYR", 18, 16, 430, 0.905, 5.6],
  ["Pyotr Kochetkov", "CAR", 17, 17, 355, 0.91, 6.5],
  ["Darcy Kuemper", "LA", 17, 17, 459, 0.889, -1.2],
  ["Devon Levi", "EDM", 17, 17, 457, 0.899, 2.6],
  ["Ukko-Pekka Luukkonen", "BUF", 17, 16, 444, 0.887, -1.8],
  ["Jacob Markstrom", "FLA", 17, 17, 410, 0.9, 3.5],
  ["Arturs Silovs", "PIT", 17, 17, 434, 0.876, -6.9],
  ["Linus Ullmark", "OTT", 17, 17, 404, 0.926, 13.8],
  ["Dustin Wolf", "CGY", 17, 16, 461, 0.881, -5.0],
  ["Sergei Bobrovsky", "TOR", 16, 16, 469, 0.881, -5.1],
  ["Joey Daccord", "SEA", 16, 13, 369, 0.886, -2.0],
  ["John Gibson", "DET", 16, 16, 358, 0.869, -8.2],
  ["Carter Hart", "VGK", 16, 16, 408, 0.887, -1.7],
  ["Joseph Woll", "PHI", 16, 16, 453, 0.887, -1.9],
  ["Lukas Dostal", "ANA", 15, 14, 361, 0.856, -12.8],
  ["Philipp Grubauer", "SEA", 15, 12, 367, 0.894, 0.8],
  ["Adin Hill", "VGK", 15, 14, 362, 0.903, 4.3],
  ["Cam Talbot", "CBJ", 15, 14, 403, 0.906, 5.7],
  ["Daniel Vladar", "PHI", 15, 15, 391, 0.88, -5.6],
  ["Connor Hellebuyck", "NJ", 14, 14, 349, 0.911, 6.9],
  ["Anthony Stolarz", "TOR", 14, 14, 388, 0.907, 6.1],
  ["Devin Cooley", "CGY", 13, 13, 382, 0.911, 7.4],
  ["Sebastian Cossa", "UTA", 13, 12, 312, 0.869, -7.2],
  ["Jet Greaves", "CBJ", 13, 12, 328, 0.887, -1.4],
  ["Daniil Tarasov", "DET", 13, 11, 314, 0.92, 9.1],
  ["Jake Allen", "NJ", 12, 11, 313, 0.875, -5.0],
  ["Samuel Ersson", "OTT", 12, 9, 274, 0.876, -4.3],
  ["Tristan Jarry", "EDM", 12, 12, 332, 0.907, 4.0],
  ["Alex Nedeljkovic", "SJ", 12, 12, 362, 0.87, -7.7],
  ["Akira Schmid", "FLA", 12, 11, 300, 0.887, -1.5],
  ["Brandon Bussi", "CAR", 11, 11, 277, 0.903, 3.0],
  ["Jakub Dobes", "MTL", 11, 11, 277, 0.859, -9.0],
  ["Kevin Lankinen", "VAN", 11, 9, 257, 0.825, -18.1],
  ["Sergei Murashov", "PIT", 11, 11, 327, 0.887, -1.5],
  ["Nico Daws", "NJ", 4, 4, 86, 0.872, -1.7],
  ["Nico Daws", "WPG", 7, 5, 159, 0.912, 3.2],
  ["Anton Forsberg", "LA", 10, 9, 258, 0.899, 2.0],
  ["Colten Ellis", "BUF", 9, 8, 203, 0.877, -3.0],
  ["Ville Husso", "ANA", 9, 7, 185, 0.854, -6.9],
  ["Semyon Varlamov", "NYI", 9, 8, 225, 0.893, 0.4],
  ["Scott Wedgewood", "COL", 9, 9, 249, 0.9, 2.0],
  ["Justus Annunen", "NSH", 8, 7, 196, 0.878, -2.7],
  ["Jordan Binnington", "STL", 8, 8, 248, 0.851, -10.1],
  ["Laurent Brossoit", "ANA", 8, 8, 200, 0.87, -4.3],
  ["Casey DeSmith", "DAL", 8, 7, 168, 0.875, -2.8],
  ["Michael DiPietro", "BOS", 8, 7, 205, 0.917, 5.2],
  ["Charlie Lindgren", "WSH", 8, 6, 185, 0.849, -7.9],
  ["Dennis Hildeby", "TB", 7, 7, 177, 0.864, -4.8],
  ["Joonas Korpisalo", "NYR", 6, 6, 178, 0.916, 4.3],
  ["Clay Stevenson", "WPG", 5, 4, 123, 0.87, -2.7],
  ["Clay Stevenson", "WSH", 1, 1, 16, 0.938, 0.7],
  ["Alex Lyon", "BUF", 5, 4, 136, 0.897, 0.8],
  ["Igor Shesterkin", "NYR", 5, 5, 109, 0.927, 3.8],
  ["Arvid Soderblom", "CHI", 5, 4, 133, 0.842, -6.6],
  ["Jonas Johansson", "OTT", 4, 4, 105, 0.848, -4.6],
  ["Drew Commesso", "CHI", 3, 2, 68, 0.912, 1.4],
  ["Calvin Pickard", "MIN", 3, 3, 76, 0.855, -2.8],
  ["Filip Gustavsson", "MIN", 2, 2, 46, 0.891, 0.0],
  ["Michal Postava", "DET", 2, 1, 35, 0.886, -0.2],
  ["Nikita Tolopilo", "VAN", 2, 2, 48, 0.875, -0.8],
  ["Matt Tomkins", "EDM", 2, 2, 50, 0.88, -0.6],
  ["Cooper Black", "FLA", 1, 1, 21, 0.857, -0.7],
  ["Niklas Kokko", "SEA", 1, 1, 23, 0.87, -0.5],
  ["Spencer Martin", "NYR", 1, 0, 18, 0.833, -1.0],
  ["Matt Murray", "NSH", 1, 1, 20, 0.9, 0.2],
  ["James Reimer", "NYR", 1, 1, 8, 0.625, -2.1],
  ["Arsenii Sergeev", "CGY", 1, 1, 34, 0.853, -1.3],
];
// puck drop ET. [date, time, away, home, homePuckLine(-1.5/+1.5), total, mlAway, mlHome, tv, extra]
// extra: plAway/plHome puck line prices, over/under prices, gA/gH starting goalies, gsA/gsH status (Confirmed/Likely/Unconfirmed)
const NHL_GAMES = [
  ["2026-12-05", "13:00", "DET", "BOS", -1.5, 5.5, 145, -175, "", {"plAway": -180, "plHome": 150, "over": -130, "under": 110, "gA": "John Gibson", "gH": "Jeremy Swayman", "gsA": "Confirmed", "gsH": "Confirmed"}],
  ["2026-12-05", "13:00", "FLA", "MTL", -1.5, 5.5, -108, -112, "", {"plAway": -278, "plHome": 225, "over": -130, "under": 110, "gA": "Jacob Markstrom", "gH": "Jacob Fowler", "gsA": "Unconfirmed", "gsH": "Confirmed"}],
  ["2026-12-05", "14:00", "CBJ", "NSH", -1.5, 6.5, 110, -130, "", {"plAway": -230, "plHome": 190, "over": 110, "under": -130, "gA": "Cam Talbot", "gH": "Juuse Saros", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-05", "15:00", "NJ", "PIT", 1.5, 6.5, -148, 124, "", {"plAway": 170, "plHome": -205, "over": -118, "under": -102, "gA": "Connor Hellebuyck", "gH": "Arturs Silovs", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-05", "15:30", "WSH", "CGY", 1.5, 6.5, -155, 130, "", {"plAway": 160, "plHome": -192, "over": -105, "under": -115, "gA": "Logan Thompson", "gH": "Dustin Wolf", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-05", "19:00", "TB", "OTT", -1.5, 5.5, 105, -125, "", {"plAway": -238, "plHome": 195, "over": -125, "under": 105, "gA": "Andrei Vasilevskiy", "gH": "Linus Ullmark", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-05", "19:00", "COL", "NYR", 1.5, 6.5, -142, 120, "", {"plAway": 180, "plHome": -218, "over": 110, "under": -130, "gA": "Scott Wedgewood", "gH": "Dylan Garand", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-05", "19:00", "TOR", "CAR", -1.5, 6.5, 240, -298, "", {"plAway": -102, "plHome": -118, "over": -115, "under": -105, "gA": "Sergei Bobrovsky", "gH": "Pyotr Kochetkov", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-05", "19:00", "WPG", "VGK", -1.5, 6.5, 136, -162, "", {"plAway": -180, "plHome": 150, "over": -110, "under": -110, "gA": "Stuart Skinner", "gH": "Adin Hill", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-05", "20:00", "PHI", "MIN", -1.5, 6.5, 190, -230, "", {"plAway": -135, "plHome": 114, "over": 114, "under": -135, "gA": "Joseph Woll", "gH": "Jesper Wallstedt", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-05", "22:00", "UTA", "LA", -1.5, 6.5, -105, -115, "", {"plAway": -258, "plHome": 210, "over": 100, "under": -120, "gA": "Karel Vejmelka", "gH": "Darcy Kuemper", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-05", "22:00", "DAL", "VAN", 1.5, 6.5, -340, 270, "", {"plAway": -162, "plHome": 136, "over": 110, "under": -130, "gA": "Jake Oettinger", "gH": "Leevi Merilainen", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
];
const NHL_VENUES={ANA:"Honda Center",BOS:"TD Garden",BUF:"KeyBank Center",CGY:"Scotiabank Saddledome",CAR:"Lenovo Center",CHI:"United Center",COL:"Ball Arena",CBJ:"Nationwide Arena",DAL:"American Airlines Center",DET:"Little Caesars Arena",EDM:"Rogers Place",FLA:"Amerant Bank Arena",LA:"Crypto.com Arena",MIN:"Grand Casino Arena",MTL:"Bell Centre",NSH:"Bridgestone Arena",NJ:"Prudential Center",NYI:"UBS Arena",NYR:"Madison Square Garden",OTT:"Canadian Tire Centre",PHI:"Xfinity Mobile Arena",PIT:"PPG Paints Arena",SJ:"SAP Center",SEA:"Climate Pledge Arena",STL:"Enterprise Center",TB:"Benchmark International Arena",TOR:"Scotiabank Arena",UTA:"Delta Center",VAN:"Rogers Arena",VGK:"T-Mobile Arena",WSH:"Capital One Arena",WPG:"Canada Life Centre"};

const NFL_NAMES={ARI:"Cardinals",ATL:"Falcons",BAL:"Ravens",BUF:"Bills",CAR:"Panthers",CHI:"Bears",CIN:"Bengals",CLE:"Browns",DAL:"Cowboys",DEN:"Broncos",DET:"Lions",GB:"Packers",HOU:"Texans",IND:"Colts",JAX:"Jaguars",KC:"Chiefs",LA:"Rams",LAC:"Chargers",LV:"Raiders",MIA:"Dolphins",MIN:"Vikings",NE:"Patriots",NO:"Saints",NYG:"Giants",NYJ:"Jets",PHI:"Eagles",PIT:"Steelers",SEA:"Seahawks",SF:"49ers",TB:"Buccaneers",TEN:"Titans",WAS:"Commanders"};

// ===================== MODEL =====================
const LEAGUES = {
  nfl: { key:"nfl", label:"NFL", weekLabel:"Week 13", dataDate:"2026-11-30", linesAt:"2026-12-03T16:53Z",
    cfg:{basePts:22.0, plays:62, regress:0.55, sdMargin:13.5, sdTotal:13.0, srScale:2.4, passScale:0.65, wModel:0.40, hfa:1.5, keys:[3,7]},
    footer:"Lines: DraftKings via ESPN, Dec 3. Byes: BAL, IND, NYJ, LV. Chiefs–Rams is Thursday night. Miami is starting a backup QB; the Miami moneyline only counts at +700 or better. Team ratings do not account for injuries (Pittsburgh's numbers still include games with Aaron Rodgers).",
  },
  cfb: { key:"cfb", label:"CFB", weekLabel:"Championship Week", dataDate:"2026-11-29", linesAt:"2026-12-03T16:57Z",
    cfg:{basePts:28.0, plays:68, regress:0.40, sdMargin:15.5, sdTotal:15.0, srScale:2.5, passScale:0.65, wModel:0.30, hfa:2.5, keys:[3,7], calibrateTotals:true},
    footer:"Lines: DraftKings via ESPN, Dec 3 at 11 AM CT. Team stats (EPA per play, success rate, pass EPA) through Nov 28. Conference title games at neutral sites get no home edge. UCLA is starting a backup QB; the model takes 5 points off UCLA. Finished games drop off once they end.",
  },
  nba: { key:"nba", label:"NBA", weekLabel:"Sat Dec 5", dataDate:"2026-12-03", linesAt:"2026-12-05T13:46Z",
    cfg:{basePts:115, plays:100, regress:0.85, sdMargin:12.5, sdTotal:18.0, wModel:0.40, hfa:2.0, keys:[], anchorTotals:false, wTotal:0.25},
    footer:"Lines from DraftKings via ESPN, Dec 5. Finished games drop off once they end.",
  },
  nhl: { key:"nhl", label:"NHL", beta:true, weekLabel:"Sat Dec 5", dataDate:"2026-12-05", xgDate:"2026-11-23", linesAt:"2026-12-05T13:46Z",
    cfg:{regressGP:8, wShots:0.5, hfa:0.20, wModel:0.65, goaliePrior:600, maxGoals:12, tieBoost:1.35, wXG:0.75, otGoals:0.08},
    footer:"Beta. Lines from DraftKings via ESPN, Dec 5. Starting goalies from Daily Faceoff. Finished games drop off once they end.",
  },
  cbb: { key:"cbb", label:"CBB", weekLabel:"Sat Dec 5", dataDate:"2026-12-04", linesAt:"2026-12-05T13:46Z",
    cfg:{basePts:70, plays:68, regress:1.0, sdMargin:10.5, sdGrow:0.12, sdTotal:12.0, wModel:0.35, bigStart:20, bigK:0.027, wTotal:0.33, hfa:3.2, keys:[]},
    footer:"Lines from DraftKings via ESPN, Dec 5. Games without a posted line are left off. Finished games drop off once they end.",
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
