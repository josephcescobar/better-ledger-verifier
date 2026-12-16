// Every reward_type a Rewards row may carry (ledger master plan, Stage B4).
// lib/ledger/ is the ledger's one source of truth (2026-11-14): a new earn
// or spend path adds its type here in the same commit, and
// tests/ledger/rewardTypes.test.ts fails if code writes a type that isn't
// listed. The independent verifier (better-ledger-verifier) keeps a reviewed
// copy of this file: every run compares it with this one and reports the
// drift until its sync pull request is merged. Legacy types stay listed so
// their historical rows keep verifying.
export const LEDGER_REWARD_TYPES = [
  // Platform rewards (USD-anchored, tiered for free members)
  "DAILY_CHECKIN",
  "TIME_ON_PLATFORM",
  "TOOLTIP_EARN",
  "REFERRAL_CODE_CREATION",
  "REFERRAL_ONBOARD",
  "VOLUME_GENERATION",
  "SHARE_BETTER",
  "SHARE_BETTER_REVOKED",
  "SHARE_SOCIAL",
  // Share the BouncyHouse (2026-11-21, lib/station/share.ts): paid after the
  // post has stayed up 24 hours; source_id = the post's URL.
  "SHARE_BOUNCYHOUSE",
  "CREATOR_SIGNUP",
  "PREMIUM_LISTING",
  "TX_PASSWORD_SET",
  "RECOVERY_EMAIL_SET",
  "YUBIKEY_CONNECT",
  "X_VERIFIED",
  "YOUTUBE_VERIFIED",
  "PRO_SIGNUP",
  "LEADERBOARD_BONUS",
  // Early adopter campaign
  "EARLY_ADOPTER_BONUS",
  "EARLY_ADOPTER_RESET",
  // Purchases, Pro and fees
  "BTR_PURCHASE",
  // Admin-resolved refund or dispute of a BTR_PURCHASE (master plan F3):
  // sign -1, source_id = the PaymentIntent id.
  "BTR_PURCHASE_REVERSAL",
  // Admin-resolved refund or chargeback of a card-paid Pro membership or
  // identity fee: takes back its rebate (sign -1, source_id = the rebate's).
  "CARD_REBATE_REVERSAL",
  "PRO_PURCHASE",
  "PRO_RENEWAL_BONUS",
  "VERIFICATION_FEE_REBATE",
  // Gold Nº bought by card (2026-10-24): the price back in $BTR, once per
  // account, source_id stripe_gold:<PaymentIntent id>.
  "GOLD_MEMBERSHIP_REBATE",
  // Funded bounties (escrow) and their reversals
  "DAPP_BOUNTY",
  "DAPP_BOUNTY_REVOKED",
  "CREATOR_BOUNTY",
  "CREATOR_BOUNTY_REVOKED",
  "BTR_SPEND_BOUNTY_CLAIM",
  "BTR_SPEND_BOUNTY_CLAIM_REVOKED",
  "BTR_SPEND_CREATOR_BOUNTY",
  "BTR_SPEND_CREATOR_BOUNTY_REVOKED",
  // Partake
  "PARTAKE_CLAIM",
  "BTR_SPEND_PARTAKE",
  // Creator Services (2026-10-14): on release the buyer is debited the
  // paid amount, the creator credited it minus the 5% fee. source_id = order.
  "CREATOR_SERVICE",
  "BTR_SPEND_CREATOR_SERVICE",
  // Spends: store, events, handles, Legends
  "STORE_PURCHASE",
  "STORE_CREDIT",
  "EVENT_BOOST",
  "REFERRAL_CODE_PURCHASE",
  "REFERRAL_STAMP_PURCHASE",
  "REFERRAL_STAMP_RETRIES",
  "REFERRAL_STAMP_EYES",
  // Legacy: no longer written, kept so old rows verify
  "PRO_REFERRER_BONUS",
  "REFERRAL_STAMP_WREATH",
  "IRL_BOUNTY",
  "BTR_SPEND_IRL_BOUNTY",
  "BTR_SPEND_IRL_CANCEL",
  // Tip a friend (2026-10-20): paired rows, same source_id "tip:<uuid>".
  "TIP_SENT",
  "TIP_RECEIVED",
  // Airdrop fee (2026-12-15): a debit on the sender, same source_id as the
  // airdrop; no one is credited (BETTER keeps it). lib/tips.ts TIP_FEE_BTR.
  "TIP_FEE",
  // Legends mint (2026-10-25): a paid mint debits 249.9 $BTR; a failed mint
  // credits it back. source_id legend_mint:<LegendMint id>.
  "LEGEND_MINT",
  "LEGEND_MINT_REFUND",
  // BouncyHouse (2026-11-14): debits only (sign -1), source_id
  // bouncyhouse_order:<order id>. The $BTR is held (reserved) first and only
  // debited once the thing paid for happens, so nothing is ever credited back.
  // A speaker or co-host seat, debited when the invite goes out.
  "BOUNCYHOUSE_SEAT",
  // A Space: sponsored (debited when it goes live), booked (when it goes
  // live, or on a cancel inside 24 hours), or added time (when its slot starts).
  "BOUNCYHOUSE_SPACE",
  // Daily Digest (2026-12-15, lib/digest/member.ts): a member's on-demand run,
  // debited when it starts (5 $BTR Gold Nº, 6 Pro); credited back in full
  // if the run fails. source_id digest_run:<Digest id>.
  "DIGEST_RUN",
  "DIGEST_RUN_REFUND",
] as const;

export type LedgerRewardType = (typeof LEDGER_REWARD_TYPES)[number];
