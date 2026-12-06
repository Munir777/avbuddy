import type { VercelRequest, VercelResponse } from "@vercel/node";
import { sql, ensureSchema } from "../_db.js";
import { createMagicLinkToken, deleteMagicLinkToken, sendSignInReminderEmail } from "../_auth.js";

// Daily job (Vercel Cron, see vercel.json): one reminder email, ever, to
// people who asked for a sign-in link and never used one.
//
// Who gets it -- all must hold:
//   * the account has never used a link or code (never signed in);
//   * the latest link was sent more than 24 h ago (so it has expired and
//     they aren't simply mid-sign-in right now) but less than 30 days ago
//     (no emailing long-dead addresses);
//   * no reminder has been sent before (users.reminder_sent_at IS NULL).
// Each run handles at most REMINDER_BATCH people to stay far inside the
// email provider's daily quota.
//
// Protected by CRON_SECRET: Vercel Cron sends "Authorization: Bearer
// <CRON_SECRET>" when that environment variable is set on the project.
// Without the variable set, the endpoint refuses every call.
const REMINDER_BATCH = 40;
const SITE_ORIGIN = "https://www.avbuddy.app";

export async function handleRemind(req: VercelRequest, res: VercelResponse) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    res.status(401).json({ ok: false });
    return;
  }

  try {
    await ensureSchema();
    const due = (await sql`
      SELECT u.id, u.email
      FROM users u
      WHERE u.reminder_sent_at IS NULL
        AND NOT EXISTS (SELECT 1 FROM auth_tokens t WHERE t.user_id = u.id AND t.used_at IS NOT NULL)
        AND (SELECT MAX(t.created_at) FROM auth_tokens t WHERE t.user_id = u.id)
            BETWEEN now() - interval '30 days' AND now() - interval '24 hours'
      ORDER BY u.created_at
      LIMIT ${REMINDER_BATCH}
    `) as { id: string; email: string }[];

    let sent = 0;
    let failed = 0;
    for (const user of due) {
      // Claim the row first so an overlapping run can't email twice.
      const claimed = await sql`
        UPDATE users SET reminder_sent_at = now()
        WHERE id = ${user.id} AND reminder_sent_at IS NULL
        RETURNING id
      `;
      if (claimed.length === 0) continue;

      const { raw, code } = await createMagicLinkToken(user.id);
      const link = `${SITE_ORIGIN}/auth/callback?token=${encodeURIComponent(raw)}`;
      try {
        await sendSignInReminderEmail(user.email, link, code);
        sent++;
      } catch (err) {
        // Undo so tomorrow's run can try again.
        console.error("reminder send failed", err);
        await deleteMagicLinkToken(raw).catch(() => {});
        await sql`UPDATE users SET reminder_sent_at = NULL WHERE id = ${user.id}`.catch(() => {});
        failed++;
      }
    }

    res.status(200).json({ ok: true, due: due.length, sent, failed });
  } catch (err) {
    console.error("remind error", err);
    res.status(500).json({ ok: false, error: "server_error" });
  }
}
