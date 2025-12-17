// Affiliated syllabus: branch-keyed mapping (used for all affiliated colleges)
// Imports reference existing branch folders under ../cse, ../cse-ai-ml, etc.

// 1-1 imports
import { JNTUK_R23_CSE_1_1 } from './cse/1-1.js';
import { JNTUK_R23_CSE_AI_1_1 } from './cse-ai/1-1.js';
import { JNTUK_R23_CSE_AI_DS_1_1 } from './cse-ai-ds/1-1.js';
import { JNTUK_R23_CSE_AI_ML_1_1 } from './cse-ai-ml/1-1.js';
import { JNTUK_R23_CSE_CS_1_1 } from './cse-cs/1-1.js';
import { JNTUK_R23_CSE_DS_1_1 } from './cse-ds/1-1.js';
import { JNTUK_R23_CSE_IOT_1_1 } from './cse-iot/1-1.js';

// 1-2 imports
import { JNTUK_R23_CSE_1_2 } from './cse/1-2.js';
import { JNTUK_R23_CSE_AI_ML_1_2 } from './cse-ai-ml/1-2.js';
import { JNTUK_R23_CSE_AI_1_2 } from './cse-ai/1-2.js';
import { JNTUK_R23_CSE_AI_DS_1_2 } from './cse-ai-ds/1-2.js';
import { JNTUK_R23_CSE_CS_1_2 } from './cse-cs/1-2.js';
import { JNTUK_R23_CSE_DS_1_2 } from './cse-ds/1-2.js';
import { JNTUK_R23_CSE_IOT_1_2 } from './cse-iot/1-2.js';

// 2-1 imports
import { JNTUK_R23_CSE_AI_ML_2_1 } from './cse-ai-ml/2-1.js';
import { JNTUK_R23_CSE_AI_2_1 } from './cse-ai/2-1.js';
import { JNTUK_R23_CSE_AI_DS_2_1 } from './cse-ai-ds/2-1.js';
import { JNTUK_R23_CSE_DS_2_1 } from './cse-ds/2-1.js';
import { JNTUK_R23_CSE_CS_2_1 } from './cse-cs/2-1.js';
import { JNTUK_R23_CSE_IOT_2_1 } from './cse-iot/2-1.js';
import { JNTUK_R23_CSE_2_1 } from './cse/2-1.js';

export const AFFILIATED_SYLLABUS = {
  // branch keys match those in `src/data/jntukColleges.js` ALL_BRANCHES
  'cse-aiml': {
    '1-1': JNTUK_R23_CSE_AI_ML_1_1,
    '1-2': JNTUK_R23_CSE_AI_ML_1_2,
    '2-1': JNTUK_R23_CSE_AI_ML_2_1,
  },
  'cse-ai': {
    '1-1': JNTUK_R23_CSE_AI_1_1,
    '1-2': JNTUK_R23_CSE_AI_1_2,
    '2-1': JNTUK_R23_CSE_AI_2_1,
  },
  'cse-aids': {
    '1-1': JNTUK_R23_CSE_AI_DS_1_1,
    '1-2': JNTUK_R23_CSE_AI_DS_1_2,
    '2-1': JNTUK_R23_CSE_AI_DS_2_1,
  },
  'cse-ds': {
    '1-1': JNTUK_R23_CSE_DS_1_1,
    '1-2': JNTUK_R23_CSE_DS_1_2,
    '2-1': JNTUK_R23_CSE_DS_2_1,
  },
  'cse-cs': {
    '1-1': JNTUK_R23_CSE_CS_1_1,
    '1-2': JNTUK_R23_CSE_CS_1_2,
    '2-1': JNTUK_R23_CSE_CS_2_1,
  },
  'cse-iot': {
    '1-1': JNTUK_R23_CSE_IOT_1_1,
    '1-2': JNTUK_R23_CSE_IOT_1_2,
    '2-1': JNTUK_R23_CSE_IOT_2_1,
  },
  'cse': {
    '1-1': JNTUK_R23_CSE_1_1,
    '1-2': JNTUK_R23_CSE_1_2,
    '2-1': JNTUK_R23_CSE_2_1,
  },
};
