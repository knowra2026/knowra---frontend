// Combined syllabus index for r23. We split affiliated and autonomous datasets into
// separate modules under ./affiliated and ./autonomous for clarity.
import { AFFILIATED_SYLLABUS } from './affiliated/syllabusIndex.js';
import { AUTONOMOUS_SYLLABUS } from './autonomous/syllabusIndex.js';

export const SYLLABUS_TREE = {
  jntuk: {
    r23: {
      // Affiliated branches are available directly under their branch keys
      ...AFFILIATED_SYLLABUS,
      // Autonomous colleges are grouped under the `autonomous` key and keyed by college slug
      autonomous: {
        ...AUTONOMOUS_SYLLABUS,
      },
    },
  },
};