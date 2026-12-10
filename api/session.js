import { session } from '../shared/engine.js';
import { respond } from '../shared/respond.js';

export default (req, res) => respond(req, res, session);
