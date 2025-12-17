// Autonomous colleges: mapping by college-slug, then branch keys
import { LOYOLA_R23_CSE_1_1 } from './loyola-dhulipalla/cse/1-1.js';
import { LOYOLA_R23_CSE_1_2 } from './loyola-dhulipalla/cse/1-2.js';
import { ANDHRA_LOYOLA_R23_CSE_1_1 } from './andhra-loyola-vijayawada/cse/1-1.js';
import { ANDHRA_LOYOLA_R23_CSE_AIML_1_1 } from './andhra-loyola-vijayawada/cse-aiml/1-1.js';
import { ANDHRA_LOYOLA_R23_CSE_1_2 } from './andhra-loyola-vijayawada/cse/1-2.js';
import { DHANEKULA_R23_CSE_1_1 } from './dhanekula-vijayawada/cse/1-1.js';
import { DHANEKULA_R23_CSE_1_2 } from './dhanekula-vijayawada/cse/1-2.js';

// Note: imports above point to files created under each college folder.

export const AUTONOMOUS_SYLLABUS = {
  'loyola-dhulipalla': {
    'cse': {
      '1-1': LOYOLA_R23_CSE_1_1,
      '1-2': LOYOLA_R23_CSE_1_2,
    },
   

  },
  'andhra-loyola-vijayawada': {
    'cse': {
      '1-1': ANDHRA_LOYOLA_R23_CSE_1_1,
      '1-2': ANDHRA_LOYOLA_R23_CSE_1_2,
    },
    'cse-aiml': {
      '1-1': ANDHRA_LOYOLA_R23_CSE_AIML_1_1,
    }
  },
  'dhanekula-vijayawada': {
    'cse': {
      '1-1': DHANEKULA_R23_CSE_1_1,
      '1-2': DHANEKULA_R23_CSE_1_2,
    }
  }
};
