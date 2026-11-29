// The Rulebook AI baseball rules library (carried over from The Sports Hub): plain-language summaries of tournament organizations' baseball
// rules and of the NFHS (high school) rules most tournaments fall back on. These are summaries
// written for coaches, not the official text. Each organization links to its own rules, and
// tournament directors can change rules for an event, so the clipboard rules at the field win.
//
// An entry with `state` (or `states: [...]` for a regional organization) shows under those states;
// entries without one are national and always show. An entry with `parent` plays under another
// entry's rules: the parent's rules show with it and go to the AI with it.

export const UPDATED = 'November 2026';

export const NFHS_LINK = { t: 'NFHS Baseball Rules Book (buy or read the official book)', url: 'https://www.nfhs.org/ebooks' };

export const ORGS = [
  {
    id: 'tl', name: 'Training Legends', state: 'GA', base: 'NFHS', fallback: 'nfhs',
    note: 'Georgia-based. Plays NFHS rules with Training Legends changes. Anything their rules sheet doesn’t cover goes by the NFHS book. Each event posts a clipboard rules sheet; it wins over anything here.',
    src: [{ t: 'Travel tournament rules', url: 'https://traininglegends.com/?p=4267' }, { t: 'Rules page (bats, coach pitch, safety)', url: 'https://traininglegends.com/rules-page/' }, { t: 'Pitching policy', url: 'https://traininglegends.com/pitching-policy/' }, { t: 'All Star tournament rules', url: 'https://traininglegends.com/rules-all-star-tournaments/' }],
    sections: [
      { h: 'Game length and time', rules: [
        'Coach pitch games are scheduled for 6 innings, subject to the event’s time limit.',
        'Time limits on past clipboard sheets: 1:15 for coach pitch (5U–8U), 1:30 for 8U kid pitch through 10U, and 1:45 for older groups. Check the clipboard sheet at your event, since these change.',
        'Championship games: past sheets used a time limit on Sunday in fall one-day events and no time limit for two-day events.',
        'Extra innings use the international tiebreaker: no outs, last batted out starts on second base.',
        'Seeding ties: record, head-to-head, run differential, runs allowed, runs scored, then a coin flip. Run differential counts at most 7 runs per game.',
      ] },
      { h: 'Coach pitch', rules: [
        'Four outfielders.',
        'Each batter gets up to 5 pitches. Three strikes before the fifth pitch is an out. No foul-ball outs: a foul on the fifth pitch keeps the batter hitting until a swing and miss or a ball in play.',
        'A team can score at most 7 runs in an inning.',
        'Only the umpire calls time, usually once runners stop advancing. Players and coaches can’t call time.',
        'Every team plays a catcher in full gear (helmet with mask, chest protector, shin guards). The catcher can squat behind the plate or stand at the backstop.',
        'Face guards aren’t required on batting helmets or for the player pitcher.',
        'A 20-foot arc in front of home plate: a ball must reach the arc to be fair.',
        'The pitching coach keeps one foot on or straddling the pitcher’s line. Breaking that is a “no pitch.”',
        'Safety lines 30 feet down the first and third base lines: no fielder may be in front of them at the pitch.',
        'Past clipboard sheets: one successful bunt per inning (a second bunt is an out).',
        'Players wearing a cast of any kind may not play.',
      ] },
      { h: '8U kid pitch', rules: [
        'No leadoffs, and no stealing home. A runner on third scores only on a batted ball or when forced (walk, hit batter).',
        'Walks are dead balls: the batter goes to first and forced runners move up one base.',
        'Runners on first or second may score on a batted ball as part of the play.',
        'A runner stealing third can’t keep going home on the catcher’s overthrow.',
        'If a runner crosses home on a non-batted ball, the runner goes back to third and runners behind go back too.',
        'Leaving early: first time is a dead ball and a warning; after that the runner is out and other runners go back, with no pitch counted.',
        'The batter can’t run on a dropped third strike.',
        'Past clipboard sheets: a per-inning run limit until the last inning, when the umpire announces unlimited runs. One successful bunt per inning.',
      ] },
      { h: 'Pitching limits (per tournament)', rules: [
        'Limits are innings per tournament, however many days it runs. Throwing a single pitch in an inning counts as a full inning.',
        '8U–12U: 6 innings for tournaments of up to 4 games; 13U and older: 7 innings.',
        'Each game after the 4th adds an inning: 8U–12U go to 7, 8, 9 innings in games 5, 6, 7; 13U+ go to 8, 9, 10.',
        'No limit on how many times a pitcher appears.',
        'Warm-ups: at least 8 pitches when a pitcher first comes in, 5 before each later inning. The pitcher may choose to throw fewer.',
        'Both managers sign the scorecard after each game to confirm innings pitched.',
        'Penalties for going over can include removing the pitcher, ejections, forfeits and removal from the tournament.',
        'Players in different Training Legends tournaments the same weekend still count toward pitching limits.',
      ] },
      { h: 'Lineup, roster and age', rules: [
        'DH or EH is at the coach’s discretion (past clipboard sheets).',
        'Teams must start with 9 players and can finish with 8 (past clipboard sheets).',
        'A player can’t play for two teams in the same tournament. Different age divisions, and All Star vs. travel, count as separate tournaments.',
        'Bring birth certificates. Teams may use two grade exemptions, proven with a birth certificate and last year’s report card.',
        'Age protests go to the tournament director; during a game, file before the umpires leave the field. A player whose age can’t be proven is ineligible and games can be forfeited.',
        'Defensive visits: 3 per game; a pitcher is removed on the second visit in an inning (past clipboard sheets).',
        'Slung bat: one warning per player, then the player is out (past clipboard sheets).',
      ] },
      { h: 'Bats and equipment', rules: [
        '5U–12U: USSSA BPF 1.15, USA Baseball stamped, or legal wood bats.',
        '13U: approved bats no lighter than -5 (BBCOR or wood if playing up in 14U+). 14U–15U: BBCOR (-3) or wood only.',
        'All Black Emerald bats are illegal except the BBCOR (-3) version.',
        'Catchers’ helmets must be NOCSAE approved.',
      ] },
    ],
  },
  {
    id: 'usssa', name: 'USSSA', base: 'USSSA rule book (built on MLB’s Official Baseball Rules, not NFHS)', fallback: 'obr',
    note: 'USSSA events play the USSSA National By-laws & Rules, and each state and event adds its own tournament rules. Anything USSSA doesn’t cover goes by MLB’s Official Baseball Rules, not the high school (NFHS) book, so a few calls differ from NFHS tournaments. The numbers below are the common ones; your event’s sheet decides.',
    src: [{ t: 'USSSA baseball rules', url: 'https://usssa.com/baseball/baseball-rules' }, { t: 'Example event rules (pitching table)', url: 'https://dc.usssa.com/api/uploads/event/410607/e467858a-6b2f-4c03-809c-452e7fe3c4b9.pdf' }, { t: 'Example 8U coach pitch addendum', url: 'https://dc.usssa.com/api/uploads/event/381679/a2bc9814-38a2-4ddf-9fad-d75f0918b4ae.pdf' }],
    sections: [
      { h: 'Game length and time', rules: [
        'Most events: 1 hour 40 minutes for every age group, and no new inning after time runs out. Some use 1:45 for 9U and up.',
        'Championship games often get 2 hours.',
        'Ties allowed in pool play. Bracket games that are tied go to a tiebreaker (a runner placed on base to start each extra inning; the exact setup is on the event sheet).',
      ] },
      { h: 'Run rules', rules: [
        '6-inning games: 15 after 3, 8 after 4.',
        '7-inning games: 15 after 3, 12 after 4, 8 after 5.',
        'Some events use 12 after 3, 10 after 4, 8 after 5.',
      ] },
      { h: 'Pitching (innings)', rules: [
        'One out counts as a third of an inning.',
        '7U–12U: a pitcher who throws more than 3 innings in a day can’t pitch the next day; 6 innings max in a day; 8 innings max over back-to-back days.',
        '13U–14U: same, but 7 innings max in a day.',
        'A pitcher removed from the mound can’t come back to pitch in the same game.',
      ] },
      { h: '8U coach pitch', rules: [
        'Up to 10 defensive players, with four outfielders at least 10 feet behind the base paths.',
        'Bat the whole lineup (roster batting) with free defensive substitution.',
        'No bunting, slapping or stealing.',
        'The catcher squats behind the plate in full gear.',
        'Maximum of 5 runs per inning at many events (some use 6).',
      ] },
      { h: 'Courtesy runners', rules: [
        'Allowed for the pitcher and catcher. The same courtesy runner can’t run for both in the same inning.',
      ] },
    ],
  },
  {
    id: 'pg', name: 'Perfect Game', base: 'NFHS', fallback: 'nfhs',
    note: 'Perfect Game plays NFHS rules with these changes. Each event page lists its own time limits.',
    src: [{ t: 'PG youth rules', url: 'https://www.perfectgame.org/Tournaments/ViewDocument.aspx?id=4000' }, { t: 'PG pitching restrictions (example event)', url: 'https://perfectgame.org/events/Tournaments/PitchingRestrictions.aspx?event=8863' }],
    sections: [
      { h: 'Game length and time', rules: [
        'Pool play: 1 hour 45 minutes for 9U–12U, 2 hours for 13U–14U. No inning starts after the time limit.',
        'Many events list 8U–10U at 1:30 or 2:00, so check the event page.',
        '9U–12U games are 6 innings; 13U–14U are 7.',
        'Pool games tied at 6 innings or the time limit (7 innings for 13U–14U) go in as a tie, counted as half a win and half a loss.',
        'Semifinals and championships have no tiebreaker.',
      ] },
      { h: 'Run rules and run limits', rules: [
        'Mercy rule: 15 after 3, 12 after 4, 8 after 5.',
        '8U kid pitch: 5 runs max per inning; no leadoffs; steal only after the ball crosses the plate; no balks or dropped third strikes (common PG event rules).',
        'Some 10U divisions use a 5-run cap until the last inning and allow leadoffs and steals.',
      ] },
      { h: 'Pitching (Pitch Smart)', rules: [
        'All events follow Pitch Smart. Daily max: 50 pitches (7–8), 75 (9–10), 85 (11–12), 95 (13–14).',
        'Rest days (ages 7–14): 1–20 pitches none, 21–35 one day, 36–50 two, 51–65 three, 66+ four.',
        'A pitcher who reaches the daily max must come out of the game.',
        'Pitching before the required rest makes the player ineligible.',
      ] },
    ],
  },
  {
    id: 'tg', name: 'Top Gun', base: 'NFHS', fallback: 'nfhs',
    note: 'Top Gun plays NFHS rules with these changes (2026 scorecard rules).',
    src: [{ t: '2026 Top Gun baseball rules', url: 'https://playtopgunsports.com/CustomPageInfo/2026%20Scorecard-BB1.pdf' }],
    sections: [
      { h: 'Game length and time', rules: [
        'One-day events: 1:15 for 8U, 1:30 for 9U–HS.',
        'Two-day events: pool games 1:15 (8U) or 1:30 (9U–HS); bracket games 1:45; championships 1:30 (8U) or 2:00 (9U–HS). Consolation games 1:30.',
        'If time runs out after a third out, a new inning still starts.',
        'Ties allowed in pool play. Bracket ties: international tiebreaker with the last three hitters on first, second and third and one out.',
        'Pool home team by coin toss; in brackets the higher seed chooses.',
      ] },
      { h: 'Run rules', rules: [
        '8U: 15 after 5 innings.',
        '9U–HS: 12 after 3, 8 after 4.',
      ] },
      { h: 'Pitching (innings)', rules: [
        'Per game: 9U–10U 7 innings, 11U–12U 8, 13U–15U 9, high school unlimited.',
        'Per day: 6 innings for 9U–12U, 7 for 13U–15U.',
        'More than 3 innings in a day means resting the next day. A pitcher’s innings reset after a day of not pitching.',
        'A courtesy runner for the pitcher is optional.',
      ] },
      { h: 'Balks', rules: [
        'Balks are live-ball at all ages, with no warnings. No balks are called in 9U fall-modified play.',
        'A balk on a pickoff attempt is a dead ball and runners go back with no penalty.',
      ] },
      { h: 'Lineup', rules: [
        'Need 8 to start; the 9th spot is an out until the player arrives.',
        'Teams can bat their whole roster (then there are no subs). An injured player’s spot is an out each time up.',
        'A DH is allowed for any position player; with a DH only 9 players bat.',
      ] },
      { h: 'Bats', rules: [
        '8U–12U: any size with a BPF 1.15 or USA Baseball stamp. 13U: -8 or heavier with those stamps. 14U and up: BBCOR. Wood is always legal.',
      ] },
    ],
  },
  {
    id: 'tc', name: 'Triple Crown', base: 'Event rules', fallback: 'unknown',
    note: 'Triple Crown posts rules on each event’s page, and which rule book they fall back on varies by event. These are from their USA Tournament Series events; check the event page for the rest.',
    src: [{ t: 'Example event rules', url: 'https://store.triplecrownsports.com/Store/Index/9790' }],
    sections: [
      { h: 'Game length and time', rules: [
        '13U–17U: 2-hour time limit except the championship. Not a drop-dead limit: no new inning after time is reached. The site director keeps official time.',
      ] },
      { h: 'Run rules', rules: [
        '15 after 3, 10 after 4, 8 after 5. The home team always gets its last at-bat unless it’s winning.',
      ] },
    ],
  },
  {
    id: 'ft', name: 'Five Tool', base: 'NFHS', fallback: 'nfhs',
    note: 'Five Tool events play high school federation rules with these event rules.',
    src: [{ t: 'Example event rules', url: 'https://events.fivetool.org/events/five-tool-northeast-summer-championship-at-cene-park-struthers-oh-06-26-2026/schedule/all' }],
    sections: [
      { h: 'Game length and time', rules: [
        'No new inning after 1:45 or 7 innings (some events use 2 hours). Pool games can end in a tie.',
        'Championship games have no time limit. Once time runs out in other bracket games, the last batted out goes to second base and the inning is played out until there’s a winner.',
      ] },
      { h: 'Run rules', rules: ['15 after 3, 10 after 4, 8 after 5.'] },
      { h: 'Lineups and pitching', rules: [
        'DH and/or EH allowed.',
        'Many events have no innings or pitch-count limits and ask teams to follow Pitch Smart. The director can step in for player safety.',
        'Seeding ties (two teams): head-to-head, runs allowed, run differential, runs scored.',
      ] },
    ],
  },
  {
    id: 'sga', name: 'SGA Tournaments', state: 'GA', base: 'Event rules', fallback: 'unknown',
    note: 'South Georgia tournaments. SGA posts its own rules and policies but doesn’t name the rule book it falls back on, so ask the onsite director which book covers anything not listed. The onsite director has the final say.',
    src: [{ t: 'SGA rules and policies', url: 'https://www.sgatournaments.com/rules-and-policies.html' }],
    sections: [
      { h: 'Game length and time', rules: [
        'One-day tournaments: 8U games are 1 hour and live arm (kid pitch) games are 1:30.',
        'Two-day tournaments: 8U games are 1:15 and live arm games are 1:45.',
        '6U games are 5 innings or 60 minutes, whichever comes first.',
        'If time is left on the clock after the third out, a new inning starts.',
        'Run rules: 20 runs after 2 innings, 15 after 3, 8 after 4.',
        'Pool play has no extra innings; a tied game stays a tie.',
        'Bracket play extra innings start with no outs and the last batted out on second base.',
      ] },
      { h: 'Seeding', rules: [
        'A win is 1 point, a tie is half a point and a loss is 0.',
        'Ties in the standings: overall record, head-to-head (only when two teams are tied), runs allowed, run differential (at most 8 runs per game), then a coin flip.',
      ] },
      { h: '6U', rules: [
        'At most 7 runs per inning. The game ends if a team leads by 12 after the 4th inning.',
        'Field: 60-foot bases, a pitching plate at 35 feet with an 8-foot circle around it, and halfway marks between the bases.',
        'Up to ten fielders, four of them outfielders. Fill the infield and catcher first. Outfielders start on the grass. A team needs at least seven players.',
        'Everyone bats in a continuous order, and substitution in the field is free.',
        'A batter who hasn’t put the ball in play after three swings is out.',
        'No stealing. A runner who leaves the base before the ball is hit is out.',
        'Overthrows: the runner may take a base at their own risk. If the defense throws again trying to get that runner, one more base is allowed; otherwise play stops after the first one.',
        'Play stops when the pitcher has the ball inside the 8-foot circle, or a fielder is in position to stop the lead runner, and the umpire calls time. A runner at least halfway to the next base gets it; otherwise the runner goes back.',
        'A pinch runner for an injured player is the batter who made the last out.',
        'No infield fly rule.',
      ] },
      { h: '8U (coach pitch)', rules: [
        'Coaches pitch from the 30-foot line.',
        'At most 7 runs per inning.',
        'The rules sheet lists “6 pitches (3 strikes)” per batter. Confirm with the onsite director how a foul on the last pitch is handled.',
        'A batted ball has to get past the 20-foot arc to be fair.',
        'No bunting.',
        'No infield fly rule.',
      ] },
      { h: '9U', rules: [
        'Closed bases, and no dropped third strike.',
        'Runners may advance on passed balls, including to home.',
        'No infield fly rule.',
      ] },
      { h: 'Pitching', rules: [
        'Recommended limits are 6 innings in a one-day event and 8 innings in a two-day event. There is no pitch count; coaches are responsible for their pitchers’ arms.',
        'A pitcher taken off the mound can’t come back to pitch in that game.',
        'A pickoff move from third to first is allowed.',
        'Balks are the umpire’s call, with more leeway at younger ages. A called balk is a dead ball.',
        'A batter can be intentionally walked only once per game.',
      ] },
      { h: 'Batting and lineups', rules: [
        'A team may bat as many players as it wants, as long as it meets the age group’s minimum.',
        'Defensive substitutions are free, and players can rotate through the non-pitching positions.',
        'Slash bunting is not allowed: a batter who shows bunt and then swings is out, whether or not the bat makes contact. Check with the onsite director which age groups allow bunting at all.',
      ] },
      { h: 'Bats and equipment', rules: [
        '8U through 12U: bats need the 1.15 BPF stamp.',
        '13U: 1.15 BPF stamp and a drop of -8 or heavier.',
        '14U and high school: BBCOR or wood.',
        'SGA keeps a banned-bat list (several 2017 CF Zen models and a few others). Check the list on their rules page before the event.',
        'Metal spikes are allowed at 12U and up. A pitcher wearing metal spikes on a portable mound is done pitching for that game but can play elsewhere.',
        'Catchers must be properly equipped; the gear is the coach’s responsibility.',
      ] },
      { h: 'Rosters and age', rules: [
        'Give the onsite director a roster before the first game. Only players on it can play, and a late-arriving player needs the director’s approval ahead of time.',
        'Keep birth certificates and proof of grade exemptions on hand for every player.',
        'An opposing team can challenge a player’s age or grade by paying $100 to the onsite director. No proof means a forfeit; if proof is shown, the challenged team gets a $100 credit toward its next event.',
        'Ages for fall 2026 and spring 2027 use a May 1, 2027 cutoff with a grade exemption (for example, 8U players can’t turn 9 before May 1, 2027 unless they’re in 2nd grade; 9U goes with 3rd grade, and so on up to 14U and 8th grade).',
        'High school and JV players must be enrolled in high school; homeschooled players can’t turn 19 before May 1, 2027.',
      ] },
      { h: 'Rainouts', rules: [
        'Refunds if weather ends the event: 66% after one game played, 33% once a second game has started, nothing once a third game has started.',
      ] },
    ],
  },
  {
    id: 'pbr', name: 'Prep Baseball (PBR)', short: 'PBR', base: 'NFHS', fallback: 'nfhs',
    note: 'Prep Baseball Report tournaments play NFHS rules with the PBR changes below. PBR and the on-site director can change rules for an event, so check the event’s own rules before it starts.',
    src: [{ t: 'PBR tournament playing rules', url: 'https://prepbaseballreport.com/Rules' }],
    sections: [
      { h: 'Game length and time', rules: [
        '9U–12U: 1 hour 45 minutes (46/65 fields for 9U–10U, 50/70 for 11U–12U). 13U and up: 2 hours. 13U plays 54/80 or 60/90 depending on the event.',
        'Pool play is a strict limit: no new inning after time. A pool game still tied after regulation (6 innings at 12U and under, 7 at 13U and up) ends in a tie, and each team gets half a win and half a loss.',
        'Playoff games keep the 2-hour limit, except championship games.',
        'Mercy rule: 15 runs after 3 innings, 10 after 4, 8 after 5.',
        'Playoff extra innings: last batter from the previous inning starts on second, the inning starts with one out, and every hitter starts with a 1-1 count. Semifinals and championships play regular extra innings unless the director switches after two.',
        'A game is complete after 4 innings of a 6-inning game (3½ if the home team leads) or 5 of a 7-inning game (4½ if the home team leads).',
      ] },
      { h: 'Lineups and runners', rules: [
        'Nine hitters, ten with an EH, or eleven with an EH and an XH, each with or without a DH. 13U and under can also bat the whole roster.',
        'Once the first pitch is thrown, the number of batters is locked for the game.',
        'The pitcher can be listed as P/DH and stay in the lineup as the DH after leaving the mound.',
        'Courtesy runners for the pitcher or catcher at any time: a legal substitute, or the last batter out in a continuous lineup. One player can run for both.',
        'A game can start with 8 players; the ninth spot is an automatic out. Seven or fewer is a forfeit.',
        'Intentional walk: the coach tells the umpire, no pitches are thrown.',
        '“Skunk in the outfield”: a runner on first can’t back up into the outfield to create his own path. First time is a team warning; after that the runner is out.',
      ] },
      { h: 'Pitching', rules: [
        'Balks: 14U and up use the pro rule (the ball stays live). 13U and under use the NFHS rule (dead ball).',
        'A pickoff move from the third-base side to first is illegal.',
        'Pitch counts follow Pitch Smart as guidelines only. Officials don’t enforce them, and pitch limits can’t be protested.',
        'Mound visits: the rules page gives two versions (a third conference removes the pitcher; a second conference in an inning removes the pitcher). Ask the director which applies.',
      ] },
      { h: 'Bats', rules: [
        '12U and under: BPF 1.15 at most, with a USSSA or USA stamp.',
        '13U: BPF 1.15 or BBCOR, no lighter than -8.',
        '14U–18U: BBCOR only. Some events are wood bat only.',
        'Illegal bat: the batter is out and runners can’t advance. A third infraction ejects the head coach for the rest of the tournament.',
      ] },
      { h: 'Age, rosters, protests and ejections', rules: [
        'Age is as of May 1. 9U–14U can use the grade exception (3rd grade for 9U up through 8th grade for 14U). 14U and up can also qualify by graduation year.',
        'A player can’t play for more than one team in the same division. Carry birth certificates or transcripts.',
        'Protests: rule misapplications only, never judgment calls or pitch limits. $200 cash, filed before the next pitch (or before the umpires leave after the game), returned if upheld.',
        'An ejected person is out for the rest of that game and has to leave the complex. In a continuous lineup an ejected player’s spot is an out.',
        'A forfeit is scored 7–0, and a team that forfeits a pool game can’t advance to the championship bracket.',
      ] },
    ],
  },
  {
    id: 'gs', name: 'Grand Slam Sports Tournaments', short: 'Grand Slam', states: ['AL', 'AZ', 'AR', 'CA', 'FL', 'GA', 'IL', 'IN', 'KS', 'KY', 'LA', 'MS', 'MO', 'NY', 'NC', 'OH', 'SC', 'TN', 'TX', 'VA', 'WY'], base: 'NFHS', fallback: 'nfhs',
    note: 'Grand Slam plays NFHS rules with the exceptions below for 9U–15U; 16U and 18U play straight NFHS. State directors can change these rules for their state, so check your state’s Grand Slam page and the event sheet. These are the 2025/2026 rules.',
    src: [{ t: 'Grand Slam baseball rules (2025/2026)', url: 'https://grandslamtournaments.com/baseball/2025-2026-grand-slam-rules' }],
    sections: [
      { h: 'Game length and time', rules: [
        '8U–10U: 6 innings or 1:30. 11U–12U: 6 innings or 1:40. 13U–18U: 7 innings or 1:45. There’s no drop-dead time, and state directors can set their own limits.',
        'If time expires with the home team batting and ahead, the game is over right then.',
        'From June 1 through August championship games have no time limit unless the state director sets one. The rest of the year the division limit applies to every game.',
        'Mercy rule in every game: 12 runs after 3 innings, 10 after 4, 8 after 5.',
        'Pool games can tie. Elimination games use the international tiebreaker: last batted out on second, no outs.',
        'A stopped game counts after 3½ innings with the home team ahead, or 4 full innings.',
        'Seeding ties: head-to-head (two teams only), fewest runs allowed, run differential (7 a game at most), most runs scored (10 a game at most), coin toss.',
        'Forfeits count as 0 runs scored, 10 allowed and a -7 differential for seeding. A team that no-shows is seeded last.',
      ] },
      { h: 'Pitching limits', rules: [
        'Regular weekend events: 8 innings for 9U–12U and 10 innings for 13U–15U. World Series events: 14 innings for 9U–15U. No limit at 16U and 18U.',
        'Per day, in any event: 6 innings for 8U kid pitch through 12U, and 7 innings for 13U and 14U. The daily cap doesn’t raise the event total.',
        '7U/8U kid pitch: 6 innings for the weekend, counted by thirds (10 for the week at a World Series).',
        'Using an illegal pitcher or player forfeits that game only.',
      ] },
      { h: 'Lineups and runners (9U–15U)', rules: [
        'Five choices: bat nine; nine with a DH; bat ten with an EH; ten or eleven with an EH and a DH; or bat the whole roster with free defensive substitution.',
        'A team needs eight players to start. The ninth spot is an automatic out until that player arrives; dropping below eight is a forfeit.',
        'If a batter can’t hit and there’s no substitute, the spot is an out. A player who is done for the event can be dropped from the lineup without penalty.',
        'Courtesy runners for the pitcher and catcher: a legal substitute not in the game (a starter who can still re-enter counts). When batting the roster, it’s the last batter out.',
        'Fake bunt then swing (9U–13U) is an out, even with no contact.',
        'Head-first slides while advancing aren’t allowed at 12U and under for a player whose helmet has a face guard, C-flap or chin strap. First time is a team warning, then the player is out.',
      ] },
      { h: '7U/8U coach pitch', rules: [
        'Nine or ten defenders. With ten, four play the outfield.',
        'Six pitches or three strikes. A foul on the sixth pitch keeps the batter alive. No bunting and no intentional walks.',
        'Seven runs or three outs ends a half inning.',
        'A 30-foot arc in front of home plate: the ball has to cross it to be fair, and fielders stay behind it until the ball is hit.',
        'The coach pitches from 40 feet with a foot in the 10-foot circle. The player pitcher stays in the circle until the ball is hit.',
        'A batted ball that hits the coach by accident is a foul ball. If it’s on purpose, the batter is out.',
        'The umpire calls time when the lead runner stops or an infielder has the ball.',
      ] },
      { h: '7U/8U kid pitch', rules: [
        'Seven runs per inning at most. No infield fly, no dropped third strike, and no balks.',
        'Runners can steal but have to stay on the base until the ball reaches the plate. Leaving early is a dead ball and a no pitch.',
        'A runner on third scores only on a batted ball or a bases-loaded walk.',
      ] },
      { h: 'Bats and equipment', rules: [
        'Wood and BBCOR bats are legal. Other bats need the 1.15 BPF stamp (or BESR).',
        '8U–12U: no weight-to-length limit. 13U: -5 with the 1.15 BPF stamp, or -3 BBCOR. 14U–18U: -3 only.',
        'A player playing up uses the bat for the division he’s playing in. A grade-exception player uses the bat for his own age.',
        'Steel spikes only at 13U and up.',
        'Fields: 8U kid pitch 40/60, 9U–10U 46/65, 11U–12U 50/70, 13U 54/80 or 60/90 (director’s choice), 14U and up 60/90.',
      ] },
      { h: 'Age, rosters, protests and ejections', rules: [
        'Age cutoff is May 1, with two grade exemptions per team (a player in the matching grade who turns the next age before May 1). Home-schooled players can’t use the grade exemption under the national rules.',
        'A player can’t play for two teams in the same Grand Slam event or on the same weekend, and can guest on up to five teams a season.',
        'Protests: $300 cash, rule interpretations or player eligibility only, before the game officially ends.',
        'A coach or player who is ejected also sits out the team’s next game. An ejected parent leaves the park for the rest of the event.',
        'Coaches cross the foul line only for a mound visit or an injured player. Arguing on the field is a warning and dugout restriction, then an ejection.',
        'Home team by coin toss in pool play; the higher seed is home in elimination games. Each team supplies two new baseballs a game.',
      ] },
    ],
  },
  {
    id: 'gsms', name: 'Grand Slam Mississippi', state: 'MS', parent: 'gs', base: 'NFHS', fallback: 'nfhs',
    note: 'Rules posted on Grand Slam’s Mississippi page. They sit on top of Grand Slam’s national rules and may differ from them.',
    src: [{ t: 'Grand Slam Mississippi', url: 'https://grandslamtournaments.com/baseball/Regions/mississippi' }],
    sections: [
      { h: 'Mississippi rules', rules: [
        'Time limits: 8U 50 minutes; 9U–12U 1 hour 20 minutes; 13U 1 hour 30 minutes; 14U 1 hour 40 minutes.',
        'A timeout called in the last 5 minutes stops the clock until the umpire restarts it.',
        'Run rule: 12 runs after 3 innings, 10 after 4, 8 after 5.',
        'Extra innings start with the bases loaded and one out, using the last three batters from the inning before.',
        '9U A has a 6-run limit per inning in pool and bracket play.',
        'A pickoff move from third to first is legal.',
        'Only the starting pitcher can come back to pitch, and only once.',
        'Head-first slides are legal unless the player (12 and under) wears a face mask, C-flap or chin strap. First time is a team warning, the second is an out.',
        'A 14U grade-exception player playing 13U uses a -3 bat. A 13U grade-exception player playing 12U uses a -5 or -3.',
        'Teams can’t add a guest player from a higher classification; an ineligible guest is a forfeit.',
        'Catchers wear a helmet that covers the ears.',
      ] },
    ],
  },
  {
    id: 'gsla', name: 'Grand Slam Louisiana', state: 'LA', parent: 'gs', base: 'NFHS', fallback: 'nfhs',
    note: 'Rules from a Grand Slam Louisiana event page. NFHS rules apply with Grand Slam Louisiana’s exceptions, which are on the scorecard and the state site, so check the event sheet.',
    src: [{ t: 'A Grand Slam Louisiana event page', url: 'https://grandslamtournaments.com/baseball/Events/Details/4084/rising-stars-challenge' }],
    sections: [
      { h: 'Louisiana rules', rules: [
        'Home-schooled players can be grade-exemption players (a Louisiana-only rule).',
        'Pitching is tracked by innings, not pitch counts. Confirm the score and your pitchers’ innings before signing the game card.',
        '9U modified rules (A and AA only): 6 innings per weekend for a pitcher, counted by thirds; the mound is at 46 feet; balks aren’t called.',
      ] },
    ],
  },
  {
    id: 'g7', name: 'Game 7 Baseball', short: 'Game 7', states: ['IL', 'KY', 'MO', 'TN'], base: 'NFHS', fallback: 'nfhs',
    note: 'Game 7 plays its own rule book, with the NFHS book covering anything it doesn’t list. State directors can add rules for their area (Tennessee has its own rule book, and 13U plays 54/80 in Missouri and 60/90 in Tennessee), so check with your state director.',
    src: [{ t: 'Game 7 official baseball rules', url: 'https://game7baseball.com/baseball/game-7-baseball-official-baseball-rules' }],
    sections: [
      { h: 'Game length and time', rules: [
        '6U–8U coach pitch and 7U/8U machine pitch: 6 innings or 1:20. 8U player pitch and 9U–12U: 6 innings or 1:30. 13U–18U: 7 innings or 1:40.',
        'No new inning after the limit. If time expires with the home team batting and ahead, the game ends.',
        'Championship games get more time when they’re the last game on the field: 2 hours at 13U–18U, 1:45 at 9U–12U, 1:30 at 6U–8U.',
        'Run rule: 12 runs after 3 innings, 10 after 4, 8 after 5.',
        'Pool games can tie. Bracket games play extra innings with the last out on second base and no outs.',
        'Seeding ties: head-to-head (two teams only), runs allowed, run differential (7 a game at most), Game 7 points, coin toss.',
      ] },
      { h: 'Pitching', rules: [
        'Innings, counted by thirds. 8U–12U: 6 in a day, 8 over three days, and no more than 4 in a day to pitch the next day. 13U–14U: 7 in a day, 10 over three days, and no more than 5 to pitch the next day.',
        'A pitcher who throws three days in a row rests the next day. A pitcher who records no outs is still charged a third of an inning.',
        'Once a pitcher is taken off the mound he can’t pitch again in that game. A second visit to the same pitcher in an inning removes him.',
        'First pitching violation: the pitcher comes out, and the coach is ejected and suspended a game. A second one is a forfeit.',
        'Balks: none at 8U player pitch; one warning per pitcher at 9U A/AA; no warnings at 9U AAA and up. A move from third to first is a balk.',
        'Intentional walks can be requested without throwing a pitch (not in machine or coach pitch).',
      ] },
      { h: 'Lineups and runners (9U–18U)', rules: [
        'Bat nine; nine with a DH; ten with an EH; or the whole roster with free defensive substitution. No lineup changes after the card is turned in.',
        'A starter can re-enter once in his original spot. A substitute who comes out can’t return.',
        'A team can start with 8 and takes an out in the ninth spot. Below 8 is a forfeit.',
        'Courtesy runner for the pitcher or catcher at any time: a player not in the lineup, or the last recorded out when batting the roster.',
        'Fake bunt then swing (a slash) is a dead ball and the batter is out.',
      ] },
      { h: '9U A/AA', rules: [
        'Runners can steal second and third but not home, and can’t score on a wild pitch, passed ball or a throw back to the pitcher.',
        'No dropped third strike. The infield fly rule is on.',
        'Seven runs per half inning at most; the sixth inning is unlimited.',
        'Regular baseball rules after June 1. 9U AAA, Major and Open play regular rules all year.',
      ] },
      { h: 'Coach pitch, machine pitch and 8U player pitch', rules: [
        'Coach pitch (6U–8U) and machine pitch (7U/8U): ten defenders with four outfielders, six pitches or three swinging strikes, no bunting, no walks, no infield fly, no leads or steals, and seven runs per half inning (sixth inning unlimited).',
        'A batted ball that hits the pitching coach is a dead ball and no pitch. One that hits the machine is dead: the batter gets first and runners move up one.',
        '8U player pitch: nine defenders, five runs per half inning (sixth unlimited), no balks, no infield fly, no dropped third strike, no leads or steals.',
        'Courtesy runner: catcher only in coach and machine pitch; pitcher or catcher at 8U player pitch. It’s the last batted out.',
      ] },
      { h: 'Bats and equipment', rules: [
        '7U–12U: any baseball bat with the 1.15 BPF stamp, or wood. 13U: -8, -5 or -3. 14U: -5 or BBCOR -3. 15U and up: BBCOR -3 only.',
        'Black Emerald bats are banned.',
        'Illegal bat: the defense has to appeal during the at-bat. The batter is out and runners go back.',
        'No metal cleats at 6U–12U, or on portable mounds and turf.',
        'One-way signal devices from the dugout are allowed. Live audio is only for the catcher and a coach.',
      ] },
      { h: 'Age, rosters, protests and ejections', rules: [
        'Age cutoff is May 1, with a grade exception (two per roster) and proof of grade.',
        'Roster limit is 15. A player can be on more than one Game 7 roster but can’t play for two teams in the same event on the same weekend.',
        'Rule protests: $200 cash, before the next pitch, never on judgment calls. Roster protests: $200 cash, before the end of the third inning.',
        'A forfeit is 6–0 or 7–0, and a team that forfeits can’t play in the bracket.',
        'Up to four coaches in the dugout. An ejected coach, parent or fan can be suspended a game or the rest of the tournament and has to stay 300 feet away.',
      ] },
    ],
  },
  {
    id: 'dyn', name: 'Dynamic Baseball', states: ['NC', 'VA'], base: 'NFHS', fallback: 'nfhs',
    note: 'Dynamic Baseball plays NFHS rules with the exceptions below. Its rules page doesn’t list its states, so it’s filed under North Carolina and Virginia; check the event page. The page doesn’t cover pitching limits, mound visits or protests.',
    src: [{ t: 'Dynamic tournament rules', url: 'https://dynamicbaseball.org/tournament-rules' }],
    sections: [
      { h: 'Game length and time', rules: [
        'Pool and consolation games: no new inning after 1 hour 50 minutes, no extra innings, and games can end in a tie.',
        'Playoff games: no new inning after 2 hours. A game tied after 7 innings goes to a tiebreaker inning with the bases loaded and one out.',
        'Championship games have no time limit.',
        'Run rule: 12 runs after 3 innings, 10 after 4, 8 after 5.',
        'Pool tiebreakers: head-to-head, fewest runs allowed, most runs scored, fewest runs allowed in the first game, coin flip.',
        'Home team by coin flip in pool play; the higher seed is home in the playoffs.',
      ] },
      { h: 'Lineups, runners and bats', rules: [
        'Teams can bat up to 11 using an EH and an XH. A DH can be used under the NFHS rule.',
        'Courtesy runners for the pitcher and catcher only: a player not in the game, or the last out if there’s no substitute.',
        'A player can’t play for more than one team in the same age division; doing it forfeits that team’s games.',
        '14U teams play in the 15U/14U division.',
        'Metal bats in summer and fall events starting in 2026 (the Dynamic National and World Championships are the exception). 13U uses -5 or -3.',
      ] },
    ],
  },
  {
    id: 'usssaga', name: 'USSSA Georgia', state: 'GA', parent: 'usssa', base: 'USSSA rule book', fallback: 'obr',
    note: 'Georgia’s USSSA baseball page posts the South Georgia USSSA rules below on top of the national USSSA rule book. Area directors can set stricter bat rules at 13U and 14U if the event page says so.',
    src: [{ t: 'USSSA Georgia baseball rules page', url: 'https://gabaseball.usssa.com/rules' }],
    sections: [
      { h: 'South Georgia USSSA rules', rules: [
        'Time limits, one-day events: 8U 1:00; 9U–high school 1:30 in pool play and 1:45 in bracket play.',
        'Championship games: 1:00 at 8U and 1:45 at 9U and up in one-day events; 1:15 at 8U and 2:00 at 9U and up in two-day events.',
        'Teams can bat as many as they like, with a minimum of 10 hitters at 8U and 9 at 9U and up. A team can start with 8 and doesn’t take an out for the missing spot.',
        'No bunting at 8U.',
        '9U plays modified or closed bases. Modified: a line 10 feet past each base; runners can go to the line before the pitch, and the ball is live once it crosses the plate. Closed: no line, and the runner keeps a foot on the base.',
        'AA events: no dropped third strike and no infield fly.',
        '14U hitters use a -3 BBCOR or wood bat.',
      ] },
      { h: 'National changes the page calls out', rules: [
        'Courtesy runner for the pitcher or catcher: the most recent batter put out. Before the first out of the first inning it’s the batter furthest from coming to bat who isn’t the pitcher or catcher.',
        'From the start of the fall season through December 31, teams can use unlimited guest players.',
        'A team that forfeits is placed last in qualifiers, state tournaments and World Series events.',
      ] },
    ],
  },
  {
    id: 'usssafl', name: 'USSSA Florida', state: 'FL', parent: 'usssa', base: 'USSSA rule book', fallback: 'obr',
    note: 'Florida USSSA baseball posts supplemental rules by event on top of the national USSSA rule book. The ones below come from two Florida event pages, and a tournament official can change any time limit, so check your event’s page.',
    src: [{ t: 'Easton Elite World Series rules', url: 'https://flbaseball.usssa.com/easton-elite-world-series-rules/' }, { t: 'Clearwater Global supplemental rules', url: 'https://flbaseball.usssa.com/clearwater-global-supplimental-rules' }, { t: 'Florida 8U machine pitch rules', url: 'https://flbaseball.usssa.com/florida-state-8u-machine-pitch-rules/' }],
    sections: [
      { h: 'Florida rules', rules: [
        'Ejections: a manager, coach or parent ejected from a game at a Florida USSSA event is out of the team’s next scheduled game in that event, and Florida USSSA can suspend longer.',
        'Time limits on Florida event pages: 9U–12U 1:40; 8U 1:15 or 1:30; 13U–14U 1:45 or 1:50, depending on the event. Be ready to play 30 minutes early.',
        'Pool games can tie. Bracket games use the tiebreaker: the last batter out starts on second with no outs.',
        'Lineups (9U–13U): nine; nine with a DH; ten with an EH; ten with a DH and an EH; or everyone present. The lineup is set before the game and used all game.',
        'Have a paper copy of every player’s birth certificate. Digital images aren’t accepted.',
        'No metal cleats on turf complexes.',
        '8U machine pitch: no 20-foot fair-ball arc, and teams can bat 10, 11, 12 or the whole roster.',
      ] },
      { h: 'Pitching reminders on Florida event pages', rules: [
        'Most in one day: 6 innings for 8U–12U, 7 for 13U–14U. Most over any three days: 8 innings.',
        'More than 3 innings in a day means a day of rest. Nobody pitches more than three days in a row, and a day of rest doesn’t reset the three-day total.',
        'A pitcher who comes off the mound can’t pitch again in that game.',
        'It’s only a violation once an out is recorded over the limit.',
      ] },
    ],
  },
  {
    id: 'usssala', name: 'USSSA Louisiana All State', short: 'USSSA Louisiana', state: 'LA', parent: 'usssa', base: 'USSSA rule book', fallback: 'obr',
    note: 'Louisiana USSSA’s All State events have their own rules, with a playing-time rotation. Anything not covered goes by the USSSA national rules.',
    src: [{ t: 'USSSA Louisiana All State rules', url: 'https://labaseball.usssa.com/all-state-rules/' }],
    sections: [
      { h: 'Games', rules: [
        'No new inning after 1:15 at 8U (six innings) or 1:40 at 9U–12U (six innings). 13U–14U play seven innings; the page gives the limit as both 1:40 and 1:45, so ask the director.',
        'Pool games can tie, with the home team by coin flip. Live-arm pool games have a six-run limit per half inning; bracket play has none.',
        'Bracket games need a winner: a game tied when time expires starts each extra inning with the bases loaded and no outs.',
        'The higher seed is home in the bracket, and the unbeaten team is home in the championship.',
        'Fields: 8U 60-foot bases; 9U–10U 46/65; 11U–12U 50/70; 13U–14U Open 60/90.',
      ] },
      { h: 'Lineups and playing time', rules: [
        'Continuous batting order with free defensive substitution.',
        'Players who don’t start game one start game two, and nobody starts a third game until everyone has started two.',
        'Nobody sits two innings in a row or sits a second time until everyone has sat once, and every player plays at least two innings on defense each game. Pitchers and catchers are exempt.',
        'Playing-time violations: a warning to the manager, then ejection for that game, then removal from the event.',
        'An ejected player’s spot is an automatic out. An injured batter’s spot is skipped unless the team drops below nine.',
      ] },
    ],
  },
  {
    id: 'smart', name: 'Pitch Smart', base: 'MLB and USA Baseball guidelines', fallback: 'none',
    note: 'Pitch Smart is a pitch-count guideline many tournaments and leagues adopt.',
    src: [{ t: 'Pitch Smart guidelines', url: 'https://www.mlb.com/pitch-smart/pitching-guidelines' }],
    sections: [
      { h: 'Daily maximum pitches', rules: ['Ages 7–8: 50. Ages 9–10: 75. Ages 11–12: 85. Ages 13–14: 95. Ages 15–16: 95. Ages 17–18: 105.'] },
      { h: 'Rest days', rules: [
        'Ages 7–14: 1–20 pitches, no rest; 21–35, one day; 36–50, two days; 51–65, three days; 66 or more, four days. (Ages 7–8 top out at 50.)',
        'Ages 15–18: 1–30 none; 31–45 one; 46–60 two; 61–75 three; 76+ four.',
        'Rest is counted in calendar days.',
        'Don’t pitch on three days in a row, whatever the counts.',
        'Ages 8 and under: no more than 60 combined innings in any 12 months.',
      ] },
    ],
  },
];

// Where MLB's Official Baseball Rules (OBR), which USSSA builds on, differ from NFHS. Plain-language
// summaries, not the official text.
export const OBR_LINK = { t: 'MLB Official Baseball Rules', url: 'https://www.mlb.com/official-information/rules' };
export const OBR = [
  { h: 'How OBR (and USSSA) differ from NFHS', rules: [
    'Balk: a delayed dead ball. The pitch or throw is live; if the batter and all runners advance at least one base anyway, the balk is ignored. (NFHS: immediate dead ball.)',
    'Slides on force plays: a runner can’t go out of the baseline or interfere to break up a double play, but there is no NFHS-style rule requiring a slide straight to the base. Interference is still the umpire’s judgment.',
    'Re-entry: in OBR a player taken out of the game can’t come back. USSSA lets a starter re-enter once in the same batting spot, and many events allow a courtesy runner; check the USSSA rule book and the event sheet.',
    'Obstruction has two kinds: Type A (a play is being made on the obstructed runner) is an immediate dead ball with at least one base awarded; Type B (no play on him) is a delayed dead ball and the umpire places runners where they would have reached.',
    'Charged visits: a second trip to the same pitcher in the same inning means the pitcher must be removed. (NFHS counts three conferences per game.)',
    'A pitcher who starts the game or comes in must face at least one batter until he’s out or reaches base, unless injured. Youth events often change this.',
    'Hit by pitch: the batter is awarded first unless the pitch was in the strike zone or he made no attempt to avoid it; the umpire judges the attempt loosely compared with NFHS.',
    'Running lane, infield fly, catch, fair/foul, interference and appeal plays work much the same way as in NFHS.',
    'A courtesy runner isn’t in OBR at all; it exists only where USSSA or the event adds it.',
    'Batting out of order, the dropped third strike and the infield fly rule are the same as NFHS in substance.',
  ] },
];

// Plain-language summaries of NFHS baseball rules youth tournaments fall back on. Not the official
// text; where the exact wording matters, the NFHS book (and the state association) decides.
export const NFHS = [
  { h: 'Players, lineup and substitutes', rules: [
    'A starter may leave the game and re-enter once, but must return to the same spot in the batting order.',
    'A substitute who leaves the game can’t come back in.',
    'Batting out of order is an appeal play: the defense must appeal after the at-bat ends and before the next pitch. If upheld, the proper batter is out and whatever the improper batter did is canceled.',
    'Designated hitter: a team may use a DH for one starter. A starter may also be both a DH and a fielder; details of when the DH role ends are in Rule 3.',
    'Extra hitter (EH): where adopted, a 10th batter who doesn’t have to play the field; any of the 10 can play defense.',
    'Courtesy runners (where the state or tournament adopts them): allowed for the pitcher and catcher at any time; the runner must be someone who hasn’t played in the game yet, and the same player can’t be the courtesy runner for both the pitcher and the catcher in the same game.',
    'A team that can’t keep 9 players (or the agreed number) may forfeit, unless tournament rules let it continue with fewer.',
  ] },
  { h: 'Batting', rules: [
    'Strike three not caught: the batter may run to first if first base is empty, or if there are two outs. With first base occupied and fewer than two outs, the batter is out. (Most 8U and younger tournaments turn this off.)',
    'A bunt that goes foul with two strikes is strike three.',
    'A batter hit by a pitch must try to avoid it. If the batter doesn’t, or swings, it’s not an award of first base.',
    'A batter who hits the ball with a foot completely outside the batter’s box (touching the ground) is out.',
    'A batter who steps across the plate or otherwise interferes with the catcher’s play or throw is out.',
    'Batting helmets with a NOCSAE stamp must be worn by batters, runners and on-deck batters.',
  ] },
  { h: 'Pitching and balks', rules: [
    'Two legal pitching positions: the windup and the set. From the set, the pitcher must come to a complete, noticeable stop before pitching.',
    'A balk with runners on is an immediate dead ball, and each runner moves up one base.',
    'An illegal pitch with no runners on is a ball added to the count.',
    'Common balks: starting a motion and stopping, faking a throw to first from the rubber (faking to third is legal only if the pitcher steps off or steps toward third), not stepping toward a base when throwing there, pitching without a stop from the set, and dropping the ball while on the rubber.',
    'Youth tournaments often turn balks off or give a warning first at the younger ages. Check the tournament’s rules before arguing one.',
    'Defensive charged conferences: three per seven-inning game without removing the pitcher; a fourth means the pitcher must be removed. Offense: one charged conference per inning.',
    'Pitch-count limits come from the state association (or tournament), not the NFHS book itself.',
  ] },
  { h: 'Base running', rules: [
    'Runners must touch every base in order, going forward and coming back. A missed base is an appeal play.',
    'Force-play slide rule: on a force play, a runner must slide legally on the ground straight to the base, or run away from the fielder. An illegal slide that interferes is interference: the runner is out, and the batter-runner is also out on a double-play attempt.',
    'Malicious contact by a runner: the runner is out (unless already scored) and ejected.',
    'A runner hit by a fair batted ball before it passes an infielder (other than the pitcher) is out, and the ball is dead.',
    'Running lane: in the last half of the way to first, the batter-runner must be in the running lane when a throw comes. Being outside it and interfering with the throw is interference.',
    'A runner who leaves the base path by more than 3 feet to avoid a tag is out.',
    'A coach who physically helps a runner causes that runner to be out.',
    'Two runners on one base: the base belongs to the runner who got there first, unless the trailing runner was forced.',
  ] },
  { h: 'Fair, foul and catches', rules: [
    'Infield fly: with fewer than two outs and runners on first and second (or bases loaded), a fair fly ball (not a line drive or bunt) that an infielder can catch with ordinary effort. The batter is out whether or not it’s caught; runners can advance at their own risk.',
    'A catch needs secure possession of the ball; a voluntary release shows the catch was complete.',
    'A fair ball that bounces over or through the fence is a ground-rule double (two bases).',
    'A fair fly ball over the fence in fair territory is a home run.',
    'A foul tip caught by the catcher is a strike, and the ball is live.',
  ] },
  { h: 'Obstruction and interference', rules: [
    'Obstruction: a fielder without the ball (and not fielding it) gets in a runner’s way. It’s a delayed dead ball; the runner gets at least one base beyond the last base touched when obstructed.',
    'Catcher obstruction on the batter: the batter is awarded first base, but the offense may take the result of the play instead.',
    'Offensive interference: the ball is dead and the runner (or batter) is out; other runners return.',
    'Spectator interference: the ball is dead and the umpire puts runners where they’d have reached.',
  ] },
  { h: 'Dead balls and base awards', rules: [
    'A pitch that goes out of play: runners advance one base.',
    'A thrown ball that goes out of play: two bases (from the time of the pitch on an infielder’s first play, otherwise from the time of the throw).',
    'Fielder who catches a fly ball and then falls into dead-ball territory: the catch counts; the ball is dead and runners advance one base.',
    'A fair ball that sticks in or goes under the fence: two bases.',
  ] },
  { h: 'Game length and ending', rules: [
    'A regulation game is 7 innings.',
    'A game called early counts as complete after 5 innings, or 4½ if the home team is ahead.',
    'A game tied after 7 innings goes to extra innings unless tournament rules say otherwise.',
    'Mercy (run-ahead) rules, time limits and tiebreakers come from the state association or tournament.',
    'Suspended game: a game stopped before it’s regulation is resumed from that point, unless the tournament says otherwise.',
  ] },
  { h: 'Equipment, conduct and umpires', rules: [
    'Jewelry is allowed (the ban was removed in 2023), but the umpire can have anything removed that could hurt a player or is a distraction.',
    'Catchers wear a helmet with a mask and throat protector, chest protector and shin guards, and a protective cup for boys.',
    'Bats: high school requires BBCOR. Youth age groups follow the tournament’s bat stamps.',
    'Only the on-deck batter may be outside the dugout during play.',
    'Unsportsmanlike conduct can lead to a warning or ejection. An ejected player or coach must leave and can’t take part the rest of the game.',
    'Judgment calls can’t be protested. Rule-interpretation protests are only allowed where the state association or tournament permits them (often with a fee).',
  ] },
];
