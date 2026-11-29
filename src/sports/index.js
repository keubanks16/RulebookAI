// Every sport the Worker can rule on. A sport file exports clean(), division(), orgName() and buildPrompt().
import * as baseball from './baseball.js';
import * as softball from './softball.js';

export const ENGINES = { baseball, softball };
