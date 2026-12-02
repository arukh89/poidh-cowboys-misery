// Data for the Cowboys Misery Index.
// Season records and playoff outcomes: Pro-Football-Reference team page and
// Pro Football Network record-by-year (see Sources in index.html / README).
// Data as of December 3, 2026; completed seasons 2000-2025 (2026 in progress, excluded).
window.COWBOYS_DATA = {
  asOf: "December 3, 2026",
  lastSuperBowlWin: "1996-01-28", // Super Bowl XXX, Cowboys 27-17 Steelers
  lastConfFinal: "1996-01-14", // NFC Championship, Cowboys 38-27 Packers
  prevWins1999: 8, // 1999 Cowboys went 8-8; used only as the expectation baseline for 2000
  // playoff: "none" | "wc" (lost Wild Card) | "div" (lost Divisional)
  // pain: 0-10 per event. Rubric: stakes (playoff 4 / win-and-in 3 / regular 1)
  // + rivalry (up to 2) + blown lead or controversy (up to 2) + one-score finish (up to 2).
  seasons: [
    {year:2000,w:5,l:11,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"5-11 and the dynasty fully gone",pain:3,tags:["futility"],detail:"First of three straight 5-11 seasons. The 1990s core was gone and nothing replaced it."}]},
    {year:2001,w:5,l:11,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"5-11 again",pain:3,tags:["futility"],detail:"A second consecutive 5-11 season with no playoff race to speak of."}]},
    {year:2002,w:5,l:11,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"Third straight 5-11",pain:4,tags:["futility"],detail:"Three straight 5-11 seasons to open the century; the drought stopped feeling temporary."}]},
    {year:2003,w:10,l:6,t:0,playoff:"wc",note:"Lost Wild Card at Carolina, 29-10",events:[{title:"Playoff return ends in a rout",pain:6,tags:["playoff"],detail:"First playoff berth since 1999, over quickly: a 29-10 Wild Card loss at Carolina."}]},
    {year:2004,w:6,l:10,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"6-10 step back",pain:3,tags:["futility"],detail:"The 2003 rebound proved to be a mirage; Dallas fell to 6-10."}]},
    {year:2005,w:9,l:7,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"9-7 and home in January",pain:4,tags:["false hope"],detail:"A winning record that still missed the playoffs — close enough to hurt, not good enough to matter."}]},
    {year:2006,w:9,l:7,t:0,playoff:"wc",note:"Lost Wild Card at Seattle, 21-20",events:[{title:"The botched hold",pain:10,tags:["playoff","one-score","signature"],detail:"Tony Romo fumbled the hold on a short go-ahead field goal in the final minutes at Seattle. Dallas lost 21-20. The defining image of the era."}]},
    {year:2007,w:13,l:3,t:0,playoff:"div",note:"Lost Divisional vs NY Giants, 21-17",events:[{title:"13-3, No. 1 seed, one-and-done",pain:9,tags:["playoff","rivalry","one-score"],detail:"The NFC's top seed lost at home to the rival Giants, 21-17, in the Divisional Round."}]},
    {year:2008,w:9,l:7,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"44-6 in a win-and-in finale",pain:9,tags:["win-and-in","rivalry","collapse"],detail:"Needing a Week 17 win at Philadelphia to make the playoffs, Dallas was humiliated 44-6 by the Eagles."}]},
    {year:2009,w:11,l:5,t:0,playoff:"div",note:"Lost Divisional at Minnesota, 34-3",events:[{title:"34-3 in Minnesota",pain:8,tags:["playoff","blowout"],detail:"After a Wild Card win over Philadelphia, Dallas was routed 34-3 by the Vikings in the Divisional Round."}]},
    {year:2010,w:6,l:10,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"6-10 collapse after 11-5",pain:5,tags:["collapse"],detail:"A season that began with Super Bowl talk ended 6-10."}]},
    {year:2011,w:8,l:8,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"Finale loss to the Giants, who then won it all",pain:9,tags:["win-and-in","rivalry"],detail:"A Week 17 win would have taken the NFC East. Dallas lost to the Giants — who went on to win the Super Bowl."}]},
    {year:2012,w:8,l:8,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"Week 17, three interceptions",pain:9,tags:["win-and-in","rivalry","signature"],detail:"Again needing a Week 17 win to reach the playoffs, Tony Romo threw three interceptions at Washington and the season ended."}]},
    {year:2013,w:8,l:8,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"Blew a 26-3 halftime lead to Green Bay",pain:9,tags:["blown lead","one-score"],detail:"Dallas led Green Bay 26-3 at halftime and lost 37-36, with two late Romo interceptions."},{title:"Finale loss without Romo",pain:6,tags:["win-and-in"],detail:"Romo's season-ending back injury left Dallas short-handed in another win-and-in finale, lost to Philadelphia."}]},
    {year:2014,w:12,l:4,t:0,playoff:"div",note:"Lost Divisional at Green Bay, 26-21",events:[{title:"Dez caught it (ruled incomplete)",pain:10,tags:["playoff","controversy","one-score","signature"],detail:"Dez Bryant's fourth-down catch near the goal line at Lambeau was overturned on review. Dallas lost 26-21. The NFL rewrote its catch rule in 2018."}]},
    {year:2015,w:4,l:12,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"4-12, the worst record of the era",pain:6,tags:["futility","collapse"],detail:"One year after 12-4, Dallas bottomed out at 4-12."}]},
    {year:2016,w:13,l:3,t:0,playoff:"div",note:"Lost Divisional vs Green Bay, 34-31",events:[{title:"51 yards at the gun",pain:10,tags:["playoff","one-score","signature"],detail:"The 13-3 top seed erased a 21-3 deficit, tied Green Bay late — then Aaron Rodgers hit Jared Cook on 3rd-and-20 and Mason Crosby hit a 51-yard field goal as time expired. 34-31."}]},
    {year:2017,w:9,l:7,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"9-7 regression after 13-3",pain:7,tags:["false hope"],detail:"Ezekiel Elliott's suspension disrupted the offense; after the dominant 2016 campaign, missing the playoffs stung."}]},
    {year:2018,w:10,l:6,t:0,playoff:"div",note:"Lost Divisional at LA Rams, 30-22",events:[{title:"Run over in Los Angeles",pain:7,tags:["playoff"],detail:"A Wild Card win over Seattle was followed by a 30-22 Divisional loss to the Rams."}]},
    {year:2019,w:8,l:8,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"8-8 with a top offense",pain:5,tags:["false hope"],detail:"Dallas finished 8-8 and missed the playoffs despite a productive offense."}]},
    {year:2020,w:6,l:10,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"6-10",pain:4,tags:["futility"],detail:"A losing season that never threatened the playoffs."}]},
    {year:2021,w:12,l:5,t:0,playoff:"wc",note:"Lost Wild Card vs San Francisco, 23-17",events:[{title:"The clock ran out on the spike",pain:9,tags:["playoff","one-score","signature"],detail:"Dallas's final drive against San Francisco ended when the clock expired before the ball could be spiked. 23-17."}]},
    {year:2022,w:12,l:5,t:0,playoff:"div",note:"Lost Divisional at San Francisco, 19-12",events:[{title:"12-5, out in the Divisional again",pain:7,tags:["playoff","one-score"],detail:"A Wild Card win at Tampa Bay was followed by a 19-12 Divisional loss at San Francisco."}]},
    {year:2023,w:12,l:5,t:0,playoff:"wc",note:"Lost Wild Card vs Green Bay, 48-32",events:[{title:"48-32 at home to the 7-seed",pain:10,tags:["playoff","blowout","signature"],detail:"The 12-5 division champions were blown out at home by seventh-seeded Green Bay, 48-32, in the Wild Card Round."}]},
    {year:2024,w:7,l:10,t:0,playoff:"none",note:"Missed playoffs",events:[{title:"7-10 after three straight 12-5 seasons",pain:5,tags:["collapse"],detail:"Three straight 12-5 seasons gave way to 7-10 and no playoffs."}]},
    {year:2025,w:7,l:9,t:1,playoff:"none",note:"Missed playoffs",events:[{title:"Parsons traded to Green Bay; 7-9-1",pain:7,tags:["false hope"],detail:"Micah Parsons was traded to Green Bay, and his return to Dallas ended in a 40-40 tie. Dallas finished 7-9-1 and missed the playoffs."}]}
  ],
  // Fanbase comparison inputs. droughtYears = completed seasons since last league title
  // (through the 2025 season for NFL; latest completed seasons for other leagues).
  // finalsLostInDrought = championship-final losses during the drought (Super Bowl / World Series / Stanley Cup Final).
  // playoffDrought = current consecutive seasons missing the playoffs (NFL rows; 0 where not comparable).
  fanbases: [
    {team:"Arizona Cardinals",league:"NFL",lastTitle:"1947 NFL Championship",droughtYears:78,finalsLostInDrought:1,playoffDrought:4,note:"Never won a Super Bowl; lost Super Bowl XLIII 27-23."},
    {team:"Detroit Lions",league:"NFL",lastTitle:"1957 NFL Championship",droughtYears:68,finalsLostInDrought:0,playoffDrought:1,note:"Never appeared in a Super Bowl."},
    {team:"Minnesota Vikings",league:"NFL",lastTitle:"Never won a Super Bowl (1969 NFL Championship)",droughtYears:65,finalsLostInDrought:4,playoffDrought:1,note:"0-4 in Super Bowls."},
    {team:"Cleveland Browns",league:"NFL",lastTitle:"1964 NFL Championship",droughtYears:61,finalsLostInDrought:0,playoffDrought:2,note:"Never appeared in a Super Bowl."},
    {team:"Buffalo Bills",league:"NFL",lastTitle:"1965 AFL Championship",droughtYears:60,finalsLostInDrought:4,playoffDrought:0,note:"Lost four straight Super Bowls, XXV-XXVIII."},
    {team:"New York Jets",league:"NFL",lastTitle:"Super Bowl III (1968 season)",droughtYears:57,finalsLostInDrought:0,playoffDrought:15,note:"Longest active NFL playoff drought: out since 2010."},
    {team:"Dallas Cowboys",league:"NFL",lastTitle:"Super Bowl XXX (1995 season)",droughtYears:30,finalsLostInDrought:0,playoffDrought:2,note:"Only NFC team yet to reach a conference final in the 21st century; six 12+ win seasons since 2000 ended before the NFC Championship Game."},
    {team:"Cleveland Guardians",league:"MLB",lastTitle:"1948 World Series",droughtYears:78,finalsLostInDrought:4,playoffDrought:0,note:"Lost the 2016 World Series in Game 7 after leading 3-1."},
    {team:"Toronto Maple Leafs",league:"NHL",lastTitle:"1967 Stanley Cup",droughtYears:59,finalsLostInDrought:0,playoffDrought:0,note:"No Stanley Cup Final appearance since 1967."},
    {team:"Seattle Mariners",league:"MLB",lastTitle:"Never won (first season 1977)",droughtYears:49,finalsLostInDrought:0,playoffDrought:0,note:"Never appeared in a World Series; lost 2025 ALCS Game 7."}
  ]
};
