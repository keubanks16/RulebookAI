// The Rulebook AI softball (fastpitch) rules library: plain-language summaries of tournament
// organizations' and events' softball rules, and of the NFHS (high school) softball rules many
// of them fall back on. These are summaries written for coaches, not the official text. Each
// entry links to its own rules, and tournament directors can change rules for an event, so the
// rules sheet at the field wins.
//
// An entry with `state` (or `states: [...]` for a regional organization) shows under those
// states; entries without one are national and always show. An entry with
// `parent` plays under another entry's rules (for example an event run under USSSA): the
// parent's rules show with it and go to the AI with it.

export const UPDATED = 'November 2026';

export const NFHS_LINK = { t: 'NFHS Softball Rules Book (buy or read the official book)', url: 'https://www.nfhs.org/ebooks' };

// Softball has no second national book the way baseball has MLB's rules.
export const OBR = null;
export const OBR_LINK = null;

export const ORGS = [
  // ---------- Texas ----------
  {
    id: 'tctx', name: 'Triple Crown Texas State Championship', short: 'TC Texas State', state: 'TX', parent: 'tc', base: 'NFHS', fallback: 'nfhs',
    note: 'A Triple Crown Sports fastpitch event in the Plano and Allen area (June 5–7 in 2026). It plays Triple Crown’s fastpitch rules, which are NFHS softball rules with Triple Crown changes. The time limit and run rule come from the event’s own sheet, so check the event sheet.',
    src: [{ t: 'Texas State Championships entry page', url: 'https://store.triplecrownsports.com/Store/Index/11092' }, { t: 'Triple Crown fastpitch general rules', url: 'https://www.triplecrownfastpitch.com/triple-crown-fastpitch-rules' }],
    sections: [
      { h: 'Format', rules: [
        'Four games: three pool games, then a single-elimination bracket (2026).',
        'Divisions 10U through 18U (2026).',
        'The Texas State sheet with the time limit and run rule wasn’t posted where we could read it. Another 2026 Triple Crown event used 1 hour 30 minutes with no new inning, and a run rule of 10 after 4 innings or 8 after 5. Check the event sheet for yours.',
      ] },
    ],
  },
  {
    id: 'txglory', name: 'Texas Glory Shootout', state: 'TX', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'Hosted by the Texas Glory club and listed with USSSA Texas Fastpitch, played at Plano and Frisco area fields. USSSA Fastpitch rules apply, with the event’s own time limits and format on top. The 2026 sheet wasn’t posted where we could read it, so check the event sheet.',
    src: [{ t: 'USSSA Texas Fastpitch events', url: 'https://txfastpitch.usssa.com/' }, { t: '2023 Texas Glory Summer Shootout (10U/12U) event page', url: 'https://txfastpitch.usssa.com/event/2023-12u-10u-texasglory-summershootout-90-min-gms/' }],
    sections: [
      { h: 'Format on past event pages', rules: [
        '2023 (10U and 12U): three 75-minute pool games into a double-elimination bracket, with 90-minute bracket games.',
        '2023 pool games: 75 minutes, finish the inning. USSSA rules apply.',
        'The older-division Shootout (14U–18U) has been a multi-day summer event. Its time limits change by year: check the event sheet.',
      ] },
    ],
  },
  {
    id: 'afinvite', name: 'American Freedom Invite', state: 'TX', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'Hosted by American Freedom with Ultimate College Exposure (UCE) and listed with USSSA Texas Fastpitch, played in the Plano area. The event page links its own rules sheet, which we couldn’t open, so check the event sheet. Anything it doesn’t cover goes by the USSSA Fastpitch book.',
    src: [{ t: '2024 American Freedom Summer Invite event page', url: 'https://txfastpitch.usssa.com/event/2024-american-freedom-summer-invite-uce-exposure/' }, { t: 'USSSA Texas Fastpitch rules page', url: 'https://txfastpitch.usssa.com/rules/' }],
    sections: [
      { h: 'Format on past event pages', rules: [
        'Three pool games on Saturday, then a single-elimination bracket starting Sunday (2023 and 2024).',
        'All games 90 minutes; the 2024 page says 90 minutes, finish the batter.',
        'The 2024 Summer Invite was 16U and 18U.',
      ] },
    ],
  },
  {
    id: 'igam', name: 'IG / Athletics Mercado Exposure Challenge', short: 'IG / AM Exposure', state: 'TX', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'A UCE exposure event listed with USSSA Texas Fastpitch (July 10–12 in 2026, 14U–18U, at Heritage Yards in Plano and Lakeside Softball Park in Little Elm). The event page doesn’t post a rules sheet, so the USSSA Fastpitch book applies unless the director’s sheet says otherwise. Check the event sheet.',
    src: [{ t: '2026 event page', url: 'https://txfastpitch.usssa.com/event/2026-uce-ig-athletics-mercado-exposure-challenge/' }, { t: 'USSSA Texas Fastpitch rules page', url: 'https://txfastpitch.usssa.com/rules/' }],
    sections: [
      { h: 'What the event page says', rules: [
        '2026: a USSSA qualifier for 14U through 18U.',
        'No time limit, run rule or lineup rules are posted on the event page. Ask the on-site director or check the sheet sent to coaches.',
      ] },
    ],
  },
  {
    id: 'usssatx', name: 'USSSA Texas Fastpitch', state: 'TX', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'USSSA’s Texas fastpitch program. Events play the USSSA Fastpitch rule book, and each director posts time limits, pool format and run limits on the event page.',
    src: [{ t: 'USSSA Texas Fastpitch rules page', url: 'https://txfastpitch.usssa.com/rules/' }],
    sections: [
      { h: 'Roster protests (new for 2026: Texas, Oklahoma, New Mexico, Louisiana, Arkansas)', rules: [
        'A roster protest has to be made while the game is in progress.',
        'A player who is the right age and class but isn’t on the roster (or added as a guest): the player is ejected for the rest of the tournament and earlier games stand. The head coach is ejected from the game in progress.',
        'Play goes on if the team still has enough eligible players. If there’s no eligible substitute, the short-handed rule (USSSA Rule 5, Section 2) applies.',
        'An ineligible player, or a player using someone else’s name: the game in progress is a forfeit, the team is removed from the tournament and placed last.',
        'A protest upheld after the tournament: the team is placed last and the standings are adjusted.',
      ] },
      { h: 'Event pages', rules: [
        'Time limits, pool and bracket format, runs-per-inning limits and whether pool games can tie are set by each director on the event page.',
        'Many Texas events let teams bat the roster or follow the normal USSSA lineup rules. The event page says which.',
      ] },
    ],
  },

  // ---------- Alabama ----------
  {
    id: 'gsfp', name: 'Grand Slam Fastpitch', state: 'AL', base: 'NFHS', fallback: 'nfhs',
    note: 'Grand Slam Sports Tournaments’ fastpitch program, with an Alabama softball region. 16U and 18U play straight NFHS rules; 9U–14U play NFHS with the Grand Slam exceptions below; 8U coach pitch and 10U have their own sections. Directors can post their own options (time limit, finish the inning or the batter), so check the event sheet. These are the 2025–2026 rules.',
    src: [{ t: 'Grand Slam softball rulebook (2025–2026)', url: 'https://grandslamtournaments.com/fastpitch/2025-2026-grand-slam-softball-rules' }],
    sections: [
      { h: 'Game length and time', rules: [
        '8U–10U: 70 to 75 minutes. 11U–14U: 80 to 85 minutes. 16U–18U: 85 to 90 minutes. The director posts the exact limit and whether you finish the inning or the batter.',
        'If time expires with the home team batting and ahead, the game ends right then. No pool game is played past its time limit.',
        'Run rule in every game: 12 runs after 3 innings, 10 after 4, 8 after 5.',
        'Pool games can tie. Elimination games use the international tiebreaker: last batted out on second, no outs.',
        'A stopped game counts after 3½ innings with the home team ahead, or 4 full innings.',
        'Seeding ties: head-to-head (two teams only), fewest runs allowed, run differential (7 a game at most), most runs scored (10 a game at most), coin toss.',
      ] },
      { h: 'Lineups and runners', rules: [
        'Pick one per game: bat nine; nine with a DH; ten with an EH; ten or eleven with an EH and a DH; or bat the whole roster with free defensive substitution.',
        'Eight players are enough to start. The ninth spot is an automatic out until that player arrives.',
        'Courtesy runners for the pitcher and catcher: a legal substitute not in the game. When batting the roster it’s the last batted out.',
        '14U–18U follow the NFHS DP/Flex rule exactly: each player can leave and re-enter once, in the same batting spot. Younger divisions are more flexible, by the director’s posted policy.',
        'A 9U team can roster up to two 10U players, who can’t pitch. A guest from a higher division can never pitch.',
      ] },
      { h: 'Equipment and sliding', rules: [
        'Bats can carry any recognized fastpitch stamp (USA/ASA, USSSA, NSA, ISF) unless the director posts a shorter list. In the straight-NFHS divisions a bat needs the USA/ASA mark.',
        'No metal cleats at 8U–12U. At 14U–18U metal is allowed except where the turf, mound or facility bans it.',
        'At 10U and under, no head-first slides while advancing in a helmet with a face guard, C-flap or chin strap (diving back to a base is fine). First time is a team warning, then the runner is out.',
      ] },
      { h: '8U coach pitch', rules: [
        'Nine or ten defenders; with ten, four are outfielders. Start with nine and finish with at least eight.',
        'Six pitches or three strikes; a foul on the sixth pitch keeps the at-bat going.',
        'Seven runs or three outs ends a half inning.',
        'No bunting, no intentional walks and no slashing. Slap hitting is allowed. Runners stay on the base until the ball crosses the plate.',
        'The coach pitches from 35 feet. The player pitcher stays in the 10-foot circle until the ball is hit.',
        'A batted ball that hits the coach by accident is a foul ball. On purpose, the batter is out.',
      ] },
      { h: '10U', rules: [
        'No infield fly rule.',
        'A slash (fake bunt, then swing) is a dead ball and the batter is out.',
        'Up to three guest players per team per event.',
      ] },
      { h: 'Age, rosters, protests and ejections', rules: [
        'A player’s age on September 1, 2025 sets her division for the whole 2026 season. Players can play up, never down.',
        'A player can guest only when her own team isn’t in the event, on up to five teams a season, and can’t play for two teams in the same weekend.',
        'Protests: $300 cash, before the game ends, on a rule interpretation or player eligibility only.',
        'An ejected coach or player misses the next game. An ejected parent leaves the park for the event.',
      ] },
    ],
  },

  // ---------- California ----------
  {
    id: 'usssaca', name: 'USSSA California', state: 'CA', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'USSSA’s California fastpitch site posts these “Platinum local rules.” The page doesn’t say how they differ from the national book, so treat them as the local reference and check the event sheet for the time limit.',
    src: [{ t: 'USSSA Platinum local rules', url: 'https://cafastpitch.usssa.com/usssa-platinum-local-rules/' }],
    sections: [
      { h: 'Local rules', rules: [
        'Pitching distance: 8U 30 feet, 10U 35 feet, 12U 40 feet, 14U and up 43 feet.',
        'Ball: 10-inch at 8U, 11-inch at 10U, 12-inch at 12U and up.',
        'Directors can set a time limit (7 innings or the limit, whichever comes first). No new inning after it expires; an inning in progress is finished. The clock starts when the pre-game meeting ends.',
        'Tiebreaker after 7 innings or when time expires in bracket play: the player with the last completed at-bat starts on second, every half inning. A courtesy runner can be used for the pitcher or catcher.',
        'Run rule: 12 runs after 3 innings, 10 after 4, 8 after 5 (half an inning sooner if the home team leads).',
        'Bats need the USSSA fastpitch mark (the 2020 Fastpitch Only mark, or the 2014 mark on the taper) from a licensed maker.',
        'Catchers wear a helmet with dual ear flaps, a mask with a throat protector, a chest protector and shin guards.',
        'Uniforms can’t be protested. Numbers can’t repeat.',
      ] },
    ],
  },

  // ---------- Connecticut ----------
  {
    id: 'fpn', name: 'Fastpitch Nation Park (PlayFPN)', short: 'Fastpitch Nation', state: 'CT', base: 'NFHS', fallback: 'nfhs',
    note: 'Tournament rules for Fastpitch Nation Park, dated August 1, 2026. The document doesn’t give the park’s location; it’s filed under Connecticut, where the park is. NFHS softball rules apply unless changed below. The document doesn’t cover 8U or an age cutoff.',
    src: [{ t: 'PlayFPN tournament rules (8/1/2026)', url: 'https://playfpn.com/assets/images/rules/PlayFPN_Tournament_Rules_8-1-26.pdf' }],
    sections: [
      { h: 'Game length and time', rules: [
        'Pool and bracket games: 1 hour 15 minutes. No new inning after 1:10, and the inning in progress is finished if needed.',
        'Pool games can end in a tie; the international tiebreaker is never used in pool play.',
        'Finals and “if necessary” games: 7 innings (6 at 10U) with no clock, unless weather or light forces one.',
        'Run rule in every game: 14 runs after 2 innings, 12 after 3, 10 after 4, 8 after 5.',
        'The clock starts after the plate conference and stops only for an injury that needs an ambulance.',
        'A forfeit is recorded as 14–0.',
        'Pool seeding: wins, winning percentage, average runs allowed, average runs scored. Head-to-head counts only when exactly two teams are tied.',
      ] },
      { h: 'Lineups and runners', rules: [
        'Pick one for the game at the plate conference: a traditional nine (with or without DP/Flex); two additional players, for 10 or 11 batters; or roster batting with no substitutions.',
        'Courtesy runner for the pitcher and catcher at any time. With no legal substitute left, the last completed at-bat can run.',
        'A team can play with 8, with the ninth spot an out. Rosters hold up to 20 and lock during the event.',
        'A player can be on several rosters but can play for only one team in an event.',
      ] },
      { h: 'Field and equipment', rules: [
        'Every field uses a double first base.',
        'Metal cleats at 13U and older only.',
        'Bats need the ASA 2000 or 2004 mark or the USA Softball mark and can’t be on the non-approved list. An illegal bat caught before the next pitch: the batter is out, and she and the manager are ejected.',
        'One-way electronic signals from the dugout to the catcher, on defense only.',
        'Five warm-up pitches before the first inning and for a new pitcher, three in later innings.',
      ] },
      { h: 'Protests and ejections', rules: [
        'Protests: $100 cash, on a rule interpretation only, raised before the next pitch. Judgment calls can’t be protested.',
        'An eligibility protest has no fee. A proven illegal player is out for the tournament, and the manager is ejected from that game and the next.',
        'An ejected coach leaves the field area, out of sight and sound. An ejected player sits on the bench.',
        'Teams pay the umpires in cash at the plate before every game except the finals.',
      ] },
    ],
  },

  // ---------- Ohio ----------
  {
    id: 'usssaoh', name: 'USSSA Ohio', state: 'OH', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'USSSA’s Ohio fastpitch site posts this 8U coach pitch addendum (2025) on top of the regular tournament rules. Time limits for older divisions are set by each event.',
    src: [{ t: 'USSSA 8U coach pitch addendum (Ohio site)', url: 'https://ohfastpitch.usssa.com/tournament-rules-addendum-8u-coach-pitch' }],
    sections: [
      { h: '8U coach pitch', rules: [
        '1 hour 10 minutes or 6 innings. Bases at 60 feet, pitching rubber at 35 feet.',
        'Up to 10 defenders. Four outfielders stay 10 feet behind the base path, and fielders stay at least 35 feet from the batter.',
        'The whole lineup bats, with free defensive substitution.',
        'Five pitches or three strikes; a batter keeps hitting as long as she keeps fouling pitches off.',
        'Five runs per inning. Run rule: 12 after 3 innings, 10 after 4, 8 after 5.',
        'No bunting, no slap hitting and no stealing. A runner can’t leave until the pitch crosses the plate.',
        'No infield fly.',
        'The coach pitches with a foot on the rubber. A batted ball that hits the coach: runners go back and the batter hits again.',
      ] },
    ],
  },

  // ---------- Pennsylvania ----------
  {
    id: 'usssapa', name: 'USSSA Pennsylvania', state: 'PA', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'USSSA’s Pennsylvania fastpitch site posts these 8U rules on top of the USSSA rule book. Time limits for older divisions are set by each event.',
    src: [{ t: 'USSSA 8U rules (Pennsylvania site)', url: 'https://pafastpitch.usssa.com/8u-rules/' }],
    sections: [
      { h: '8U', rules: [
        'Pool games: 60 minutes, finish the inning, and ties stand. Bracket games: 70 minutes or 7 innings, then the international tiebreaker.',
        'Six runs per inning. Run rule: 12 after 3 innings, 10 after 4, 8 after 5.',
        'The 11-inch ball.',
        'Bat anywhere from 8 players to everyone present. No DP/Flex.',
        'Eight to ten defenders, with no more than six (catcher included) inside the infield.',
        'Five pitches or three swinging strikes; a foul on the fifth pitch keeps the at-bat going. No walks, and no base for a hit batter.',
        'A third strike is an out whether it’s caught or not. No bunting (slapping is allowed), no stealing, and no infield fly.',
        'A runner who leaves before the pitch is released is out and it’s a no pitch.',
        'Time is called when a fielder has the ball ahead of the lead runner. A runner more than halfway gets the next base.',
        'Three defensive conferences a game. An ejected coach sits the rest of that game and the next.',
      ] },
    ],
  },

  {
    id: 'usssaga', name: 'USSSA Georgia', state: 'GA', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'USSSA’s Georgia fastpitch events play the USSSA rule book. The Georgia event pages post the format and weather policy but not a full rule sheet, so check the event sheet for the time limit and run rule.',
    src: [{ t: 'USSSA Georgia fastpitch event page', url: 'https://gafastpitch.usssa.com/event/march-madness/' }],
    sections: [
      { h: 'Format and weather', rules: [
        'One-day qualifiers run 8U–18U as three pool games into single elimination.',
        'A game counts as complete after 30 minutes.',
        'Rained out: one game played earns a 60% credit on the entry fee, two games 30%, three games nothing. Sanction and gate fees aren’t refunded.',
        'Time limit, run rule and tiebreaker aren’t on the event page. Check the event sheet.',
      ] },
    ],
  },
  {
    id: 'usssamd', name: 'USSSA Maryland & Delaware (10U C / All-Star)', short: 'USSSA MD/DE', states: ['MD', 'DE'], parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'Maryland and Delaware USSSA post these changes for 10U “C” and “All-Star” tournaments only. Everything else, and every other division, is the USSSA rule book plus the event sheet.',
    src: [{ t: 'Maryland & Delaware USSSA 10U C and All-Star rules (PDF)', url: 'https://res-2.cloudinary.com/simpleview/image/upload/v1/clients/loudoun/rules_class_c_dc3f9d34-fe44-4280-86a2-103140199a04.pdf' }],
    sections: [
      { h: '10U C and All-Star', rules: [
        'No infield fly. The ball stays live.',
        'No dropped third strike. The batter is out whether it’s caught or not.',
        'Runners on first or second may steal one base per pitch, and no more than one base per pitch unless the ball is hit or goes out of play.',
        'No stealing home. A runner on third can still be put out for leaving early.',
        'A batter who walks can’t keep going to second.',
        'A run scores only on a batted ball, a bases-loaded walk or hit batter, an awarded base when the ball goes out of play, or an illegal pitch.',
        'Five runs per inning for any inning that starts in the first 60 minutes. Innings that start after that have no limit.',
      ] },
    ],
  },
  {
    id: 'dn', name: 'Diamond Nation Softball', short: 'Diamond Nation', state: 'NJ', base: 'NFHS', fallback: 'nfhs',
    note: 'Diamond Nation in Flemington, New Jersey plays NFHS softball rules with the changes below. The posted softball packet is from 2023 and it doesn’t cover bats, so check the event sheet.',
    src: [{ t: 'Diamond Nation softball rule packet (PDF, 2023)', url: 'https://diamondnation.com/wp-content/uploads/2023/04/Softball-Rule-Packet-2023.pdf' }],
    sections: [
      { h: 'Game length and time', rules: [
        '10U plays 6 innings. 12U–18U play 7.',
        '75 minutes. Finish the inning, then no new inning. The home team doesn’t bat if it’s ahead when time runs out.',
        'The clock starts at the end of ground rules.',
        'Pool games can end tied. No extra innings.',
        'Run rule in every game, championship included: 12 after 3 innings, 10 after 4, 8 after 5.',
      ] },
      { h: 'Tiebreaker (elimination games)', rules: [
        'Starts when time runs out or after 6/7 innings.',
        'Bases loaded: the last batter of the inning before goes to first, the one before her to second, the one before that to third. The inning starts with one out.',
      ] },
      { h: 'Lineup and runners', rules: [
        'Bat the whole roster, with free defensive substitution.',
        'A spot nobody can fill is an out.',
        'Eight players to start. With eight, the ninth spot is an out each time. A ninth player who shows up goes straight into the ninth spot.',
        'Courtesy runner for the pitcher and catcher at any time. Not the same runner for both. Use a player not in the game first, then the last batter out.',
      ] },
      { h: 'Pitching and field', rules: [
        'Pitching distance: 35 feet at 10U, 40 at 12U, 43 at 14U–18U.',
        'Five warm-up pitches in the first inning and for a new pitcher, three after that.',
        'Dropped third strike and infield fly are on at every age.',
      ] },
      { h: 'Equipment', rules: [
        'No metal cleats on the turf. Turf shoes, molded cleats or sneakers. Metal is fine on the off-site dirt fields, or when the director allows it for weather.',
        'No jewelry except a medical alert bracelet.',
        'Three coaches at most.',
      ] },
      { h: 'Seeding and protests', rules: [
        'Seeding: winning percentage, fewest runs allowed, most runs scored, best single-game run differential, fewest runs allowed in a game, most runs scored in a game, coin flip.',
        'Rule or equipment protest: $250 cash on the spot, before play resumes. Refunded if you win.',
        'A player who isn’t on the roster is out of the game and the tournament.',
      ] },
    ],
  },  {
    id: 'tlsb', name: 'Training Legends Softball', short: 'Training Legends', state: 'GA', base: 'Event rules', fallback: 'unknown',
    note: 'Training Legends runs softball tournaments in Georgia. Its posted softball page only covers pitchers, substitutions and courtesy runners, and doesn’t name a base rule book. Check the event sheet for the time limit, run rule and bats.',
    src: [{ t: 'Training Legends softball rules', url: 'https://traininglegends.com/rules-training-legends-softball/' }],
    sections: [
      { h: 'Lineup and substitutions', rules: [
        'Bat as many players as you want in pool and bracket games.',
        'A starter, pitcher included, may leave and come back once, in the same batting spot. A substitute who comes out is done.',
        'Report every substitution to the plate umpire right away.',
        'Any rostered player can go in on defense without being reported, except at pitcher and catcher.',
        'With no substitute left a team can play with eight. The missing ninth spot is an out.',
        'A courtesy runner is allowed for the pitcher or catcher of record.',
      ] },
      { h: 'Pitching', rules: [
        'A starting pitcher can move to another position and come back to pitch later in the game, as long as it doesn’t break the conference limit.',
        'A starter pulled before the first batter is out or reaches first can play elsewhere but can’t pitch again.',
        'A new pitcher gets up to five warm-up pitches or one minute.',
        'Holding the ball more than five seconds with the batter ready is a dead ball and a ball on the batter.',
      ] },
    ],
  },
  {
    id: 'usssaia', name: 'USSSA Iowa', state: 'IA', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'Iowa USSSA posts these addendums for its C division and 8U tournaments on top of the USSSA rule book. Other divisions follow the rule book and the event sheet.',
    src: [
      { t: 'Iowa USSSA C rules', url: 'https://iafastpitch.usssa.com/rules/iowa-c-rules/' },
      { t: 'Iowa USSSA 8U rules', url: 'https://iafastpitch.usssa.com/rules/iowa-8u-rules/' },
    ],
    sections: [
      { h: 'C division', rules: [
        '70 minutes or 7 innings, from the end of the plate meeting.',
        'Pool games can end tied. Bracket games go to the international tiebreaker.',
        'Run rule: 10 after 3 innings, 8 after 4, 6 after 5.',
        'Five runs per half inning at every age. When time is up the game ends if the trailing team can’t catch up within that limit.',
        'Roster batting all tournament. Eight can start.',
        'A batter who leaves hurt or sick is skipped with no out, unless the team drops under nine. An ejected player’s spot is an out.',
        'Courtesy runner for the pitcher and catcher at any time: the last batter not on base.',
        'An illegal pitch is a ball on the batter. Runners don’t advance.',
        'Rain: a pool game counts after 2½ innings with the home team ahead, or 45 minutes.',
      ] },
      { h: 'C division 10U', rules: [
        'Up to four outfielders.',
        'One base per pitch on a ball that isn’t hit.',
        'No stealing home. A run scores only on a batted ball, a bases-loaded walk or hit batter, or a ball into dead-ball territory.',
        'No dropped third strike and no infield fly.',
      ] },
      { h: '8U coach pitch', rules: [
        '60 minutes or 5 innings. Pool games can tie; bracket games use the tiebreaker.',
        'Run rule: 11 after 3 innings, 6 after 4. Five runs per half inning.',
        '60-foot bases, coach pitches from 35 feet with a foot on the plate.',
        'Five pitches or three swinging strikes. A foul on the last pitch keeps the at-bat going. No walks.',
        'Bunting is allowed, but pulling back and swinging is an out.',
        'No stealing, and runners can’t leave until the coach releases the ball. No courtesy runners.',
        'Runners stop once the pitcher has the ball with a foot in the 8-foot circle. A runner more than halfway gets the base.',
        'Four outfielders allowed, starting in the grass. No infield fly.',
        'One offensive and one defensive conference an inning.',
      ] },
      { h: 'Seeding', rules: [
        'Winning percentage, most wins, head-to-head, fewest runs allowed per game, run differential (8 a game at most), coin flip.',
      ] },
    ],
  },
  {
    id: 'usssail', name: 'USSSA Illinois', state: 'IL', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'These are the rules Illinois USSSA posted for its 2026 State Championship. Other Illinois events post their own time limits, so check the event sheet.',
    src: [{ t: 'Illinois USSSA State Championship event page', url: 'https://ilfastpitch.usssa.com/event/illinois-state-8u-14u-b-c-4x-points-2/' }],
    sections: [
      { h: 'State Championship', rules: [
        'Straight bracket with a three-game guarantee and no pool games. Seeds come from USSSA points and power ranking.',
        'Bracket games: 7 innings or 75 minutes, finish the inning. Championship games: 80 minutes.',
        'Tiebreaker: a runner on second with no outs in the first extra inning, then runners on second and third with no outs every inning after.',
        'Run rules apply all event. The page doesn’t list the margins, so the USSSA rule book numbers apply.',
        'The higher seed is home.',
      ] },
      { h: 'Runners, bats and conduct', rules: [
        'Courtesy runner: an unused substitute first. With none, work back up the order from the last completed at-bat, skipping the pitcher, catcher and anyone on base.',
        'A wrong courtesy runner caught while the ball is live is an out.',
        'Stepping into the box with an illegal bat ejects the player, and the head coach for that game and the next.',
        'An ejected coach also sits the next game. A warned fan is a warned coach; an ejected fan puts the coach on the bench.',
        'Be ready 20 minutes before game time.',
        'On turf: molded cleats or turf shoes only, and no gum or seeds.',
      ] },
    ],
  },
  {
    id: 'usssamo', name: 'USSSA Missouri', state: 'MO', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'These are the rules Missouri USSSA posted for its State tournament (2025 page). Other Missouri events post their own time limits, so check the event sheet.',
    src: [{ t: 'Missouri USSSA State tournament event page', url: 'https://mofastpitch.usssa.com/event/missouri-state-4x-points-no-gate' }],
    sections: [
      { h: 'State tournament', rules: [
        'Straight bracket with a three-game guarantee and no pool games.',
        'Bracket games: 7 innings or 75 minutes, finish the inning.',
        'Tiebreaker: a runner on second with no outs in the first extra inning, then runners on second and third with no outs every inning after.',
        'Run rules apply all event, tiebreaker innings included. The page doesn’t list the margins, so the USSSA rule book numbers apply.',
        'The higher seed is home. In the championship, the team from the winners’ bracket is home.',
        'Weather: a game counts after 2½ innings with the home team ahead, or 45 minutes.',
      ] },
      { h: 'Lineup and runners', rules: [
        'You may bat the whole roster. An injured player’s spot is then an out each time.',
        'Courtesy runner for the pitcher and catcher every at-bat: a substitute first, then work back up the order to the last eligible batter. Not the same runner for both in a half inning.',
        'A wrong courtesy runner caught while the ball is live is out, and the head coach is warned.',
      ] },
      { h: 'Bats, protests and conduct', rules: [
        'Bats need the USSSA thumbprint. Blue Ghost and Suncoast Backlash bats aren’t allowed.',
        'An illegal bat at the plate ejects the player, and the head coach for that game and the next.',
        'Protest: $100 cash, back only if you win. The head coach takes it to the plate umpire.',
        'The online roster is the official one. A team with a player who isn’t on it forfeits and is out of the event.',
        'An ejected coach also sits the next game. A warned fan is a warned coach; an ejected fan puts the coach on the bench.',
        'No metal cleats on the turf fields.',
      ] },
    ],
  },  {
    id: 'usssala', name: 'USSSA Louisiana', state: 'LA', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'Louisiana USSSA posts this tournament sheet and a separate 8U sheet on top of the USSSA rule book. A given event can still change the time limits.',
    src: [
      { t: 'Louisiana USSSA tournament rules (PDF)', url: 'https://dc.usssa.com/api/uploads/event/370346/348b0048-92c6-4b41-a598-9707ed2c6cf6.pdf' },
      { t: 'Louisiana USSSA 8U rules (PDF)', url: 'https://dc.usssa.com/api/uploads/event/370346/12afe57f-87f9-4933-80bb-b4a1e599ab9c.pdf' },
    ],
    sections: [
      { h: 'Game length and time', rules: [
        'Pool games: 60 minutes, finish the inning. Bracket games: 70 minutes, finish the inning.',
        'Six runs per half inning in pool play, every division.',
        'Run rule in every game: 12 after 3 innings, 10 after 4, 8 after 5.',
        'Pool games can end tied. Bracket games use the international tiebreaker.',
        'Any stoppage in the last five minutes stops the clock until play resumes. An umpire can end a conference he thinks is stalling.',
        'Rain: a game counts after 2½ innings with the home team ahead.',
      ] },
      { h: 'Championship', rules: [
        'The undefeated team is home.',
        'If both teams have one loss after the championship game, a two-inning shootout replaces the “if” game: new lineups, a coin flip for home, and a runner starts on second each inning.',
      ] },
      { h: 'Rosters, bats and conduct', rules: [
        'The online roster is official. A player on the lineup card who isn’t on it means a 7–0 loss, and she’s out for the tournament.',
        'Roster protests must come before the first pitch of the third inning.',
        'Blue Ghost bats aren’t allowed. The gold/white Ghost is.',
        'No on-field warm-ups. Pitchers get five pitches or one minute between innings.',
        'No noisemakers.',
      ] },
      { h: '8U', rules: [
        'Pool: 60 minutes, finish the inning, ties stand. Bracket: 70 minutes or 6 innings, then the tiebreaker.',
        'Six runs an inning. The 11-inch ball.',
        'Bat anywhere from 8 players to everyone present. No DP/Flex.',
        'Eight to ten defenders, no more than six (catcher included) in the infield.',
        'Five pitches or three swinging strikes; a foul on the fifth keeps the at-bat going. No walks and no base for a hit batter.',
        'A third strike is an out whether it’s caught or not. No bunting (slapping is fine), no stealing, no infield fly.',
        'A runner who leaves before the pitch is released is out and it’s a no pitch.',
        'Time is called when a fielder has the ball ahead of the lead runner. A runner more than halfway gets the next base.',
        'Three defensive conferences a game. An ejected coach sits the rest of that game and the next.',
      ] },
    ],
  },
  {
    id: 'usssaok', name: 'USSSA Oklahoma', state: 'OK', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'These are the rules Oklahoma USSSA posted for its 2026 State Tournament. Other Oklahoma events post their own time limits, so check the event sheet.',
    src: [{ t: 'Oklahoma USSSA State Tournament event page', url: 'https://okfastpitch.usssa.com/event/oklahoma-state-tournament-open-and-b-east/' }],
    sections: [
      { h: 'Pool play', rules: [
        '60 minutes, finish the inning. If the home team is batting and ahead when time runs out, the game is over.',
        'Six runs per half inning.',
        'Run rule: 12 after 3 innings, 10 after 4, 8 after 5.',
        'Ties are allowed. Home team by coin flip.',
      ] },
      { h: 'Bracket play', rules: [
        '75 minutes, with no limit on runs per inning.',
        'The higher seed is home; a coin flip if the seeds are equal.',
        'The page’s bracket run rule is hard to read (it lists 12/10/8 and “15 after any”). Check with the director.',
      ] },
      { h: 'Lineup and equipment', rules: [
        'Roster batting is allowed. With more than 11 batters you can’t use the DP/Flex.',
        'Report every defensive substitution.',
        'Bats need a current USSSA stamp. An illegal bat is removed and a penalty applies.',
        'No steel cleats on turf fields or turf mounds.',
        'Be on the field ready 20 minutes before game time.',
      ] },
    ],
  },  {
    id: 'usssatn', name: 'USSSA Tennessee', state: 'TN', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'These are the rules Tennessee USSSA posted for its 2026 State Championship. Other Tennessee events post their own time limits, so check the event sheet.',
    src: [{ t: 'Tennessee USSSA State Championship event page', url: 'https://tnfastpitch.usssa.com/event/2026-tn-usssa-state-tournament-abc/' }],
    sections: [
      { h: 'State Championship', rules: [
        'One pool game, then a double-elimination bracket seeded on USSSA points.',
        '65 minutes, finish the inning, at every age.',
        'Run rule: 12 after 3 innings, 10 after 4, 8 after 5.',
        'No tiebreaker in pool play.',
        'Home team: a coin flip in pool play, the higher seed’s choice in the bracket. The home team keeps the official book.',
        'Teams bring game balls for pool play. The tournament supplies them in the bracket.',
      ] },
      { h: 'Rosters and protests', rules: [
        'Rosters and guest players must be on the online USSSA roster before the event starts, or the team risks a forfeit.',
        'Have birth certificates on hand.',
        'Protest: $200 cash, before the next pitch. Refunded if you win. Judgment calls can’t be protested.',
        'Rain: no games started is a full refund; fewer than half started is 50% of the entry fee.',
      ] },
    ],
  },
  // ---------- National ----------
  {
    id: 'tc', name: 'Triple Crown Fastpitch', base: 'NFHS', fallback: 'nfhs',
    note: 'Triple Crown Sports isn’t a sanctioning body. Its fastpitch events play NFHS softball rules with the Triple Crown changes below, and each event posts its own sheet (time limit, run rule, tiebreakers), which wins over anything here.',
    src: [{ t: 'Triple Crown fastpitch general rules', url: 'https://www.triplecrownfastpitch.com/triple-crown-fastpitch-rules' }, { t: 'Communication rules', url: 'https://www.triplecrownfastpitch.com/communication-rules' }, { t: 'A 2026 event sheet (Triple Crown OKC)', url: 'https://www.triplecrownfastpitch.com/events/triple-crown-okc' }],
    sections: [
      { h: 'Age, rosters and eligibility', rules: [
        'Age cutoff for the 2026 season is August 31, 2026: a player’s age on that date sets her division. A player who is 12 that day can play 12U; one who is 13 moves up to 14U.',
        'Have proof of age on hand (birth certificates or cards from another organization).',
        'Anyone who has been on a JUCO, NAIA or NCAA roster, or taken college classes after high school, is ineligible. A high school senior taking summer classes before her freshman year can still play.',
        'Every team needs a roster on the Triple Crown site, signed digitally by every parent or guardian.',
        'A player can be on only one roster in an event.',
        'Triple Crown’s eligibility policy limits fastpitch to players assigned female at birth; eligibility protests go through Triple Crown’s form.',
      ] },
      { h: 'Pitching', rules: [
        'While taking the signal, the stride foot can start on or behind the pitcher’s plate, as far back as she likes. Once the toe of the stride foot is set, it can’t move back to add distance.',
        'The pitcher has to take, or appear to take, the signal while in the pitching position.',
        'Intentional walk: every pitch, pitchouts included, has to be legally pitched to the catcher and the ball is live. If a team breaks this on purpose to walk a batter, no ball is awarded and each runner moves up one base. First offense is a warning to the player; the second is an ejection.',
      ] },
      { h: 'Communication devices', rules: [
        'One-way digital communication from the dugout is allowed for players on offense and defense.',
        'One-way audio can go only from the dugout to the catcher.',
        'Smart watches are illegal, and no device can be used for two-way communication.',
        'First violation is a team warning to the coach. A second one ejects the offender and the head coach.',
      ] },
      { h: 'Protests, ejections and conduct', rules: [
        'Protests take a fee: $300 in the general rules (one 2026 event sheet listed $200). It comes back if the protest wins.',
        'Roster protest: only the other team’s manager can make it, at the plate, before the final out. An ineligible player is removed and suspended for the rest of the tournament; the head coach is removed from the game, sits at least one more, and can be suspended up to a year.',
        'Rules protests are set by each event. On a 2026 event sheet: only rule misapplications can be protested, not judgment calls, and the protest has to come before the next pitch.',
        'A player or coach ejected at any point also sits out the next game.',
        'No alcohol or tobacco on the field or in the dugout.',
      ] },
      { h: 'On a 2026 event sheet (Triple Crown OKC). Check your own event’s sheet', rules: [
        'Time limit 1 hour 30 minutes, no new inning after that. The time limit and run rule also applied to championship games.',
        'Run rule: 10 runs after 4 innings or 8 after 5.',
        'Pool games can end in a tie. Bracket games need a winner: the international tiebreaker is used for every inning that starts after time expires.',
        'For seeding, the most a game counts is a 7-run difference. Forfeits are scored 7–0.',
        'Pool tiebreakers, two teams: record, head-to-head, total run differential, fewest runs allowed, most runs scored, run differential in the last game, coin flip. Three or more teams: the same list without head-to-head.',
        'Lineups: straight nine; DP/Flex (ten listed, nine bat); an extra hitter (ten bat, any nine play defense); or DP/Flex plus an extra hitter (eleven listed, ten bat). Pool games are not free substitution and teams don’t bat the whole roster.',
        'Courtesy runners follow the written NFHS rule: the runner has to be an eligible substitute who hasn’t been in the game in any way.',
        'Home team is by coin flip and supplies the official scorekeeper. Triple Crown provides game balls.',
      ] },
    ],
  },
  {
    id: 'alliance', name: 'Alliance Fastpitch', base: 'NFHS', fallback: 'nfhs',
    note: 'Alliance national events (national qualifiers, Regional Championships, the Championship Series and Open Nationals) play NFHS softball rules with the Alliance changes below, and pitching follows the NCAA pitching rule. These come from the 2025 documents; a 2026 version wasn’t posted where we could read it, so check the event sheet.',
    src: [{ t: 'Alliance changes to the NFHS rules (2025)', url: 'https://thealliancefastpitch.com/wp-content/uploads/2024/09/2025-Alliance-National-Events-AFCS-AFON-AFRC-Modifications-and-Additions-to-NFHS-playing-rules-Modifications-to-NFHS-Rules.pdf' }, { t: 'Championship Series 14U–18U rules (2025)', url: 'https://thealliancefastpitch.com/wp-content/uploads/2025/01/2025-AFCS-14u_16u_18u-Championship-Final-Rules-and-Details.pdf' }],
    sections: [
      { h: 'Championship Series games (2025 sheet, 14U–18U)', rules: [
        'No time limit. A change for long delays or weather has to be approved by the Alliance rules committee.',
        'Run rule: 10 runs after 3 innings, 8 after 4, 6 after 5.',
        'Tied after 7 innings: the international tiebreaker (runner on second), every extra inning.',
        'Lineups: with 9 players, a straight nine. With 10, bat ten or use nine with DP/Flex. With 11, bat ten with an extra player plus DP/Flex.',
        'No metal cleats on turf fields. No limit on dirt fields.',
        'Players must be current-year high school graduates or younger and meet USA Softball age rules.',
        'Home and visitor are decided by coin flip. In a championship series the teams flip for games 1 and 3 and the choice switches for game 2.',
      ] },
      { h: 'Pitching (NCAA pitching rule in place of the NFHS one)', rules: [
        'During the push-off both feet can leave the ground, as long as they stay within the 24-inch width of the pitcher’s plate and the pitcher doesn’t replant.',
        'Pushing off from somewhere other than the plate is illegal.',
        'Crow hopping (hopping or dragging to a new starting point and pushing off again) is illegal. The pivot foot can trail but can’t bear weight again before the release.',
      ] },
      { h: 'Substitutions that aren’t reported', rules: [
        'Every substitute and courtesy runner has to be reported to the plate umpire when she enters.',
        'First unreported entry: a warning to the head coach. After that, the head coach and the player are restricted to the dugout for the rest of the game.',
        'No penalty if the coach reports it before the other team does, or if the other team reports it before a pitch.',
        'If the defense reports it later, the penalty depends on when and can be an out, a “no pitch,” or plays being wiped out.',
        'If the player is also illegal, the illegal-player penalty applies.',
      ] },
      { h: 'Other Alliance changes', rules: [
        'One-way electronic communication from the dugout to players on the field is allowed, on offense or defense, within the time allowed between pitches. Coaches on the field can’t use it.',
        'The NFHS uniform limits don’t apply. Each player just has to be told apart from teammates by number or last name.',
        'The complex or event umpire-in-chief makes the final call to stop, delay or restart a game for weather or field conditions.',
      ] },
    ],
  },
  {
    id: 'topclub', name: 'Top Club', parent: 'usssa', base: 'USSSA Fastpitch', fallback: 'usssa',
    note: 'Top Club National events are invitational and run through USSSA Oklahoma Fastpitch. The sheet for the June National Championship wasn’t posted where we could read it; the rules below come from Top Club’s 2026 Super 32 qualifier sheet, which plays straight USSSA rules. Check the event sheet.',
    src: [{ t: 'Top Club National Super 32 (2026) event sheet', url: 'https://okfastpitch.usssa.com/event/super-32/' }],
    sections: [
      { h: 'Pool play (2026 Super 32 sheet)', rules: [
        '70-minute games for most age groups (some divisions are listed separately on the sheet). Finish the inning unless the trailing team can’t catch up. If the home team is batting and ahead when time expires, the game is over.',
        'Run rule: 12 runs after 3 innings, 10 after 4, 8 after 5. No limit on runs per inning.',
        'Straight USSSA rules for every age. Batting the roster is allowed.',
        'Pool games can end in a tie. Pool tiebreakers are the ones listed under pool standings on the USSSA site.',
        'Home team by coin flip. Both teams give the umpire a ball before the game.',
      ] },
      { h: 'Bracket play (2026 Super 32 sheet)', rules: [
        'Single elimination, 80-minute games for most age groups.',
        'Run rule: 12 after 3, 10 after 4, 8 after 5. No limit on runs per inning.',
        'The higher seed is home; equal seeds flip.',
        'Tied games use the regular international tiebreaker.',
      ] },
      { h: 'Rosters, bats and field rules (2026 Super 32 sheet)', rules: [
        'Rosters have to be complete and correct on the USSSA site. A roster violation can mean a forfeit or ejection.',
        'Bats have to be current and carry the USSSA stamp. An illegal bat is removed and a penalty enforced.',
        'Be ready to play on your field 20 minutes before game time.',
        'No steel cleats on turf, and no sunflower seeds.',
        'Roster and eligibility protests follow the 2026 USSSA rule used in Oklahoma and Texas: protest during the game; a player off the roster is ejected for the tournament and the head coach for that game; an ineligible player means a forfeit and removal.',
      ] },
    ],
  },
  {
    id: 'pg', name: 'Perfect Game Softball', short: 'Perfect Game', base: 'NFHS', fallback: 'nfhs',
    note: 'PG Softball plays the NFHS softball book with the PG addendum below. Perfect Game can change rules for an event, and the online version wins over a printed one.',
    src: [{ t: 'PG Softball rules addendum', url: 'https://www.perfectgame.org/Events/tournaments/Rules.aspx?event=26041' }],
    sections: [
      { h: 'Game length and time', rules: [
        'Run rule: 10 runs after 3 innings, 8 after 4, 6 after 5. A regulation game is at least 3 innings.',
        'Pool games tied after 7 innings or the time limit stay tied. Bracket games go to the tiebreaker: the player with the last completed at-bat starts on second.',
        'C division and 8U: 75-minute games and a 5-run limit per half inning. The game ends at time if the trailing team can’t catch up within the run limit.',
        'Game time starts after the pre-game meeting, which is 5 minutes before game time. No organized infield or live batting practice.',
      ] },
      { h: 'Lineups and runners', rules: [
        'Roster batting: everyone bats, declared at the pre-game meeting. Traditional: up to two extra players, with or without DP/Flex (so 9, 10 or 11 batters).',
        'Courtesy runner for the pitcher or catcher. Roster batting: the last completed at-bat. Traditional: an eligible substitute first, then the last completed at-bat. The same player can’t run for both in one half inning.',
        'A team can’t start with fewer than 8 or drop below 8. In a traditional lineup, two empty spots with no substitute is a forfeit.',
        'Roster batting: a sick or injured player comes out and the lineup closes up with no out until the team is below nine. An ejected player’s spot is an out every time.',
        'C division uses roster batting for the whole tournament.',
      ] },
      { h: '10U and under (C division) and 8U', rules: [
        '10U and under: four outfielders allowed, no dropped third strike, no infield fly, and no stealing home. Runners move up one base per pitch on a ball not put in play.',
        '8U: pitching plate at 35 feet, five pitches or three swinging strikes, no walks, no bunting, no stealing or leading off, and no courtesy runners. The ball is dead when the pitcher has it in the 8-foot circle.',
      ] },
      { h: 'Equipment', rules: [
        'The NFHS non-approved bat list applies. A damaged bat is removed with no penalty. Refusing a bat inspection is a three-year suspension from PG events.',
        '12U and older use the 12-inch ball; 10U and younger use the 11-inch ball.',
        'No metal cleats at 12U and younger.',
        'A batter doesn’t have to avoid a pitch, but if she moves to get hit on purpose it’s a dead ball and the pitch is called a ball or a strike.',
        'On a head-first slide the torso or arms have to hit the ground before contact with a fielder.',
      ] },
      { h: 'Protests and ejections', rules: [
        'Protests are for player eligibility only: $100 cash, before the next pitch (or before the umpires leave after the game), returned if upheld.',
        'An ejected coach (other than for an illegal bat) is suspended for the next game played. An ejection in a tournament’s last game carries into the next PG Softball tournament.',
        'Ejected people leave for the parking lot, out of sight and sound. Refusing can forfeit the game.',
      ] },
    ],
  },
  {
    id: 'tg', name: 'Top Gun Softball', short: 'Top Gun', base: 'NFHS', fallback: 'nfhs',
    note: 'Top Gun-USA Sports (based in Concord, North Carolina) plays NFHS softball rules with the exceptions below. These are the exception rules revised January 2026 for the season that starts September 1, 2026. 8U has a separate rules sheet, and directors can adjust for an event.',
    src: [{ t: 'Top Gun softball exception rules (2026)', url: 'https://playtopgunsports.com/CustomPageInfo/2026%20SOFTBALL%20EXCEPTION%20RULES.pdf' }],
    sections: [
      { h: 'Game length and time', rules: [
        'Pool games, all ages: one hour, finish the inning, with no new inning after 55 minutes. Pool games can tie. A director can use a strict one-hour limit instead.',
        'Bracket games: one hour at 8U, 1 hour 15 minutes at 10U through high school, finish the inning, no ties.',
        'Run rule: 12 runs after 3 innings, 10 after 4, 8 after 5.',
        'Tiebreaker: each team puts its last recorded out on second base. No courtesy runners during the tiebreaker.',
        '8U and 10U play six innings; 12U and up play seven.',
        'Be at the field 45 minutes before game time. The game starts when the plate meeting ends.',
      ] },
      { h: 'Lineups and runners', rules: [
        'Bat nine up to the whole roster. Batters ten and eleven are listed as EPs, with free defensive substitution. The Flex player isn’t used.',
        'A DH can hit for any one starter (then only nine bat).',
        'Eight players are enough to start or finish. The ninth spot is an out until that player arrives.',
        'Batting the whole roster: no substitutions. An ejected player’s spot is an out each time; a player who leaves hurt and isn’t coming back costs one out.',
        'Courtesy runner for the pitcher or catcher: any player on the roster. If that runner’s turn to bat comes up while she’s on base, it’s an out.',
        'Intentional walk: the coach tells the umpire and no pitches are thrown.',
        'An unreported substitute in the batting order is an out on the batter and a warning to the head coach.',
      ] },
      { h: 'Pitching and field', rules: [
        '8U and 10U: 35 feet with the 11-inch ball. 12U: 40 feet with the 12-inch ball. 14U and up: 43 feet with the 12-inch ball. Bases are 60 feet.',
        'Three mound trips a game. From the fourth trip on, the pitcher comes out.',
      ] },
      { h: 'Equipment and safety', rules: [
        'The NFHS bat rule applies.',
        'Slinging the bat: one warning per batter, then she’s out.',
        'Metal cleats only at 14U and up. At 12U and under a player in metal cleats is ejected for that game, and so is her coach (for that game and the next).',
        '8U through 14U infielders (not the catcher) wear a mouthpiece or a face mask. A warning first, then an ejection if it isn’t fixed.',
        'Head-first slides are allowed. Malicious contact is an ejection with no substitute, and the player sits the next game.',
        'A coach can use a one-way device from the dugout to the pitcher and catcher on defense.',
      ] },
      { h: 'Age and rosters', rules: [
        'Age is as of August 31, 2026 for the season that runs September 1, 2026 to August 31, 2027. Only 8U and 10U have a grade exception (3rd grade for 8U, 5th for 10U), with a birth certificate, report card and school letter.',
        'Rosters are open and have to be online before the team’s first game. A player can’t play for two teams at the same Top Gun event.',
        'A player who isn’t active on the roster: she and the head coach are ejected, and her spot is an out for the rest of the game.',
      ] },
    ],
  },
  {
    id: 'ncs', name: 'NCS Fastpitch', short: 'NCS', base: 'NCAA', fallback: 'ncaa',
    note: 'National Championship Sports fastpitch (formerly IFA) has its own rule book, written with the NCAA softball rules as its guide. Anything it doesn’t cover goes by the current NCAA book. Time limits and the tiebreaker are set by each event, so check the event’s Rules tab. The posted rule book is long, and this covers its main rules; the full 8U and 10U sections aren’t summarized here.',
    src: [{ t: 'NCS national fastpitch rules', url: 'https://playncs.com/FASTPITCH/Rules/Details/2/national-fastpitch-rules' }, { t: 'NCS fastpitch guidelines', url: 'https://playncs.com/fastpitch/fastpitch-guidelines' }],
    sections: [
      { h: 'Game length and seeding', rules: [
        'Regulation is 7 innings. In a timed tournament game, the game is official once half the scheduled time has been played.',
        'Run rule: 12 runs after 3 innings, 10 after 4, 8 after 5.',
        'Extra innings: when the tiebreaker is used, the player who bats ninth starts on second. Whether it’s used is set at the plate meeting or by the tournament.',
        'Bracket seeding: record, head-to-head (two teams only), runs allowed, runs scored, run differential (10 a game at most), NCS points, coin flip.',
        'One minute between half innings.',
      ] },
      { h: 'Lineups and runners', rules: [
        '8U, 10U and 12U can bat 9 or 10; the two teams don’t have to match. At 14U and up the tenth batter is the director’s call.',
        'DP/Flex: the DP bats, the Flex is listed last, and they can’t both be in the batting order.',
        'Starters and substitutes can each re-enter once, in the same batting spot.',
        'Courtesy runner for the pitcher or catcher at any time: an eligible substitute not in the game. The same runner can’t run for both in an inning.',
        'A team can start with eight or nine players and can’t continue with fewer than eight.',
      ] },
      { h: 'Pitching, field and equipment', rules: [
        'Pitching distance: 10U 35 feet, 12U 40 feet, 14U–18U 43 feet. 6U–8U are coach pitch. Bases are 60 feet.',
        'A crow hop and a leap are both illegal under the NCS book.',
        'A new pitcher gets five warm-up pitches.',
        '12-inch ball; 10U and under use the 11-inch ball.',
        'Metal cleats only at 14U, 16U and 18U. At 12U and under, the player and the head coach are ejected.',
        'An illegal bat is removed and the batter is out; an altered bat is also an ejection.',
      ] },
      { h: 'Age, rosters, protests and ejections', rules: [
        'Age is as of August 31. There are no grade exceptions in NCS fastpitch. Players can play up.',
        'Rosters are approved online before play (20 players at most). A player can’t play for two NCS teams in the same weekend.',
        'Protests go to the plate umpire before the next pitch, on a misapplied rule only. Events can charge a $100 fee.',
        'An illegal player proven before the third inning starts is a 7–0 forfeit. Have a paper birth certificate on site.',
        'An ejected coach leaves the facility. An ejected player can stay in the dugout.',
        'Lightning within 10 miles clears the field for 30 minutes, unless the park has its own policy.',
      ] },
    ],
  },
  {
    id: 'tge', name: 'Top Gun Events (TGE)', short: 'Top Gun Events', base: 'NFHS', fallback: 'nfhs',
    note: 'Top Gun Events softball tournaments (a different organization from Top Gun-USA Sports) play NFHS rules with the exceptions below, revised September 1, 2026. Its rules page doesn’t say where it plays, so it’s listed nationally.',
    src: [{ t: 'Top Gun Events rules (2026)', url: 'https://topgunevents.com/rules/' }],
    sections: [
      { h: 'Game length and seeding', rules: [
        '7 innings or 90 minutes from the start of the pre-game conference, in pool and bracket play.',
        'Run rule: 12 runs after 3 innings, 10 after 4, 8 after 5.',
        'Pool seeding: winning percentage, wins, head-to-head (not for three or more teams), runs allowed per game, run differential (8 a game at most), coin flip.',
        'A weather-shortened pool game counts after 2½ innings with the home team ahead, or 45 minutes.',
      ] },
      { h: 'Lineups and runners', rules: [
        'Pool play: bat any number, with unlimited re-entry. Announce the lineup format before the game.',
        'Bracket play: a traditional nine only, with or without DP/Flex. No roster batting.',
        'Courtesy runner for the pitcher and catcher. Bracket: a substitute who hasn’t entered, and not the same runner for both. Pool: the last completed at-bat or a substitute.',
        'A team can start with 8.',
      ] },
      { h: 'Pitching and equipment', rules: [
        'Pitching follows the NCAA rule: the stride foot can start on or behind the plate, and the pivot foot can leave the plate on one push but can’t replant.',
        'One-way signal devices from the dugout and wristband devices are allowed; in-ear audio is for the catcher only. No phones or smartwatches on the field.',
        'Bats need the ASA 2000 or 2004 mark or the USA Softball mark and can’t be on the non-approved list.',
        'Illegal bat: a warning in pool play; in bracket play the batter is out and she and the head coach are ejected.',
      ] },
      { h: 'Ejections', rules: [
        'An ejected player’s spot is an automatic out if there’s no substitute. A second automatic out from ejections is a forfeit.',
        'Ejected coaches leave the field and team areas, out of sight and sound.',
        'Only the team manager talks to umpires about calls.',
      ] },
    ],
  },
  {
    id: 'usasb', name: 'USA Softball', base: 'USA Softball rule book', fallback: 'usa',
    note: 'USA Softball (the old ASA) has its own rule book, and many tournaments in the West, Plains and North play it with their own time limits on top. These are the Junior Olympic fast pitch rules where they matter most or differ from NFHS. The book doesn’t set a time limit for ordinary tournaments, so check the event sheet.',
    src: [
      { t: 'USA Softball official rule book and rule changes', url: 'https://www.usasoftball.com/official-rulebook/' },
      { t: 'USA Softball / NFHS / NCAA rule differences (PDF, June 2026)', url: 'https://www.usasoftball.com/wp-content/uploads/sites/120/2026/06/6-10-2026-USA-NFHS-and-NCAA-Rule-differences.pdf' },
      { t: '2026 rule changes (PDF)', url: 'https://www.usasoftball.com/wp-content/uploads/sites/120/2025/12/11-10-2025-2026-USA-Softball-Rule-Changes-with-Comments-Final.pdf' },
    ],
    sections: [
      { h: 'Game length and run-ahead', rules: [
        'Run-ahead rule: 15 after 3 innings, 12 after 4, 8 after 5.',
        'Tiebreaker starts in the top of the 8th: the batter scheduled to bat last that inning starts on second.',
        'Territorial championships (Class A and B, 10U–18U): 1:30 or 1:40, set before the event, finish the inning. Still tied, the tiebreaker starts the next inning.',
        'Ordinary tournaments set their own time limit on the event sheet.',
      ] },
      { h: 'Lineup and substitutions', rules: [
        'Bat 9, or 10 with the DP/Flex. Junior Olympic teams may also add one extra player (EP), with or without the DP/Flex.',
        'In pool play a team may bat its whole roster.',
        'Any player may be replaced and re-enter once, in the same batting spot.',
        'Report every defensive change to the plate umpire.',
      ] },
      { h: 'Courtesy runners', rules: [
        'Allowed for the pitcher and the catcher.',
        '2026: the pitcher gets a courtesy runner only if she batted for herself and reached base.',
        'In pool play any rostered player can be the courtesy runner, but still only for the pitcher or catcher.',
      ] },
      { h: 'Pitching', rules: [
        'Distance: 35 feet at 10U, 40 at 12U, 43 at 14U–18U.',
        'Pivot foot on the plate, both feet on the ground, hands together for 1 to 10 seconds. The stride foot can be on or behind the plate but can’t move once she’s set.',
        'Dragging the pivot foot or having both feet briefly in the air is legal. Lifting the pivot foot and setting it back down is illegal.',
        'Illegal pitch: a ball on the batter, unless the batter reaches and every runner moves up, in which case the play stands. The offense can take the result of the play instead.',
      ] },
      { h: 'Runners and fielders', rules: [
        'Look-back rule: once the pitcher has the ball in the circle and the batter-runner has touched first, a runner may stop once, then must go on or go back right away. Otherwise she’s out.',
        'Obstruction: a fielder without the ball and not fielding it who blocks a runner, or fakes a tag, gives the runner the base she would have reached. A fake tag can also get the fielder ejected.',
        'A batter-runner outside the three-foot lane who interferes with the throw to first is out.',
      ] },
      { h: 'Conferences and conduct', rules: [
        'Offense: one charged conference an inning. Defense: three in a seven-inning game, plus one for each extra inning.',
        'Arguing balls and strikes is a team warning, then an ejection.',
        '2026: an umpire can eject from the time the crew arrives until it leaves. An ejected person leaves the grounds and sits the next game.',
        'A rule protest must come before the next pitch.',
      ] },
      { h: 'Equipment (where it differs from NFHS)', rules: [
        'Bats need the ASA 2000 or 2004 mark or the USA Softball mark, must be on the approved list and not on the non-approved list. 34 inches, 38 ounces at most.',
        '2026: bat sensors are allowed if properly attached.',
        'Exposed jewelry the umpire judges dangerous comes off. A medical alert bracelet can stay if taped down.',
        'The on-deck batter may use either circle, as long as she’s behind the batter.',
        'One-way electronic devices are allowed from the dugout or the field. Two-way use is a warning, then an ejection.',
      ] },
    ],
  },
  {
    id: 'usssa', name: 'USSSA Fastpitch', base: 'USSSA Fastpitch rule book', fallback: 'usssa',
    note: 'USSSA events play the USSSA Fastpitch Rule Book and By-laws. Each state and each event adds its own time limits and format on top, and the rule book on usssa.com wins over any printed copy.',
    src: [{ t: 'USSSA Fastpitch Rule Book (PDF)', url: 'https://usssa.com/docs/fastpitch/fastpitch_rules.pdf' }],
    sections: [
      { h: 'Game length and run rule', rules: [
        'Run rule (Rule 4, Section 4): 12 runs after 3 innings, 10 after 4, 8 after 5.',
        'Time limits, runs-per-inning limits and whether pool games can tie come from the event, not the book.',
        'Extra innings use the international tiebreaker (the inning starts with a runner on second) where the event calls for it.',
      ] },
      { h: 'Lineups and players', rules: [
        'Common lineups are a straight nine, DP/Flex, and extra players. Many events also let a team bat its whole roster; the event page says which lineups are allowed.',
        'A team that drops below its starting number of players plays short-handed under Rule 5, Section 2.',
        'Courtesy runners for the pitcher and catcher are covered by Rule 8.3. Who is allowed to run depends on the lineup you’re using, so check the book or the event sheet before the game.',
        'A player can’t play with more than one team in the same tournament.',
      ] },
      { h: 'Bats and rosters', rules: [
        'Bats have to carry the current USSSA fastpitch stamp.',
        'Rosters are kept online on the USSSA site and have to be correct before the team plays.',
      ] },
    ],
  },
];

// The NFHS softball rules coaches ask about most, in plain words. These are summaries, not the
// official text; where the exact wording matters, the NFHS book (and the state association) decides.
export const NFHS = [
  { h: 'The game', rules: [
    'A game is 7 innings. It’s official after 5 innings (4½ if the home team is ahead).',
    'Run-ahead (mercy) rules, time limits and the tiebreaker come from the state association or the tournament, not the book itself.',
    'Charged conferences: three on defense per seven-inning game, and one on offense per inning.',
  ] },
  { h: 'Pitching', rules: [
    'The pitcher starts with the pivot foot in contact with the pitcher’s plate and takes, or appears to take, the signal with her hands apart, then brings them together before starting the pitch.',
    'She gets one step forward, toward the batter, within the 24-inch width of the plate.',
    'Crow hopping (replanting the pivot foot and pushing off again) is illegal.',
    'An illegal pitch is a ball on the batter. If the batter reaches base and every runner moves up at least one base on the play, the play stands.',
    'The pitcher has 20 seconds to deliver once she has the ball and the batter is ready.',
  ] },
  { h: 'Batting', rules: [
    'Dropped third strike: the batter can run when first base is open with fewer than two outs, or any time there are two outs.',
    'A bunt that goes foul with two strikes is strike three.',
    'Hit by a pitch: the batter gets first base, unless she swung at it or the pitch was in the strike zone.',
    'The batter is out if she hits the ball with a foot entirely outside the batter’s box and on the ground.',
    'Batting out of order is an appeal play. If it’s caught while the wrong batter is still up, the right batter takes over the count with no penalty.',
    'Infield fly: with runners on first and second (or bases loaded) and fewer than two outs, a fair fly ball an infielder can catch with ordinary effort is an out on the batter. Runners advance at their own risk.',
  ] },
  { h: 'Running the bases', rules: [
    'No leading off: a runner has to stay on her base until the ball leaves the pitcher’s hand. Leaving early is a “no pitch” and the runner is out.',
    'Look-back rule: once the pitcher has the ball inside the circle and isn’t making a play, each runner has to go straight on to the next base or straight back. Stopping again or changing direction is an out, and the ball is dead.',
    'A runner who is hit by a fair batted ball before it passes an infielder (other than the pitcher) is out.',
    'Runners have to tag up on a caught fly ball. Leaving early and missing a base are appeal plays.',
    'A runner never has to slide, but she has to slide legally or try to get around a fielder who has the ball and is waiting to tag her. Malicious contact is an out and an ejection.',
  ] },
  { h: 'Obstruction and interference', rules: [
    'Obstruction: a fielder who doesn’t have the ball and isn’t fielding a batted ball can’t get in a runner’s way, and she can’t block a base or the plate without the ball. The umpire signals a delayed dead ball and awards the runner the base she would have reached.',
    'An obstructed runner generally can’t be put out between the two bases where she was obstructed.',
    'Interference: a runner has to give way to a fielder making a play on a batted ball. Interference is a dead ball and the runner is out; other runners go back.',
    'Running the last half of the way to first base outside the three-foot running lane and interfering with the throw is an out on the batter-runner.',
  ] },
  { h: 'Lineups and substitutions', rules: [
    'DP/Flex: a team can list ten starters. The DP bats; the Flex plays defense and is listed tenth. The DP can also play defense, and the Flex can bat only in the DP’s spot. The DP and Flex can never both be on offense at the same time.',
    'A starter can leave the game and come back once, in the same spot in the batting order.',
    'Every substitution has to be reported to the plate umpire.',
    'Courtesy runners (where the state or tournament uses them) are for the pitcher and catcher. The runner has to be someone who hasn’t been in the game, and the same player can’t run for both.',
  ] },
  { h: 'Equipment', rules: [
    'Non-wood bats have to carry the USA Softball (formerly ASA) certification mark and can’t be on the non-approved list.',
    'Batters, on-deck batters and runners wear a helmet with a face guard.',
    'Catchers wear a helmet with a mask and throat protection, a chest protector and shin guards.',
    'A coach can use an electronic device for one-way communication from the dugout to the catcher while on defense (the 2027 book adds the pitcher). Players can’t transmit or record audio or video from the field.',
  ] },
  { h: 'Protests', rules: [
    'Judgment calls can’t be protested. Protests over how a rule was applied are only allowed where the state association or tournament permits them.',
  ] },
];
