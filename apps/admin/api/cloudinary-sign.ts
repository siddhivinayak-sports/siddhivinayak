import { createHash } from 'node:crypto';
import type { ApiRequest, ApiResponse } from '@sv/http';
import { handle, requireMethod, sendJson } from '@sv/http';
import { DomainError } from '@sv/domain';
import { requireSession } from '@sv/http/auth';

/**
 * POST /api/cloudinary-sign
 * Server-issued signature for a direct browser → Cloudinary upload.
 * Signs `folder=<UPLOAD_FOLDER>&timestamp=<ts>` with the API secret; the secret
 * never leaves this handler. No unsigned upload presets are used.
 */
const UPLOAD_FOLDER = 'siddhivinayak/products';

export default handle(async (req: ApiRequest, res: ApiResponse) => {
  requireSession(req, process.env['AUTH_SECRET']);
  requireMethod(req, 'POST');

  const cloudName = process.env['CLOUDINARY_CLOUD_NAME'];
  const apiKey = process.env['CLOUDINARY_API_KEY'];
  const apiSecret = process.env['CLOUDINARY_API_SECRET'];
  if (!cloudName || !apiKey || !apiSecret) {
    throw new DomainError('INTERNAL_ERROR', 'Image uploads are not configured.');
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHash('sha1')
    .update(`folder=${UPLOAD_FOLDER}&timestamp=${timestamp}${apiSecret}`)
    .digest('hex');

  sendJson(res, 200, { cloudName, apiKey, folder: UPLOAD_FOLDER, timestamp, signature });
});
