// The Rulebook AI basketball rules library: plain-language summaries of youth tournament
// organizations' basketball rules, and of the NFHS (high school) basketball rules most of them
// fall back on. These are summaries written for coaches, not the official text. Each entry links
// to its own rules, and tournament directors can change rules for an event, so the rules sheet
// at the gym wins.
//
// Same shape as baseball.js and softball.js. An entry with `state` (or `states: [...]`) shows
// under that state; entries without one are national and always show. `fallback` is the book an
// entry falls back on: 'nfhs', 'ncaa', 'grade' (NFHS for younger grades, NCAA for older ones) or
// 'unknown'.

export const UPDATED = 'December 2026';

export const NFHS_LINK = { t: 'NFHS Basketball Rules Book (buy or read the official book)', url: 'https://www.nfhs.org/sports/basketball/rules' };

// Basketball has no MLB-style second book; NCAA rules are an entry of their own below.
export const OBR = null;
export const OBR_LINK = null;

export const ORGS = [
  {
    id: 'aauboys', name: 'AAU Boys Basketball', short: 'AAU Boys', base: 'NFHS', fallback: 'nfhs',
    note: 'AAU boys events play the current NFHS rules except where the AAU Boys’ Basketball Rule Book changes them. Local AAU events often post their own timing sheet, so check the event sheet.',
    src: [{ t: '2026 AAU Boys’ Basketball Handbook', url: 'https://image.aausports.org/dnn/boysbasketball/2026BoysBskHandbook.pdf' }],
    sections: [
      { h: 'Game length (2026 handbook)', rules: [
        '7U and 8U: 6-minute quarters. 9U–12U: 7-minute quarters. 13U–19U: 8-minute quarters.',
        'Halftime is 5 minutes at every age.',
        'Overtime: 3 minutes for 7U–12U, 4 minutes for 13U and up.',
      ] },
      { h: 'Press rule and running clock', rules: [
        '7U–10U: a team ahead by 20 or more must defend behind the three-point arc, and the clock runs.',
        '11U and up: the same rule starts at a 30-point lead.',
        'First offense is a warning; after that it is a 2-shot administrative technical.',
        'The clock goes back to normal once the lead drops below the margin.',
      ] },
      { h: 'Ball and eligibility', rules: [
        'Ball: 28.5 for 7U–12U, 29.5 for 13U–19U.',
        'Age divisions use a “no older than” age as of August 31, 2026; grade divisions use the grade as of October 1, 2025.',
      ] },
      { h: 'Ejections and protests', rules: [
        'A player or coach ejected for something other than fighting misses the next game; a second ejection ends their tournament.',
        'A player ejected for fighting misses the next game; a coach ejected for fighting is out for the rest of the tournament.',
        'Bench-area violations are a 2-shot administrative technical.',
        'At World Championships, a protest needs a $100 cash fee (refunded if upheld) and a written protest within one hour of the game.',
        'Timeouts, team fouls and the bonus follow NFHS.',
      ] },
    ],
  },
  {
    id: 'aaugirls', name: 'AAU Girls Basketball', short: 'AAU Girls', base: 'NFHS / NCAA', fallback: 'grade',
    note: 'AAU girls events use NFHS rules for 3rd–7th grade and NCAA rules for 8th–12th grade, both changed by the AAU Girls Basketball Handbook. Local events may post their own timing, so check the event sheet.',
    src: [{ t: 'AAU Girls Basketball quick rules', url: 'https://image.aausports.org/dnn/girlsbasketball/NRS/NRSQuickRuleGuide1.pdf' }],
    sections: [
      { h: 'Which book', rules: [
        '3rd–7th grade: NFHS rules. 8th–12th grade: NCAA women’s rules. AAU changes apply on top of both.',
      ] },
      { h: 'Game length', rules: [
        '3rd grade: 12-minute halves, 3-minute overtime.',
        '4th–6th grade: 14-minute halves, 3-minute overtime.',
        '7th–12th grade: 16-minute halves, 4-minute overtime.',
        'Halftime is 5 minutes. Ball: 28.5.',
      ] },
      { h: 'Timeouts, fouls and running clock', rules: [
        'Three full (75-second) timeouts and two 30-second timeouts. Unused timeouts carry into overtime, plus one extra 60-second timeout per overtime.',
        'A player fouls out on her 5th foul in 3rd–7th grade and on her 6th foul in 8th–12th grade.',
        '3rd–7th grade: a 30-point lead in the second half starts a running clock until it drops below 30; the losing coach may decline it. No running clock in 8th–12th.',
      ] },
      { h: 'Uniforms and ejections', rules: [
        'Teams need light and dark jerseys; numbers on the front (2 inches) and back (4 inches). An illegal jersey is a 2-shot administrative technical.',
        'An ejection can be appealed in writing to tournament headquarters within 2 hours of the game; the director’s ruling is final.',
      ] },
    ],
  },
  {
    id: 'eybl', name: 'Nike Girls EYBL (15U–17U)', short: 'Nike EYBL', base: 'Nike league rules', fallback: 'ncaa',
    note: 'Nike Girls EYBL 2026 rules for the 15U, 16U and 17U EYBL and 17U Champions League. The sheet borrows NCAA ball-advancement rules; the NCAA women’s book is the closest fit for anything it doesn’t cover.',
    src: [{ t: '2026 EYBL rules (15U–17U)', url: 'https://basketball.exposureevents.com/assets/files/510383.pdf' }],
    sections: [
      { h: 'Clock', rules: [
        'Four 8-minute quarters, stop time. 5-minute halftime.',
        'Last minute of the game: the clock stops after made baskets.',
        'Overtime: 3 minutes, stop time; unused timeouts carry over plus one extra 30-second timeout.',
      ] },
      { h: 'Shot clock and counts', rules: [
        '30-second shot clock. On a kicked ball it resets to 20 if it shows 20 or less; above 20 it stays.',
        'Backcourt: a continuous 10-second count that does not reset on a timeout or out-of-bounds.',
        'Closely guarded: 5 seconds, only while holding the ball (not dribbling).',
      ] },
      { h: 'Timeouts and fouls', rules: [
        'Four timeouts (two full, two 30-second); three carry to the second half.',
        'Timeout in the last minute: NCAA ball advancement to the 28-foot line.',
        'Two free throws on the 5th team foul of each quarter. A player fouls out on her 6th personal foul.',
        'A second technical disqualifies a player or coach; the league commissioner can add more games.',
      ] },
    ],
  },
  {
    id: 'jreybl', name: 'Nike Jr. EYBL and Champions League (13U–16U)', short: 'Nike Jr. EYBL', base: 'Nike league rules', fallback: 'ncaa',
    note: 'Nike 2026 rules for the 14U and 13U Jr. EYBL and the 16U and 15U Champions League (girls). No shot clock at these levels.',
    src: [{ t: '2026 Champions League and Jr. EYBL rules', url: 'https://basketball.exposureevents.com/assets/files/510384.pdf' }],
    sections: [
      { h: 'Clock', rules: [
        'Two 16-minute stop-time halves; 3-minute halftime.',
        'Running clock if the margin is 20 or more in the last 5 minutes; stop time again at 14 or less.',
        'Overtime: two 2-minute periods with one 30-second timeout each; a third overtime is sudden death, win by 2.',
      ] },
      { h: 'Counts, timeouts and fouls', rules: [
        'No shot clock. 10-second backcourt count (resets on a timeout); 5-second closely guarded.',
        'Four 30-second timeouts; three carry to the second half.',
        'Two free throws on the 10th team foul (no one-and-one). A player fouls out on her 6th foul.',
        'Free-throw lane: players may enter on the release, and the low block spot is not used.',
        'A second technical disqualifies a player or coach.',
      ] },
    ],
  },
  {
    id: 'usssanc', name: '5P Sports / USSSA Basketball North Carolina', short: 'USSSA NC', state: 'NC', base: 'NFHS', fallback: 'nfhs',
    note: 'USSSA basketball in North Carolina, run by 5P Sports. NFHS rules apply with these changes; check the event sheet for anything local.',
    src: [{ t: '5P Sports / USSSA NC age group rules', url: 'https://ncsports.org/wp-content/uploads/2025/05/Age-Group-Rules.pdf' }],
    sections: [
      { h: 'Game length and ball', rules: [
        'Grades 7–12: two 16-minute halves with a regulation ball (intermediate ball for girls).',
        'Grades 3–6: two 14-minute halves with a 28.5 ball.',
        'Divisions are by grade with age limits; Div I (elite), Div II (competitive) and Div III (developing).',
      ] },
    ],
  },
  {
    id: 'ghsa', name: 'GHSA (Georgia high school)', short: 'GHSA', state: 'GA', base: 'NFHS', fallback: 'nfhs',
    note: 'Georgia High School Association games play NFHS rules with these GHSA additions (2026-27 regulations).',
    src: [{ t: 'GHSA basketball regulations', url: 'https://www.ghsa.net/node/16467' }],
    sections: [
      { h: 'GHSA changes to NFHS', rules: [
        'A 35-second shot clock is used in all varsity games; a school without one starts each game with a technical foul.',
        'Sub-varsity games use 7-minute quarters.',
        'If a team leads by 30 or more at half, second-half quarters drop to 6 minutes when the trailing coach asks; a 30-point lead at the start of the 4th makes it automatic.',
        'Varsity games use a three-person officiating crew.',
      ] },
    ],
  },
  {
    id: 'ncaa', name: 'NCAA basketball (college)', short: 'NCAA', base: 'NCAA', fallback: 'ncaa',
    note: 'The college rules. AAU girls 8th–12th grade and some showcase events use them. Shown where they differ from NFHS (2025-26).',
    src: [{ t: '2025-26 NCAA/NFHS major rules differences', url: 'https://a-us.storyblok.com/f/1022696/x/aa2311ef81/2025-26-mbb_wbb_nfhs_major_rules_differences-final.pdf' }],
    sections: [
      { h: 'Clock and bonus', rules: [
        'Men: two 20-minute halves; one-and-one on the 7th team foul, two shots on the 10th; fouls reset at half.',
        'Women: four 10-minute quarters; two shots on the 5th team foul of each quarter, like NFHS.',
        'Shot clock: 30 seconds. Overtime: 5 minutes.',
      ] },
      { h: 'Where NCAA differs from NFHS', rules: [
        'Closely guarded applies only while holding the ball, not dribbling.',
        'Men: one foot in the lane and one in the air counts as out of the lane for 3 seconds. Women: both feet must be out, like NFHS.',
        'The 10-second backcourt count starts on the legal touch of a throw-in.',
        'Coaching box runs from the 38-foot line to the end line.',
      ] },
    ],
  },
];

// NFHS basketball (high school) in plain words. Most youth events fall back on these.
export const NFHS = [
  { h: 'Game and clock', rules: [
    'Four 8-minute quarters; overtime is 4 minutes.',
    'Shot clock: 35 seconds, only in states that adopt it (Georgia uses it for varsity).',
    'Three-point line is 19 feet 9 inches.',
    'Timeouts: three 60-second and two 30-second per game.',
  ] },
  { h: 'Fouls and free throws', rules: [
    'Team fouls reset after the 1st, 2nd and 3rd quarters; 4th-quarter fouls carry into overtime.',
    'Bonus: two free throws starting with the 5th team foul in a quarter. There is no one-and-one.',
    'A player is disqualified on the 5th foul (personal and technical fouls both count).',
    'A flagrant foul ejects the player.',
    'Head coach is ejected after two direct technicals or three total (direct plus indirect).',
    'Opposing technical fouls are treated as happening at the same time and cancel; play resumes where it stopped (2026-27).',
  ] },
  { h: 'Violations', rules: [
    '10-second backcourt count starts on player control.',
    'Closely guarded: 5 seconds while holding or dribbling.',
    '3 seconds: a player must have both feet outside the lane to be out of it.',
    'A player who purposely stays out of bounds or delays coming back in after being out commits a violation (2025-26).',
  ] },
  { h: 'Goaltending and basket interference (2025-26)', rules: [
    'Once a shot hits the backboard it is on its downward flight; a defender touching it then is goaltending.',
    'Only the defense can commit goaltending; offensive goaltending was removed.',
    'Slapping or striking the backboard during a shot is basket interference (a violation), not a technical foul.',
  ] },
  { h: 'Throw-ins and timing', rules: [
    'Throw-ins use designated spots; a violation on a throw-in is at the original spot, moved to the nearest designated spot if needed (2026-27).',
    'Last 59.9 seconds of a period: at least 0.3 seconds runs off when a player touches a throw-in, if the clock shows tenths (2026-27).',
    'Officials can use a silent count to fix a clock that wasn’t started or stopped properly (2026-27).',
  ] },
  { h: 'Bench and conduct', rules: [
    'During timeouts and intermissions all players count as bench personnel for conduct penalties (2025-26).',
    'Coaching box: state option, up to 28 feet.',
  ] },
];
