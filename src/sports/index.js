// Every sport the Worker can rule on. A sport file exports clean(), division(), orgName() and buildPrompt().
import * as baseball from './baseball.js';
import * as softball from './softball.js';
import * as basketball from './basketball.js';
// Each sport's rules library, which the iPhone app downloads from /api/rules/<sport>.
import * as baseballRules from '../../public/rules/baseball.js';
import * as softballRules from '../../public/rules/softball.js';
import * as basketballRules from '../../public/rules/basketball.js';

export const ENGINES = { baseball, softball, basketball };
export const LIBS = { baseball: baseballRules, softball: softballRules, basketball: basketballRules };
