// The Rulebook AI softball (fastpitch) rules library: plain-language summaries of tournament
// organizations' and events' softball rules, and of the NFHS (high school) softball rules many
// of them fall back on. These are summaries written for coaches, not the official text. Each
// entry links to its own rules, and tournament directors can change rules for an event, so the
// rules sheet at the field wins.
//
// An entry with `state` is a state's tournament and shows under that state. An entry with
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
