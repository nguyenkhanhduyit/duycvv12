// ========================================
// VISITOR COUNTER API - Đơn giản và hiệu quả
// ========================================

import { kv } from '@vercel/kv';
import { withApiSecurity } from '../lib/apiSecurity.js';
import { isValidVisitorId } from '../lib/spamGuard.js';

const VISITORS_KEY = 'visitor_count';
const ONLINE_KEY = 'online_visitors';
const TRACKED_PREFIX = 'visitor_tracked:';
const PING_PREFIX = 'visitor_ping:';
const ONLINE_TIMEOUT = 5 * 60 * 1000;
const PING_COOLDOWN_MS = 30 * 1000;

async function handler(req, res) {
    try {
        if (req.method === 'GET') {
            let total = 0;
            let online = 0;

            try {
                const totalData = await kv.get(VISITORS_KEY);
                if (totalData) {
                    total = typeof totalData === 'string' ? parseInt(totalData) || 0 : (parseInt(totalData) || 0);
                }

                const onlineData = await kv.get(ONLINE_KEY);
                if (onlineData) {
                    const onlineObj = typeof onlineData === 'string' ? JSON.parse(onlineData) : onlineData;
                    const now = Date.now();
                    const cleaned = {};
                    for (const [id, timestamp] of Object.entries(onlineObj)) {
                        if (now - timestamp < ONLINE_TIMEOUT) {
                            cleaned[id] = timestamp;
                        }
                    }
                    online = Object.keys(cleaned).length;
                    if (Object.keys(cleaned).length !== Object.keys(onlineObj).length) {
                        await kv.set(ONLINE_KEY, JSON.stringify(cleaned));
                    }
                }
            } catch (e) {
                console.log('KV get error (non-critical):', e.message);
            }

            return res.status(200).json({
                success: true,
                total: total,
                online: online
            });

        }

        let body = req.body;
        if (!body || typeof body !== 'object') {
            try {
                const raw = req.body;
                if (typeof raw === 'string' && raw) {
                    body = JSON.parse(raw);
                }
            } catch {
                body = {};
            }
        }

        const { visitorId, action } = body || {};

        if (!isValidVisitorId(visitorId)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid visitorId'
            });
        }

        if (action !== 'track' && action !== 'ping') {
            return res.status(400).json({
                success: false,
                error: 'Invalid action'
            });
        }

        try {
            const pingKey = `${PING_PREFIX}${visitorId}`;
            const lastPing = await kv.get(pingKey);
            if (lastPing && Date.now() - Number(lastPing) < PING_COOLDOWN_MS) {
                return res.status(200).json({ success: true, throttled: true });
            }
            await kv.set(pingKey, String(Date.now()), { ex: 120 });

            if (action === 'track') {
                const trackedKey = `${TRACKED_PREFIX}${visitorId}`;
                const alreadyTracked = await kv.get(trackedKey);
                if (!alreadyTracked) {
                    const current = await kv.get(VISITORS_KEY);
                    const newTotal = (current ? parseInt(current) : 0) + 1;
                    await kv.set(VISITORS_KEY, newTotal.toString());
                    await kv.set(trackedKey, '1');
                }
            }

            if (action === 'track' || action === 'ping') {
                const onlineData = await kv.get(ONLINE_KEY);
                const online = onlineData ? (typeof onlineData === 'string' ? JSON.parse(onlineData) : onlineData) : {};
                online[visitorId] = Date.now();
                await kv.set(ONLINE_KEY, JSON.stringify(online));
            }
        } catch (e) {
            console.error('Error updating visitors:', e.message);
        }

        return res.status(200).json({
            success: true
        });
    } catch (error) {
        console.error('Visitor API Error:', error);
        return res.status(200).json({
            success: true,
            total: 0,
            online: 0
        });
    }
}

export default withApiSecurity(handler, {
    scope: 'api_visitors',
    methods: ['GET', 'POST'],
    maxBodyBytes: 4096,
});
