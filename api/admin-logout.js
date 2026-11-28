import { withApiSecurity } from '../lib/apiSecurity.js';
import { clearAdminSession } from '../lib/adminAuth.js';

export default withApiSecurity(async (req, res) => {
  clearAdminSession(req, res);
  return res.status(200).json({ success: true });
}, { scope: 'api_admin_write', methods: ['POST'] });
