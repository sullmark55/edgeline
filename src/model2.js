// ===================== DATA (swap weekly) =====================
const NFL_CSV = `/*NFLCSV*/`;
const CFB_ROWS = /*CFBROWS*/; // [team, conf, offPPA, defPPA, offSR, defSR, offPassPPA, defPassPPA, offPlays]

// Game rows: [dateYYYY-MM-DD, timeET "HH:MM", away, home, homeSpread, total, mlAway, mlHome, tv, extra]
// homeSpread: home team's line (negative = home favored).
const NFL_GAMES = [
  ["2026-12-03", "20:15", "KC", "LA", 2.5, 43.5, -130, 111, "Prime"],
  ["2026-12-06", "13:00", "SF", "NYG", 6, 45.5, -283, 232, ""],
  ["2026-12-06", "13:00", "CIN", "CLE", 7, 43.5, -362, 289, ""],
  ["2026-12-06", "13:00", "DET", "ATL", 5.5, 52.5, -258, 212, ""],
  ["2026-12-06", "13:00", "GB", "NO", 7, 44.5, -331, 267, ""],
  ["2026-12-06", "13:00", "JAX", "CHI", -3.5, 47.5, 160, -191, ""],
  ["2026-12-06", "13:00", "LAC", "TB", -7, 40.5, 299, -376, ""],
  ["2026-12-06", "13:00", "WAS", "TEN", 5.5, 48.5, -268, 220, ""],
  ["2026-12-06", "16:05", "MIA", "DEN", -14.5, 35.5, 810, -1340, ""],
  ["2026-12-06", "16:05", "PHI", "ARI", 4.5, 38.5, -222, 185, ""],
  ["2026-12-06", "16:25", "BUF", "NE", 9.5, 42.5, -480, 370, ""],
  ["2026-12-06", "16:25", "CAR", "MIN", -6.5, 43.5, 248, -306, ""],
  ["2026-12-06", "20:20", "HOU", "PIT", 2.5, 40.5, -147, 125, "NBC"],
  ["2026-12-07", "20:15", "DAL", "SEA", -6.5, 51.5, 244, -300, "ESPN"],
];
const NFL_VENUES={"BAL": "M&T Bank Stadium", "NO": "Caesars Superdome", "IND": "Lucas Oil Stadium", "CAR": "Bank of America Stadium", "MIA": "Hard Rock Stadium", "WAS": "Northwest Stadium", "PHI": "Lincoln Financial Field", "KC": "GEHA Field at Arrowhead Stadium", "LAC": "SoFi Stadium", "SF": "Levi's Stadium", "NE": "Gillette Stadium", "SEA": "Lumen Field", "CHI": "Soldier Field", "MIN": "U.S. Bank Stadium"};

const CFB_GAMES = [
  ["2026-12-04", "18:00", "Jacksonville State", "Liberty", -13.5, 52.5, 440, -600, "", {"note": "Conference USA Championship"}],
  ["2026-12-04", "19:00", "Louisiana Tech", "Georgia Southern", -3.5, 50.5, 130, -155, "", {"note": "Sun Belt Championship"}],
  ["2026-12-04", "20:00", "Texas Tech", "Utah", -2.5, 60.5, 120, -142, "", {"venue": "AT&T Stadium, Arlington", "hfa": 0, "note": "Big 12 Championship — neutral site"}],
  ["2026-12-04", "20:00", "San Diego State", "Boise State", -16.5, 57.5, 525, -750, "", {"note": "Pac-12 Championship"}],
  ["2026-12-05", "12:00", "Wake Forest", "Miami", -3, 58.5, 124, -148, "", {"venue": "Bank of America Stadium, Charlotte", "hfa": 0, "note": "ACC Championship — neutral site"}],
  ["2026-12-05", "12:00", "Toledo", "Buffalo", 7, 49.5, -265, 215, "", {"venue": "Ford Field, Detroit", "hfa": 0, "note": "MAC Championship — neutral site"}],
  ["2026-12-05", "16:00", "Texas", "Georgia", -9.5, 44.5, 245, -305, "", {"venue": "Mercedes-Benz Stadium, Atlanta", "hfa": 0, "note": "SEC Championship — neutral site"}],
  ["2026-12-05", "20:00", "North Texas", "UTSA", -7.5, 53.5, 230, -285, "", {"note": "American Championship"}],
  ["2026-12-05", "20:00", "Indiana", "UCLA", 13.5, 39.5, -520, 390, "", {"venue": "Lucas Oil Stadium, Indianapolis", "hfa": 0, "adjHome": -5, "note": "Big Ten Championship — neutral site. UCLA starting a backup QB: model takes 5 points off UCLA"}],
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
// NBA: Dunks & Threes team stats (SRS-adjusted), games through Sun Nov 29 2026.
// [abbr, name, aORTG, aDRTG, pace, gamesPlayed] — aORTG/aDRTG are points per 100 possessions scored/allowed, opponent-adjusted
const NBA_ROWS = [
  ["SAS", "Spurs", 117.7, 108.0, 98.6, 21],
  ["HOU", "Rockets", 119.4, 112.0, 97.2, 20],
  ["BOS", "Celtics", 114.5, 108.6, 96.5, 20],
  ["MIN", "Timberwolves", 113.6, 107.8, 100.6, 21],
  ["POR", "Trail Blazers", 116.5, 110.8, 99.9, 20],
  ["OKC", "Thunder", 114.6, 109.9, 99.2, 20],
  ["LAL", "Lakers", 116.5, 112.8, 99.0, 20],
  ["NYK", "Knicks", 114.2, 110.6, 95.6, 20],
  ["MEM", "Grizzlies", 116.8, 113.5, 98.9, 21],
  ["DET", "Pistons", 113.1, 110.1, 97.6, 19],
  ["DEN", "Nuggets", 116.7, 114.5, 98.6, 18],
  ["TOR", "Raptors", 114.8, 113.1, 96.9, 19],
  ["ATL", "Hawks", 112.1, 110.9, 102.2, 19],
  ["MIA", "Heat", 116.4, 115.4, 101.3, 19],
  ["GSW", "Warriors", 112.7, 111.8, 98.6, 20],
  ["PHI", "76ers", 113.9, 113.6, 99.5, 21],
  ["DAL", "Mavericks", 112.6, 112.3, 99.7, 19],
  ["PHX", "Suns", 114.5, 115.1, 97.6, 19],
  ["CLE", "Cavaliers", 115.5, 116.2, 99.9, 20],
  ["ORL", "Magic", 112.4, 113.3, 96.1, 19],
  ["IND", "Pacers", 111.2, 113.5, 100.8, 20],
  ["UTA", "Jazz", 109.8, 113.3, 99.6, 21],
  ["LAC", "Clippers", 110.5, 115.2, 99.0, 19],
  ["CHI", "Bulls", 112.3, 117.5, 101.8, 19],
  ["NOP", "Pelicans", 111.5, 117.0, 100.7, 21],
  ["WAS", "Wizards", 110.5, 116.3, 98.7, 20],
  ["CHA", "Hornets", 108.9, 115.1, 95.5, 18],
  ["MIL", "Bucks", 109.8, 117.4, 100.5, 21],
  ["SAC", "Kings", 109.1, 116.9, 99.8, 19],
  ["BKN", "Nets", 110.6, 119.3, 98.7, 19],
];
// tip times ET
const NBA_GAMES = [
  ["2026-12-01", "19:00", "IND", "CLE", -3.5, 238.5, 130, -155, ""],
  ["2026-12-01", "19:00", "MEM", "PHI", -5.5, 226.5, 180, -217, ""],
  ["2026-12-01", "19:30", "ATL", "MIA", -2.5, 235.5, 114, -135, ""],
  ["2026-12-01", "20:00", "NYK", "CHI", 8.5, 221.5, -324, 261, ""],
  ["2026-12-01", "20:30", "TOR", "HOU", -5.5, 217.5, 184, -222, ""],
  ["2026-12-01", "21:00", "LAC", "PHX", -6.5, 221.5, 202, -245, ""],
  ["2026-12-01", "22:00", "UTA", "GSW", -3.5, 215.5, 136, -162, ""],
  ["2026-12-01", "23:00", "MIN", "POR", -2.5, 219.5, 119, -141, ""],
];
const NBA_VENUES={NYK:"Madison Square Garden",MIN:"Target Center",CHI:"United Center",DEN:"Ball Arena",PHX:"Mortgage Matchup Center",ATL:"State Farm Arena",DAL:"American Airlines Center",CLE:"Rocket Arena",MIL:"Fiserv Forum",BOS:"TD Garden",CHA:"Spectrum Center",IND:"Gainbridge Fieldhouse",UTA:"Delta Center",GSW:"Chase Center",SAC:"Golden 1 Center",PHI:"Xfinity Mobile Arena",OKC:"Paycom Center",DET:"Little Caesars Arena",NYK:"Madison Square Garden",SAS:"Frost Bank Center",ORL:"Kia Center",WAS:"Capital One Arena",BKN:"Barclays Center",MIA:"Kaseya Center",TOR:"Scotiabank Arena",MEM:"FedExForum",NOP:"Smoothie King Center",HOU:"Toyota Center",LAL:"Crypto.com Arena",POR:"Moda Center",LAC:"Intuit Dome"};

// CBB: KenPom ratings (pasted from kenpom.com, Nov 5). [team, conf, W-L, AdjO, AdjD, AdjT, AdjEM]
const CBB_ROWS = /*CBBROWS*/;
// tip times ET. [date, time, away, home, homeSpread, total, mlAway, mlHome, tv, extra]; null moneyline = not posted
const CBB_GAMES = [
  ["2026-12-01", "11:00", "Southern Indiana", "West Georgia", -3.5, 148.5, 120, -142, ""],
  ["2026-12-01", "17:00", "Boston College", "Georgia", -10.5, 147.5, 340, -440, ""],
  ["2026-12-01", "18:00", "UNC Greensboro", "VMI", -3.5, 148.5, 130, -155, ""],
  ["2026-12-01", "18:30", "Villanova", "Temple", 9.5, 144.5, -470, 360, ""],
  ["2026-12-01", "18:30", "Columbia", "St. John's", -29.5, 152.5, 3500, -20000, ""],
  ["2026-12-01", "19:00", "Mercer", "Georgia State", -3.5, 150.5, 100, -120, ""],
  ["2026-12-01", "19:00", "Drexel", "Old Dominion", -5.5, 130.5, 205, -250, ""],
  ["2026-12-01", "19:00", "Little Rock", "Jacksonville State", -3.5, 147.5, 136, -162, ""],
  ["2026-12-01", "19:00", "Furman", "Troy", 3.5, 143.5, -175, 145, ""],
  ["2026-12-01", "19:00", "Wofford", "La Salle", -4.5, 154.5, 180, -218, ""],
  ["2026-12-01", "19:00", "Iowa", "Purdue", -1.5, 132.5, 110, -130, ""],
  ["2026-12-01", "19:00", "Alabama A&M", "Chattanooga", -12.5, 145.5, 575, -850, ""],
  ["2026-12-01", "19:00", "Jacksonville", "UCF", -18.5, 151.5, 1500, -3600, ""],
  ["2026-12-01", "19:00", "Mercyhurst", "West Virginia", -30.5, 131.5, null, null, ""],
  ["2026-12-01", "19:00", "South Carolina", "NC State", -8.5, 148.5, 320, -410, ""],
  ["2026-12-01", "19:00", "Auburn", "Clemson", 4.5, 147.5, -175, 145, ""],
  ["2026-12-01", "19:00", "Albany", "Penn State", -21.5, 149.5, 1500, -3600, ""],
  ["2026-12-01", "19:00", "The Citadel", "Charleston Southern", -4.5, 149.5, 160, -192, ""],
  ["2026-12-01", "19:00", "Brown", "Rhode Island", -14.5, 137.5, 490, -675, ""],
  ["2026-12-01", "19:00", "Southeastern Louisiana", "George Washington", -20.5, 145.5, 1400, -3200, ""],
  ["2026-12-01", "19:00", "Boston University", "Fordham", -8.5, 142.5, 340, -440, ""],
  ["2026-12-01", "19:00", "Pittsburgh", "Missouri", -5.5, 151.5, 260, -325, ""],
  ["2026-12-01", "19:00", "Stonehill", "Providence", -32.5, 143.5, null, null, ""],
  ["2026-12-01", "19:00", "Florida State", "Tennessee", -6.5, 149.5, 190, -230, ""],
  ["2026-12-01", "19:00", "Richmond", "East Carolina", 2.5, 149.5, -142, 120, ""],
  ["2026-12-01", "19:30", "New Haven", "Delaware State", -1.5, 129.5, null, null, ""],
  ["2026-12-01", "19:30", "Tennessee Tech", "Middle Tennessee", 2.5, 165.5, -170, 142, ""],
  ["2026-12-01", "19:30", "Belmont", "Western Kentucky", -8.5, 154.5, 280, -355, ""],
  ["2026-12-01", "19:30", "Arkansas", "North Carolina", 1.5, 152.5, -115, -105, ""],
  ["2026-12-01", "19:30", "Wagner", "Marquette", -37.5, 136.5, null, null, ""],
  ["2026-12-01", "20:00", "Mississippi Valley State", "Michigan", -44.5, 162.5, null, null, ""],
  ["2026-12-01", "20:00", "Alcorn State", "Iowa State", -42.5, 150.5, null, null, ""],
  ["2026-12-01", "20:00", "Rutgers", "Indiana", -11.5, 154.5, 525, -750, ""],
  ["2026-12-01", "20:00", "Stephen F. Austin", "SMU", -12.5, 150.5, 525, -750, ""],
  ["2026-12-01", "20:00", "Pepperdine", "Abilene Christian", 5.5, 151.5, -218, 180, ""],
  ["2026-12-01", "20:00", "Northern Iowa", "Kansas", -33.5, 158.5, null, null, ""],
  ["2026-12-01", "20:00", "North Alabama", "DePaul", -27.5, 137.5, 2000, -6500, ""],
  ["2026-12-01", "21:00", "UT Arlington", "Colorado State", -12.5, 153.5, 700, -1100, ""],
  ["2026-12-01", "21:00", "Wisconsin", "Northwestern", 6.5, 137.5, -270, 220, ""],
  ["2026-12-01", "21:00", "Ole Miss", "Virginia Tech", -1.5, 149.5, -102, -118, ""],
  ["2026-12-01", "21:00", "Portland", "UC Davis", -3.5, 147.5, 130, -155, ""],
  ["2026-12-01", "21:00", "Denver", "Air Force", -2.5, 160.5, 120, -142, ""],
  ["2026-12-01", "21:00", "UTEP", "Colorado", -9.5, 140.5, 285, -360, ""],
  ["2026-12-01", "21:00", "Wake Forest", "LSU", -11.5, 155.5, 440, -600, ""],
  ["2026-12-01", "21:00", "Texas", "Louisville", -4.5, 162.5, 180, -218, ""],
  ["2026-12-01", "21:00", "Syracuse", "Oklahoma", -4.5, 147.5, 185, -225, ""],
  ["2026-12-01", "21:00", "LSU New Orleans", "Arizona", -33.5, 161.5, null, null, ""],
  ["2026-12-01", "21:30", "Hawai'i", "San Diego", -6.5, 139.5, 195, -238, ""],
  ["2026-12-01", "21:30", "Hofstra", "Saint Mary's", -23.5, 143.5, 2000, -6500, ""],
  ["2026-12-01", "21:30", "Duke", "Florida", -3.5, 155.5, 140, -166, ""],
  ["2026-12-01", "22:00", "Oregon", "UCLA", -11.5, 149.5, 500, -700, ""],
  ["2026-12-01", "22:00", "Norfolk State", "Seattle", -20.5, 139.5, 1700, -4500, ""],
  ["2026-12-05", "15:00", "Washington", "Utah", -2.5, 144.5, null, null, ""],
];

// NHL (beta): team stats per game (Kalshi team stats page) and goalie stats (hockey-reference).
// [abbr, nickname, gp, goalsFor/gp, goalsAgainst/gp, shotsFor/gp, shotsAgainst/gp, PP%, PK%]
const NHL_TEAMS = [
  ["CAR", "Hurricanes", 26, 4.08, 2.19, 33.5, 22.2, 24.1, 82.5],
  ["COL", "Avalanche", 26, 4.04, 2.81, 30.3, 27.3, 22.5, 83.1],
  ["EDM", "Oilers", 29, 3.72, 2.93, 24.8, 26.9, 30.0, 78.9],
  ["ANA", "Ducks", 28, 3.68, 3.75, 26.6, 25.8, 33.7, 76.0],
  ["NJ", "Devils", 27, 3.67, 3.0, 32.6, 26.0, 19.0, 69.4],
  ["MIN", "Wild", 29, 3.55, 2.31, 28.4, 25.9, 23.8, 78.8],
  ["WSH", "Capitals", 24, 3.54, 3.75, 29.3, 26.6, 24.2, 75.6],
  ["TB", "Lightning", 26, 3.42, 2.96, 28.5, 24.9, 20.5, 76.5],
  ["BOS", "Bruins", 26, 3.42, 2.73, 27.7, 27.1, 21.4, 81.1],
  ["UTA", "Mammoth", 28, 3.39, 3.5, 29.4, 24.9, 31.1, 71.4],
  ["VGK", "Golden Knights", 28, 3.39, 2.89, 29.1, 25.8, 29.2, 81.2],
  ["STL", "Blues", 27, 3.26, 3.19, 26.3, 29.8, 21.1, 81.1],
  ["OTT", "Senators", 28, 3.21, 2.89, 26.3, 26.5, 11.9, 76.8],
  ["FLA", "Panthers", 27, 3.15, 2.89, 28.7, 25.2, 22.9, 85.4],
  ["SEA", "Kraken", 24, 3.13, 3.38, 25.6, 29.2, 20.0, 65.7],
  ["BUF", "Sabres", 26, 3.12, 3.42, 26.8, 28.0, 16.9, 73.6],
  ["TOR", "Maple Leafs", 28, 3.11, 3.36, 27.2, 29.2, 26.3, 82.4],
  ["NSH", "Predators", 26, 3.08, 2.85, 26.5, 29.8, 23.1, 89.6],
  ["WPG", "Jets", 28, 3.07, 3.14, 27.0, 28.3, 23.1, 74.0],
  ["NYI", "Islanders", 26, 2.96, 2.73, 26.1, 28.4, 15.7, 85.1],
  ["PIT", "Penguins", 26, 2.96, 3.5, 28.3, 27.5, 19.7, 79.4],
  ["MTL", "Canadiens", 27, 2.89, 3.15, 27.3, 27.6, 13.0, 76.5],
  ["LA", "Kings", 24, 2.88, 3.25, 27.2, 27.9, 21.6, 70.1],
  ["DAL", "Stars", 26, 2.85, 2.54, 25.9, 24.8, 25.0, 88.5],
  ["NYR", "Rangers", 26, 2.77, 2.69, 26.5, 26.6, 19.7, 88.2],
  ["VAN", "Canucks", 29, 2.72, 4.41, 22.7, 31.2, 20.0, 58.9],
  ["CHI", "Blackhawks", 27, 2.67, 3.67, 23.1, 30.3, 25.0, 80.7],
  ["PHI", "Flyers", 29, 2.62, 3.38, 24.4, 27.5, 19.1, 78.4],
  ["SJ", "Sharks", 29, 2.59, 3.66, 27.5, 30.4, 19.8, 74.3],
  ["DET", "Red Wings", 26, 2.58, 2.81, 27.8, 25.7, 20.9, 72.9],
  ["CGY", "Flames", 28, 2.5, 3.39, 27.8, 29.6, 24.2, 81.4],
  ["CBJ", "Blue Jackets", 24, 2.33, 3.13, 27.0, 27.9, 17.5, 73.8],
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
  ["Jesper Wallstedt", "MIN", 24, 24, 630, 0.919, 17.6],
  ["Spencer Knight", "CHI", 22, 22, 653, 0.896, 3.1],
  ["Leevi Merilainen", "VAN", 21, 19, 613, 0.884, -4.3],
  ["Jake Oettinger", "DAL", 20, 20, 480, 0.91, 9.2],
  ["Mackenzie Blackwood", "COL", 19, 18, 488, 0.908, 8.1],
  ["Joel Hofer", "STL", 19, 19, 553, 0.919, 15.2],
  ["Juuse Saros", "NSH", 19, 18, 558, 0.914, 12.7],
  ["Stuart Skinner", "WPG", 19, 19, 506, 0.891, 0.1],
  ["Jeremy Swayman", "BOS", 19, 19, 496, 0.899, 4.0],
  ["Andrei Vasilevskiy", "TB", 19, 19, 464, 0.899, 3.5],
  ["Yaroslav Askarov", "SJ", 18, 18, 532, 0.893, 0.9],
  ["Ilya Sorokin", "NYI", 18, 18, 516, 0.919, 14.1],
  ["Karel Vejmelka", "UTA", 18, 17, 414, 0.867, -10.9],
  ["Dylan Garand", "NYR", 17, 15, 406, 0.906, 6.2],
  ["Logan Thompson", "WSH", 17, 17, 430, 0.879, -5.2],
  ["Jacob Fowler", "MTL", 16, 16, 463, 0.911, 9.4],
  ["John Gibson", "DET", 16, 16, 358, 0.869, -8.0],
  ["Pyotr Kochetkov", "CAR", 16, 16, 327, 0.911, 6.6],
  ["Ukko-Pekka Luukkonen", "BUF", 16, 15, 409, 0.878, -5.5],
  ["Arturs Silovs", "PIT", 16, 16, 413, 0.874, -7.1],
  ["Dustin Wolf", "CGY", 16, 15, 438, 0.884, -3.3],
  ["Sergei Bobrovsky", "TOR", 15, 15, 445, 0.879, -5.6],
  ["Lukas Dostal", "ANA", 15, 14, 361, 0.856, -12.7],
  ["Philipp Grubauer", "SEA", 15, 12, 367, 0.894, 0.9],
  ["Carter Hart", "VGK", 15, 15, 380, 0.887, -1.6],
  ["Darcy Kuemper", "LA", 15, 15, 405, 0.891, 0.1],
  ["Devon Levi", "EDM", 15, 15, 393, 0.893, -0.2],
  ["Jacob Markstrom", "FLA", 15, 15, 356, 0.896, 1.7],
  ["Linus Ullmark", "OTT", 15, 15, 356, 0.933, 14.7],
  ["Joseph Woll", "PHI", 15, 15, 432, 0.889, -1.0],
  ["Joey Daccord", "SEA", 14, 12, 331, 0.882, -3.0],
  ["Adin Hill", "VGK", 14, 13, 339, 0.9, 2.9],
  ["Cam Talbot", "CBJ", 14, 13, 378, 0.907, 6.1],
  ["Daniel Vladar", "PHI", 14, 14, 360, 0.878, -5.8],
  ["Anthony Stolarz", "TOR", 13, 13, 367, 0.907, 5.9],
  ["Jake Allen", "NJ", 12, 11, 313, 0.875, -4.9],
  ["Devin Cooley", "CGY", 12, 12, 352, 0.906, 5.3],
  ["Sebastian Cossa", "UTA", 12, 11, 278, 0.871, -5.7],
  ["Samuel Ersson", "OTT", 12, 9, 273, 0.875, -4.3],
  ["Jet Greaves", "CBJ", 12, 11, 286, 0.878, -3.9],
  ["Connor Hellebuyck", "NJ", 12, 12, 299, 0.906, 4.5],
  ["Tristan Jarry", "EDM", 12, 12, 332, 0.907, 4.1],
  ["Akira Schmid", "FLA", 12, 11, 300, 0.887, -1.4],
  ["Jakub Dobes", "MTL", 11, 11, 277, 0.859, -8.9],
  ["Alex Nedeljkovic", "SJ", 11, 11, 342, 0.883, -2.8],
  ["Daniil Tarasov", "DET", 11, 9, 273, 0.93, 10.7],
  ["Nico Daws", "NJ", 4, 4, 86, 0.872, -1.6],
  ["Nico Daws", "WPG", 7, 5, 159, 0.912, 3.3],
  ["Brandon Bussi", "CAR", 10, 10, 248, 0.891, 0.0],
  ["Anton Forsberg", "LA", 10, 9, 257, 0.899, 2.0],
  ["Kevin Lankinen", "VAN", 10, 8, 238, 0.815, -19.1],
  ["Sergei Murashov", "PIT", 10, 10, 297, 0.889, -0.7],
  ["Ville Husso", "ANA", 9, 7, 185, 0.854, -6.9],
  ["Justus Annunen", "NSH", 8, 7, 196, 0.878, -2.7],
  ["Jordan Binnington", "STL", 8, 8, 248, 0.851, -10.0],
  ["Michael DiPietro", "BOS", 8, 7, 204, 0.917, 5.2],
  ["Colten Ellis", "BUF", 8, 7, 181, 0.873, -3.3],
  ["Charlie Lindgren", "WSH", 8, 6, 185, 0.849, -7.9],
  ["Semyon Varlamov", "NYI", 8, 8, 217, 0.894, 0.6],
  ["Scott Wedgewood", "COL", 8, 8, 218, 0.885, -1.3],
  ["Laurent Brossoit", "ANA", 7, 7, 171, 0.877, -2.4],
  ["Casey DeSmith", "DAL", 7, 6, 158, 0.892, 0.2],
  ["Dennis Hildeby", "TB", 7, 7, 177, 0.864, -4.7],
  ["Clay Stevenson", "WPG", 5, 4, 123, 0.87, -2.6],
  ["Clay Stevenson", "WSH", 1, 1, 15, 0.933, 0.6],
  ["Joonas Korpisalo", "NYR", 5, 5, 143, 0.93, 5.6],
  ["Alex Lyon", "BUF", 5, 4, 136, 0.897, 0.8],
  ["Igor Shesterkin", "NYR", 5, 5, 109, 0.927, 3.9],
  ["Arvid Soderblom", "CHI", 5, 4, 133, 0.842, -6.5],
  ["Jonas Johansson", "OTT", 4, 4, 105, 0.848, -4.6],
  ["Calvin Pickard", "MIN", 3, 3, 76, 0.855, -2.7],
  ["Filip Gustavsson", "MIN", 2, 2, 46, 0.891, 0.0],
  ["Michal Postava", "DET", 2, 1, 35, 0.886, -0.2],
  ["Nikita Tolopilo", "VAN", 2, 2, 48, 0.875, -0.8],
  ["Matt Tomkins", "EDM", 2, 2, 50, 0.88, -0.6],
  ["Cooper Black", "FLA", 1, 1, 21, 0.857, -0.7],
  ["Drew Commesso", "CHI", 1, 1, 25, 0.88, -0.3],
  ["Spencer Martin", "NYR", 1, 0, 18, 0.833, -1.0],
  ["Matt Murray", "NSH", 1, 1, 20, 0.9, 0.2],
  ["James Reimer", "NYR", 1, 1, 8, 0.625, -2.1],
  ["Arsenii Sergeev", "CGY", 1, 1, 34, 0.853, -1.3],
];
// puck drop ET. [date, time, away, home, homePuckLine(-1.5/+1.5), total, mlAway, mlHome, tv, extra]
// extra: plAway/plHome puck line prices, over/under prices, gA/gH starting goalies, gsA/gsH status (Confirmed/Likely/Unconfirmed)
const NHL_GAMES = [
  ["2026-12-01", "19:00", "CGY", "DET", -1.5, 5.5, 124, -148, "", {"plAway": -218, "plHome": 180, "over": -115, "under": -105, "gA": "Dustin Wolf", "gH": "Daniil Tarasov", "gsA": "Unconfirmed", "gsH": "Confirmed"}],
  ["2026-12-01", "19:00", "FLA", "NYI", 1.5, 5.5, -130, 110, "", {"plAway": 195, "plHome": -238, "over": -118, "under": -102, "gA": "Jacob Markstrom", "gH": "Ilya Sorokin", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-01", "19:00", "VAN", "WSH", -1.5, 6.5, 295, -375, "", {"plAway": 130, "plHome": -155, "over": -142, "under": 120, "gA": "Leevi Merilainen", "gH": "Logan Thompson", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-01", "19:30", "SJ", "NJ", -1.5, 6.5, 230, -285, "", {"plAway": -108, "plHome": -112, "over": -110, "under": -110, "gA": "Yaroslav Askarov", "gH": "Connor Hellebuyck", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-01", "20:00", "COL", "BOS", 1.5, 5.5, -120, 100, "", {"plAway": 200, "plHome": -245, "over": -130, "under": 110, "gA": "Scott Wedgewood", "gH": "Jeremy Swayman", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-01", "20:00", "BUF", "EDM", -1.5, 6.5, 120, -142, "", {"plAway": -205, "plHome": 170, "over": -105, "under": -115, "gA": "Ukko-Pekka Luukkonen", "gH": "Devon Levi", "gsA": "Unconfirmed", "gsH": "Confirmed"}],
  ["2026-12-01", "21:40", "DAL", "SEA", 1.5, 5.5, -192, 160, "", {"plAway": 142, "plHome": -170, "over": -130, "under": 110, "gA": "Jake Oettinger", "gH": "Joey Daccord", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-01", "22:00", "MIN", "ANA", 1.5, 6.5, -162, 136, "", {"plAway": 150, "plHome": -180, "over": -105, "under": -115, "gA": "Jesper Wallstedt", "gH": "Lukas Dostal", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
  ["2026-12-01", "22:00", "VGK", "LA", 1.5, 6.5, -125, 105, "", {"plAway": 195, "plHome": -238, "over": 110, "under": -130, "gA": "Adin Hill", "gH": "Darcy Kuemper", "gsA": "Unconfirmed", "gsH": "Unconfirmed"}],
];
const NHL_VENUES={ANA:"Honda Center",BOS:"TD Garden",BUF:"KeyBank Center",CGY:"Scotiabank Saddledome",CAR:"Lenovo Center",CHI:"United Center",COL:"Ball Arena",CBJ:"Nationwide Arena",DAL:"American Airlines Center",DET:"Little Caesars Arena",EDM:"Rogers Place",FLA:"Amerant Bank Arena",LA:"Crypto.com Arena",MIN:"Grand Casino Arena",MTL:"Bell Centre",NSH:"Bridgestone Arena",NJ:"Prudential Center",NYI:"UBS Arena",NYR:"Madison Square Garden",OTT:"Canadian Tire Centre",PHI:"Xfinity Mobile Arena",PIT:"PPG Paints Arena",SJ:"SAP Center",SEA:"Climate Pledge Arena",STL:"Enterprise Center",TB:"Benchmark International Arena",TOR:"Scotiabank Arena",UTA:"Delta Center",VAN:"Rogers Arena",VGK:"T-Mobile Arena",WSH:"Capital One Arena",WPG:"Canada Life Centre"};

const NFL_NAMES={ARI:"Cardinals",ATL:"Falcons",BAL:"Ravens",BUF:"Bills",CAR:"Panthers",CHI:"Bears",CIN:"Bengals",CLE:"Browns",DAL:"Cowboys",DEN:"Broncos",DET:"Lions",GB:"Packers",HOU:"Texans",IND:"Colts",JAX:"Jaguars",KC:"Chiefs",LA:"Rams",LAC:"Chargers",LV:"Raiders",MIA:"Dolphins",MIN:"Vikings",NE:"Patriots",NO:"Saints",NYG:"Giants",NYJ:"Jets",PHI:"Eagles",PIT:"Steelers",SEA:"Seahawks",SF:"49ers",TB:"Buccaneers",TEN:"Titans",WAS:"Commanders"};

// ===================== MODEL =====================
const LEAGUES = {
  nfl: { key:"nfl", label:"NFL", weekLabel:"Week 13", dataDate:"2026-11-30", linesAt:"2026-12-01T15:49Z",
    cfg:{basePts:22.0, plays:62, regress:0.55, sdMargin:13.5, sdTotal:13.0, srScale:2.4, passScale:0.65, wModel:0.40, hfa:1.5, keys:[3,7]},
    footer:"Lines: DraftKings via ESPN, Dec 1. Byes: BAL, IND, NYJ, LV. Chiefs–Rams is Thursday night. Team ratings do not account for injuries (Pittsburgh's numbers still include games with Aaron Rodgers).",
  },
  cfb: { key:"cfb", label:"CFB", weekLabel:"Championship Week", dataDate:"2026-11-29", linesAt:"2026-11-30T21:50Z",
    cfg:{basePts:28.0, plays:68, regress:0.40, sdMargin:15.5, sdTotal:15.0, srScale:2.5, passScale:0.65, wModel:0.30, hfa:2.5, keys:[3,7], calibrateTotals:true},
    footer:"Lines: DraftKings via ESPN, Nov 30 at 3:50 PM CT. Team stats (EPA per play, success rate, pass EPA) through Nov 28. Conference title games at neutral sites get no home edge. UCLA is starting a backup QB; the model takes 5 points off UCLA. Mountain West title game (North Dakota State @ New Mexico) has no posted line yet. Finished games drop off once they end.",
  },
  nba: { key:"nba", label:"NBA", weekLabel:"Tue Dec 1", dataDate:"2026-11-29", linesAt:"2026-12-01T13:45Z",
    cfg:{basePts:115, plays:100, regress:0.85, sdMargin:12.5, sdTotal:18.0, wModel:0.40, hfa:2.0, keys:[], anchorTotals:false, wTotal:0.25},
    footer:"Lines from DraftKings via ESPN, Dec 1. Finished games drop off once they end.",
  },
  nhl: { key:"nhl", label:"NHL", beta:true, weekLabel:"Tue Dec 1", dataDate:"2026-12-01", xgDate:"2026-11-23", linesAt:"2026-12-01T22:53Z",
    cfg:{regressGP:8, wShots:0.5, hfa:0.20, wModel:0.65, goaliePrior:600, maxGoals:12, tieBoost:1.35, wXG:0.75, otGoals:0.08},
    footer:"Beta. Lines from DraftKings via ESPN, Dec 1 4:55 PM CT. Starting goalies from Daily Faceoff. Finished games drop off once they end.",
  },
  cbb: { key:"cbb", label:"CBB", weekLabel:"Tue Dec 1", dataDate:"2026-11-28", linesAt:"2026-12-01T16:41Z",
    cfg:{basePts:70, plays:68, regress:1.0, sdMargin:10.5, sdGrow:0.12, sdTotal:12.0, wModel:0.35, bigStart:20, bigK:0.027, wTotal:0.33, hfa:3.2, keys:[]},
    footer:"Lines from DraftKings via ESPN, Dec 1. Games without a posted line are left off. Finished games drop off once they end.",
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
