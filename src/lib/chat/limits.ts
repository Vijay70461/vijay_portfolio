/**
 * Size limits for the chat, shared by the panel (which trims what it sends)
 * and /api/chat (which rejects anything over them). Change them only here.
 */

/** A visitor's question. */
export const MAX_QUESTION_CHARS = 600;
/** One earlier reply sent back as history (700 completion tokens is roughly 3,000 characters). */
export const MAX_REPLY_CHARS = 4_000;
/** The whole conversation sent in one request. */
export const MAX_TOTAL_CHARS = 16_000;
/** Messages sent in one request. */
export const MAX_MESSAGES = 12;
