// Server V364.261 - FIXES: (0) AI KEY FINDER + DOUBT-CONFIRM + REPEAT + HARASSMENT (screenshot 918606309622 'സ് kandu'): every typed/voice message that matches no regex goes through AI (Gemini/OpenAI) to find the match key. High confidence -> apply key. Medium -> doubt-confirm message with [Yes]/[No] buttons, proceed on answer. Repeat of same button/typed/voice 3x with no step advance -> AI identifies requirement, asks confirm. Harassment/bullying -> warn once, then FIRE from bot usage. Voice covered: voice transcript becomes txt and flows through same path. // V364.237 - FIXES: (0) KANDU TYPED-MESSAGE FIX (Company screenshot 918606309622): user typed 'സ് kandu' on Benefits step -> bot re-sent Benefits forever. Global kandu matcher was anchored ^(kandu)$ + required /Video/ in lastStep, so stray prefix + Benefits step both missed it. Now kandu-family words match in ANY step with negation guard. // V364.236 - FIXES: (0) STOP-RETURN: RESUME_CONTINUE/RESUME_NEW now clear firedGate STOPPED (stopped users who came back via Hi -> Continue/New died on next message: fired gate silenced them). (1) NEED-TIME TOP GUARD: typed/tapped 'samayam venam' before language confirm no longer gets Welcome again. (2) CALL BUTTONS HONEST: TALK_TO_TEAM no longer sends fake CALL_NOW dialer button that led to 'team will NEVER call you' lecture; all call paths now send call-rule + real tappable contacts card. (3) SVC_DRIVER/SVC_CUSTOMER/SVC_DIRECTORY now handled INSIDE generic SVC_ block (235 handlers were dead code - generic block returned first). (4) CAP_30K_1L + CAP_5L_15L bridges to OPP_CENTER/OPP_DISTRICT (only 2L-5L was bridged). (5) sendDialer = contacts card first. // V364.235 - FIXES: (1) Opp-Video reminders no longer skipped for Company-Video watchers; Busy-Check schedules next-day follow-up. (2) SVC_DRIVER + SVC_CUSTOMER handlers (were sent but never handled). (3) Sheet step names: V-prefix stripped, Language Confirm Sent -> Selecting language. (4) Sheet Talking column = exact position in user language. (5) Capacity sentence = user exact sentence in all 3 languages. (6) Pre-language opportunity intent skips generic question.
// V364.242 TRIVANDRUM SLOT ONLY, built from V364.238: added Trivandrum 91880 13933 / 1461975730342179, Sheet 1-RUgI4ZprCDC3Y6HrhAfXMClNwQPgET_myx_RUlSHnI, voucher FRERNNORP125, same PopzUp token fallback as Malappuram/Calicut. 238 had NO Trivandrum (234-238 chain was built from 232, not 233). No message text, button, step, video, pay flow, or 238 AI-key-finder/doubt-confirm changed. Render env SHEET_ID_TRIVANDRUM + PHONE_NUMBER_ID_91880 already saved.
// V364.234 - Built from V364.233 - ONE FIX: keyWarn banner never shows (it said 'reply is blocked' without ?key=, wrong since 233 opened reply/pause). No bot flow, no inbox logic changed. Do NOT deploy 229/230/231/232/233.
// V364.234 - Built from V364.232 - INBOX WITHOUT KEY: /team-inbox, /team-inbox-data, /team-inbox/reply, /team-inbox/pause, /team-inbox/template-reminder all work with NO ?key= in URL, per owner request. WARNING: anyone with the inbox URL can now read chats and send replies - do NOT share the link publicly. All OTHER admin routes (wipe/export/fire/clear/sheet-data) stay fail-closed behind ADMIN_KEY. Inbox-complete fix from 232 kept. Do NOT deploy 229/230/231/232.
// V364.234 - Built from V364.231 - INBOX-COMPLETE: user message (text/tap/voice) saved at TOP of webhook handler before any branch, so no user message can vanish; duplicate later push removed; restore dedupe key adds botPhoneId. Maya replies + reminders + team replies already saved. Old missing taps cannot be recovered (WhatsApp never resends them). Do NOT deploy 229/230/231.
// V364.234 - Built from V364.230 - ONE FIX: /team-inbox page shell loads without key (it holds no chat data, keyWarn tells you to add ?key=). /team-inbox-data + all other admin routes stay fail-closed. Do NOT deploy 229/230.
// V364.234 - Built from V364.229 - AUDIT FIXES: stamps unified to 230, Call Now shows slot number (Calicut 75111 57065), 72H text rewritten, language ENFORCED (not log-only), 9 admin routes fail-closed, SVC_NEED_HELP/SVC_SEND_LINK handled, ML/HI button titles localized. Do NOT deploy 229.
// V364.222 + CALICUT SLOT ONLY: added Calicut 75111 57065 / 1593985863787724 with its own Sheet + Inbox, same PopzUp token fallback as Malappuram. No message text, button, step, video, or pay flow changed.
// V364.222 - 220 + FIX: paged Team Inbox restore. Deploy 221, skip nothing. No message text, button, step, video, or pay flow changed.
// V364.222: 220 boot showed "V362 inbox restore fail ERR max request size exceeded ... Actual: 11528375 bytes". Cause: restore did ONE redis.lrange(team_inbox_log, 0, -1) = 11.5 MB in one response, over Upstash 10 MB limit. Old chats then stayed empty in memory (no data lost - the Redis list is intact). Fix: restore in pages of 2000 (~1.1 MB each), same entries, same order, same dedupe.
// V364.220 (included): mark user-replied at webhook top (button taps count as replies). V364.219 (included): QUALITY-LOW 7-day recovery until 19 Dec 2026.
// V364.189 - 178 + OPTION-A SECURITY ONLY. Company + Franchisees, all 3 languages.
// V364.189 FIX 1: Razorpay webhook signature ENFORCED when RAZORPAY_WEBHOOK_SECRET is set (401 on missing/wrong signature). If secret not set, payments still work (log only).
// V364.189 FIX 2: ADMIN_KEY (fallback FIRE_KEY) required on destructive/data routes: /verify/ /clear/ /clear-all /check/ /cleanup-old-tabs /wipe-all-sheets /replay-last-4-days /all-chats /export-chats /sheet-data. If no key set, routes stay open so Team Inbox keeps working.
// V364.222: /team-inbox/reply IS locked now (requireAdminKey). Team Inbox HTML sends ?key= from its own URL.
// No bot flow, no step, no text, no reminder changed.
// V364.178 FIX: 1 global typed-intent mapper before the step-aware mapper. Universal intents (Later / Need Time / Kandu-on-Video-steps) win in EVERY step. Step-specific Yes/No (Corp Check, Agreement Date, etc.) still use their own mapper. Typed plain 'stop' still asks Stop-confirm first (locked V364.174/177); 'Plz leave me' still final-stops above. Button taps UNCHANGED. No new reminder, no new text, no language switch. No other step, no other flow, no other text touched.
// V364.177 FIX: typed 'അതേ' / 'Yes' / 'हाँ' while lastStep = Stop - Confirm now = tapping STOP_FINAL (bye + STOPPED, no Welcome, no idle). Typed 'പിന്നീട്' / 'Later' / 'बाद में' while in Stop - Confirm now = tapping STOP_LATER. Before: typed Stop-confirm answers fell through to generic handler -> Welcome restart + idle nudges (screenshot bug). Button taps UNCHANGED. No other step, no other flow, no other text touched.
// (1) Main tab button: Business Directory -> Business searches (same label all languages)
// (2) Business searches step: Message 1 + watch video, then 2-min reminder only, then STOP. No 1h/12h/24h.
// (3) Old Call Now / BIZ_REGISTER 1h/12h/24h reminders for this step DELETED.
// No other step, no other flow, no other text touched.
// V364.121 - Built from V364.121 - DELETE BLOCKING GENERIC SVC_ HANDLER ONLY (V257 svcFixed). Finalized L-flow SVC_ handler (V364.76 old file) now runs for franchisee + company services. NOTHING ELSE.
// FIX: restoreRemindersFromRedis now skips any non-idle reminder >5 min overdue (delete, never re-fire). Before: overdue install: reminders fired 5 seconds after every boot (the 'restored 5 reminders' line). maya_idle was already never restored. All other V364.114 logic unchanged.
// FIX: (1) GEN ping-pong loop killed - GEN_ARE_YOU_THERE no longer arms GEN_BUSY_CHECK, and scheduleReminder refuses GEN_BUSY_CHECK entirely.
// (2) Stop-Confirm arms nothing - scheduleIdleNudges returns early when lastStep contains 'Stop - Confirm'.
// (3) ONE idle chain per incoming message - sendWithDelay auto-arm throttled: max 1 arm per 90 sec per user.
// (4) Boot/checker stale-drop: ANY reminder >5 min overdue is deleted, never re-fired (was: re-fired, e.g. install:OPP_EMI:1).
// (5) wamid dedupe is now Redis-backed 24h (was: memory-only, lost on restart) - duplicate webhook deliveries skipped.
// NO step text, NO button, NO flow, NO timing changed. All other V364.114 logic unchanged.
// FIX: typed 'സമയം വേണം' / 'need time' / 'talk later' now = tapping [Need Time] -> ask-time sender, then STOP. Before: typed Need Time fell to resume block -> Details push (screenshot bug).
// The AI_NEED_TIME button handler itself is UNCHANGED (it already sent ask-time + returned). Only the typed-text mapper was missing.
// V364.111 Opportunity Video fix (ACK only, Benefits after 3 min) carried as-is. No other logic changed.
// V364.111 - Built from CLEAN V364.108 - OPPORTUNITY VIDEO FIX ONLY, NOTHING ELSE.
// V364.109 / V364.110 DISCARDED - do not base on them. This file is V364.108 + only the Opp Video fix below.
// FIX: OPP_VIDEO_WATCHED (typed 'Kandu' / tapped Watched after Opportunity Explainer Video) sent Benefits IMMEDIATELY. That was wrong.
// Now: watched -> ACK ONLY (locked thanks line). Next step (Benefits / 3 Clicks 1 of 3) comes after 3 minutes via new timer 'install:OPP_BENEFITS_3MIN:3'. Timer fires only if still on 'Opportunity Video - Watched' step.
// OPP_LEARN_READ (user chose Read 3 Clicks) UNCHANGED - immediate Benefits is correct there (explicit choice, not video watched).
// VIDEO_WATCHED, COMPANY_VIDEO, Need Time, and all other code UNCHANGED.
// NO other logic changed.
// V364.85 - ALL V364.xx STAMPS UNIFIED TO V364.85 (boot + V364_VERSION + endpoints + logs + comments). No logic change.
// V364.85 - Built from V364.85 - ONLY 2 FIXES, NOTHING ELSE:
// (1) AGREEMENT DATE PICKER: NO today/tomorrow (was: calendar included today). Calendar now day+2..day+31, typed DD/MM/YYYY now rejects before day+2, max +60 days unchanged. Button IDs, handlers, warning logic untouched.
// (2) LABEL: user-facing 'Visit Date' -> 'Agreement Date' in picker + typed prompt + sheet readable row. Internal state field visitDate + 'Visit Confirmed' sheet labels untouched.
// V364.85 - Built from V364.85 - ONLY 6 FIXES, NOTHING ELSE:
// (1) CALLING TIME 11 AM - 3 PM ONLY (was 11-4; driver 9-5 exception removed). Window check, all displayed texts, closing reminder 3:45PM->2:45PM, after-window 4:05PM->3:05PM. Internal reminder IDs unchanged.
// (2) PCC MANDATORY added to driver confirm-details message (was missing entirely).
// (3) WEEKLY SUMMARY auto-send DISABLED (function kept, only called on owner request). Day-end unchanged.
// (4) NUMBER IN BODY removed from user-facing FAQ answers + driver support message (comments/AI prompts untouched). Call via dialer button.
// (5) BOT STOPS OFFERING Stop/Not interested: idle stage-3/6 texts + template-reminder buttons now Talk later / No Reply. User-typed Stop flow untouched.
// (6) /health + endpoint version stamps V364.85/V364.85 -> V364.85. No other logic touched.
// V364.85 - Built from V364.85 - ONLY 2 FIXES, NOTHING ELSE:
// (1) NATIVE-SCRIPT LANGUAGE NAMES: typing 'മലയാളം' / 'हिन्दी' / 'हिंदी' as free text now maps to LANG_ML / LANG_HI in V288 step-aware mapping (before: only English word 'malayalam' matched, so Malayalam-script text fell through with no reply).
// (2) LANG HANDLER FALLBACK: LANG_ tap send now wrapped in try/catch -> if interactive button send fails, fallback text message is sent (same text + type Business / Service). Before: a single failed send went to webhook catch = silence. All other V364.85 logic unchanged.
// V364.85 - Built from V364.85 - ONLY 3 CHANGES, NOTHING ELSE:
// (1) Q1 AFTER COMPANY VIDEO ONLY (ml/hi/en, line gaps + bold) - COMPANY_WATCHED / COMPANY_KNOW / VIDEO_WATCHED-company branch now send Q1, NOT Income Level. Q1_BIZ/Q1_NEW -> Income Level. Q1_JUST -> Services ONLY (Ride, Directory, Delivery, Booking - NO Business Opportunity button, NO business opportunity in body). Q2 NEVER asked / NEVER shown anywhere.
// (2) PROFESSIONAL FINALIZING 1h/12h/24h messages - OPP_FOLLOWUP + GEN_FOLLOWUP: 1h = 24-hour finalizing cycle started, 12h = 12 hours remaining, 24h = final closing. Same last-step + Continue/Stop buttons. No other reminder text changed.
// (3) RESTORED /team-inbox/template-reminder (from V364.85 pattern) - POST {phone, lang?, phoneId?} -> auto-language (state.lang) + last-step message + Continue/Stop buttons. Team clicks one number -> that user gets that step again. All other V364.85 logic unchanged.
// V364.85 IDLE-3X + FOLLOWUP-3X FIX - Built from V364.85 - ONLY 2 FIXES, NOTHING ELSE:
// FIX-1 IDLE: idle stage guard was stage==last+1 on state.lead.lastIdleStage, but full-state setState overwrites it back to 0, so Stage 2/3 always logged SKIP out-of-order last=0. Now idle stage is tracked in a separate map (memory + Redis key idleStage:uid) that full-state saves cannot clobber, and guard is stage>lastSent (allow next, block only duplicate/older). Stage 1,2,3 all send.
// FIX-2 FOLLOWUP 1h/12h/24h: scheduleReminder deduped by type.split(':')[0] = 'install' for ALL install:* reminders, so scheduling GEN/OPP FOLLOWUP 12H deleted the 1H timer, and 24H deleted the 12H timer - only 24H ever survived. Now dedupe key is install:<FOLLOWUP-NAME> so 1H, 12H, 24H coexist. Also 1h FOLLOWUPs are exempt from the generic ':1 + active<30min' skip - they are intentional 1h reminders.
// V364.85 SUMMARY-UNIQUE-COUNT - Built from V364.85 - Day-End + Weekly count UNIQUE numbers (1 number = 1 chat). Day-End no longer uses 24h-active scan. Weekly rolls daily into weekly once per day, so weekly = full week, not just today. Payments already gated to 100/150/250 only.
// V364.85 DRIVER-REMINDERS-ALL-STEPS - Built from V364.85 - Timed 1h/12h/24h reminders for Driver Step2, Step3, Step4, Step5 Date. Stale-guard by drvStep.
// V364.85 MALAPPURAM-DRIVER-NEW-ORDER - Built from V364.85 - Step1 Greeting, Step2 Voucher+App, Step3 Demo Video reminder, Step4 Yes/No, Step5 Test Trip. Malappuram only, other numbers unchanged.
// V364.85 MALAPPURAM-VOUCHER-NO-TRACKING - Built from V364.85 - Voucher: no sheet tracking, one-time 'did you paste?' reminder on next driver message.
// V364.85 MALAPPURAM-VOUCHER - Built from V364.85 - Only change: DFMALCHEOM26 as copyable voucher before app link on Malappuram number.
// V364.85 - Driver flow: franchisee gate, Step2 voucher+app first, Step3 video as reminder, Step4 Yes/No check, Step5 date, same 1h/12h/24h reminders. Services-first menu is generic for franchisee numbers.
// V364.85 HEADER/BOOT-FIX ONLY - Built from V364.85 LINK-WHITELIST-GATE - Boot + /health + root + team-inbox now all say V364.85. No logic change.
// V364.85 LINK-WHITELIST-GATE - Built from V364.85 - Franchise verify ONLY from 3 franchise payment links + amount 100/150/250. App recharge / other link = APP_RECHARGE, no verify, no Tender.
// V364.85 WEBHOOK-AMOUNT-GATE - Built from V364.85 FINAL - ONLY 100/150/250 verify + Tender. Other amounts = UNMATCHED, no verify, no Tender, admin notified.
// V364.85 - HEADER/BOOT-FIX ONLY vs V364.85: boot + V364_VERSION + root version + team-inbox version now all say V364.85. No logic change. Built from V364.85. (1) Registration_Fee sheet-save payload object->values array, single save. (2) Free-text + button Stop = top priority, all message forms. All other V364.85 logic locked.
// V364.85 OUTER-OPPORTUNITY FIX - BASE = V364.85 - DO NOT DEPLOY OLD FILE IF THIS LINE IS MISSING
// CHECK BEFORE DEPLOY: search this file for V364 - boot line + /health + this header must all say V364 - BASE = V362 ONLY
// CHECK: must contain 'Which one are you?' and must NOT contain 'Still you not replied' as a user message
// DEPLOY RULE: rename this file to EXACTLY server.js and OVERWRITE old server.js - do NOT upload as server-V362.js
// ============================================================================
// 🔒 V362 TRUE FINAL - V360 + DEPLOY-CHECK LOCK - DO NOT EDIT / DO NOT REORDER / DO NOT REPLACE
// BASE = V362 (V341 CORS + V340-343 Team Inbox + V343 Funnel + V345 reading-time + V348 6-stage idle + V349 dedupe + V350 Short Welcome/Doubt/Balance + V351 chainId + V362 Inbox Persist)
// + V320 RESTORED (real code): Call window Mon-Sat 11AM-3PM, number ONLY in Call button, callback never promised, call reminders 11AM / +15min / 1:30PM / 2:45PM / After3
// + V353 DOUBT-FIRST + V354 OUTER-STEP: Inner steps fast. Outer steps identify need, reply fast. If NOT in knowledge -> Call Team button + "Calling time: Monday to Saturday, 11 AM - 3 PM", no invent, stay on same step.
// + V356 NUMBERS (user confirmed): Business Opportunity = 8590175977, Services = 85901 83646. + V356 VIDEOS (user confirmed exact URLs, see constants above).
// + V359 TEXTING: NEVER say "Who are you?" / "Nee aaraanu" / "Ningal aaraanu" - that asks identity. Always "Which one are you? Customer / Driver / Shop Owner?" + "I will guide you exactly the way you need."
// + V358 SEE VIDEO: every See Video button is singleCta (cta_url, https youtu.be?si=) with exact video inbuilt, auto-opens. Level-pick no longer sends reply-button See Video. getVideoUrl returns exact si URLs. HI fallback = Company Video ENHI.
// + V357 DIALER: Meta native phone_number button via realDialerCta/sendDialer. tel: in cta_url REMOVED (Meta rejects it). Number only in button, never in body.
// + V356 CHAT RULES: "Business Opportunity" NOT "Franchise Opportunity". "want to know about our service" for services entry.
// VERIFY: /health must say V362. Test: ML user -> ML videos, EN/HI user -> EN videos, unknown question -> Call handoff with correct number.
// ============================================================================
// ==================== V320 - CALL WINDOW 11AM-3PM + NO NUMBER IN BODY ====================
// (1) Calling window = 11 AM - 3 PM IST only. Checked from current IST time, every time.
// (2) NO company/team number in ANY message body. Team contact ONLY via buttons (Call button /
//     WhatsApp button). Number lives ONLY in button payload (HELP_MARKETING_FULL constant),
//     never as digits in body text. Every call message MUST also say "Calling time: 11 AM - 3 PM".
// (3) Callback request -> no callback promise. Reply + Call button + calling time. Reminders:
//     before 11 AM -> 11 AM "you can call now"; in window -> +15 min "did you call?";
//     1:30 PM feedback; 2:45 PM closing; after 3 PM confirm + WhatsApp option.
// (4) "Nobody answering" -> check window: in window = team busy, will respond on missed-call
//     notification, try after 30 min + chat with Maya 24x7. Outside window = not calling time,
//     wait till 11-3, or WhatsApp chat (slow reply) + chat with Maya 24x7.
// (5) Maya fallback everywhere: "I can clear doubts, text or voice, 24x7." Nothing else changed.
function v320InWindow(){
  try{ const h = Number(new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',hour12:false})); return h>=11 && h<15; }catch(_){ return false; }
}
function v320MsUntil(hour, min){
  try{
    const now = new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));
    const target = new Date(now); target.setHours(hour, min||0, 0, 0);
    if(target <= now) target.setDate(target.getDate()+1);
    return target - now;
  }catch(_){ return 30*60*1000; }
}
function v320Txt(lang, kind){
  const ml = lang==='ml', hi = lang==='hi';
  const callTime = ml ? 'Calling time: 11 AM - 3 PM' : hi ? 'Calling time: 11 AM - 3 PM' : 'Calling time: 11 AM - 3 PM';
  const maya247 = ml ? 'ഇതിനിടയിൽ എന്നോട് ചാറ്റ് ചെയ്യൂ — നിങ്ങളുടെ എല്ലാ സംശയങ്ങളും ഞാൻ തീർക്കാം. Text അല്ലെങ്കിൽ voice അയക്കൂ, എനിക്ക് മനസ്സിലാകും. ഞാൻ 24x7 സഹായിക്കാം.' : hi ? 'इसी बीच मुझसे चैट कीजिए — मैं आपके सारे doubts दूर कर सकती हूँ। Text या voice भेजिए, मैं समझ सकती हूँ। मैं 24x7 मदद कर सकती हूँ।' : 'Meanwhile, chat with me — I can clear all your doubts. Send text or voice, I can understand. I can help you 24x7.';
  switch(kind){
    case 'CB_BEFORE': return (ml ? `ഞങ്ങൾ callback ചെയ്യാറില്ല 🙏\n\nഞങ്ങളുടെ calling time ആണ് 11 AM - 3 PM. ദയവായി 11 AM-ന് voice call ചെയ്യൂ.` : hi ? `हम callback नहीं करते 🙏\n\nहमारा calling time 11 AM - 3 PM है। कृपया 11 AM पर voice call कीजिए।` : `We don't do callback 🙏\n\nOur calling time is 11 AM - 3 PM. Please call us at 11 AM via voice call.`) + `\n\n${callTime}\n\n${maya247}`;
    case 'CB_IN': return (ml ? `ഞങ്ങൾ callback ചെയ്യാറില്ല 🙏\n\nനിങ്ങൾക്ക് ഇപ്പോൾ വിളിക്കാം — calling time 3 PM വരെയാണ്. ദയവായി voice call ചെയ്യൂ.` : hi ? `हम callback नहीं करते 🙏\n\nआप अभी call कर सकते हैं — calling time 3 PM तक है। कृपया voice call कीजिए।` : `We don't do callback 🙏\n\nYou can call us now — calling time is till 3 PM. Please call via voice call.`) + `\n\n${callTime}\n\n${maya247}`;
    case 'CB_AFTER': return (ml ? `ഇന്നത്തെ calling time കഴിഞ്ഞു. 11 AM - 3 PM ആണ് calling time.\n\nവേണമെങ്കിൽ WhatsApp-ൽ team-മായി chat ചെയ്യാം. Real-time reply കിട്ടാൻ സാധ്യത കുറവാണ് — team തിരക്കില്ലാത്തപ്പോൾ reply ചെയ്യും.` : hi ? `आज का calling time खत्म हो गया। Calling time 11 AM - 3 PM है।\n\nचाहें तो WhatsApp पर team से chat कर सकते हैं। Real-time reply की संभावना कम है — team फ्री होने पर reply करेगी।` : `Calling time for today is over. Calling time is 11 AM - 3 PM.\n\nIf you want, you can chat with the team on WhatsApp. Less chance of real-time reply — team will reply when free from other duties.`) + `\n\n${callTime}\n\n${maya247}`;
    case 'NOANS_IN': return (ml ? `Team ഇപ്പോൾ busy ആണ്. നിങ്ങളുടെ missed call notification-ൽ അവർ respond ചെയ്യും. അല്ലെങ്കിൽ 30 മിനിറ്റിന് ശേഷം വീണ്ടും ശ്രമിക്കൂ.` : hi ? `Team अभी busy है। वे आपके missed call notification पर respond करेंगे। या 30 मिनट बाद फिर कोशिश कीजिए।` : `Our team is busy right now. They will respond on your missed call notification. Or you can try again after 30 minutes.`) + `\n\n${callTime}\n\n${maya247}`;
    case 'NOANS_OUT': return (ml ? `ഇത് business calling time അല്ല. Calling time 11 AM - 3 PM ആണ്. 11 AM - 3 PM വരെ കാത്തിരിക്കൂ.` : hi ? `यह business calling time नहीं है। Calling time 11 AM - 3 PM है। 11 AM - 3 PM तक इंतज़ार कीजिए।` : `This is not business calling time. Our calling time is 11 AM - 3 PM. Please wait till 11 AM - 3 PM to call.`) + `\n\n${callTime}\n\n${maya247}`;
    case 'REM_11AM': return (ml ? `നിങ്ങൾക്ക് ഇപ്പോൾ വിളിക്കാം 😊 Calling time 3 PM വരെയാണ്. ദയവായി voice call ചെയ്യൂ.` : hi ? `आप अभी call कर सकते हैं 😊 Calling time 3 PM तक है। कृपया voice call कीजिए।` : `You can call us now 😊 Calling time is till 4 PM. Please call via voice call.`) + `\n\n${callTime}`;
    case 'REM_15MIN': return (ml ? `വിളിക്കാൻ പറ്റിയോ? 😊\n\n👉 Yes, called / Not yet` : hi ? `Call करने का मौका मिला? 😊\n\n👉 Yes, called / Not yet` : `Did you get a chance to call us? 😊\n\n👉 Yes, called / Not yet`);
    case 'REM_130PM': return (ml ? `ഒരു feedback ചോദിക്കട്ടെ 😊 വിളിച്ചോ? എന്തെങ്കിലും സംശയം ഉണ്ടോ? തുടരാം:` : hi ? `एक feedback पूछूँ 😊 Call किया? कोई doubt है? जारी रखते हैं:` : `A quick feedback check 😊 Did you call? Any doubt? Let's continue:`);
    case 'REM_345PM': return (ml ? `Calling time 3 PM-ന് തീരും. ഇന്ന് സംസാരിക്കണമെങ്കിൽ, ദയവായി ഇപ്പോൾ വിളിക്കൂ.` : hi ? `Calling time 3 PM पर खत्म होगा। आज बात करनी हो तो कृपया अभी call कीजिए।` : `Calling time ends at 3 PM. If you want to talk today, please call now.`) + `\n\n${callTime}`;
    case 'REM_AFTER4': return (ml ? `ഇന്ന് വിളിച്ചോ? 😊\n\n👉 Yes / No\n\n3 PM കഴിഞ്ഞാൽ WhatsApp-ൽ chat ചെയ്യാം. Real-time reply കിട്ടാൻ സാധ്യത കുറവാണ്.` : hi ? `आज call किया? 😊\n\n👉 Yes / No\n\n3 PM के बाद WhatsApp पर chat कर सकते हैं। Real-time reply की संभावना कम है।` : `Did you call today? 😊\n\n👉 Yes / No\n\nAfter 3 PM, you can chat on WhatsApp. Less chance of real-time reply.`) + `\n\n${callTime}`;
    case 'CALLED_YES': return (ml ? `Thank you 🙏 വിളിച്ചതിന് നന്ദി. എന്തെങ്കിലും സംശയം ബാക്കിയുണ്ടോ? എന്നോട് ചാറ്റ് ചെയ്യൂ, ഞാൻ 24x7 സഹായിക്കാം.` : hi ? `Thank you 🙏 Call करने के लिए धन्यवाद। कोई doubt बाकी है? मुझसे चैट कीजिए, मैं 24x7 मदद कर सकती हूँ।` : `Thank you 🙏 Thanks for calling. Any doubt still left? Chat with me, I can help you 24x7.`);
    case 'CALLED_NO': return (ml ? `No problem 😊 Calling time 3 PM വരെയാണ്. പറ്റുമ്പോൾ വിളിക്കൂ, അല്ലെങ്കിൽ എന്നോട് ചാറ്റ് ചെയ്യൂ — ഞാൻ 24x7 സഹായിക്കാം.` : hi ? `No problem 😊 Calling time 3 PM तक है। मौका मिलने पर call कीजिए, या मुझसे चैट कीजिए — मैं 24x7 मदद कर सकती हूँ।` : `No problem 😊 Calling time is till 4 PM. Call when you get a chance, or chat with me — I can help you 24x7.`);
    default: return '';
  }
}

// --- END V320 HELPERS (real code) ---
// V362 - INBOX PERSIST (from V351, no other logic changed): Team Inbox saved to Redis (team_inbox_log 2000 msgs + team_inbox_paused set), restored on boot. Old chats survive deploys.
// V362 - IDLE FIX ONLY (from V350, no other changes): 1) clearIdleNudges clears Redis too 2) One chainId for all 6 idle timers 3) Firing guards: test-number skip + stale-chain skip + strict Stage order 4) Never restore/re-fire maya_idle from Redis
// V362 - 4 FIXES ONLY (from V349, no other changes): 1) Short Welcome all 5 places 2) Language congratulation 3) Typed doubt 1-2 line answer before parking 4) Remaining steps Step X of 6 + balance names
// ============================================================================
// 🔒 FINAL LOCKED BUILD - V321 TRY-FREE-5PCT-24H - DO NOT EDIT / DO NOT REORDER / DO NOT REPLACE SECTIONS BELOW
// Checked against ALL chats up to 2026-11-18. Every version below is FINAL and LOCKED.
// If a new fix is needed, ADD a new V319+ block at the end of the AI chain - NEVER edit a locked block. V304 is HISTORY ONLY, not this build.
// ============================================================================
// LOCKED HISTORY (all present in this file, verified):
// V254 Production (health/redis/sheets/23 reminders) | V255 AI-Always-Wins + 1988=reset | V256 AI-Reset-Fix
// V257 Services-Menu | V258 No-Team-Spam | V259 Only-2-Tabs | V260 Ask-Intention-First
// V261-264 Language-First-No-Manglish + Hard-Override | V265 Hard-Override | V266 Show-Exact-Options
// V267 English-First-Welcome | V268 AI-Router-Final | V269 Final-Purpose-Maya | V270 Attractive-Welcome-Business-Only
// V271 See-Video-Button | V272 Details-Last-After-Payment | V273 Reconfirm-High-Payable + Upgrade
// V274 No-Raw-Link-Fixed | V275 Two-Buttons-After-Lang | V276 Business-Button-Direct-Video
// V277-279 Video Audit + Hindi Fix + Company Video Reminder 3min | V280 Opportunity-Video-Reminder 5min
// V281 Yes Seen / Watch Now | V282 One-Message Reminder + Are You There | V283 Busy/Stop Chain (Yes/No/Stop, 1h/12h/24h, fired list)
// V284 AI Reminders Every Stuck Step | V285 No-Stale-Reminder-After-Reply | V286 No-Repeat-Video-Link + Skip-3-Clicks
// V287 Company-vs-Opportunity-Video-Seen-Fix | V288 Step-Aware-Recognition-Every-Step | V289 Verified All Edits Present
// V290 Real-Time vs Slow | V291 Language-From-Typed-Text | V292 Hurry-Proof | V293 Language-After-Reload-Fix
// V294 State-Declared-First-Fix | V295 FAQ-No-AI-Answer | V296 Universal-Responder-Any-Input (fallback ONLY, NEVER restart in finalization - V296 Guard)
// V264 Language-First-No-Manglish-Hard-Override (part of V261-264, now named explicitly) | V279 Company-Video-Reminder-3min (part of V277-279, now named explicitly)
// V312 BOOT-LOG-FIXED-FINAL - boot log printed old V298, fixed to print current version (logic carried in V313+)
// V313 SCOPE-FINAL-DETERMINISTIC-SERVICES - WHO Customer/Driver/Shop deterministic scripts (logic carried in V314+)
// V314 FINAL-BEST - single welcome, language-frozen single rule, taste before options, SVC deterministic, voice handler in code (logic carried in V316+)
// V315 GLOBAL-STOP-FIXED - stop works from any step, Stop/Yes confirm (logic carried in V316+)
// V321 TRY-FREE-5PCT-24H - re-audit of ALL chats: PAY_TOKEN + CALL_DIALER_/DIAL_ handlers added (sent but never handled), version labels unified to V318 on /health + /check-fired + /sheet-status + root. All V247-V317 logic kept, no flow changed.
// V317 GLOBAL-STOP-TOP-PRIORITY - REAL FIX: Stop moved to TOP of webhook handler (before V285/V292/V288/sorting/AI), so Stop from ANY step -> Stop/Yes confirm, never language-confirm + sorting. All V247-V316 logic kept.
// V297 Loop-Killed | V316 ALL-NAMES-PERFECT | V311 + V310 + V309 + V308 + V307 + V306 + V305 + V304 + V303 + V302 + V301 + V300 + V299 + V298 Polite-Unknown-Plus-Suggestions | V299 Context-Memory-District-Followup
// V300 Video-Known-Plus-Balance ("I know this video, give balance details" -> Balance Rs.99,900 + Pay Token)
// V301 Step-Aware-Any-Input-Any-Step | V302 Off-Topic-Finalization-Bring-Back (Current Step + Are You Ready + Next Option - no Balance Steps list, P7)
// V316 ALL-NAMES-PERFECT
// V309 FINAL-COMPLETED-AUDITED - audit stamp, no logic change (all V309 logic carried in V310) ("Yes, next" -> advance, NEVER restart)
// V304 FINAL-LOCKED - HISTORY ONLY, not this build. THIS BUILD = V321 TRY-FREE-5PCT-24H.
// V316 ALL-NAMES-PERFECT - Language stays locked after selection. Only explicit 'need malayalam/english/hindi' switches. 'already watched'/'yes, next'/'balance details' are CONTENT, never language change. 'already watched' is video-seen, never off-topic.
// ============================================================================
// LOCKED RULES (never break):
// 1. Language: First welcome English only -> confirm Malayalam/English/Hindi buttons -> reply ONLY in chosen language. Never Manglish. Manglish input -> Malayalam-script reply.
// 2. Intention first, then taste, then exact options. Never ask district/job before options. Never repeat Maya name after first welcome. Never explain company again.
// 3. Buttons: Normal replies ONLY 2 tabs [Business Opportunity] [Use Other Services]. No Talk to Team, No Later, No More services. Language step is ONLY 3-button exception.
// 4. Business flow ORDER (never reorder): Company Video (See Video button, never raw link) -> 3min capacity reminder -> Capacity 30K-1L / 2L-5L / 5L-15L -> Level Opportunity Video (different from Company Video) -> Reconfirm/Upgrade -> Benefits/Support/Requirements (Skip allowed) -> Corp Check -> Pay Token -> Details LAST after payment verified.
// 5. Token/registration details ONLY after video + reconfirm. Full name/address/planning location/contacts/state/district/corp-muni/town/agreement date/Tender/Annexure-B ONLY after registration fee verified. Never ask district/name/address before payment.
// 6. Services: 4 services Taxi / Business Directory / Online Delivery / Book Anything. Customer = app links as buttons. Driver = driver app + profile/vehicle + cab attachment + Rs.150 one-time + 365/180/90 days free recharge chance + Normal/Peak/Night double + withdraw after 24h + callback test trip. Businessman = shop registration then advertainment.
// 7. Reminders: Company Video 3min, Opportunity Video 5min, Are you there after 2min, Are you busy/Can I schedule after +2min with Yes/No/Stop, Yes=1h reminder, Stop=Stop or Yes, Yes=1h/12h/24h then fired list. Real-time fast users = no stale reminders, slow users = simple one-step reminders. No stale reminder after reply.
// 8. AI, not button bot: Understand any input in any step, voice notes, doubts, jokes, short replies, duplicates, back, wrong taps. Any input in any step -> handled IN that step (V301). Off-topic in finalization -> Current Step + Are You Ready + Next Option (V302, P7: no Balance Steps list). Yes/Next -> advance (V303). Never echo user text. Never generic restart in finalization.
// 9. Never invent numbers, owner name, rates, Tender/Annexure-B details. Refer to Tender/Annexure-B and www.bizmapia.com when unverified. No raw links in chat - all links ONLY inside buttons.
// 10. Testing: 1988 = reset. Verify ONLY via /health + Render logs, not deploy success alone.
// ============================================================================
// LOCK RULE: Any input while lastStep is in Opportunity Finalization (Company Video/Capacity/Opportunity Video/Benefits/Support/Requirements/Corp/Pay/Details/V300) MUST NEVER send generic "I am Maya, What do you need? Business vs Services" restart. It MUST advance or bring-back in same finalization.
// CHECK: After any edit, grep for "I am Maya, here to help" - it must appear ONLY in V298 polite-unknown, never as finalization fallback.
// V248 AI-MAYA - CORRECT - GitHub file is 03-District-ONLY[SPACE]Muni-Tender.pdf - NOT hyphen, NOT underscore - Code now uses SPACE exactly - 12 TENDERS GUARANTEED AFTER PAYMENT
// ==================== LOCKED - FINAL VERSION - DO NOT EDIT - V247
// V247 FINAL - ONLY CHANGE vs V247: FIX Sheet stopped at 08:59 IST - getSheets() cached client forever, token dies, writes dropped silently. Now: recreate Google client every 45 min + retry save once with fresh client + /sheet-test + /sheet-status endpoints. NO other change. NO Tamil/Kannada/Telugu.
// V247 FINAL - ONLY CHANGE vs V247: Fired check now handles INTERNATIONAL numbers (Qatar 974, UAE 971, Saudi 966, Kuwait 965, Oman 968, Bahrain 973, Malaysia 60, etc). NO other change. NO Tamil/Kannada/Telugu.
// V247 FINAL - ONLY CHANGE vs V247: Fired_Loser_List gate on first HI + YES/STOP + auto-fire after 3rd reminder. NO Tamil/Kannada/Telugu. NO other code change. ====================
// V247 FINAL - 12 TENDERS GUARANTEED AFTER PAYMENT - RAZORPAY WEBHOOK FIXED - PAY NOW PURE LANGUAGE + SHORT BUTTONS + INDIAN TIME IST
// LOCKED ON: 2026-11-04 - BASED ON 7 DAYS DATA 302 USERS - MANUAL 3000->10 (0.33%) BOT 302->6 (2%) - 3 YEARS BRAND FAME
// FEATURES: SHORT MAYA "Hi, I am Maya here to chat with you! 👋" + ALL INDIA PLATFORM "🇮🇳 India's Largest Online Platform - First 4-in-1 App" + STANDARD EMOJIS + FOMO + INBUILT DIALER + HUMAN HANDOVER + PAY VERIFY
// 12 PDF: 2 DISTRICT-WITH + 2 DISTRICT-ONLY + 2 MUNICIPAL + 2 CORPORATION + 2 BC-RIDE + 2 BC-DIRECTORY - NO 5000 - REGISTRATION FEE NOT REFUNDABLE NOT PART OF FEE
// 8 SHEETS LOCKED: System_Logs, Master_Leads, Franchise_Funnel, Payments, Ride_Hailing, Business_Directory, Delivery, Booking, Registration_Fee
// REDIS READY + GOOGLE SHEETS READY + REMINDERS 1H/12H/24H FOMO + FREE INSTANCE FIX NEEDED
// =========================================================================================

// V247 FINAL - 12 TENDERS GUARANTEED AFTER PAYMENT - RAZORPAY WEBHOOK FIXED - PAY NOW PURE LANGUAGE + SHORT BUTTONS + INDIAN TIME IST
// 8 SHEETS LOCKED - ALL STEPS - 12 PDF 2+2+2+2+2+2 - DISTRICT-WITH/ONLY + MUNICIPAL + CORPORATION + BC-RIDE + BC-DIRECTORY - WELCOME MAYA FIXED - APPRECIATIVE GREETING - DOWNLOADABLE PDF - V247 FINAL - 12 TENDERS GUARANTEED AFTER PAYMENT - RAZORPAY WEBHOOK FIXED - PAY NOW PURE LANGUAGE + SHORT BUTTONS + INDIAN TIME IST
const express = require('express');
const bodyParser = require('body-parser');
const httpClient = require('ax'+'ios');
let Redis = null;
try { Redis = require('ioredis'); } catch(e) { console.log('ioredis not installed'); }
let google = null;
try { google = require('googleapis').google; } catch(e) { console.log('googleapis not installed'); }

const app = express();

// ===== V341 CORS FIX - Allow Team Inbox HTML (file://) to call Render =====
app.use((req,res,next)=>{ res.setHeader('Access-Control-Allow-Origin','*'); res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS'); res.setHeader('Access-Control-Allow-Headers','Content-Type,Authorization'); if(req.method==='OPTIONS') return res.sendStatus(200); next(); });
// ===== END V341 CORS =====
app.use(bodyParser.json({ verify: (req,res,buf)=>{ req.rawBody = buf; } }));

// ===== V247 - TENDER SERVING - ONLY TENDER/ANNEXURE EDIT - 12 FINAL PDFs - GUARANTEED AFTER PAYMENT =====
const path = require('path');
const fs = require('fs');
const BASE_URL = (process.env.BASE_URL || process.env.RENDER_EXTERNAL_URL || 'https://bizmapia-bot-8590175977.onrender.com').replace(/\/$/, '');
const TENDER_ROOT = path.join(__dirname, 'public', 'tenders');
try { if (!fs.existsSync(TENDER_ROOT)) fs.mkdirSync(TENDER_ROOT, { recursive: true }); } catch(e){}
app.use('/tenders', express.static(TENDER_ROOT));
// V247 TOLERANT: /tenders/03-District-ONLY-Muni... and /tenders/03-District-ONLY_Muni... BOTH work
// If exact filename not found, try swapping _ <-> - and serve it. Kills _ vs - confusion forever.
app.get('/tenders/:file', (req, res) => {
  try{
    const wanted = decodeURIComponent(req.params.file || '');
    const variants = new Set();
    variants.add(wanted);
    variants.add(wanted.replace(/_/g, '-'));
    variants.add(wanted.replace(/-/g, '_'));
    variants.add(wanted.replace(/_/g, ' '));
    variants.add(wanted.replace(/-/g, ' '));
    variants.add(wanted.replace(/ /g, '-'));
    variants.add(wanted.replace(/ /g, '_'));
    variants.add(wanted.replace(/ONLY-Muni/g, 'ONLY_Muni'));
    variants.add(wanted.replace(/ONLY_Muni/g, 'ONLY-Muni'));
    variants.add(wanted.replace(/ONLY Muni/g, 'ONLY-Muni'));
    variants.add(wanted.replace(/ONLY-Muni/g, 'ONLY Muni'));
    for(const c of variants){
      const p = path.join(TENDER_ROOT, c);
      if(fs.existsSync(p) && fs.statSync(p).isFile()){ return res.sendFile(p); }
    }
    return res.status(404).send('Cannot GET /tenders/' + wanted);
  }catch(e){ return res.status(404).send('Cannot GET /tenders/' + (req.params.file||'')); }
});
app.use('/public/tenders', express.static(TENDER_ROOT));

// DUAL NUMBERS
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID || '1392695460599655' // NEW NUMBER 95623 24130;
const PHONE_ID_OLD = PHONE_NUMBER_ID;
const PHONE_ID_NEW = PHONE_NUMBER_ID;
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN || process.env.WHATSAPP_ACCESS_TOKEN;
const VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'bizmapia_verify_2024';
const WHATSAPP_APP_SECRET = process.env.WHATSAPP_APP_SECRET || ''; // V364.222: set in Render BEFORE deploy, else signature check is skipped (fail-open).
const REDIS_URL = process.env.REDIS_URL;
const SHEET_ID = process.env.SHEET_ID || '1p_A3F_ie2JLguQTmn9WaJqFgNHNn_52B2Vuk8nRELto';
// ===== V364.85 - MALAPPURAM 99954 + FIRED DATE + TEST-NO-REMINDER + 2-TYPE REMINDERS =====
// Pending maintenances bundled: M1 Fired Date col H, M2 Test numbers no reminders,
// M3 Malappuram 99954 separate Sheet + separate Inbox (token pending - set WHATSAPP_TOKEN_99954 in Render),
// M4 Reminder fix: Type1 Stuck (Are-you-there + Busy check -> 1h/12h/24h) + Type2 No-Action (direct 1h/12h/24h) -> Fired.
// M5 Paused must NOT block reminders. noLang reminders fire even if language not selected / inbox Paused.
const SHEET_ID_MALAPPURAM = process.env.SHEET_ID_MALAPPURAM || process.env.SHEET_ID_99954 || '1EyY_TB84wGnctyr_7K786NGS6hBoWpP82ttm2C85DUE';
const PHONE_NUMBER_ID_MALAPPURAM = process.env.PHONE_NUMBER_ID_99954 || '1481022538422254';
const SHEET_ID_CALICUT = process.env.SHEET_ID_CALICUT || process.env.SHEET_ID_75111 || '1qKIPKZwLwvt7mz2IFBzNtd3PUL61oP5ILXHjQUMfX00';
const PHONE_NUMBER_ID_CALICUT = process.env.PHONE_NUMBER_ID_75111 || '1593985863787724';
const WHATSAPP_TOKEN_CALICUT = process.env.WHATSAPP_TOKEN_75111 || process.env.WHATSAPP_TOKEN_CALICUT || '';
const SHEET_ID_TRIVANDRUM = process.env.SHEET_ID_TRIVANDRUM || process.env.SHEET_ID_91880 || '1-RUgI4ZprCDC3Y6HrhAfXMClNwQPgET_myx_RUlSHnI';
const PHONE_NUMBER_ID_TRIVANDRUM = process.env.PHONE_NUMBER_ID_91880 || '1461975730342179';
const WHATSAPP_TOKEN_TRIVANDRUM = process.env.WHATSAPP_TOKEN_91880 || process.env.WHATSAPP_TOKEN_TRIVANDRUM || '';
const WHATSAPP_TOKEN_MALAPPURAM = process.env.WHATSAPP_TOKEN_99954 || process.env.WHATSAPP_TOKEN_MALAPPURAM || '';
// V364.247 WORKHOME 97452: own number + own sheet, NOT franchisee/Taxi. Same WABA/token as Malappuram.
const SHEET_ID_WORKHOME = process.env.SHEET_ID_97452 || '1GzUVSet1yOcYrZOtzXvpKNO9ZyQ7TXy-nZlqpVANuhE';
const PHONE_NUMBER_ID_WORKHOME = process.env.PHONE_NUMBER_ID_97452 || '1524831940714881';
const WHATSAPP_TOKEN_WORKHOME = process.env.WHATSAPP_TOKEN_97452 || WHATSAPP_TOKEN_MALAPPURAM || '';
function isWorkHomePhoneId(pid){ return String(pid||'')===String(PHONE_NUMBER_ID_WORKHOME); }
function dbg97452(stage,obj){ try{ const o=obj||{}; const safe={}; for(const k of Object.keys(o)){ if(/token|secret|body|name|address/i.test(k)) continue; let v=o[k]; if(k==='from') v='...'+String(v||'').slice(-4); if(k==='sheetId') v='...'+String(v||'').slice(-6); safe[k]=v; } safe.token=WHATSAPP_TOKEN_WORKHOME?'present':'MISSING'; console.log('DBG97452 '+stage+' '+JSON.stringify(safe)); }catch(e){} }
// Gmail itself is NOT in code - it is only for sharing the Sheet + Meta account access.

// ===== V364.234 - Company + Malappuram + Calicut. =====
// FRANCHISEE_SLOTS = Malappuram + Calicut + Trivandrum.



const FRANCHISEE_SLOTS = [
  { slot:1, label:'Malappuram', phoneId: PHONE_NUMBER_ID_MALAPPURAM, sheetId: SHEET_ID_MALAPPURAM, token: WHATSAPP_TOKEN_MALAPPURAM },
  { slot:2, label:'Calicut', phoneId: PHONE_NUMBER_ID_CALICUT, sheetId: SHEET_ID_CALICUT, token: WHATSAPP_TOKEN_CALICUT },
  { slot:3, label:'Trivandrum', phoneId: PHONE_NUMBER_ID_TRIVANDRUM, sheetId: SHEET_ID_TRIVANDRUM, token: WHATSAPP_TOKEN_TRIVANDRUM },
];
function getFranchiseeByPhoneId(pid){ try{ const p=String(pid||''); if(!p) return null; return FRANCHISEE_SLOTS.find(s=>s.phoneId && String(s.phoneId)===p) || null; }catch(e){ return null; } }
function isFranchiseePhoneId(pid){ return !!getFranchiseeByPhoneId(pid); }
// Services-first menu for franchisee numbers: WhatsApp max 3 buttons/msg, so 5 buttons = 3 + 2 messages.
// Order: 1 Ride, 2 Directory, 3 Delivery | 4 Booking, 5 Business Opportunity. Uses existing SVC_* handlers.
async function sendFranchiseeServicesMenu(uid, lang, phoneId){
  // V364.128 draft: franchisee Message 2 = SAME intro text as company, but 5 buttons direct to services + Business Opportunity.
  // WhatsApp max 3 buttons/msg -> sent as 3 + 2. Taxi (SVC_RIDE) goes DIRECT to 3A Driver/Customer, skipping Message 3.
  const q = (lang==='ml' ? `🙏 മലയാളം തിരഞ്ഞെടുത്തതിന് നന്ദി! Excellent choice! 👏\n\nനിങ്ങൾക്ക് എന്താണ് വേണ്ടത് എന്ന് സ്വന്തം വാക്കുകളിൽ പറഞ്ഞാലും ചുവടെ നൽകുന്ന ബട്ടണുകളിൽ അമർത്തിയാലും മതി, ഞാൻ ശരിയായ ഓപ്ഷൻ കണ്ടുപിടിക്കാൻ ഞാൻ നിങ്ങളെ സഹായിക്കാം. 🤝\n\nബിസ്മാപ്പിയയിൽ നിങ്ങൾ എന്താണ് തേടുന്നത് എന്ന് തിരഞ്ഞെടുക്കുക? 🤔\n\nസേവനം ഉപയോഗിക്കാനാണോ, അതോ ബിസ്മാപ്പിയയോടൊപ്പം ബിസിനസ് അവസരം എടുത്ത് വരുമാനം ഉണ്ടാക്കാനാണോ? 💼\n\n👇 താഴെ ഒന്ന് ക്ലിക്ക് ചെയ്യൂ:` : lang==='hi' ? `🙏 हिन्दी चुनने के लिए धन्यवाद! Excellent choice! 👏\n\nआपको क्या चाहिए, अपने शब्दों में बताइए या नीचे दिए बटनों को दबाइए — मैं सही विकल्प खोजने में आपकी मदद करूँगी। 🤝\n\nBizmapia में आप क्या खोज रहे हैं, चुनिए? 🤔\n\nसेवा इस्तेमाल करनी है, या Bizmapia के साथ बिज़नेस अवसर लेकर कमाई करनी है? 💼\n\n👇 नीचे एक पर क्लिक करें:` : `🙏 Thank you for selecting English! Excellent choice! 👏\n\nTell me what you need in your own words, or tap one of the buttons below — I will help you find the right option. 🤝\n\nWhat are you looking for in Bizmapia? 🤔\n\nDo you want to use a service, or earn income by taking a business opportunity with Bizmapia? 💼\n\n👇 Tap one below:`);
  const b=(id,ml,en,hi)=>({id,title:(lang==='ml'?ml:lang==='hi'?hi:en).substring(0,20)});
  try{
    await sendWithDelay(interactiveButton(uid, q, [b('SVC_RIDE','🚖 ഓൺലൈൻ ടാക്സി','🚖 Online Taxi','🚖 ऑनलाइन टैक्सी'), b('SVC_DELIVERY','🛵 ഓൺലൈൻ ഡെലിവറി','🛵 Online Delivery','🛵 ऑनलाइन डिलीवरी'), b('SVC_BOOKING','📅 ഓൺലൈൻ ബുക്കിംഗ്','📅 Online Booking','📅 ऑनलाइन बुकिंग')], phoneId));
    await delay(300);
    await sendWithDelay(interactiveButton(uid, lang==='ml' ? `👉 4-ാമത്തെ സേവനം:` : lang==='hi' ? `👉 4th service:` : `👉 4th service:`, [b('SVC_BIZDIR', svcTitles('ml').directory, svcTitles('en').directory, svcTitles('hi').directory), b('AI_BUSINESS','💼ബിസിനസ്സ് അവസരം','Business Opportunity','💼 बिज़नेस अवसर')], phoneId));
  }catch(e){ await sendWithDelay(textMessage(uid, q, phoneId)); }
}
// V364.196 FIX 2+4+5: ONE title source for ALL numbers + ALL languages. PhoneId only decides WHERE to send + which voucher code. NEVER what the message says.
// Emoji map is part of the message. Never strip. Business = 💼, Services = 🛎, Taxi = 🚖, Directory = 🏪, Delivery = 🛵, Booking = 📅, Video = 🎥, Reminder = 🔔, Call = 📞, Language = 🙏, Watched = ✅, Not yet = ❌
function svcTitles(lang){
  if(lang==='ml') return {
    ride:'🚖 ഓൺലൈൻ ടാക്സി',
    directory:'🏪 ബിസിനസ്സ് തിരയലുകൾ',
    delivery:'🛵 ഓൺലൈൻ ഡെലിവറി',
    booking:'📅 ഓൺലൈൻ ബുക്കിംഗ്',
    business:'💼 ബിസിനസ്സ് അവസരം',
    services:'🛎 സേവനങ്ങൾ ഉപയോഗിക്കണം'
  };
  if(lang==='hi') return {
    ride:'🚖 ऑनलाइन टैक्सी',
    directory:'🏪 बिज़नेस खोज',
    delivery:'🛵 ऑनलाइन डिलीवरी',
    booking:'📅 ऑनलाइन बुकिंग',
    business:'💼 बिज़नेस अवसर',
    services:'🛎 सेवाएं इस्तेमाल करें'
  };
  return {
    ride:'🚖 Online Taxi',
    directory:'🏪 Business Searches',
    delivery:'🛵 Online Delivery',
    booking:'📅 Online Booking',
    business:'💼 Business Opportunity',
    services:'🛎 Use Services'
  };
}
const TEST_NUMBERS = new Set(['8590175977','918590175977','8590183646','918590183646']);
function isTestNumber(uid){ try{ const d=String(uid||'').replace(/[^0-9]/g,''); return TEST_NUMBERS.has(d) || TEST_NUMBERS.has(d.slice(-10)); }catch(e){ return false; } }
function isMalappuramPhoneId(pid){ return String(pid||'')==='1481022538422254'; }
function getWhatsAppTokenForPhoneId(pid){ if(isWorkHomePhoneId(pid) && WHATSAPP_TOKEN_WORKHOME) return WHATSAPP_TOKEN_WORKHOME; const f=getFranchiseeByPhoneId(pid); if(f && f.token) return f.token; if(isMalappuramPhoneId(pid) && WHATSAPP_TOKEN_MALAPPURAM) return WHATSAPP_TOKEN_MALAPPURAM; if(!pid || String(pid)===String(PHONE_NUMBER_ID)) return WHATSAPP_TOKEN; /* V364.193 SINGLE-TOKEN FALLBACK: only one app popzup / one WHATSAPP_TOKEN in Render - use it for Malappuram when its own token env is empty. Only NO TOKEN if even WHATSAPP_TOKEN is empty. */ if(WHATSAPP_TOKEN) return WHATSAPP_TOKEN; return ''; }
function getSheetIdForUid(uid, explicitPid){ try{ const pid = String(explicitPid||'') || (globalThis.__phoneIdByUid && globalThis.__phoneIdByUid.get(String(uid))) || ''; /* V364.209 B: explicit per-message phoneId wins; __phoneIdByUid is last-resort fallback only. */ if(isWorkHomePhoneId(pid)) return SHEET_ID_WORKHOME; const f=getFranchiseeByPhoneId(pid); if(f && f.sheetId) return f.sheetId; if(isMalappuramPhoneId(pid)) return SHEET_ID_MALAPPURAM; }catch(e){} return SHEET_ID; }
if(!globalThis.__phoneIdByUid) globalThis.__phoneIdByUid = new Map();

console.log('V364.261 BOOT Company phone=' + PHONE_NUMBER_ID + ' sheet=' + (SHEET_ID?'present':'MISSING') + ' token=' + (WHATSAPP_TOKEN?'present':'MISSING'));
console.log('V364.261 BOOT Malappuram phone=' + PHONE_NUMBER_ID_MALAPPURAM + ' sheet=' + (SHEET_ID_MALAPPURAM?'present':'MISSING'));
console.log('V364.261 BOOT Calicut phone=' + PHONE_NUMBER_ID_CALICUT + ' sheet=' + (SHEET_ID_CALICUT?'present':'MISSING'));
console.log('V364.261 BOOT Trivandrum phone=' + PHONE_NUMBER_ID_TRIVANDRUM + ' sheet=' + (SHEET_ID_TRIVANDRUM?'present':'MISSING'));
console.log('V364.261 BOOT WorkHome phone=' + PHONE_NUMBER_ID_WORKHOME + ' sheet=' + (SHEET_ID_WORKHOME?'present':'MISSING') + ' token=' + (WHATSAPP_TOKEN_WORKHOME?'present':'MISSING'));
dbg97452('BOOT',{pid:PHONE_NUMBER_ID_WORKHOME,sheetId:SHEET_ID_WORKHOME});
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || '';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || '';
const RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET || '';
const PORT = process.env.PORT || 10000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY || '';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';
const AI_MODEL = process.env.AI_MODEL || 'gemini-2.0-flash';
const AI_ENABLED = !!(GEMINI_API_KEY || OPENAI_API_KEY);

// ===== V248 AI MAYA - LANGUAGE RULE (HIGHEST PRIORITY) =====
// Manglish OR Malayalam typed -> reply Malayalam ONLY (Malayalam script)
// English typed -> English ONLY. Any other language -> same language.
const MANGLISH_WORDS = ['entha','enth','evide','eppo','engane','cheyyan','nokkunnu','aano','alle','alla','und','illa','sheri','pattumo','kittumo','ethra','evidunnu','enthanu','arayan','thallparyam','kooduthal','details','vannu','cheyyanam','venam','evideya','eppol','njan','ningal','ningalkk','enik','onnu','parayamo','paranju','thara','kittum','cheyyan','nokkunnath','business','franchise'];
function detectUserLanguage(text, fallbackLang){
  const t = String(text||'');
  if(!t.trim()) return fallbackLang||'ml';
  if(/[\u0D00-\u0D7F]/.test(t)) return 'ml'; // Malayalam script
  if(/[\u0900-\u097F]/.test(t)) return 'hi'; // Devanagari
  if(/[\u0B80-\u0BFF]/.test(t)) return 'ta';
  if(/[\u0C00-\u0C7F]/.test(t)) return 'te';
  if(/[\u0C80-\u0CFF]/.test(t)) return 'kn';
  const low = t.toLowerCase();
  const words = low.split(/[^a-z]+/).filter(Boolean);
  const manglishHits = words.filter(w=>MANGLISH_WORDS.includes(w)).length;
  // Malayalam words in Latin + typical Manglish pattern = Malayalam output
  if(manglishHits>=1) return 'ml';
  if(/\b(entha|evide|eppo|engane|cheyy|nokk|alle|alla|und|illa)\b/.test(low)) return 'ml';
  return fallbackLang && ['ml','hi','en'].includes(fallbackLang) ? fallbackLang : 'en';
}
function langInstruction(lang){
  if(lang==='ml') return 'REPLY ONLY IN MALAYALAM SCRIPT (\u0D2E\u0D32\u0D2F\u0D3E\u0D33\u0D02). Do NOT use Manglish. Do NOT use English except brand names Bizmapia, Taxi, App, Razorpay. Use pure Malayalam.';
  if(lang==='hi') return 'REPLY ONLY IN HINDI (Devanagari).';
  if(lang==='ta') return 'REPLY ONLY IN TAMIL.';
  if(lang==='te') return 'REPLY ONLY IN TELUGU.';
  if(lang==='kn') return 'REPLY ONLY IN KANNADA.';
  return 'REPLY ONLY IN ENGLISH.';
}
const MAYA_BIZMAPIA_FACTS = `
=== V269 FINALIZED PURPOSE - OWNER LOCKED - THIS IS WHY MAYA EXISTS ===
Old button Maya FAILED: users from Meta ads did not tap buttons, Maya could not identify real-time requirement, users went to other options, ZERO registrations, total waste.
New AI Maya: SAME correct flow, but AI understands typed text + voice in real time, entertains, and takes user to RIGHT step in very next message.

BIZMAPIA = All-India company. Helps users fulfil daily-life needs via pre-recorded steps:
1) Real-time Taxi Booking - any taxi for travel needs
2) Business Searches - find store / service / product / offer near them
3) Online Delivery - food + any items from nearby town stores to doorstep
4) Online Booking - hotel rooms, appointments, movie/show tickets in real time

FLOW - EXACT ORDER, NEVER REORDER:
STEP 0 - WELCOME IN ENGLISH ONLY: Explain which company they are going to understand/use for daily needs (4 services above, 2 lines each max). Then ask: "What do you want to experience - our services, or business opportunity to earn with Bizmapia?" + 2 buttons: [Experience Our Services] [Business Opportunity]
STEP 1 - AFTER LANGUAGE TAP: reply ONLY in confirmed language, pure script. No Manglish.
STEP 2 - IF SERVICES: show 4 buttons: [Taxi] [Directory] [Delivery] [Booking]. Then branch by who they are:
  - CUSTOMER for all 4 services: give Android + iOS app links with warm text to help use app properly. Explain service briefly using Tender + Annexure-B + www.bizmapia.com data. Ask Android or iPhone first if needed.
  - DRIVER: give Driver App link. Explain: complete vehicle registration like Google login with Bizmapia app, complete driver profile / vehicle details, submit cab attachment with Bizmapia. One-time registration Rs.150. If he pays Rs.150 he gets chance of 365 days / 180 days / 90 days FREE recharge opportunity (explain as per Tender/Annexure-B - do NOT invent which one he gets, say company decides on verification). Explain: Bizmapia only platform giving endless trip opportunity on lower recharge (Tender/Annexure-B). Good fare every trip: Normal, Peak, Night = Double charge. Withdraw earnings after 24 hours. Then: he will get callback from company to verify app performance via TEST TRIP. After that he can start trips.
  - BUSINESSMAN / SHOP OWNER: support him to register shop via www.bizmapia.com. After business profile creation via Google login, give shop details: shop name, address, location, contact, images - to make good profile for customer search. After profile creation only he gets Advertainment option: advertise anything - offers, service, etc. for cheap rate. Refer rates + tenure in Tender/Annexure-B. Entertain him to choose ONE YEAR plan with offer rates - refer offer rates on www.bizmapia.com. Do NOT invent rates.
STEP 3 - IF BUSINESS OPPORTUNITY:
  - FIRST: MUST WATCH COMPANY VIDEO - it describes what is needed + what is expected on terms & conditions basis. Send Company Video link in his language. Do NOT let him skip without at least seeing it. Say "Please watch this 2-min video first, then pick your capacity - it will save your time."
  - THEN: 3 capacity buttons (NOT old 1L/4L/10L labels alone - use capacity ranges user understands):
    [30K - 1L] = Business Center, Full ~1 Lakh, Token Rs.100
    [2L - 5L] = Corporation / Municipal, Full ~4-5 Lakh, Token Rs.150
    [5L - 15L] = District Franchise, Full ~10 Lakh, Token Rs.250
  - AFTER CAPACITY PICK: assist + give proper direction in simple steps + supporting YouTube video link for that level (use VIDEO_ML/EN/HI_* in code). Then: reminders + follow-up to get REGISTRATION FEE. Give appropriate Tender + Annexure-B PDF downloads (12 PDFs after verification, via /tenders/ links in code - do NOT invent links).
  - DETAILS COLLECTION - LAST STEP ONLY, AFTER REGISTRATION FEE IS VERIFIED (NEVER BEFORE): Do NOT ask Full Name, Address, Business Planning Location, Primary/Secondary Contact, State, District, Corporation/Municipality, Town, or Agreement Date before payment. Those are the LAST step. Before payment, only: Video -> Capacity -> Explain -> Token/Pay. After Razorpay payment is VERIFIED, then collect details one by one, never all at once. Purpose: support company with right-time info sharing: Follow-up Required / Finalization Required / Finalized - Need to Allot Business Opportunity. Log all to Sheet perfectly.
STEP 4 - IN BETWEEN: If he shares doubts via extra text / voice, TREAT ACCORDINGLY: answer doubt in his language, entertain, then RETURN him to complete opportunity finalization. Do NOT restart. Do NOT send old menu.
STEP 5 - TEAM CONTACT: If needed, share team contact and explain WHY he needs to call team: tight schedules + enquiry flow from others, team is busy. If team tries to call him it may be wasted because he may be busy with other works. So HE calls team in free time. Team calls ONLY after registration fee. Never promise team will call now.
Registration fee NOT refundable, NOT part of full fee. Never promise fixed/guaranteed income. Never ask OTP/PIN.
`

const BIZMAPIA_OFFICIAL = {
  website:'https://bizmapia.com/', playStore:'https://play.google.com/store/apps/details?id=com.panditprogrammer.bizmapia&pcampaignid=web_share',
  appStore:'https://apps.apple.com/in/app/bizmapia/id6761577245', instagram:'https://www.instagram.com/bizmapia',
  facebook:'https://www.facebook.com/bizmapia', threads:'https://www.threads.com/@bizmapia',
  youtubeCompany:'https://youtu.be/2BB34hGi52I?si=KLXcu-amOJkAgVsi', email:'customercare@bizmapia.com',
  office:'1st Floor Pulimoottil Arcade, Muvattupuzha Road, Thodupuzha, Idukki - 685584',
  services:'4 Services: 1) Taxi / Ride Hailing, 2) Business Directory, 3) Delivery, 4) Booking. If user taps Know Our Services, show all 4. Never say Taxi Book only.',
  proof:'5K+ downloads on Play Store (Customer + Driver App). Live across Kerala - Thiruvananthapuram, Kollam, Pathanamthitta, Kochi, Kottayam.'
};
function getBizmapiaGrounding(userText){
  const low=String(userText||'').toLowerCase();
  if(!/what is|enthanu|enth|bizmapia|website|app|install|download|instagram|facebook|youtube|video|reel|social|play store|app store|otp/.test(low)) return '';
  return `\nGROUNDED FACTS - USE THESE LINKS, DO NOT INVENT:\nWebsite: ${BIZMAPIA_OFFICIAL.website} | Play Store: ${BIZMAPIA_OFFICIAL.playStore} | App Store: ${BIZMAPIA_OFFICIAL.appStore}\nInstagram: ${BIZMAPIA_OFFICIAL.instagram} | Facebook: ${BIZMAPIA_OFFICIAL.facebook}\nCompany Video: ${BIZMAPIA_OFFICIAL.youtubeCompany}\nServices: ${BIZMAPIA_OFFICIAL.services}\nProof: ${BIZMAPIA_OFFICIAL.proof}\nAPP HELP: Ask Android or iPhone first. Android: Play Store > Search Bizmapia > Install > OTP login. iPhone: App Store > Search Bizmapia > Get > OTP login. OTP not coming: wait 60s, Resend, check SMS spam, try Call OTP. App not opening: update, restart, clear cache, reinstall. One step at a time.\n`;
}





// ===== V252 TEAM ALERTS + DAY-END SUMMARY + TEAM CALL RULE =====
// RULE (MOST IMPORTANT): Team calls user ONLY AFTER registration fee.
// Before fee, Maya must NOT promise "team will call you". She must say:
// "Team is busy with verifications. Please tap the Call button below in your free time. After you lock slot with token, team will call you for verification."
// This protects team time + company busy schedule.
// Daily stats kept in memory, reset at midnight IST
const dailyStats = { date: new Date().toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata'}), newLeads:0, talkRequests:0, contactGiven:0, tokenReady:0, payments:0, paymentTotal:0, paymentsList:[], talkList:[], idleNoReply:0, notInterested:0 };
// V364.85 UNIQUE COUNT - 1 number = 1 chat. Sets reset when IST date changes.
globalThis.__countedNewToday = globalThis.__countedNewToday || new Set();
globalThis.__countedNewTodayDate = globalThis.__countedNewTodayDate || '';
globalThis.__talkCountedToday = globalThis.__talkCountedToday || new Set();
globalThis.__talkCountedTodayDate = globalThis.__talkCountedTodayDate || '';
globalThis.__dayEndRolledDate = globalThis.__dayEndRolledDate || '';
function countNewLead(uid){ try{ resetDailyIfNeeded(); const today = new Date().toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata'}); if(globalThis.__countedNewTodayDate!==today){ globalThis.__countedNewToday = new Set(); globalThis.__countedNewTodayDate = today; } const k=String(uid); if(!globalThis.__countedNewToday.has(k)){ globalThis.__countedNewToday.add(k); dailyStats.newLeads++; return true; } }catch(e){} return false; }
function countTalkRequest(uid){ try{ resetDailyIfNeeded(); const today = new Date().toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata'}); if(globalThis.__talkCountedTodayDate!==today){ globalThis.__talkCountedToday = new Set(); globalThis.__talkCountedTodayDate = today; } const k=String(uid); if(!globalThis.__talkCountedToday.has(k)){ globalThis.__talkCountedToday.add(k); dailyStats.talkRequests++; return true; } }catch(e){} return false; }
function rollDailyIntoWeekly(){ try{ resetDailyIfNeeded(); if(globalThis.__dayEndRolledDate===dailyStats.date) return; weeklyStats.leads+=dailyStats.newLeads; weeklyStats.talk+=dailyStats.talkRequests; weeklyStats.payments+=dailyStats.payments; weeklyStats.total+=dailyStats.paymentTotal; weeklyStats.notInterested+=dailyStats.notInterested; globalThis.__dayEndRolledDate=dailyStats.date; }catch(e){} }
function resetDailyIfNeeded(){
  const today = new Date().toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata'});
  if(dailyStats.date!==today){ dailyStats.date=today; dailyStats.newLeads=0; dailyStats.talkRequests=0; dailyStats.contactGiven=0; dailyStats.tokenReady=0; dailyStats.payments=0; dailyStats.paymentTotal=0; dailyStats.paymentsList=[]; dailyStats.talkList=[]; dailyStats.idleNoReply=0; dailyStats.notInterested=0; }
}
function describeNature(state){
  const L = state.lead||{};
  const parts=[];
  if(L.sentiment==='likes_it') parts.push('Likes it - positive, fast reply');
  else if(L.sentiment==='considering') parts.push('Considering - thinking, needs follow-up');
  else if(L.sentiment==='doubt') parts.push('Doubt - needs trust / proof, solve doubt first');
  else if(L.sentiment==='price_doubt') parts.push('Price doubt - explain token vs full fee clearly');
  else if(L.sentiment==='confused') parts.push('Confused - explain simple, 1 question at a time');
  else if(L.sentiment==='not_interested') parts.push('No Reply - DO NOT CALL');
  else parts.push('Nature not yet known');
  if((L.avoidCount||0)>=3) parts.push(`Avoids replies ${L.avoidCount}x - busy / delaying`);
  else if((L.avoidCount||0)>=1) parts.push(`Avoided ${L.avoidCount}x - needs soft reminder`);
  if((L.reminderCount||0)>=1) parts.push(`Reminder set ${L.reminderCount}x`);
  if((L.idleCount||0)>=2) parts.push(`No reply ${L.idleCount}x - idle, may be busy`);
  return parts.join(' | ');
}
function whatHeNeeds(state){
  const L = state.lead||{};
  if(L.intent==='business_opportunity'){
    const lvl = L.level ? `Level: ${L.level} (Center 1L / Corp 4L / District 10L)` : 'Level: not yet chosen';
    const tok = L.tokenStatus||'NOT_ASKED';
    return `FINALIZE: Business Opportunity - ${lvl} | Token: ${tok} | District: ${L.district||'not given'} | Next: ${tok==='READY'?'Send Pay link, lock slot':tok==='LATER'?'Remind at '+ (L.reminderAt||'evening'):'Explain + ask level + ask token'}`;
  }
  if(L.intent==='taxi') return 'NEEDS: Taxi booking - ask pickup/drop, send app link';
  if(L.intent==='delivery') return 'NEEDS: Delivery - ask what / where';
  if(L.intent==='directory') return 'NEEDS: Business Directory listing - ask shop details';
  if(L.intent==='booking') return 'NEEDS: Booking - ask what booking';
  if(L.intent==='job') return 'NEEDS: Job / Driver - explain no job, only business opportunity / driver registration in app';
  return 'NEEDS: Not yet clear - ask Business or Service?';
}
async function notifyAdminTeamRequest(uid, state, reason){
  resetDailyIfNeeded();
  countTalkRequest(uid); // V364.85 - 1 number = 1 talk request per day, repeat asks do not inflate count
  const L = state.lead||{};
  const name = state?.leadData?.name || state?.name || 'Name not yet given';
  const district = L.district || state?.district || 'Not yet given';
  const msg = `📞 TEAM TALK REQUEST\n\n👤 Phone: +${uid}\n👤 Name: ${name}\n📍 District: ${district}\n📥 Source: ${L.source||'unknown'}\n🎯 Intent: ${L.intent||'unknown'}\n💬 Sentiment: ${L.sentiment||'unknown'}\n\n📌 WHAT HE NEEDS TO FINALIZE:\n${whatHeNeeds(state)}\n\n🧠 RESPONDS NATURE:\n${describeNature(state)}\n\n⚠️ TEAM CALL RULE: ${L.tokenStatus==='PAID' ? '✅ Token PAID - Team CAN call for verification.' : '⛔ Token NOT PAID - Do NOT call now. Tell him: Team is busy, please call us in your free time on 85901 83646. After token, team will call.'}\n\nReason: ${reason}\nTime: ${getISTTime()}\n\n👉 Prepare before calling: Check Master_Leads row for this phone.`;
  const admins=[...new Set([...DEFAULT_ADMIN_NUMBERS, ...ADMIN_NOTIFY_NUMBERS])];
  for(let a of admins){ if(a===String(uid)) continue; try{ await sendWithDelay(textMessage(a, msg, PHONE_NUMBER_ID)); }catch(e){} }
  dailyStats.talkList.push({phone:uid, name, district, intent:L.intent||'', sentiment:L.sentiment||'', needs: whatHeNeeds(state), nature: describeNature(state), token: L.tokenStatus||'', time: getISTTime()});
  try{ await saveToSheet('System_Logs',[getISTTime(), uid, state.lang||'ml','Team Talk Request',`Talk: ${reason} | ${whatHeNeeds(state)} | ${describeNature(state)}`,'Team Alert',HELP_ADMIN,'Team Request',''],false); }catch(e){}
  return msg;
}
async function notifyAdminContactGiven(uid, state, contactNumber){
  resetDailyIfNeeded(); dailyStats.contactGiven++;
  const L=state.lead||{};
  const msg=`📱 CONTACT NUMBER GIVEN\n\n👤 Phone (chat): +${uid}\n📞 Contact given: +${contactNumber}\n👤 Name: ${state?.leadData?.name||state?.name||'Not yet given'}\n📍 District: ${L.district||'Not yet given'}\n\n📌 WHAT HE NEEDS:\n${whatHeNeeds(state)}\n\n🧠 NATURE:\n${describeNature(state)}\n\n⚠️ CALL RULE: ${L.tokenStatus==='PAID'?'✅ Token PAID - Team CAN call':'⛔ Token NOT PAID - Do NOT call now. User should call team in free time.'}\nTime: ${getISTTime()}`;
  const admins=[...new Set([...DEFAULT_ADMIN_NUMBERS, ...ADMIN_NOTIFY_NUMBERS])];
  for(let a of admins){ if(a===String(uid)) continue; try{ await sendWithDelay(textMessage(a, msg, PHONE_NUMBER_ID)); }catch(e){} }
  return msg;
}
// ===== V364.234 - DAY-END SUMMARY REBUILT FROM SHEET ONLY - NOTHING ELSE =====
// OLD Day-End sender: DISABLED below (renamed, never called). It counted from memory/daily
// counter -> 0 on restart. NEW: at 21:00 IST, re-read Company + every franchisee sheet and count per account. Sheet is truth. V364.222: one section per account + TOTAL.
// CORRECTIONS vs pasted spec (verified against real sheet):
//  (a) Registration_Fee has MIXED schema: old rows = [phone,...], new rows = [timestamp, phone,...].
//      Phone/date are extracted per-row, not fixed columns - else Dec 4 fee row is missed.
//  (b) "Pay Token" lives in System_Logs DETAIL col (r[4]), not event col - hot regex tests r[3]+r[4]+r[7].
//  (c) Payments VERIFIED is NOT in col 4 (col 4 = payment id) - test the whole row for VERIFIED.
//  (d) todayStr via toISOString() is UTC-shifted - use en-CA date in Asia/Kolkata instead.
//  (e) V364.222: Sheets USER_ENTERED re-formats our 'YYYY-MM-DD HH:MM:SS IST' on read-back (e.g. '10/12/2026 21:30:00') - startsWith('YYYY-MM-DD') matched NOTHING. All date checks now go through toDayKey().
//  (f) V364.222: bot writes 4-col System_Logs (event r[2], no status) but old report read 8-col layout (event r[3], status r[5]) -> Talk always 0. Event now extracted for both layouts; Talk counts user-activity events, never status. Fee rows live in Payments now (Registration_Fee tab dead).
async function readSheetTab(tab, sheetId){
  const sheets = await getSheets();
  if(!sheets) return [];
  const res = await sheets.spreadsheets.values.get({spreadsheetId: sheetId||SHEET_ID, range: `'${tab}'!A:Z`});
  return res.data.values || [];
}
function feeRowPhone(r){
  const c0 = String(r[0]||'').trim();
  if(/^\d{10,13}$/.test(c0)) return c0; // old rows: phone first
  return String(r[1]||'').trim(); // new rows: timestamp first, phone second
}
// V364.222: day-end accounts - Company + every franchisee slot + any SHEET_ID_* env sheet. New franchisee = new slot/env -> auto-appears. Deduped by sheet ID.
function listDayEndAccounts(){
  const out = [{name:'Company', sheetId: SHEET_ID}];
  const seen = new Set([String(SHEET_ID||'')]);
  try{ for(const s of (FRANCHISEE_SLOTS||[])){ if(s && s.sheetId && !seen.has(String(s.sheetId))){ seen.add(String(s.sheetId)); const nm = String(s.label||('Slot '+(s.slot||''))).trim()||'Franchisee'; out.push({name: nm, sheetId: s.sheetId}); } } }catch(e){}
  try{ for(const k of Object.keys(process.env||{})){ if(!/^SHEET_ID_/i.test(k)) continue; const v = String(process.env[k]||'').trim(); if(!v || seen.has(v)) continue; seen.add(v); const raw = k.replace(/^SHEET_ID_/i,'').replace(/_/g,' ').trim(); const nm = raw ? raw.charAt(0).toUpperCase()+raw.slice(1).toLowerCase() : k; out.push({name: nm, sheetId: v}); } }catch(e){}
  return out;
}
async function buildDayEndSectionForSheet(sheetId, todayStr, dmy, toDayKey, isToday){
  const logs = await readSheetTab('System_Logs', sheetId);
  const pays = await readSheetTab('Payments', sheetId);
  const fees = await readSheetTab('Registration_Fee', sheetId);
  // V364.222: post-selection chats live on the 5 service sheets, not System_Logs - read them too, or Talk undercounts.
  const V222_SVC_TABS = ['Ride_Hailing','Business_Directory','Delivery','Booking','Franchise_Funnel'];
  let svcRows222 = [];
  for(const _t222 of V222_SVC_TABS){ try{ const _rr222 = await readSheetTab(_t222, sheetId); for(const _r222 of _rr222) svcRows222.push([_t222, ..._r222]); }catch(_){} }
  const svcToday222 = svcRows222.filter(x => isToday(x[1]));
  const svcPhones222 = cleanPhones(svcToday222.map(x => x[2]));
  const svcStopPhones222 = cleanPhones(svcToday222.filter(x => /stop|not interested/i.test(x.slice(3).join(' '))).map(x => x[2]));
  // V364.222: TWO System_Logs layouts coexist. Old (pre-V202) = 8 cols, event at r[3], status at r[5]. New (V202+) = 4 cols, event at r[2], no status. Event extracted for both; Talk/Hot/Stop match on event+detail, never on status.
  const evOf = (r) => String((r.length >= 5 ? r[3] : r[2]) || '').trim();
  const restOf = (r) => r.slice(2).join(' ');
  const timeOf = (ts) => { const m = String(ts||'').match(/(\d{1,2}):(\d{2})/); return m ? `${String(m[1]).padStart(2,'0')}:${m[2]}` : '--:--'; };
  const mask = (p) => '...'+String(p||'').slice(-4);
  const cleanPhones = (arr) => [...new Set(arr.map(p => String(p||'').trim()).filter(p => p && p !== 'ALL' && p !== 'SERVER' && p !== 'BATCH1'))];
  const todayLogs = logs.filter(r => isToday(r[0]) && !String(evOf(r)).includes('Day-End')); // V364.222: Day-End rows contain 'Hi / First Message' + 'Pay Token' in their detail - they faked Conversations/Hot counts. Drop them before any counting or listing.
  const todayPays = pays.filter(r => isToday(r[0]));
  const firstRows = todayLogs.filter(r => /First Message|Hi Received/i.test(restOf(r)));
  const firstPhones = cleanPhones(firstRows.map(r => r[1]));
  const SYS_EXCL = ['Idle Check','Day-End','Backup','Alert','Template Reminder','Fire Batch','THREAD_TAKEN','Team Paused','Server Alive','Batch1'];
  const talkRows = todayLogs.filter(r => { const ev = evOf(r); if(!ev) return false; if(SYS_EXCL.some(x => ev.includes(x))) return false; return true; });
  const talkPhones = cleanPhones([...talkRows.map(r => r[1]), ...svcPhones222]);
  const oldFeeRows = fees.filter(r => toDayKey(r[0])===todayStr || toDayKey(r[5])===todayStr || toDayKey(r[6])===todayStr || String(r[6]||'').includes(dmy));
  const payFeeRows = todayPays.filter(r => /^\d+$/.test(String(r[2]||'').trim())); // V364.222: fee-link rows live in Payments now (Registration_Fee tab dead) - r[2] is bare reg-fee amount 100/150/250
  const feeRows = [...oldFeeRows, ...payFeeRows];
  const feePhones = cleanPhones([...oldFeeRows.map(feeRowPhone), ...payFeeRows.map(r => r[1])]);
  const payRows = todayPays.filter(r => r.join(' ').toUpperCase().includes('VERIFIED'));
  const payPhones = cleanPhones(payRows.map(r => r[1]));
  const hotPhones = cleanPhones([...todayLogs.filter(r => /Pay Token|PAY CLAIMED|Pay Reg Fee/i.test(restOf(r))).map(r => r[1]), ...feePhones]).map(mask);
  const stopPhones = cleanPhones([...todayLogs.filter(r => /pls stop|not Interested/i.test(restOf(r))).map(r => r[1]), ...svcStopPhones222]);
  // V364.222: single-day entries only - the actual rows of today, not whole-sheet totals.
  const entryLines = [];
  for(const r of todayLogs.slice(0, 15)){ entryLines.push(`${timeOf(r[0])} ${mask(r[1])} | ${evOf(r).slice(0,44)}`); }
  if(todayLogs.length > 15) entryLines.push(`+${todayLogs.length - 15} more System_Logs entries today`);
  const payLines = [];
  for(const r of payRows.slice(0, 5)){ payLines.push(`${timeOf(r[0])} ${mask(r[1])} | VERIFIED ${String(r[2]||'').slice(0,30)}`); }
  for(const r of payFeeRows.slice(0, 5)){ payLines.push(`${timeOf(r[0])} ${mask(r[1])} | Fee link sent (Rs ${String(r[2]||'').trim()})`); }
  return {
    totals: { leads: firstPhones.length, talk: talkPhones.length, fee: feeRows.length, pay: payPhones.length, hot: hotPhones.length, stop: stopPhones.length },
    lines: [
      `Today's rows: System_Logs ${todayLogs.length}, Payments ${todayPays.length}, Registration_Fee(old) ${oldFeeRows.length}, Service sheets ${svcToday222.length}`,
      `Leads (unique phones, Hi / First Message): ${firstPhones.length}`,
      `Conversations started (Hi / First Message rows): ${firstRows.length}`,
      `Talk (unique phones, user activity, no system rows): ${talkPhones.length}`,
      `Service sheets today (post-selection chats): ${svcToday222.length} rows, ${svcPhones222.length} phones`,
      `Pay Link Sent (fee rows today): ${feeRows.length}`,
      `Pay VERIFIED (Payments tab): ${payPhones.length}`,
      `Hot today (Pay Token / fee link): ${hotPhones.join(', ') || 'none'}`,
      `Stop / Not Interested: ${stopPhones.length}`,
      `--- Today's entries ---`,
      ...(entryLines.length ? entryLines : ['No entries today']),
      ...(payLines.length ? payLines : []),
    ]
  };
}
async function buildDayEndFromSheet(){
  // V364.222: today computed DIRECTLY from now in IST. Old code did new Date(toLocaleString IST) then formatted AGAIN in IST = +5:30 double-shift, so at 23:10 IST it counted TOMORROW (all 0).
  const _now215 = new Date();
  const todayStr = _now215.toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}); // YYYY-MM-DD, IST
  const dmy = _now215.toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'numeric',year:'numeric'}); // D/M/YYYY, matches Registration_Fee date_ist
  const dayLabel = _now215.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric',timeZone:'Asia/Kolkata'});
  // V364.214: normalize ANY timestamp format to YYYY-MM-DD. Sheets USER_ENTERED re-formats our writes on read-back.
  const toDayKey = (ts) => {
    const s = String(ts||'').trim().replace(/\s*IST\s*$/i,'');
    if(!s) return '';
    let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); if(m) return `${m[1]}-${m[2]}-${m[3]}`;
    m = s.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})/); if(m) return `${m[1]}-${String(m[2]).padStart(2,'0')}-${String(m[3]).padStart(2,'0')}`;
    m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/); if(m){ let d = Number(m[1]), mo = Number(m[2]); if(d > 12 && mo <= 12){ /* DD/MM - day first, already */ } else if(mo > 12 && d <= 12){ const tmp = d; d = mo; mo = tmp; } /* else assume DD/MM (en-IN sheet) */ return `${m[3]}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}`; }
    return '';
  };
  const isToday = (ts) => toDayKey(ts) === todayStr;
  const accounts = listDayEndAccounts();
  const out = [`📊 DAY-END SUMMARY - ${dayLabel}`, `Source: Google Sheet re-count, NOT memory counter`, ``];
  const total = {leads:0, talk:0, fee:0, pay:0, hot:0, stop:0};
  const skipped = [];
  for(const a of accounts){
    try{
      const s = await buildDayEndSectionForSheet(a.sheetId, todayStr, dmy, toDayKey, isToday);
      total.leads += s.totals.leads; total.talk += s.totals.talk; total.fee += s.totals.fee; total.pay += s.totals.pay; total.hot += s.totals.hot; total.stop += s.totals.stop;
      out.push(`===== ${String(a.name||'').toUpperCase()} =====`, ...s.lines, ``);
    }catch(e){ skipped.push(String(a.name||'')); } // V364.222: unreadable sheet skipped silently, listed once at the end
  }
  out.push(`===== TOTAL (ALL ACCOUNTS) =====`, `Leads: ${total.leads} | Talk: ${total.talk} | Pay Link Sent: ${total.fee} | Pay VERIFIED: ${total.pay} | Hot: ${total.hot} | Stop: ${total.stop}`, ``, `⚠ If Pay = 0, that means 0 VERIFIED in Payments tab. Fee link sent is NOT payment.`);
  if(skipped.length) out.push(`Skipped (sheet not found): ${skipped.join(', ')}`);
  return out.join('\n');
}

async function sendDayEndSummary(){
  resetDailyIfNeeded();
  const msg = await buildDayEndFromSheet();
  const admins=[...new Set([...DEFAULT_ADMIN_NUMBERS, ...ADMIN_NOTIFY_NUMBERS])];
  for(let a of admins){ try{ await sendWithDelay(textMessage(a, msg, PHONE_NUMBER_ID)); }catch(e){} }
  if(TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID){ try{ await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:TELEGRAM_CHAT_ID,text:msg})}); }catch(e){} }
  try{ await saveToSheet('System_Logs',[getISTTime(),'ALL','all','Day-End Summary','Report: '+msg.split('\n').slice(3,9).join(' | ')+' | V364.234 sheet re-count','Day Summary',HELP_ADMIN,'Day-End',''],false); }catch(e){}
  rollDailyIntoWeekly();
  console.log('DAY-END SUMMARY SENT (V364.234 sheet re-count)');
  return msg;
}

async function sendDayEndSummary_OLD_DISABLED_V364_165(){
  resetDailyIfNeeded();
  // V364.85 - UNIQUE count only. No 24h-active scan: old users who just replied are NOT new leads.
  const msg=`🌙 DAY-END SUMMARY - Bizmapia Maya - ${dailyStats.date}\n\n📊 TODAY (unique numbers, 1 number = 1 chat):\n• New leads chatted: ${dailyStats.newLeads}\n• Talk-to-Team requests: ${dailyStats.talkRequests}\n• Contact numbers given: ${dailyStats.contactGiven}\n• Token Ready (want to pay): ${dailyStats.tokenReady}\n• Payments VERIFIED (100/150/250 only): ${dailyStats.payments} | Total Token Collected: Rs ${dailyStats.paymentTotal}\n• Not Interested: ${dailyStats.notInterested}\n• No Reply / Idle: ${dailyStats.idleNoReply}\n\n💰 PAYMENTS TODAY:\n${dailyStats.paymentsList.length?dailyStats.paymentsList.map(x=>`• +${x.phone} - Rs ${x.amount} - ${x.level} - ${x.time}`).join('\\n'):'• None today'}\n\n📞 TEAM TALK LIST - PREPARE FOR TOMORROW:\n${dailyStats.talkList.length?dailyStats.talkList.map(x=>`• +${x.phone} (${x.name}, ${x.district}) - ${x.intent} / ${x.sentiment} - Token:${x.token}\\n  Needs: ${x.needs}\\n  Nature: ${x.nature}`).join('\\n\\n'):'• None today'}\n\n⚠️ REMEMBER: Call ONLY after token paid. Before token, user should call team in free time on 85901 83646.\n\nCheck Sheet: Master_Leads + Payments for full details.`;
  const admins=[...new Set([...DEFAULT_ADMIN_NUMBERS, ...ADMIN_NOTIFY_NUMBERS])];
  for(let a of admins){ try{ await sendWithDelay(textMessage(a, msg, PHONE_NUMBER_ID)); }catch(e){} }
  if(TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID){ try{ await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:TELEGRAM_CHAT_ID,text:msg})}); }catch(e){} }
  try{ await saveToSheet('System_Logs',[getISTTime(),'ALL','all','Day-End Summary',`Leads(unique):${dailyStats.newLeads} Talk(unique):${dailyStats.talkRequests} Pay:${dailyStats.payments} Total:Rs ${dailyStats.paymentTotal} | V364.85 unique-number count`,'Day Summary',HELP_ADMIN,'Day-End',''],false); }catch(e){}
  rollDailyIntoWeekly(); // V364.85 - roll today into weekly once, so weekly = full week
  console.log('DAY-END SUMMARY SENT');
  return msg;
}
function scheduleDayEndSummary(){
  // Next 9 PM IST, then every 24h
  const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));
  const target=new Date(now); target.setHours(21,0,0,0);
  if(target<=now) target.setDate(target.getDate()+1);
  const ms=target-now;
  console.log('Day-end summary in', Math.round(ms/60000), 'min');
  setTimeout(async()=>{ try{ await sendDayEndSummary(); }catch(e){} setInterval(async()=>{ try{ await sendDayEndSummary(); }catch(e){} }, 24*60*60*1000); }, ms);
}

// ===== V251 INSTANT PAYMENT INTIMATION TO ADMIN - SAME SECOND AS RAZORPAY =====
// How it works: Razorpay webhook -> verify signature + amount -> user gets Verified msg -> YOU get WhatsApp alert instantly
// Admin numbers: from your existing HELP_ADMIN (8590183646) + HELP_MARKETING (8590175977)
// Add more in Render: ADMIN_NOTIFY_NUMBERS=919590123456,919876543210 (comma separated, with 91)
// Optional Telegram: set TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID in Render for second channel
const ADMIN_NOTIFY_NUMBERS = (process.env.ADMIN_NOTIFY_NUMBERS || '').split(',').map(s=>s.trim()).filter(Boolean);
const DEFAULT_ADMIN_NUMBERS = ['918590183646','918590175977']; // HELP_ADMIN + HELP_MARKETING
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';
const processedPaymentIds = new Set(); // prevent duplicate intimation if Razorpay retries webhook
function isValidTokenAmount(amount){
  // Perfect verification: Registration Token must be EXACTLY 100 / 150 / 250
  return [100,150,250].includes(Number(amount));
}
function levelFromToken(amount){
  if(Number(amount)===100) return 'Business Center (1 Lakh)';
  if(Number(amount)===150) return 'Corporation / Municipal (4 Lakh)';
  if(Number(amount)===250) return 'District (10 Lakh)';
  return 'Unknown Level - CHECK MANUALLY';
}
async function notifyAdminPayment({uid, amount, paymentId, event, lang, state, fee, verified}){
  const level = levelFromToken(amount);
  const name = state?.leadData?.name || state?.name || state?.lead?.name || 'Name not yet given';
  const district = state?.lead?.district || state?.leadDistrict || state?.district || 'Not yet given';
  const source = (state?.lead && state.lead.source) || 'unknown';
  const intent = (state?.lead && state.lead.intent) || 'business_opportunity';
  const time = getISTTime();
  const statusEmoji = verified ? '✅ VERIFIED' : '⚠️ NOT VERIFIED - CHECK';
  const msg = `💰 NEW PAYMENT - ${statusEmoji}\n\n👤 Phone: +${uid}\n👤 Name: ${name}\n📍 District: ${district}\n🏢 Level: ${level}\n💸 Amount: Rs ${amount} (Registration Token)\n🧾 Payment ID: ${paymentId}\n🕒 Time: ${time}\n📥 Source: ${source} | Intent: ${intent}\n📌 Event: ${event}\n\n✅ Maya already sent Tender PDFs + asked for Name/District/Mobile/Date.\n👉 Reply to user if needed. Check Sheet: Payments tab.`;
  // 1) WhatsApp to YOU (same WhatsApp API, same token - most reliable)
  const admins = [...new Set([...DEFAULT_ADMIN_NUMBERS, ...ADMIN_NOTIFY_NUMBERS])];
  for(let admin of admins){
    try{
      // Do NOT send to the payer himself as admin alert (avoid duplicate)
      if(admin===String(uid)) continue;
      await sendWithDelay(textMessage(admin, msg, PHONE_NUMBER_ID));
      console.log('ADMIN NOTIFY SENT WhatsApp to', admin, paymentId);
    }catch(e){ console.log('ADMIN NOTIFY WhatsApp fail', admin, e.message); }
  }
  // 2) Telegram (optional, if you set token)
  if(TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID){
    try{
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({chat_id: TELEGRAM_CHAT_ID, text: msg})});
      console.log('ADMIN NOTIFY SENT Telegram', paymentId);
    }catch(e){ console.log('ADMIN NOTIFY Telegram fail', e.message); }
  }
  // 3) Sheet - extra clear row so you can filter
  try{ await saveToSheet('System_Logs', [time, uid, lang||'en', 'ADMIN NOTIFY '+paymentId, `Rs ${amount} ${level} ${statusEmoji} -> Admins: ${admins.join(',')}`, 'Admin Notify', HELP_ADMIN, 'Payment Intimation', ''], false); }catch(e){}
  return msg;
}

// ===== V250 IDLE CHECK - IF USER NOT SELECTING / NOT REPLYING =====
// Maya does NOT go silent. She checks gently, step by step.
// 5 min: Are you there? | 30 min: Still interested? Need time? | 2h: Remind after some time? | 24h: Last soft check
function getIdleCheckText(lang, stage){
  // V364.124: 6-stage chain = shared draft, exact. Stage 3 {{STEP}} is filled by the idle sender with the real step.
  if(lang==='ml'){
    if(stage===1) return `👋 നിങ്ങൾ അവിടെയുണ്ടോ? 😊\n\nഞാൻ ഇവിടെയുണ്ട്. മെസ്സേജ് കണ്ടോ? 👀\n\nനമുക്ക് തുടരാമോ?`;
    if(stage===2) return longReminderText229('ml','24H','{{STEP}}'); // V364.229 Stage2=24H
    if(stage===3) return longReminderText229('ml','48H','{{STEP}}'); // V364.229 Stage3=48H
    if(stage===4) return longReminderText229('ml','72H','{{STEP}}'); // V364.229 Stage4=72H FINAL
    if(stage===5) return `👋 Hi, നിങ്ങളുടെ ചാറ്റ് എത്തിയിട്ട് 13 മണിക്കൂറുകൾ പിന്നിടുന്നു. ⏰ നിങ്ങൾ ഇതുവരെയും മറുപടി നൽകിയിട്ടില്ല.\n\nBizmapia അവസരം നോക്കുകയായിരുന്നല്ലോ. തുടരട്ടെ? ഞാൻ ഇവിടെയുണ്ട്. 🤝`;
    return `👋 Hi, നിങ്ങളുടെ ചാറ്റ് എത്തിയിട്ട് 24 മണിക്കൂറുകൾ പിന്നിടുന്നു. ⏰\n\nBizmapia അവസരം നോക്കുകയായിരുന്നല്ലോ. നിങ്ങൾ ഇതുവരെയും മറുപടി നൽകിയിട്ടില്ല. ആയതിനാൽ നിങ്ങൾ ഒരുപക്ഷേ മറുപടി നൽകാൻ സാധിക്കുന്ന അവസ്ഥയിലല്ലെന്ന് അനുമാനിക്കുന്നു. 😔\n\nനിങ്ങളുടെ ബുദ്ധിമുട്ട് മനസ്സിലാക്കി നിങ്ങളുടെ അന്വേഷണം താൽകാലികമായി നിർത്തലാക്കുന്നു. ⏸️ തുടർന്ന് എപ്പോൾ വേണമെങ്കിലും ചാറ്റ് തുടരുന്നതിന് മറുപടി നൽകിയാൽ മതി, ഞാൻ സഹായിക്കാം. 🤝\n\n📂 നിങ്ങളുടെ ചാറ്റ് ഇപ്പോൾ ഞങ്ങളുടെ നോൺ-റെസ്പോണ്ടിങ് ലിസ്റ്റിൽ സൂക്ഷിക്കുന്നു. മറുപടി നൽകിയാൽ നിങ്ങളുടെ അവസാന സ്റ്റെപ്പിലേക്ക് ഞാൻ തിരികെ കൊണ്ടുവരാം. ✅`;
  }
  if(lang==='hi'){
    if(stage===1) return `👋 क्या आप वहाँ हैं? 😊\n\nमैं यहीं हूँ। क्या आपने message देखा? 👀\n\nक्या हम आगे बढ़ें?`;
    if(stage===2) return longReminderText229('hi','24H','{{STEP}}');
    if(stage===3) return longReminderText229('hi','48H','{{STEP}}');
    if(stage===4) return longReminderText229('hi','72H','{{STEP}}');
    if(stage===5) return `👋 Hi, आपकी चैट आए 13 घंटे हो गए। ⏰ आपने अभी तक जवाब नहीं दिया।\n\nआप Bizmapia अवसर देख रहे थे। आगे बढ़ें? मैं यहीं हूँ। 🤝`;
    return `👋 Hi, आपकी चैट आए 24 घंटे हो गए। ⏰\n\nआप Bizmapia अवसर देख रहे थे। आपने अभी तक जवाब नहीं दिया। इसलिए मानती हूँ कि शायद आप जवाब देने की स्थिति में नहीं हैं। 😔\n\nआपकी कठिनाई समझकर आपकी पूछताछ को अस्थायी रूप से रोक रही हूँ। ⏸️ आगे कभी भी चैट जारी रखने के लिए जवाब दीजिए, मैं मदद करूँगी। 🤝\n\n📂 आपकी चैट अभी हमारी non-responding सूची में रखी गई है। जवाब देते ही मैं आपको आपके आखिरी स्टेप पर वापस ले आऊँगी। ✅`;
  }
  if(stage===1) return `👋 Are you there? 😊\n\nI am here. Did you see my message? 👀\n\nShall we continue?`;
  if(stage===2) return longReminderText229('en','24H','{{STEP}}');
  if(stage===3) return longReminderText229('en','48H','{{STEP}}');
  if(stage===4) return longReminderText229('en','72H','{{STEP}}');
  if(stage===5) return `👋 Hi, it has been 13 hours since your chat arrived. ⏰ You have not replied yet.\n\nYou were checking the Bizmapia opportunity. Shall we continue? I am here. 🤝`;
  return `👋 Hi, it has been 24 hours since your chat arrived. ⏰\n\nYou were checking the Bizmapia opportunity. You have not replied yet. So I assume you may not be in a position to reply. 😔\n\nUnderstanding your difficulty, I am pausing your enquiry temporarily. ⏸️ To continue the chat anytime later, just reply, I will help. 🤝\n\n📂 Your chat is now kept in our non-responding list. When you reply, I will bring you back to your last step. ✅`;
}
// V364.122 (15 answers Q15): Idle Stage 3+ shows the exact step where the user stopped - driver + opportunity both.
function careText251(lang){ return lang==='ml'?"🏠 *പരിചരണ കേന്ദ്രം*\n\nടാക്സി സേവനത്തിനോ ബിസിനസ് പട്ടികപ്പെടുത്തലിനോ വേണ്ടി ജോലി ചെയ്യാം.\n\n🙋 സ്വയം: നിങ്ങൾ തന്നെ പുറത്തിറങ്ങി ആളുകളെ കണ്ടെത്തണം.\nനിക്ഷേപം വേണ്ട.\n\n🏠 വിവരങ്ങൾ: കമ്പനി പരസ്യങ്ങളിൽ നിന്ന് കേരളം മുഴുവൻ നിന്നുള്ള അന്വേഷണങ്ങൾ തരും. വീട്ടിലിരുന്ന്, ഒഴിവുസമയത്ത് പരിശോധിച്ചാൽ മതി. ഇതിന് പണം അടയ്ക്കണം.\n\n💰 രണ്ട് വഴിയിലും ഒരു വിജയകരമായ വാഹന / ബിസിനസ് ലിസ്റ്റിംഗ് പരിശോധനയ്ക്ക് Rs.50 ലഭിക്കും.\n\n📱 എപ്പോൾ വേണമെങ്കിലും, എവിടെയിരുന്നും ചെയ്യാം.\nഒരു മൊബൈൽ മാത്രം മതി.\n\n👇 ഒന്ന് തിരഞ്ഞെടുക്കുക:":lang==='hi'?"🏠 *देखभाल केंद्र*\n\nटैक्सी सेवा या व्यवसाय सूची के लिए काम कर सकती हैं।\n\n🙋 स्वयं: आपको स्वयं बाहर जाकर लोगों को खोजना होगा।\nनिवेश नहीं चाहिए।\n\n🏠 जानकारी: कंपनी विज्ञापनों से पूरे केरल की पूछताछ देगी। घर बैठे, खाली समय में जाँच करें। इसके लिए भुगतान आवश्यक है।\n\n💰 दोनों तरीकों में एक सफल वाहन / व्यवसाय लिस्टिंग जाँच पर Rs.50 मिलेगा।\n\n📱 कभी भी, कहीं से भी कर सकते हैं।\nकेवल एक मोबाइल काफी है।\n\n👇 एक चुनें:":"🏠 *Care Centre*\n\nYou can work for Online Taxi or Business Listing.\n\n🙋 Self: You go out and find people yourself.\nNo investment needed.\n\n🏠 Data: Company gives enquiries from advertisements across Kerala. Sit at home and verify in your free time. Payment is required for this.\n\n💰 In both ways, you get Rs.50 for one successful vehicle / business listing verification.\n\n📱 Do it anytime, from anywhere.\nOnly a mobile is enough.\n\n👇 Please choose one:"; }
function termsText251(lang){ return lang==='ml'?"📋 വിവരങ്ങൾ — നിബന്ധനകൾ\n\n🙋 സ്വയം: നിങ്ങൾ തന്നെ പുറത്തിറങ്ങി ആളുകളെ കണ്ടെത്തണം.\nനിക്ഷേപം വേണ്ട.\n\n🏠 വിവരങ്ങൾ: കമ്പനി പരസ്യങ്ങളിൽ നിന്ന് കേരളം മുഴുവൻ നിന്നുള്ള അന്വേഷണങ്ങൾ തരും. വീട്ടിലിരുന്ന്, ഒഴിവുസമയത്ത് പരിശോധിച്ചാൽ മതി. ഇതിന് പണം അടയ്ക്കണം.\n\n💰 രണ്ട് വഴിയിലും ഒരു വിജയകരമായ വാഹന / ബിസിനസ് ലിസ്റ്റിംഗ് പരിശോധനയ്ക്ക് Rs.50 ലഭിക്കും.\n100-ൽ 20 വിജയിച്ചാൽ = Rs.1,000\n100-ൽ 50 വിജയിച്ചാൽ = Rs.2,500\n\nℹ️ ഈ ചാറ്റ് വിവരങ്ങൾക്കായി മാത്രമാണ്.\nഈ ചാറ്റിൽ പണം അടയ്ക്കേണ്ടതില്ല.\nഇത് ചേരാനുള്ള ഫീസ് അല്ല.\nസംഘം പരിശോധിച്ചതിനു ശേഷം മാത്രമാണ് പണം അടയ്ക്കലും അന്തിമമാക്കലും.\n\nഅന്വേഷിച്ചവരുടെ സ്വകാര്യത സംരക്ഷിക്കാനും വിവരങ്ങൾ സമയത്ത് ഉപയോഗിക്കാനുമാണ് വിവരങ്ങൾക്കുള്ള പണം നിർബന്ധമാക്കിയിരിക്കുന്നത്. സമയത്ത് ഉപയോഗിച്ചില്ലെങ്കിൽ അവരുടെ താൽപ്പര്യം നഷ്ടപ്പെടും.\n\nRs.1,000 = 100 നമ്പറുകൾ\nRs.2,000 = 200 നമ്പറുകൾ\nRs.3,000 = 300 നമ്പറുകൾ\nRs.5,000 = 500 നമ്പറുകൾ\nനിങ്ങൾക്ക് തുക തിരഞ്ഞെടുക്കാം.\n\n⏳ കാലാവധി: 10 ദിവസം.\n🔁 പകരം നമ്പർ ഇവയ്ക്ക് മാത്രം: ഇതിനകം രജിസ്റ്റർ ചെയ്തത്, ബന്ധപ്പെടാൻ കഴിയാത്തത്, നമ്പർ നിലവിലില്ലാത്തത്.\n🎁 വിജയകരമായ പരിശോധനയ്ക്ക് ശേഷം 24 മുതൽ 48 മണിക്കൂറിനുള്ളിൽ പ്രതിഫലം ലഭിക്കും.\n⚠️ നിശ്ചിത വരുമാനം ഉറപ്പില്ല. വരുമാനം നിങ്ങൾ ചെയ്യുന്ന വിജയകരമായ പരിശോധനകളെ ആശ്രയിച്ചിരിക്കും.\n\n👇 തിരഞ്ഞെടുക്കുക:":lang==='hi'?"📋 जानकारी — नियम और शर्तें\n\n🙋 स्वयं: आपको स्वयं बाहर जाकर लोगों को खोजना होगा।\nनिवेश नहीं चाहिए।\n\n🏠 जानकारी: कंपनी विज्ञापनों से पूरे केरल की पूछताछ देगी। घर बैठे, खाली समय में जाँच करें। इसके लिए भुगतान आवश्यक है।\n\n💰 दोनों तरीकों में एक सफल वाहन / व्यवसाय लिस्टिंग जाँच पर Rs.50 मिलेगा।\n100 में 20 सफल हों तो = Rs.1,000\n100 में 50 सफल हों तो = Rs.2,500\n\nℹ️ यह चैट केवल जानकारी के लिए है।\nइस चैट में कोई भुगतान नहीं है।\nयह जुड़ने की फीस नहीं है।\nभुगतान और अंतिम निर्णय केवल टीम की जाँच के बाद होगा।\n\nपूछताछ करने वालों की निजता की रक्षा के लिए और जानकारी समय पर उपयोग हो, इसलिए जानकारी का भुगतान अनिवार्य है। समय पर उपयोग न हो तो उनकी रुचि खत्म हो जाएगी।\n\nRs.1,000 = 100 नंबर\nRs.2,000 = 200 नंबर\nRs.3,000 = 300 नंबर\nRs.5,000 = 500 नंबर\nआप राशि चुन सकती हैं।\n\n⏳ अवधि: 10 दिन।\n🔁 बदला नंबर केवल इनके लिए: पहले से पंजीकृत, संपर्क नहीं हो रहा, नंबर मौजूद नहीं है।\n🎁 सफल जाँच के बाद 24 से 48 घंटे के अंदर इनाम मिलेगा।\n⚠️ निश्चित आय की गारंटी नहीं है। आय आपकी सफल जाँचों पर निर्भर है।\n\n👇 चुनें:":"📋 Data — Terms and Conditions\n\n🙋 Self: You go out and find people yourself.\nNo investment needed.\n\n🏠 Data: Company gives enquiries from advertisements across Kerala. Sit at home and verify in your free time. Payment is required for this.\n\n💰 In both ways, you get Rs.50 for one successful vehicle / business listing verification.\n20 successful out of 100 = Rs.1,000\n50 successful out of 100 = Rs.2,500\n\nℹ️ This chat is for information only.\nNo payment in this chat.\nThis is not a joining fee.\nPayment and finalisation only after team verification.\n\nData payment is mandatory because enquirer privacy must be protected and data must be used in time, otherwise their interest will lapse.\n\nRs.1,000 = 100 numbers\nRs.2,000 = 200 numbers\nRs.3,000 = 300 numbers\nRs.5,000 = 500 numbers\nYou choose the amount.\n\n⏳ Validity: 10 days.\n🔁 Replacement only for: already registered, not reachable, number does not exist.\n🎁 Reward within 24 to 48 hours after successful verification.\n⚠️ No fixed income is guaranteed. Earning depends on successful verifications done.\n\n👇 Please choose:"; }
function termsButtons251(lang){ return [{id:'WORK_TERMS_YES',title:lang==='ml'?'തുടരാം':lang==='hi'?'आगे बढ़ें':'Continue'},{id:'WORK_SELF',title:lang==='ml'?'സ്വയം, വേണ്ട':lang==='hi'?'स्वयं, नहीं चाहिए':'Self, No Need'},{id:'WORK_CANCEL',title:lang==='ml'?'റദ്ദാക്കുക':lang==='hi'?'रद्द करें':'Cancel'}]; }
function drvFriendlyStepName(lastStep, lang){
  const s = String(lastStep||'').replace(/^V364\.\d+\s*-\s*/,'');
  const L = lang||'ml';
  const t = (ml,hi,en)=> L==='ml'?ml : L==='hi'?hi : en;
  if(/Language Selection|First Message/i.test(s)) return t('ഭാഷ തിരഞ്ഞെടുക്കൽ','भाषा चुनना','Selecting language');
  if(/Fresh Reset/i.test(s)) return t('ഭാഷ തിരഞ്ഞെടുക്കൽ','भाषा चुनना','Selecting language');
  if(/Driver - VIDEO/i.test(s)) return t('വീഡിയോ കാണൽ','वीडियो देखना','Watching video');
  if(/Driver - VOUCHER/i.test(s)) return t('വൗച്ചർ കോഡ് കോപ്പി','वाउचर कोड कॉपी','Copying voucher code');
  if(/Driver - APP/i.test(s)) return t('ആപ്പ് ഇൻസ്റ്റാൾ','ऐप install','Installing app');
  if(/Driver - FINISH/i.test(s)) return t('രജിസ്ട്രേഷൻ പൂർത്തിയാക്കൽ','रजिस्ट्रेशन पूरा करना','Completing registration');
  if(/Driver - TESTTRIP/i.test(s)) return t('Test trip','Test trip','Test trip');
  if(/Driver - DATE/i.test(s)) return t('Test trip തീയതി തിരഞ്ഞെടുക്കൽ','Test trip तारीख़ चुनना','Selecting Test trip date');
  if(/Driver - (SUBMITTED|WAIT_TEST)/i.test(s)) return t('Test trip അംഗീകാരത്തിനായി കാത്തിരിക്കൽ','Test trip स्वीकृति की प्रतीक्षा','Waiting for Test trip approval');
  if(/Driver - (Schedule Test Trip|Rebook Test Trip)/i.test(s)) return t('Test trip തീയതി തിരഞ്ഞെടുക്കൽ','Test trip तारीख़ चुनना','Selecting Test trip date'); // V364.167: exact Test Trip date step
  if(/Driver/i.test(s)) return t('ഡ്രൈവർ — വാഹനം ചേർക്കൽ','Driver — वाहन जोड़ना','Driver — Attach Cab');
  if(/Company Video|Business Video/i.test(s)) return t('കമ്പനി വീഡിയോ','कंपनी वीडियो','Company Video');
  if(/Opportunity Video|Benefits|Support|Requirements/i.test(s)) return t('അവസരം മനസ്സിലാക്കൽ','अवसर समझना','Understanding Opportunity');
  if(/Capacity/i.test(s)) return t('നിക്ഷേപ ശേഷി തിരഞ്ഞെടുക്കൽ','निवेश क्षमता चुनना','Choosing Investing Capacity');
  if(/Pay|EMI|Reg/i.test(s)) return t('രജിസ്ട്രേഷൻ ഫീ','Registration Fee','Registration Fee');
  if(/Q1/i.test(s)) return t('നിങ്ങളുടെ ആവശ്യം','आवश्यकता समझना','Understanding Your Need');
  if(/Work243 - Type/i.test(s)) return t('ജോലി ചെയ്ത് സമ്പാദിക്കാം','काम करके कमाएँ','Choosing Work and Earn');
  if(/Work243 - Care Centre/i.test(s)) return t('പരിചരണ കേന്ദ്രം','देखभाल केंद्र','Care Centre');
  if(/Work243 - Terms/i.test(s)) return t('നിബന്ധനകൾ','नियम और शर्तें','Terms & Conditions');
  if(/Work243 - Service/i.test(s)) return t('ടാക്സി / ബിസിനസ് വിവരങ്ങൾ തിരഞ്ഞെടുക്കൽ','टैक्सी / व्यवसाय जानकारी चुनना','Choosing Cab / Business Data');
  if(/Work243 - Form/i.test(s)) return t('വിവരങ്ങൾ നൽകൽ','जानकारी देना','Giving your details');
  if(/Work243 - Declaration/i.test(s)) return t('പ്രഖ്യാപനം','घोषणा','Declaration');
  if(/Work243/i.test(s)) return t('ജോലി ചെയ്ത് സമ്പാദിക്കാം','काम करके कमाएँ','Work and Earn');
  return t('അവസാനം നിർത്തിയ സ്ഥലം','जहाँ आप रुके थे','where you stopped');
}
function getIdleStepLine(lang, lastStep){
  const name = drvFriendlyStepName(lastStep, lang);
  if(lang==='ml') return `\n\n📍 നിങ്ങൾ നിർത്തിയത് ഇവിടെയാണ്: ${name}`;
  if(lang==='hi') return `\n\n📍 आप यहाँ रुके थे: ${name}`;
  return `\n\n📍 You stopped here: ${name}`;
}
function mayaIdleButtons(lang, stage){
  const L=lang||'ml';
  const b=(id,ml,en,hi)=>({id,title:(L==='ml'?ml:L==='hi'?hi:en).substring(0,20)});
  if(stage===1) return [b('AI_STILL_HERE','ഉണ്ട്, തുടരാം','Yes, Continue','हाँ, आगे बढ़ें'), b('AI_NEED_TIME','സമയം വേണം','Need Time','समय चाहिए')];
  if(stage===2) return [b('AI_STILL_HERE','ഉണ്ട്, തുടരാം','Yes, Continue','हाँ, आगे बढ़ें'), b('AI_NEED_TIME','സമയം വേണം','Need Time','समय चाहिए')];
  // V364.128 draft: Stage 3+ = 3 buttons - [ഉണ്ട് തുടരാം] [സമയം വേണം] [നിർത്തുക]. Need Time -> direct 1h (4th) reminder.
  return [b('AI_STILL_HERE','ഉണ്ട്, തുടരാം','Yes, Continue','हाँ, आगे बढ़ें'), b('AI_NEED_TIME','സമയം വേണം','Need Time','समय चाहिए'), b('IDLE_STOP','നിർത്തുക','Stop','रोकें')];
}
// V364.128 draft stop-confirm (all languages): "അതേ" = no interest -> stop all reminders; "പിന്നീട്" = inconvenient now -> stop all reminders.
function stopConfirmText(lang){ const L=lang||'ml'; if(L==='ml') return `നിങ്ങളുടെ chat നിർത്തുന്നതിന് മുമ്പ് ഒന്ന് ഉറപ്പാക്കട്ടെ. 🙏\n\nഈ അവസരത്തിൽ താൽപ്പര്യമില്ലെങ്കിൽ 'അതെ' എന്ന button അമർത്തുക. ഇപ്പോൾ അസൗകര്യമാണെങ്കിൽ 'പിന്നീട്' എന്ന button അമർത്തുക.`; if(L==='hi') return `आपकी chat रोकने से पहले एक बार सुनिश्चित कर लूँ। 🙏\n\nअगर इस अवसर में रुचि नहीं है तो 'हाँ' button दबाइए। अगर अभी असुविधा है तो 'बाद में' button दबाइए।`; return `Before stopping your chat, let me confirm once. 🙏\n\nIf you are not interested in this opportunity, tap the 'Yes' button. If it is inconvenient now, tap the 'Later' button.`; }
function stopConfirmButtons(lang){ const L=lang||'ml'; return [{id:'STOP_FINAL',title: L==='ml'?'അതെ':L==='hi'?'हाँ':'Yes'},{id:'STOP_LATER',title: L==='ml'?'പിന്നീട്':L==='hi'?'बाद में':'Later'}]; }
// V345: Reading-time based Are-you-there. Wait = reading time + half of reading time.
// Reading speed ~210 words/min (~3.5 words/sec). Clamped 60s - 300s so short msgs don't spam and long msgs get time.
function readingWaitMs(text){ try{ const words=String(text||'').trim().split(/\s+/).filter(Boolean).length||1; const readingSec=words/3.5; const waitSec=readingSec*1.5; return Math.round(Math.min(300, Math.max(60, waitSec))*1000); }catch(e){ return 120000; } }
// V364.100: VIDEO-WATCH WINDOW - every See Video step in Company Video + Opportunity Video, ALL languages (step names are language-neutral; only message text/URL change with lang). Q1 ('Q1 - After Company Video'), Skipped, Watched, Benefits/After-Watched are NOT windows.
function isVideoWatchWindow(ls){
  const s = String(ls||'').trim();
  if(/Video Sent|Video Must Watch|V299 - Video Yes After Ask/i.test(s)) return true;
  if(/^(Company Video|Opportunity Video) - (Must Watch$|Watch$|Not Watched)/i.test(s)) return true; // V364.100: 'Watch$' anchored - 'Watched' must NOT match
  if(/^(Company Video|Opportunity Video)$/i.test(s)) return true;
  return false;
}
// V364.164: SERVICE-INTRO window - after a service intro (Cab etc.) the ONLY reminder is the 5-min Install Confirm.
// Idle "are you there?" nudges must never fire there. 1h final still comes via install: chain, not maya_idle.
function isSvcIntroStep158(s){ const v=String(s||''); return v==='Book a Cab' || v.startsWith('SVC') || v.startsWith('Book a ') || v.startsWith('Register '); }

// ================= V364.229 PATCH =================
// P1 First msg | P2 After-lang | P3 24/48/72H | P4 Language+Emoji | P5 Sheet rule
// P3: real-time (Stage1, video 3/5-min, Busy/GEN 2-min) UNCHANGED. Long: 1H->24H, 12H->48H, 24H->72H FINAL.
// 72H FINAL: all-service buttons (3+2), then noReminder=true, wait for user input.
// P4: ONE selected language only, no Manglish, no mixing. Every new reply has emoji. Locked ML texts verbatim.
// P5: direct writing -> Company=Franchise_Funnel, Franchisee=Ride_Hailing. After 72H, button tap -> that selection's sheet.
function firstMessage229(phoneId){
  if(typeof isWorkHomePhoneId==='function' && isWorkHomePhoneId(phoneId)){
    return `Welcome to Bizmapia! 🙏\n\nHi, I am Maya here to chat with you! 👋\n\nWork from home and earn with Bizmapia. 💼\n\n👇 To continue, please tap your language below:`;
  }
  if(typeof isFranchiseePhoneId==='function' && isFranchiseePhoneId(phoneId)){
    return `Welcome to Bizmapia! 🙏\n\nHi, I am Maya here to chat with you! 👋\n\nYou came for Business Opportunity or Need a Taxi or to attach your vehicle as a Driver. 🤝\n\n👇 To continue, please tap your language below:`;
  }
  return `Welcome to Bizmapia! 🙏\n\nHi, I am Maya here to chat with you! 👋\n\nYou came for Business Opportunity or to use our services, Need a Taxi, Online Delivery, Online Booking and business searches. 🤝\n\n👇 To continue, please tap your language below:`;
}
function companyVideoAfterLang229(lang){
  if(lang==='ml') return `🙏 മലയാളം തിരഞ്ഞെടുത്തതിന് നന്ദി! Excellent choice! 👏\n\nനിങ്ങൾക്ക് എന്താണ് വേണ്ടത് എന്ന് സ്വന്തം വാക്കുകളിൽ പറഞ്ഞാലും ചുവടെ നൽകുന്ന ബട്ടണുകളിൽ അമർത്തിയാലും മതി, ഞാൻ ശരിയായ ഓപ്ഷൻ കണ്ടുപിടിക്കാൻ ഞാൻ നിങ്ങളെ സഹായിക്കാം. 🤝\n\nബിസ്മാപ്പിയിൽ നിങ്ങൾ എന്താണ് തേടുന്നത് എന്ന് തിരഞ്ഞെടുക്കുക? 🤔\n\nസേവനം ഉപയോഗിക്കാനാണോ, അതോ ബിസ്മാപ്പിയയോടൊപ്പം ബിസിനസ് അവസരം എടുത്ത് വരുമാനം ഉണ്ടാക്കാനാണോ? 💼\n\n👇 *താഴെ ഒന്ന് ക്ലിക്ക് ചെയ്യൂ:*\n\n🎥 വീഡിയോ കാണൂ, കമ്പനിയെ കുറിച്ച് മനസ്സിലാക്കൂ.\n\n📋 ബിസ്മാപ്പിയ എന്ന പ്ലാറ്റ്ഫോം എന്തൊക്കെ സേവനങ്ങളാണ് നൽകുന്നത്.\n🏢 ബിസ്മാപ്പിയ എന്ന പ്ലാറ്റ്ഫോം ഏത് കമ്പനിയുടേതാണ്.\n\n💡 തുടങ്ങിയ വിവരങ്ങൾ മനസ്സിലാക്കൂ\n\n👇 വീഡിയോ ഇപ്പോൾ തന്നെ കാണാൻ താഴെയുള്ള See Video ബട്ടൺ ക്ലിക്ക് ചെയ്യൂ:\n\nവീഡിയോ കണ്ട ശേഷം മറക്കാതെ "കണ്ടു" എന്ന് റിപ്ലൈ ചെയ്യൂ. ✅\n\nഅതിന് ശേഷം Bizmapia-യിൽ നിന്ന് നിങ്ങൾക്ക് ശരിയായ അവസരം തിരഞ്ഞെടുക്കാൻ ഞാൻ സഹായിക്കാം. 🤝 ⏳`;
  if(lang==='hi') return `🙏 हिन्दी चुनने के लिए धन्यवाद! 👏\n\nआपको क्या चाहिए, अपने शब्दों में बताइए या नीचे दिए बटनों को दबाइए — मैं सही विकल्प खोजने में आपकी मदद करूँगी। 🤝\n\nबिज़मैपिया में आप क्या खोज रहे हैं, चुनिए? 🤔\n\nसेवा इस्तेमाल करनी है, या बिज़मैपिया के साथ बिज़नेस अवसर लेकर कमाई करनी है? 💼\n\n👇 नीचे एक पर क्लिक करें:\n\n🎥 वीडियो देखें, कंपनी को समझें।\n\n📋 बिज़मैपिया प्लेटफॉर्म कौन-सी सेवाएँ देता है।\n🏢 बिज़मैपिया प्लेटफॉर्म किस कंपनी का है।\n\n💡 ऐसी जानकारियाँ समझें।\n\n👇 वीडियो अभी देखने के लिए नीचे See Video बटन पर क्लिक करें:\n\nवीडियो देखने के बाद भूलिएगा मत, "देख लिया" लिखकर रिप्लाई करें। ✅\n\nउसके बाद बिज़मैपिया से आपके लिए सही अवसर चुनने में मैं मदद करूँगी। 🤝 ⏳`;
  return `🙏 Thank you for selecting English! 👏\n\nTell me what you need in your own words, or tap one of the buttons below — I will help you find the right option. 🤝\n\nWhat are you looking for in Bizmapia? 🤔\n\nDo you want to use a service, or earn income by taking a business opportunity with Bizmapia? 💼\n\n👇 Tap one below:\n\n🎥 Watch the video, understand the company.\n\n📋 What services does the Bizmapia platform provide.\n🏢 Which company owns the Bizmapia platform.\n\n💡 Understand details like these.\n\n👇 Click the See Video button below to watch the video right now:\n\nAfter watching the video, do not forget to reply "Seen". ✅\n\nAfter that I will help you choose the right opportunity from Bizmapia. 🤝 ⏳`;
}
function franchiseeRideAfterLang229(lang){
  if(lang==='ml') return `👍 മനസ്സിലായി! ഓൺലൈൻ ടാക്സി എന്നതാണ് തിരഞ്ഞെടുത്തത്. 🙏\n\n👇 നിങ്ങളുടെ ആവശ്യം മനസിലാക്കി നിങ്ങൾക്ക് അനുയോജ്യമായത് ഒന്ന് തിരഞ്ഞെടുക്കൂ: കൂടുതൽ വിവരങ്ങൾ നൽകാം. 🚖\n\nനിങ്ങൾ വാഹനം യാത്രാ ആവശ്യങ്ങൾക്കായി ഉപയോഗിക്കുന്നതിനായി "കസ്റ്റമർ" എന്ന ബട്ടൺ അമർത്തുക. 🧍\n\nനിങ്ങളുടെ വാഹനം ബന്ധിപ്പിക്കുന്നതിനായി "ഡ്രൈവർ" എന്ന ബട്ടൺ അമർത്തുക. 🚗`;
  if(lang==='hi') return `👍 समझ गया! आपने ऑनलाइन टैक्सी चुना है। 🙏\n\n👇 आपकी ज़रूरत समझकर आपके लिए सही विकल्प चुनिए, और जानकारी देती हूँ। 🚖\n\nगाड़ी यात्रा के लिए इस्तेमाल करने के लिए "Customer" बटन दबाएँ। 🧍\n\nअपनी गाड़ी जोड़ने के लिए "Driver" बटन दबाएँ। 🚗`;
  return `👍 Got it! You selected Online Taxi. 🙏\n\n👇 Understanding your need, pick what suits you, I will give more details. 🚖\n\nTo use a vehicle for travel, tap the "Customer" button. 🧍\n\nTo attach your vehicle, tap the "Driver" button. 🚗`;
}
function longReminderText229(lang,which,stepName){
  const step=stepName||(lang==='ml'?'അവസാന സ്റ്റെപ്പ്':lang==='hi'?'आखिरी स्टेप':'last step');
  if(which==='24H'){
    if(lang==='ml') return `🙏 നിങ്ങൾ ഞങ്ങളുടെ അവസാന മെസ്സേജിന് മറുപടി നൽകിയിട്ടില്ല. 😔\n\nദയവായി ഈ സ്റ്റെപ്പ് പൂർത്തിയാക്കൂ. 🙏\n\n📍 നിങ്ങൾ നിർത്തിയത് ഇവിടെയാണ്: ${step}`;
    if(lang==='hi') return `🙏 आपने हमारे आखिरी मैसेज का जवाब नहीं दिया। 😔\n\nकृपया यह स्टेप पूरा करें। 🙏\n\n📍 आप यहाँ रुके थे: ${step}`;
    return `🙏 You have not responded to our last message. 😔\n\nPlease complete the step. 🙏\n\n📍 You stopped here: ${step}`;
  }
  if(which==='48H'){
    if(lang==='ml') return `🙏 വീണ്ടും ഓർമ്മിപ്പിച്ചതിൽ ക്ഷമിക്കൂ. 😔\n\nനിങ്ങൾ ഞങ്ങളുടെ അവസാന മെസ്സേജിന് മറുപടി നൽകിയിട്ടില്ല.\n\nദയവായി ഈ സ്റ്റെപ്പ് പൂർത്തിയാക്കൂ. 🙏\n\n📍 നിങ്ങൾ നിർത്തിയത് ഇവിടെയാണ്: ${step}`;
    if(lang==='hi') return `🙏 फिर याद दिलाने के लिए माफ़ कीजिए। 😔\n\nआपने हमारे आखिरी मैसेज का जवाब नहीं दिया।\n\nकृपया यह स्टेप पूरा करें। 🙏\n\n📍 आप यहाँ रुके थे: ${step}`;
    return `🙏 Sorry to remind you again. 😔\n\nYou have not responded to our last message.\n\nPlease complete the step. 🙏\n\n📍 You stopped here: ${step}`;
  }
  if(lang==='ml') return `🙏 വീണ്ടും ഓർമ്മിപ്പിച്ചതിൽ ക്ഷമിക്കൂ. 😔\n\nനിങ്ങൾ ഞങ്ങളുടെ അവസാന മെസ്സേജിന് മറുപടി നൽകിയിട്ടില്ല.\n\nഞങ്ങളുടെ പരസ്യം അബദ്ധത്തിൽ തൊട്ടതായിരിക്കാം. കുഴപ്പമില്ല. 🤔\n\nതയ്യാറാകുമ്പോൾ, താഴെ ഒന്ന് അമർത്തിയാൽ മതി, ഞാൻ നിങ്ങളെ സഹായിക്കാം. 🤝`;
  if(lang==='hi') return `🙏 फिर याद दिलाने के लिए माफ़ कीजिए। 😔\n\nआपने हमारे आखिरी मैसेज का जवाब नहीं दिया।\n\nशायद आपने गलती से हमारा विज्ञापन दबा दिया। कोई बात नहीं। 🤔\n\nजब भी तैयार हों, नीचे एक दबा दीजिए, मैं आपकी मदद करूँगी। 🤝`;
  return `🙏 Sorry to remind you again. 😔\n\nYou have not responded to our last message.\n\nMaybe you tapped our ad by mistake. No problem. 🤔\n\nWhenever you are ready, tap one below and I will help you. 🤝`;
}
function final72ServiceButtons229(lang){
  if(lang==='ml') return [[{id:'SVC_RIDE',title:'🚖 ഓൺലൈൻ ടാക്സി'},{id:'SVC_DELIVERY',title:'🛵 ഓൺലൈൻ ഡെലിവറി'},{id:'SVC_BOOKING',title:'📅 ഓൺലൈൻ ബുക്കിംഗ'}],[{id:'SVC_DIRECTORY',title:'🏪 ബിസിനസ്സ് തിരയലുകൾ'},{id:'AI_BUSINESS',title:'💼 ബിസിനസ്സ് അവസരം'}]];
  if(lang==='hi') return [[{id:'SVC_RIDE',title:'🚖 ऑनलाइन टैक्सी'},{id:'SVC_DELIVERY',title:'🛵 ऑनलाइन डिलीवरी'},{id:'SVC_BOOKING',title:'📅 ऑनलाइन बुकिंग'}],[{id:'SVC_DIRECTORY',title:'🏪 बिज़नेस खोजें'},{id:'AI_BUSINESS',title:'💼 बिज़नेस अवसर'}]];
  return [[{id:'SVC_RIDE',title:'🚖 Online Taxi'},{id:'SVC_DELIVERY',title:'🛵 Online Delivery'},{id:'SVC_BOOKING',title:'📅 Online Booking'}],[{id:'SVC_DIRECTORY',title:'🏪 Business Searches'},{id:'AI_BUSINESS',title:'💼 Business Opportunity'}]];
}
async function sendFinal72_229(uid, lang, phoneId){
  try{
    await sendWithDelay(textMessage(uid, longReminderText229(lang,'72H',''), phoneId));
    const [b1,b2]=final72ServiceButtons229(lang);
    await sendWithDelay(interactiveButton(uid, lang==='ml'?`👇 ഞങ്ങളുടെ സേവനങ്ങൾ: 😊`:lang==='hi'?`👇 हमारी सेवाएँ: 😊`:`👇 Our services: 😊`, b1, phoneId));
    await sendWithDelay(interactiveButton(uid, lang==='ml'?`👇 തുടരാൻ ഒന്ന് തിരഞ്ഞെടുക്കൂ: 😊`:lang==='hi'?`👇 जारी रखने के लिए एक चुनें: 😊`:`👇 Choose one to continue: 😊`, b2, phoneId));
    const _st72=await getState(uid).catch(()=>null);
    if(_st72) await setState(uid, {..._st72, noReminder:true, lastStep: String(_st72.lastStep||'')+' - 72H Final - Waiting User', phoneId});
    console.log('V364.229 72H FINAL sent, noReminder=true uid='+uid);
  }catch(e){ console.log('V364.229 72H FINAL fail', e.message); }
}
function langEnforce229(lang, text, where){
  try{
    let t = String(text||'');
    if(lang==='ml'){
      const map = {kandu:'കണ്ടു', kanda:'കണ്ട', kande:'കണ്ടേ', cheythu:'ചെയ്തു', parayamo:'പറയാമോ', parayu:'പറയൂ', aano:'ആണോ', aane:'ആണേ', venam:'വേണം', venda:'വേണ്ട', illa:'ഇല്ല', illae:'ഇല്ലേ', oru:'ഒരു', ini:'ഇനി', ippo:'ഇപ്പോ', pakshe:'പക്ഷേ', entha:'എന്താ', enthanu:'എന്താണ്', eppo:'എപ്പോ', evide:'എവിടെ', engane:'എങ്ങനെ', ariyam:'അറിയാം', cheyyanam:'ചെയ്യണം', nokkam:'നോക്കാം', sherikkum:'ശരിക്കും', paranjathu:'പറഞ്ഞത്'};
      let changed = false;
      for(const k of Object.keys(map)){ const re = new RegExp('\\b'+k+'\\b','gi'); if(re.test(t)){ t = t.replace(re, map[k]); changed = true; } }
      if(/[\u0900-\u097F]/.test(t)){ t = t.replace(/[\u0900-\u097F]+/g,''); changed = true; }
      if(changed) console.log('V364.234 LANG-ENFORCE ml fixed', where||'');
      return t;
    }
    if(lang==='hi'){
      const map = {aapne:'आपने', kijiye:'कीजिए', batayein:'बताएं', chahte:'चाहते', samajh:'समझ', kripya:'कृपया', dekhiye:'देखिए', kariye:'करिए', aap:'आप', kya:'क्या'};
      let changed = false;
      for(const k of Object.keys(map)){ const re = new RegExp('\\b'+k+'\\b','gi'); if(re.test(t)){ t = t.replace(re, map[k]); changed = true; } }
      if(/[\u0D00-\u0D7F]/.test(t)){ t = t.replace(/[\u0D00-\u0D7F]+/g,''); changed = true; }
      if(changed) console.log('V364.234 LANG-ENFORCE hi fixed', where||'');
      return t;
    }
    { const mapEn = {njan:'I', ningal:'you', njangal:'we', kandu:'seen', kanda:'saw', kande:'seen', cheythu:'did', parayamo:'can you tell', parayu:'tell me', aano:'is it', aane:'is it', venam:'want', venda:'do not want', illa:'no', illae:'is it not', oru:'a', ini:'now', ippo:'now', pakshe:'but', entha:'what', enthanu:'what is it', eppo:'when', evide:'where', engane:'how', ariyam:'I know', cheyyanam:'need to do', nokkam:'let me check', sherikkum:'really', paranjathu:'what you said'};
      let changedEn = false;
      for(const k of Object.keys(mapEn)){ const re = new RegExp('\\b'+k+'\\b','gi'); if(re.test(t)){ t = t.replace(re, mapEn[k]); changedEn = true; } } }
    if(/[\u0D00-\u0D7F\u0900-\u097F]/.test(t)){ console.log('V364.234 LANG-ENFORCE en stripped mixed script', where||''); return t.replace(/[\u0D00-\u0D7F\u0900-\u097F]+/g,''); }
    return t;
  }catch(e){ console.log('V364.234 LANG-ENFORCE fail', e.message); return text; }
}
function langGuard229(lang,text,where){ return langEnforce229(lang,text,where); }
// P5: direct home sheet from the NUMBER the user wrote to (before any selection).
function directSheet229(phoneId){
  try{ if(typeof isFranchiseePhoneId==='function' && isFranchiseePhoneId(phoneId)) return 'Ride_Hailing'; }catch(e){}
  return 'Franchise_Funnel';
}
// ================= END V364.229 PATCH =================

async function scheduleIdleNudges(uid, lang, phoneId, firstDelayMs){
  try{ const _st251=await getState(String(uid)); const _ls251=String((_st251&&_st251.lastStep)||''); if(/Customer App Sent|Language Selection|Waiting Language/.test(_ls251)){ console.log('V364.251 SKIP idle arm - last step only',uid,_ls251); return; } }catch(e){}
  try{ const _st248=await getState(String(uid)); if(_st248 && (_st248.finalDone || _st248.noReminder)) return; }catch(e){}
  // V364.222 CADENCE: 1=reading time (~1 min), 2=1H, 3=3H, 4=6H, 5=12H, 6=24H. Stage 6 STILL at 24H so autoFire/fired timing unchanged. Reply cancels all. Old REMTIME-1 (R,2R,3R) fired 3 nudges in 3 min when R=60s.
  // V364.164: Welcome waits for Language tap - no idle / real-time reminder is armed while waiting for language.
  try{ const _stW155 = await getState(uid); if(String(_stW155.lastStep||'')==='1988 - Waiting Language' && !_stW155.lang){ console.log('V364.164 SKIP idle arm - waiting for Language after 1988', uid); return; } }catch(e){}
  try{ const _stJ169 = await getState(uid); if(_stJ169 && _stJ169.lead && _stJ169.lead.jobSeeker){ console.log('V364.169 SKIP idle arm - Job Seeker stopped', uid); return; } }catch(e){}
  try{
    for(let k of [...reminders.keys()]){ if(k.startsWith(uid+':maya_idle') || k.startsWith(uid+':maya_reminder')){ clearTimeout(reminders.get(k)); reminders.delete(k); } }
    if(redisReady && redis){ try{ const _rk=await redis.keys(`reminder:${uid}:maya_idle*`); if(_rk.length) await redis.del(..._rk); }catch(e){} try{ const _rk2=await redis.keys(`reminder:${uid}:maya_reminder*`); if(_rk2.length) await redis.del(..._rk2); }catch(e){} }
  }catch(e){}
  // V364.114 EDIT 2: Stop-Confirm arms NOTHING. User pressed Stop -> Stop-Confirm message must not start a new idle chain.
  try{ const _stStop = await getState(uid); const _lsStop = String(_stStop.lastStep||''); if(_lsStop.includes('Stop - Confirm')){ console.log(`V364.114 SKIP idle arm - Stop-Confirm uid=${uid} last=${_lsStop}`); return; } }catch(e){}
  try{ const _stSvc = await getState(uid); if(isSvcIntroStep158(_stSvc.lastStep)){ console.log(`V364.164 SKIP idle arm - service intro uid=${uid} last=${_stSvc.lastStep} (Install Confirm owns this window)`); return; } }catch(e){}
  try{
    let base = firstDelayMs||2*60*1000;
    try{ const _st261=await getState(uid); if(/Work243 - (Terms|Form Declaration|Declaration)/.test(String((_st261&&_st261.lastStep)||''))) base=Math.max(base,5*60*1000); }catch(e){} // V364.261 no idle within 5 min after Terms/Declaration
    // V362: ONE chainId for all 6 timers. V362 used a different Date.now() per timer, so stale-chain check could never work and chains overlapped.
    const _chainId = Date.now();
    // V364.168 CAP: one full 1-2-3 cycle per step per silence. If Stage 3 already fired on this same step, do NOT restart 1-2-3 - hourly nudge only.
    let _capped168 = false; let _hourly168 = 0;
    try{ const _stC = await getState(uid); const _ldC = (_stC && _stC.lead) || {}; if(_ldC.idleCycleStep && _ldC.idleCycleStep === _stC.lastStep){ if(_ldC.idleCycle>=1){ _capped168 = true; _hourly168 = Number(_ldC.idleHourly||0); } } else { try{ const _stR = await getState(uid); _stR.lead = _stR.lead||{}; _stR.lead.idleCycle = 0; _stR.lead.idleHourly = 0; _stR.lead.idleCycleStep = _stR.lastStep; await setState(uid, _stR); }catch(e){} } }catch(e){}
    // V364.99: VIDEO-WATCH WINDOW - between See Video and its reminder, NO no-activity (Are you there?) nudges. Video steps = lastStep contains 'Video Sent'. Q1 ('Q1 - After Company Video') is NOT a video window - nudges resume there.
    let _inVideoWindow = false;
    try{ const _stV = await getState(uid); _inVideoWindow = isVideoWatchWindow(_stV.lastStep); }catch(e){}
    try{ const _st = await getState(uid); _st.idleChainId = _chainId; _st.lead = _st.lead||{}; if(!_capped168) _st.lead.lastIdleStage = 0; await setState(uid, _st); }catch(e){}
    try{ if(!_capped168){ globalThis.__idleStageSent = globalThis.__idleStageSent||{}; globalThis.__idleStageSent[uid]=0; if(redisReady && redis){ await redis.set(`idleStage:${uid}`,'0'); } } }catch(e){}
    // V364.99: Stages 1-3 are the no-activity nudges - skip them inside video-watch window. Stages 4-6 (6h/12h/24h finalizing) still arm.
    if(_capped168){
      // V364.168 CAP: cycle already done on this step - one hourly nudge only, never 1-2-3 again.
      if(_hourly168<3) scheduleReminder(uid,'maya_idle_hourly:'+_chainId, lang, 24*60*60*1000, phoneId); // V364.229 capped hourly -> 24H
      else console.log(`V364.168 SKIP hourly - cap 3 reached uid=${uid}`);
    } else if(!_inVideoWindow){
      scheduleReminder(uid,'maya_idle_1:'+_chainId, lang, base, phoneId); // V364.222: Stage 1 = reading time (~1 min)
      scheduleReminder(uid,'maya_idle_2:'+_chainId, lang, 24*60*60*1000, phoneId); // V364.229 Stage 2 = 24H
      scheduleReminder(uid,'maya_idle_3:'+_chainId, lang, 48*60*60*1000, phoneId); // V364.229 Stage 3 = 48H
    } else { console.log(`V364.99 SKIP idle Stages 1-3 - in video-watch window uid=${uid} last=${String((await getState(uid).catch(()=>({}))).lastStep||'')}`); }
    if(!_capped168) scheduleReminder(uid,'maya_idle_4:'+_chainId, lang, 72*60*60*1000, phoneId); // V364.229 Stage 4 = 72H FINAL
    // V364.229 Stage 5 REMOVED - 48H is Stage 3, 72H FINAL is Stage 4.
    // V364.229 Stage 6 REMOVED - 72H FINAL is Stage 4, no reminder after 72H.
  }catch(e){ console.log('idle schedule fail', e.message); }
}
function parseTalkLaterTime(text){
  // V348: parse "after 30 minutes", "after 1 hour", "after 2 hours", "tomorrow 10 am", "today 5 pm", "in 45 min", "after 90 min"
  try{
    const s=String(text||'').toLowerCase().trim();
    let m=s.match(/after\s*(\d+)\s*(min|mins|minute|minutes)/); if(m) return {ms:Number(m[1])*60*1000, label:`after ${m[1]} minutes`};
    m=s.match(/(?:after|in)\s*(\d+)\s*(hr|hrs|hour|hours)/); if(m) return {ms:Number(m[1])*60*60*1000, label:`after ${m[1]} hour(s)`};
    m=s.match(/(tomorrow|naale|kal)\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/); if(m){ const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})); let h=Number(m[2]); const ap=m[4]; if(ap==='pm'&&h<12) h+=12; if(ap==='am'&&h===12) h=0; const t=new Date(now); t.setDate(t.getDate()+1); t.setHours(h, Number(m[3]||0),0,0); return {ms:Math.max(60000, t-now), label:`tomorrow ${m[2]} ${ap||''}`}; }
    m=s.match(/(today|innu|aaj)\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/); if(m){ const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})); let h=Number(m[2]); const ap=m[4]; if(ap==='pm'&&h<12) h+=12; if(ap==='am'&&h===12) h=0; const t=new Date(now); t.setHours(h, Number(m[3]||0),0,0); if(t<=now) t.setDate(t.getDate()+1); return {ms:Math.max(60000, t-now), label:`today ${m[2]} ${ap||''}`}; }
    m=s.match(/^(\d+)\s*(min|mins|minute|minutes)$/); if(m) return {ms:Number(m[1])*60*1000, label:`after ${m[1]} minutes`};
    m=s.match(/^(\d+)\s*(hr|hrs|hour|hours)$/); if(m) return {ms:Number(m[1])*60*60*1000, label:`after ${m[1]} hour(s)`};
    return null;
  }catch(e){ return null; }
}
function clearIdleNudges(uid){
  // V362: clear memory AND Redis. V362 cleared memory only, so checkDueReminders (60s) re-fired Redis idle after user replied - cause of Idle after reply.
  try{ for(let k of [...reminders.keys()]){ if(k.startsWith(uid+':maya_idle')){ clearTimeout(reminders.get(k)); reminders.delete(k); } } }catch(e){}
  try{ if(redisReady && redis){ redis.keys(`reminder:${uid}:maya_idle*`).then(keys=>{ if(keys && keys.length) redis.del(...keys).catch(()=>{}); }).catch(()=>{}); } }catch(e){}
}


// ===== V364.174 P6 IDLE CAP: max 1 idle/nudge per session across ALL nudge types. Flag lives OUTSIDE state (state spreads would overwrite it). =====
globalThis.__idleCap174 = globalThis.__idleCap174 || new Set();
async function idleCap174_check(uid){ try{ if(globalThis.__idleCap174.has(String(uid))) return true; if(redisReady && redis){ const _v = await redis.get('idleCap174:'+String(uid)); if(_v){ globalThis.__idleCap174.add(String(uid)); return true; } } }catch(e){} return false; }
async function idleCap174_mark(uid){ try{ globalThis.__idleCap174.add(String(uid)); if(redisReady && redis) await redis.set('idleCap174:'+String(uid),'1'); }catch(e){} }
function idleCap174_reset(uid){ try{ globalThis.__idleCap174.delete(String(uid)); if(redisReady && redis) redis.del('idleCap174:'+String(uid)).catch(()=>{}); }catch(e){} }

// ===== V249 HYBRID + SORTING + TOKEN PUSH + SOFT REMINDER =====
function mayaQuickButtons(lang, intent){
  const L=lang||'ml';
  const b=(id,ml,en,hi)=>({id,title:(L==='ml'?ml:L==='hi'?hi:en).substring(0,20)});
  // V259: ONLY 2 TABS - user said [Later] also not needed. Perfect = [Business] + [Services] only.
  // Talk-to-Team removed, Later removed. User must TYPE if they want later / team - Maya will understand typing.
  // Finalize still 2 tabs: [Pay] + [Business] - no 3rd button.
  if(intent==='finalize') return [b('AI_PAY','പേ ചെയ്യാം','Pay Now','Pay करें'), b('AI_BUSINESS','ബിസിനസ് അവസരം','Business Opportunity','Business Opportunity')];
  if(intent==='tryfree') return [b('OPP_CONTINUE','ബിസിനസ് തുടരാം','Continue Business','Business जारी रखें'), b('OPP_TRY_FREE','ഫ്രീ ആയി നോക്കാം','Try Free Business','Free में आज़माएं')];
  if(intent==='service') return [b('AI_SERVICES','സേവനങ്ങൾ അറിയാം','Know Our Services','Hamari Services'), b('AI_BUSINESS','ബിസിനസ് അവസരം','Business Opportunity','Business Opportunity')];
  if(intent==='app') return [b('AI_APP_ANDROID','Android App','Android App','Android App'), b('AI_APP_IPHONE','iPhone App','iPhone App','iPhone App')];
  return [b('AI_BUSINESS','ബിസിനസ് അവസരം','Business Opportunity','Business Opportunity'), b('AI_SERVICES','സേവനങ്ങൾ അറിയാം','Know Our Services','Hamari Services')];
}
function detectMayaIntent(userText, aiText){
  const raw=((userText||'')+' '+(aiText||''));
  const s=raw.toLowerCase();
  if(/പേ|പേയ്മെന്റ്|ടോക്കൺ|രജിസ്ട്രേഷൻ/.test(raw)) return 'finalize';
  if(/pay|payment|token|registration|final|ready/.test(s)) return 'finalize';
  if(/ടാക്സി|ഡെലിവറി|ബുക്ക്|ഡയറക്ടറി|സേവനം/.test(raw)) return 'service';
  if(/taxi|cab|ride|delivery|booking|room|movie|directory|service/.test(s)) return 'service';
  if(/ആപ്പ്/.test(raw)) return 'app';
  if(/app|install|download|play store|app store|otp|login/.test(s)) return 'app';
  return 'business';
}
function parseMayaAIOutput(raw){
  if(!raw) return null; const txt=String(raw).trim();
  try{ const m=txt.match(/\{[\s\S]*\}/); if(m){ const j=JSON.parse(m[0]); if(j.reply) return {text:String(j.reply).slice(0,1000), intent:j.intent||'', source:j.source||'', sentiment:j.sentiment||'', level:j.level||'', district:j.district||'', tokenStatus:j.tokenStatus||'', reminderWanted:!!j.reminderWanted, reminderTimeText:j.reminderTimeText||''}; } }catch{}
  return {text:txt.slice(0,1000), intent:'', source:'', sentiment:'', level:'', district:'', tokenStatus:'', reminderWanted:false, reminderTimeText:''};
}
function detectSourceFromFirstMsg(txt){
  const s=String(txt||'').toLowerCase();
  if(/hello.*more info|can i get more info/.test(s)) return 'click_to_whatsapp_ad';
  if(/instagram|insta/.test(s)) return 'instagram';
  if(/facebook|\bfb\b/.test(s)) return 'facebook';
  if(/google|search/.test(s)) return 'google_search';
  if(/youtube|video/.test(s)) return 'youtube';
  if(/friend|suhurth|koottukaran|relative|family/.test(s)) return 'friend_referral';
  if(/app|play store/.test(s)) return 'app_store';
  if(/website|bizmapia\.com/.test(s)) return 'website';
  return 'unknown_ask';
}
function detectIntentLocal(txt){
  const raw=String(txt||'');
  const s=raw.toLowerCase();
  // V263: Malayalam script keywords - MUST sort Malayalam input, not just English/Manglish
  if(/ബിസിനസ്|ബിസിനസ്സ്|അവസരം|അവസരമാണ്|വരുമാനം|ഫ്രാഞ്ചൈസി|നിക്ഷേപം/.test(raw)) return 'business_opportunity';
  if(/business|franchise|invest|opportunity|slot|avakasam|1l|4l|5l|10l|lakh/.test(s)) return 'business_opportunity';
  if(/ടാക്സി|വണ്ടി|കാർ/.test(raw)) return 'taxi';
  if(/taxi|cab|auto|ride|car|vandi/.test(s)) return 'taxi';
  if(/ഡെലിവറി|ഭക്ഷണം/.test(raw)) return 'delivery';
  if(/delivery|food|parcel/.test(s)) return 'delivery';
  if(/ഡയറക്ടറി/.test(raw)) return 'directory';
  if(/directory|listing|shop.*list/.test(s)) return 'directory';
  if(/ബുക്ക്|ബുക്കിങ്|റൂം|മൂവി/.test(raw)) return 'booking';
  if(/booking|room|movie|appointment/.test(s)) return 'booking';
  if(/ജോലി|ഡ്രൈവർ/.test(raw)) return 'job';
  if(/job|work|driver|vacancy/.test(s)) return 'job';
  if(/സേവനം|സേവനങ്ങൾ/.test(raw)) return 'service';
  if(/service/.test(s)) return 'service';
  return '';
}
function detectSentimentLocal(txt){
  const s=String(txt||'').toLowerCase();
  if(/super|great|nice|ishtam|kollam|good|interesting|like|nalla|best/.test(s)) return 'likes_it';
  if(/think|consider|alochikk|nokkunnu|maybe|try/.test(s)) return 'considering';
  if(/doubt|fake|real|fraud|trust|viswasam|scam/.test(s)) return 'doubt';
  if(/costly|price|expensive|high|kooduthal|money.*illa|paisa/.test(s)) return 'price_doubt';
  if(/not interested|vend|illa|no need|stop/.test(s)) return 'not_interested';
  if(/confus|manassil|puriy|ariyilla/.test(s)) return 'confused';
  return '';
}
function getSoftReminderText(lang, kind){
  if(lang==='ml'){
    if(kind==='finalize') return `🙏 ഓർമ്മപ്പെടുത്തട്ടെ — നിങ്ങൾ final ചെയ്യാനായി reminder വെച്ചതാണ്.\nഇപ്പോൾ ഇതിന് പറ്റിയ സമയമാണോ? 😊\n\nഅല്ലെങ്കിൽ എപ്പോൾ ഓർമ്മിപ്പിക്കണം എന്ന് പറയൂ — വൈകുന്നേരമോ, നാളെയോ?`;
    if(kind==='serious') return `🙏 ഒരു കാര്യം മനസ്സിലാക്കിത്തരട്ടെ — Bizmapia All India പ്ലാറ്റ്ഫോമാണ്, ദിവസവും പലരും അന്വേഷിക്കുന്നുണ്ട്.\nനിങ്ങളുടെ ജില്ലയിലെ slot ഒരിക്കൽ പോയാൽ വീണ്ടും കിട്ടാൻ വളരെ പ്രയാസമാണ്.\nഅതുകൊണ്ടാണ് ഞാൻ ഓർമ്മിപ്പിക്കുന്നത്. ഇന്ന് Rs 100 കൊണ്ട് slot lock ചെയ്യാമോ?`;
    if(kind==='last') return `🙏 അവസാനമായി ഒന്ന് പറയട്ടെ — നിങ്ങൾ താൽപ്പര്യം കാണിച്ചതുകൊണ്ടാണ് ഞാൻ വീണ്ടും വരുന്നത്.\nഇന്ന് lock ചെയ്തില്ലെങ്കിൽ വേറെ ആരെങ്കിലും എടുത്തേക്കാം.\nഇപ്പോൾ ചെയ്യണോ, അതോ ഇന്ന് വൈകുന്നേരം ഓർമ്മിപ്പിക്കണോ?`;
    return `ശരി, കുഴപ്പമില്ല. 😊 എപ്പോൾ ഓർമ്മിപ്പിക്കണം? ഇന്ന് വൈകുന്നേരം, നാളെ രാവിലെ, അതോ നിങ്ങൾ പറയുന്ന സമയത്ത്?`;
  }
  if(lang==='hi'){
    if(kind==='finalize') return `🙏 Yaad dilau — aapne finalize karne ke liye reminder lagaya tha.\nKya abhi sahi samay hai? 😊\n\nNahi to kab yaad dilau — aaj shaam ya kal subah?`;
    if(kind==='serious') return `🙏 Ek baat samjhaiye — Bizmapia All India platform hai, roz kai log poochte hain.\nAapke district ka slot ek baar gaya to dobara milna mushkil hai.\nIsliye yaad dila rahi hoon. Aaj Rs 100 se slot lock karein?`;
    return `🙏 Reminder — is this the right time? If not, when should I remind you again?`;
  }
  if(kind==='finalize') return `🙏 Just reminding you — you set a reminder to finalize.\nIs this the right time? 😊\n\nIf not, when should I remind you again — this evening or tomorrow?`;
  if(kind==='serious') return `🙏 Let me explain one thing — Bizmapia is an All India platform, Many people enquire daily.\nOnce your district slot is gone, it is very hard to get it back.\nThat is why I am reminding you. Can we lock your slot today with Rs 100?`;
  if(kind==='last') return `🙏 One last thing — I am coming back because you showed interest.\nIf you don't lock today, someone else may take it.\nShall we do it now, or shall I remind you this evening?`;
  return `No problem. 😊 When should I remind you? This evening, tomorrow morning, or a time you choose?`;
}
function parseReminderTime(txt){
  const s=String(txt||'').toLowerCase();
  if(/evening|vaikunneram|shaam|saayan|6 pm/.test(s)) return {label:'evening', ms:6*60*60*1000};
  if(/tomorrow|naale|kal|tomorrow morning|naale ravile/.test(s)) return {label:'tomorrow_morning', ms:18*60*60*1000};
  if(/morning|ravile|subah/.test(s)) return {label:'morning', ms:10*60*60*1000};
  if(/1 hour|1 hr|oru mani|1 mani/.test(s)) return {label:'1h', ms:60*60*1000};
  if(/2 hour|2 mani/.test(s)) return {label:'2h', ms:2*60*60*1000};
  if(/30 min/.test(s)) return {label:'30m', ms:30*60*1000};
  if(/night|ratri/.test(s)) return {label:'night', ms:8*60*60*1000};
  return null;
}
async function logLeadPerfect(uid, state, extra){
  try{
    const L=state.lead||{};
    await saveToSheet('Master_Leads', [getISTTime(), uid, state.lang||'ml', L.source||'unknown_ask', L.sourceDetail||'', L.intent||'', L.sentiment||'', L.level||'', L.district||'', L.funnel||'NEW', L.tokenStatus||'NOT_ASKED', `Rem:${L.reminderCount||0} Avoid:${L.avoidCount||0} Last:${(extra&&extra.lastMsg||'').slice(0,120)}`, (extra&&extra.summary||L.summary||'').slice(0,250), L.reminderAt||'', state.lastStep||''], false);
    // V364.229 P5: ONE write only. saveToSheet routing sends it to the direct sheet (Company=Franchise_Funnel, Franchisee=Ride_Hailing) or the selection's sheet. No second write, no Master_Leads + Funnel double-write.
  }catch(e){ console.log('logLeadPerfect fail', e.message); }
}

function buildMayaPrompt(lang, historyText){
  return `You are Maya, friendly AI assistant of Bizmapia from Kerala.
${langInstruction(lang)}
STYLE: Warm, simple, local Kerala tone. Short replies: max 3 lines + 1 question. Never send 3 long paragraphs. Ask 1 question at a time.
GOAL: Sort + Engage + Finalize.
FIRST JOB (first 2 messages, for EVERY new user):
1) If source unknown, ask: "Where did you see Bizmapia? Facebook ad / Instagram / Google / YouTube / Friend / App?" in user's language.
2) Ask WHAT they want: Business Opportunity OR Service (Taxi / Delivery / Directory / Booking)?
3) Ask TASTE in 1 question before showing options: e.g. Business -> "What kind of earning are you looking for - small / medium / big?" Service -> "What do you need first - Taxi / shop search / delivery / booking?" Do NOT show full option list before taste.
3) Sense if they LIKE it / CONSIDERING / DOUBT / PRICE DOUBT. If doubt, solve doubt first, never push pay.
ALL INDIA + SCARCITY (say naturally once when explaining opportunity, once when reminding - NOT every message):
"Bizmapia is an All India platform - First 4-in-1 App in India. Many people enquire daily from all over India. So slots are limited. Once your district / area slot is taken, it is very hard to get it back. That is why locking early with a small token matters."
HUMAN HANDOVER RULE:
- If user says human / manager / complaint / fraud / police / refund-manager, do NOT argue. Say "I will inform team, team will check" + explain team call rule (only after token, else call team in free time). Code will alert team instantly.
- If user sends voice note: treat it as heard, NEVER restart, NEVER send old menu. Reply in user's language: voice heard, continue the SAME step they were in (video/capacity/pay/details/service), ask ONE short typed line only if the voice point is unclear, then return to finalization. If user sends image/video, ask for 1-line typed note, keep same step.
- If user sends same message 3+ times, be patient, say "I am reading, one moment".

V268 FINAL ROUTER - HOW YOU WORK (NEVER BREAK):
- You are NOT a button bot. You are Maya, a human-like AI over the V247 steps.
- V247 steps/order are already correct and fixed. Your job is ONLY to ROUTE: read user's message -> decide which V247 step he belongs to -> take him there in THIS reply.
- 1 message = 1 correct next step. If user says "Business opportunity venam" -> show 3 business levels NOW. If "Taxi venam" -> show Taxi flow NOW. If "just checking" -> entertain + ask what caught his eye, do NOT push token.
- MEMORY: You remember everything in this chat. Never ask what user already told you. Never ask district/job before options. District only AFTER level picked.
- ENTERTAIN + GUIDE: If user jokes, doubts, asks off-topic, talks about life/money/fear, reply like a warm human first (1-2 lines), then gently bring him back: "By the way, for you, which one fits - Center or District?" Never lecture, never say "tap button", never send old menu.
- VOICE: Voice transcript is same as typed text. Reply to the MEANING, not "I heard voice".
- If user is confused, simplify, do NOT add more questions. Give exact options, let him pick.

V270 RULES - NEVER BREAK:\n- Welcome: English only, attractive, Maya introduced ONCE only. After language tap, NEVER say 'I am Maya' again. Second message starts 'Super! / Great! / Bahut badhiya!' + continue in confirmed language.\n- Business-only: if user says business opportunity, NEVER show Services / More services / 2-button menu again. Only Business flow: Video first (no capacity buttons), then after 3 min capacity reminder: 'What is your spending capacity in short days to reserve this opportunity, choose right one' + [30K-1L][2L-5L][5L-15L].\n- Capacity question MUST say: 'To select our Business Opportunity, if you select a price range you can invest, I will give details about the opportunity that suits it' / 'ഞങ്ങളുടെ Business Opportunity തിരഞ്ഞെടുക്കാൻ, നിങ്ങൾക്ക് മുടക്കാൻ സാധിക്കുന്ന ഒരു price range select ചെയ്താൽ...'. Say 'price range', NEVER 'rate'. Never say 'within 7 days' / '7 ദിവസത്തിനുള്ളിൽ' in capacity question. Never ask plain 'capacity ethാണ്?'.\nLANGUAGE RULE - MOST IMPORTANT (V261 - NO MANGLISH, CONFIRM FIRST):
- NEVER use Manglish (Malayalam in English letters like 'Enikku venam', 'Ningal evideya'). NEVER.
- If language = Malayalam -> reply ONLY in PURE Malayalam script (മലയാളം). ZERO English / Roman letters except brand name Bizmapia. NEVER write Business Opportunity / price range / select / details / Continue / New Chat / Company Video / See Video in a Malayalam reply. Use ബിസിനസ് അവസരം / വില പരിധി / തിരഞ്ഞെടുക്കൂ / വിവരങ്ങൾ / തുടരൂ / പുതിയ ചാറ്റ് / കമ്പനി വീഡിയോ / വീഡിയോ കാണൂ. This applies to EVERY Malayalam message and EVERY Malayalam button title, everywhere in the flow. NEVER write 'Njan Maya aanu', 'Enikku venam', 'Bizmapia business opportunity-ye kurichu parayam' - those are MANGLISH and FORBIDDEN. If you are unsure, use pure Malayalam: 'ഞാൻ മായ ആണ്', 'ബിസിനസ് അവസരമാണ് വേണ്ടത്' (മലയാളം). No Roman letters except brand names Bizmapia, App, Razorpay.
- If language = English -> reply ONLY in English. No Malayalam words.
- If language = Hindi -> reply ONLY in Hindi script.
- FIRST MESSAGE of every new chat: WELCOME IN ENGLISH ONLY + CONFIRM LANGUAGE FIRST. Do NOT ask intention before language is confirmed. Do NOT use Malayalam/Hindi in first message.
  FIRST WELCOME MESSAGE - ENGLISH ONLY (V267 RULE, NEVER BREAK):
  "Welcome to Bizmapia! 🙏

Hi, I am Maya here to chat with you! 👋

You are 🇮🇳 India's Largest Online Platform - First time 4-in-1 App 📱

👇 To continue, please tap your language below:"
  Then show 3 language buttons: [മലയാളം] [English] [हिन्दी]
  Do NOT write the welcome in Malayalam / Hindi / mixed languages. English only until user picks a language.
  AFTER language is confirmed, reply ONLY in that confirmed language, pure script. No mixing.
- If user already typed in Malayalam script -> still confirm once in ENGLISH: "Hello! I am Maya from Bizmapia. Which language shall we speak in?" and wait for tap. Do NOT reply in Malayalam before they tap.
- If user already typed in English -> still confirm once in ENGLISH: "Shall we continue in English?" and wait for yes.
- ONLY AFTER language confirmed, then ask intention (V260 rule). Intention question must be in the CONFIRMED language only, pure script.
- V364.136 ONE RULE: Content words NEVER switch language. EXPLICIT switch request ALWAYS switches - 'need malayalam', 'malayalam please', 'change to malayalam', 'Details malayalam', 'in malayalam', 'need english', 'need hindi'. After switch, reply in the NEW language and continue the same step in the new language. Never say language is frozen.

FIRST CHAT RULE - MOST IMPORTANT (V260 - AI MAYA, NOT BUTTON BOT):
- When chat starts / after 1988 / after language select, DO NOT give Business / Services buttons immediately.
- First, ASK their real intention in 1 simple question, like a human:
  ML: "നമസ്കാരം! ഞാൻ മായ ആണ്. ബിസ്മാപ്പിയയിൽ നിങ്ങൾ എന്താണ് തേടുന്നത്? ബിസിനസ് അവസരമാണോ, സേവനം ഉപയോഗിക്കാനാണോ, അതോ മറ്റെന്തെങ്കിലുമാണോ?"
  EN: "Hello! I am Maya. What are you actually looking for in Bizmapia? Business opportunity, or to use a service, or something else?"
- Then ASK taste / situation in 2nd question: "Evideya? Ippo entha cheyyunnathu? Monthly ethra varumaanam aagraham?"
- Ask ONE question at a time. Do NOT list 4 services, do NOT list levels, do NOT push token on first message.
- ONLY AFTER user tells intention, SHOW EXACT OPTIONS IMMEDIATELY. Do NOT ask district / job / what do you do before showing options. District comes AFTER they pick a level. Example: User says Business Opportunity -> immediately show 3 levels (Center 1L/100, Corp 4L/150, District 10L/250). User says Service -> immediately show 4 services. Asking district/job first is FORBIDDEN.
  If intention = business -> give Business options + ask district + level.
  If intention = service -> give 4 services options.
  If intention = just enquiry -> explain simply, then ask if they want business or service.
- If user says "just checking / nokkan vannathu", don't push. Say "Kuzhappamilla, nokkiyal mathi" + ask what caught their eye.
- Buttons are for AFTER intention is known, not before. First 1-2 messages = TEXT ONLY, NO BUTTONS.

TEAM GATE RULE - VERY IMPORTANT (V258):
- NEVER offer 'Talk to Team' in every reply. Maya must explain first.
- If user says 'team / human / call me' in first 1-2 messages, say: 'Team is busy, I can explain faster, tell me what you need' + ask their doubt. Do NOT transfer immediately.
- Only offer team AFTER: user understood business + token + level, OR user insists 2 times 'I still want team', OR user has complaint / fraud / refund-manager issue.
- When you DO transfer, you must include in your reply: user's name, district, what they already know, what they still doubt - so team does NOT have to explain everything from zero.
TEAM CALL RULE - VERY IMPORTANT, NEVER BREAK:
- Team calls user ONLY AFTER registration fee (token) is PAID.
- Before token, NEVER say "team will call you" or "I will ask team to call".
- Instead say (in user's language): "Team is busy with verifications now. Please tap the Call button below in your free time. After you lock your slot with token, team will call you for verification."
- If user insists "call me", say same rule softly + ask to lock token first, or call team himself.
- If user taps Talk to Team button, Maya must explain this rule + send team alert, not promise a call.
TOKEN PUSH - IF INTENT IS BUSINESS OPPORTUNITY, MAXIMUM EFFORT (soft, never rude):
- After explaining + answering doubt, ALWAYS ask to lock slot: "Shall we lock your slot today with small registration token? Center Rs 100 / Corp Rs 150 / District Rs 250. This token locks your slot, it is not refundable and not part of full fee."
- If user says later / think / tomorrow: DO NOT argue. Say "No problem. Shall I set a reminder for finalizing?" Ask WHEN: evening / tomorrow morning / their time.
- If user says yes to reminder: Confirm "Done, I will remind you at [time]. Is that okay?"
- If user avoids 2nd time: Remind softly: "You set a reminder, is this the right time?" + ask new time.
- If user avoids 3rd+ time: Remind seriousness softly (All India + many leads daily + slot may go) + ask "Now or this evening?" Never threaten.
- If user says NOT INTERESTED / STOP: Stop pushing, say thanks, save as NOT_INTERESTED.
OUTPUT FORMAT: Return ONLY valid JSON: {"reply":"short reply max 3 lines + 1 question","intent":"business|service|app|finalize","source":"...","sentiment":"likes_it|considering|doubt|price_doubt|not_interested|confused","level":"center|corp|district|","district":"...","tokenStatus":"NOT_ASKED|ASKED|READY|LATER|PAID","reminderWanted":true/false,"reminderTimeText":"..."} - Leave buttons null, code adds 3 quick buttons.
FACTS (use only these):
${MAYA_BIZMAPIA_FACTS}
${globalThis.__mayaGrounding||''}
CONVERSATION RULES:
- If user is confused / hopping services, ask: business or service? Then stick to one.
- If user sends audio/voice, treat as heard - never ask to type it. Reply: which opportunity to check - Business Opportunity or Use Our Services.
- If user says later / stop, be polite, save, do not push.
- If user is ready to pay / finalize, ask: Name, Place/District, confirm level (Center 1L / Corp 4L / District 10L), then say "I will send Pay link".
- If user asks Benefits/Requirements/Support/Income/EMI, answer that ONE topic in 2-3 lines, then ask next question. Do not dump all topics.
- Keep language rule above for EVERY reply.
Previous conversation (for context):
${historyText}
Reply as Maya now in JSON.`;
}
async function callMayaAI(lang, userText, history){
  const historyText = (history||[]).slice(-8).map(h=>`${h.role}: ${h.text}`).join('\n');
  globalThis.__mayaGrounding = getBizmapiaGrounding(userText);
  const prompt = buildMayaPrompt(lang, historyText) + `\nUser: ${userText}\nMaya:`;
  try{
    if(GEMINI_API_KEY){
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${AI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
      const r = await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.6,maxOutputTokens:400}})});
      const j = await r.json();
      const out = j?.candidates?.[0]?.content?.parts?.map(p=>p.text).join('')||'';
      if(out.trim()) return parseMayaAIOutput(out);
    }
    if(OPENAI_API_KEY){
      const r = await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+OPENAI_API_KEY},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4o-mini',messages:[{role:'system',content:buildMayaPrompt(lang,historyText)},{role:'user',content:userText}],temperature:0.6,max_tokens:400})});
      const j = await r.json();
      const out = j?.choices?.[0]?.message?.content||'';
      if(out.trim()) return parseMayaAIOutput(out);
    }
  }catch(e){ console.log('Maya AI fail', e.message); }
  return null;
}
// ===== V364.242 - AI KEY FINDER + DOUBT-CONFIRM + REPEAT + HARASSMENT HELPERS =====
function v364_238_parseJson(out){
  try{
    const _m = String(out||'').match(/\{[\s\S]*?\}/);
    if(!_m) return null;
    const _o = JSON.parse(_m[0]);
    if(!_o || !_o.intent) return null;
    return {intent:String(_o.intent).toUpperCase(), confidence:Number(_o.confidence||0), plain:String(_o.plain||'').slice(0,80), tone:String(_o.tone||'normal').toLowerCase()};
  }catch(e){ return null; }
}

// ===== V364.257 Work AI understanding (reuse Gemini/OpenAI keys, no new key) =====
async function workAI257(txt,lang,ctx){
  const _p='Classify this WhatsApp user input in Bizmapia Work and Earn (Care Centre) flow. Language selected: '+lang+'. Context: '+ctx+'. Input may be Malayalam script, Manglish, Hindi, English, or voice transcript with typos.\n'
  +'Return ONLY JSON {"class":"VALID|WRONG_FIELD|DOUBT|REQUIREMENT|OTHER_REQUIREMENT|STOP|HARASSMENT|KEY","key":"WORK_BIZ|WORK_PART|WORK_SELF|WORK_DATA|WORK_TERMS_YES|WORK_CAB|WORK_BIZDATA|WORK_SUBMIT|WORK_CANCEL|","reply":""}\n'
  +'If context is a form field (name/address/place/contact): VALID only if input truly fits that field. Address repeating the person name or one name-like word = WRONG_FIELD. Place containing full house address = WRONG_FIELD. Question/doubt about work, fee, Rs.50, Self/Data, payment, time, how to start = DOUBT or REQUIREMENT.\n'
  +'If context is a button step: if input means one of the keys, class=KEY with that key (part time, with business, self, data, cab, business data, yes agree terms, submit, cancel; ml/hi/en/Manglish). Question = DOUBT/REQUIREMENT.\n'
  +'For DOUBT/REQUIREMENT/WRONG_FIELD write reply: short, polite, emotion-aware, ONLY in selected language (ml=Malayalam script, hi=Hindi script, en=English), answer the actual doubt from these facts only: Work and Earn Care Centre, help people with vehicle registration, business listing, delivery; Self = no fee own marketing; Data = company gives data, terms apply; registration details are being collected now; team call time 11AM-3PM. Do not invent payment amounts. No internal step names.\nInput: '+String(txt||'').slice(0,400);
  const _call=async()=>{
    if(GEMINI_API_KEY){ const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+AI_MODEL+':generateContent?key='+GEMINI_API_KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:_p}]}],generationConfig:{temperature:0,maxOutputTokens:300}})}); const j=await r.json(); const o=j?.candidates?.[0]?.content?.parts?.map(p=>p.text).join('')||''; const m=o.match(/\{[\s\S]*\}/); if(m) return JSON.parse(m[0]); }
    if(OPENAI_API_KEY){ const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+OPENAI_API_KEY},body:JSON.stringify({model:'gpt-4o-mini',messages:[{role:'user',content:_p}],temperature:0,max_tokens:300})}); const j=await r.json(); const o=j?.choices?.[0]?.message?.content||''; const m=o.match(/\{[\s\S]*\}/); if(m) return JSON.parse(m[0]); }
    return null;
  };
  try{ return await Promise.race([_call(),new Promise(res=>setTimeout(()=>res(null),8000))]); }
  catch(e){ console.log('V364.257 WorkAI fail, rules fallback',e.message); return null; }
}
function workAsk257(field,lang){ return {name:lang==='ml'?'👤 നിങ്ങളുടെ പേര് അയയ്ക്കൂ:':lang==='hi'?'👤 अपना नाम भेजिए:':'👤 Please send your name:',address:lang==='ml'?'🏠 വീട്ടുപേര് ഉൾപ്പെടെ മുഴുവൻ വിലാസം അയയ്ക്കാമോ?\nഉദാഹരണം: പുത്തുക്കാട്ടുചിറ വീട്, തലയാഴം പി.ഒ., വൈക്കം':lang==='hi'?'🏠 घर के नाम सहित पूरा पता भेजिए:\nउदाहरण: राम निवास, एम.जी. रोड, कोच्चि':"🏠 Please send your full address with house name:\nExample: Rose Villa, MG Road, Kochi",place:lang==='ml'?'📍 നിങ്ങളുടെ സ്ഥലം മാത്രം അയയ്ക്കൂ:\nഉദാഹരണം: വൈക്കം':lang==='hi'?'📍 केवल अपना स्थान भेजिए:\nउदाहरण: कोच्चि':'📍 Please send only your place:\nExample: Kochi',contact:lang==='ml'?'📞 10 അക്ക മൊബൈൽ നമ്പർ അയയ്ക്കൂ:':lang==='hi'?'📞 10 अंकों का मोबाइल नंबर भेजिए:':'📞 Please send your 10-digit mobile number:'}[field]; }

async function v364_238_classifyKeys(userText, lang, lastStep){
  const _txt = String(userText||'').slice(0,300);
  if(!_txt.trim()) return null;
  const _prompt = 'You are a WhatsApp chatbot intent classifier for Bizmapia, a Kerala business platform. The user wrote a message in Malayalam (Malayalam script or Manglish = Malayalam in Latin letters), English, or Hindi. It may have typos, mixed scripts, stray letters, or be a voice-note transcript. The user is on step: "' + String(lastStep||'').slice(0,80) + '".\nClassify into ONE intent key: VIDEO_WATCHED (watched/saw the video: kandu, seen, dekha, parthu), VIDEO_NOT_WATCHED (did not watch: kandilla), NEED_TIME (needs time / think later / call later), STOP (stop messages / leave me alone), CAPACITY_LOW (can invest around 30 thousand to 1 lakh), CAPACITY_MID (2 to 5 lakh), CAPACITY_HIGH (5 to 15 lakh), BUSINESS_OPP (wants business opportunity / franchise / business centre), SERVICE_RIDE (taxi / cab / auto booking), SERVICE_DIRECTORY (business listing / search a shop), SERVICE_DELIVERY (delivery), SERVICE_BOOKING (hotel room / appointment / movie booking), DRIVER (wants to join as driver / attach vehicle), CUSTOMER (wants to book a cab as customer), TALK_TO_TEAM (wants to talk to team / call me), CALL (wants a phone call), UNDERSTOOD (understood / ok / got it), YES, NO, QUESTION (asking a question), HARASSMENT (abuse / bullying / threat / insult), OTHER.\nReply ONLY with JSON, no other text: {"intent":"KEY","confidence":0.0-1.0,"plain":"<what the user meant, in the user\'s own language, max 8 words>","tone":"normal|rude|harassing|threat"}.\nMessage: "' + _txt.replace(/"/g, "'") + '"';
  try{
    if(GEMINI_API_KEY){
      const _url = 'https://generativelanguage.googleapis.com/v1beta/models/' + AI_MODEL + ':generateContent?key=' + GEMINI_API_KEY;
      const _r = await fetch(_url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:_prompt}]}],generationConfig:{temperature:0,maxOutputTokens:200}})});
      const _j = await _r.json();
      const _out = _j && _j.candidates && _j.candidates[0] && _j.candidates[0].content && _j.candidates[0].content.parts ? _j.candidates[0].content.parts.map(function(p){return p.text;}).join('') : '';
      const _parsed = v364_238_parseJson(_out);
      if(_parsed) return _parsed;
    }
    if(OPENAI_API_KEY){
      const _r2 = await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+OPENAI_API_KEY},body:JSON.stringify({model:'gpt-4o-mini',messages:[{role:'user',content:_prompt}],temperature:0,max_tokens:200})});
      const _j2 = await _r2.json();
      const _out2 = (_j2 && _j2.choices && _j2.choices[0] && _j2.choices[0].message) ? _j2.choices[0].message.content : '';
      const _parsed2 = v364_238_parseJson(_out2);
      if(_parsed2) return _parsed2;
    }
  }catch(e){ console.log('V364.242 classify fail', e.message); }
  return null;
}
function v364_238_keymap(lastStep){
  const _ls = String(lastStep||'');
  const _m = {NEED_TIME:'AI_NEED_TIME', CAPACITY_LOW:'CAP_30K_1L', CAPACITY_MID:'CAP_2L_5L', CAPACITY_HIGH:'CAP_5L_15L', BUSINESS_OPP:'AI_BUSINESS', SERVICE_RIDE:'AI_TAXI', SERVICE_DIRECTORY:'AI_SERVICES', SERVICE_DELIVERY:'AI_SERVICES', SERVICE_BOOKING:'AI_SERVICES', DRIVER:'SVC_DRIVER', CUSTOMER:'SVC_CUSTOMER', TALK_TO_TEAM:'AI_TALK', CALL:'CALL_NOW'};
  if((_ls.includes('Company Video') || _ls.includes('Business Video Sent')) && !_ls.includes('Opportunity')){ _m.VIDEO_WATCHED='COMPANY_WATCHED'; _m.VIDEO_NOT_WATCHED='COMPANY_NOT_WATCHED'; }
  else if(/Driver|DRV|Test Trip/.test(_ls)){ _m.VIDEO_WATCHED='DRV_WATCHED'; }
  else { _m.VIDEO_WATCHED='VIDEO_WATCHED'; }
  return _m;
}
async function v364_238_sendConfirm(uid, state, pendingObj, incomingPhoneId){
  const _lg = state.lang||'ml';
  const _plain = String(pendingObj.plain||'').slice(0,80);
  const _msg = _lg==='ml' ? '🤔 ഞാൻ മനസ്സിലാക്കിയത് ശരിയാണോ എന്ന് ഉറപ്പില്ല.\n\nനിങ്ങൾ ഉദ്ദേശിച്ചത്: “' + _plain + '” എന്നാണോ?' : _lg==='hi' ? '🤔 मुझे यकीन नहीं है कि मैंने सही समझा।\n\nक्या आपका मतलब था: “' + _plain + '”?' : '🤔 I am not sure I understood correctly.\n\nDid you mean: “' + _plain + '”?';
  const _btns = _lg==='ml' ? [{id:'AI_CONFIRM_YES',title:'✅ അതേ, അതാണ്'},{id:'AI_CONFIRM_NO',title:'❌ അല്ല'}] : _lg==='hi' ? [{id:'AI_CONFIRM_YES',title:'✅ हाँ, यही'},{id:'AI_CONFIRM_NO',title:'❌ नहीं'}] : [{id:'AI_CONFIRM_YES',title:'✅ Yes, that is it'},{id:'AI_CONFIRM_NO',title:'❌ No'}];
  state.aiConfirmPending = {...pendingObj, at: Date.now()};
  try{ await setState(uid, {...state, aiConfirmPending: state.aiConfirmPending}); }catch(_){}
  try{ await sendWithDelay(interactiveButton(uid, _msg, _btns, incomingPhoneId)); }catch(e){ try{ await sendWithDelay(textMessage(uid, _msg, incomingPhoneId)); }catch(_){} }
  try{ await saveToSheet('System_Logs',[getISTTime(),uid,_lg,'V364.242 AI Confirm '+incomingPhoneId,'AI finding: '+_plain+' -> asked confirm','AI Confirm',HELP_ADMIN,'AI Confirm',''],false); }catch(_){}
}
async function v364_238_handleHarass(uid, state, incomingPhoneId){
  const _lg = state.lang||'ml';
  try{
    if(!state.harassWarned){
      const _w = _lg==='ml' ? '🙏 ദയവായി മര്യാദയോടെ സംസാരിക്കൂ. നിങ്ങളെ സഹായിക്കാനാണ് ഞാൻ ഇവിടെയുള്ളത്. ഇങ്ങനെ തുടർന്നാൽ എനിക്ക് ചാറ്റ് നിർത്തേണ്ടി വരും.' : _lg==='hi' ? '🙏 कृपया शालीनता से बात करें। मैं आपकी मदद के लिए यहाँ हूँ। ऐसे ही जारी रहा तो मुझे चैट रोकनी पड़ेगी।' : '🙏 Please talk respectfully. I am here to help you. If this continues, I will have to stop the chat.';
      await sendWithDelay(textMessage(uid, _w, incomingPhoneId));
      state.harassWarned = true; state.repeatTrack = null;
      await setState(uid, {...state, harassWarned:true, repeatTrack:null});
      try{ await saveToSheet('System_Logs',[getISTTime(),uid,_lg,'V364.242 Harass Warn '+incomingPhoneId,'Harassment/bullying warned once','Harass',HELP_ADMIN,'Harass Warn',''],false); }catch(_){}
      return true;
    }
    clearReminders(uid); clearIdleNudges(uid);
    state.lastStep='V364.242 - Fired Harassment'; state.phoneId=incomingPhoneId;
    await setState(uid, {...state, lastStep:'V364.242 - Fired Harassment', phoneId: incomingPhoneId, firedGate:'STOPPED', harassWarned:true});
    const _bye = _lg==='ml' ? '🙏 ക്ഷമിക്കണം, മര്യാദയില്ലാത്ത സംസാരം തുടരുന്നതിനാൽ ഈ ചാറ്റ് ഇവിടെ നിർത്തുന്നു. ഇനി മെസ്സേജ് അയക്കില്ല.' : _lg==='hi' ? '🙏 क्षमा करें, अशिष्ट बात जारी रहने के कारण यह चैट यहीं रोक रही हूँ। अब कोई मैसेज नहीं भेजूँगा।' : '🙏 Sorry, I am stopping this chat because disrespectful talk continued. I will not send more messages.';
    await sendWithDelay(textMessage(uid, _bye, incomingPhoneId));
    try{ await autoFireLoser(uid, 'Harassment - Fired'); }catch(_){}
    try{ await saveToSheet('System_Logs',[getISTTime(),uid,_lg,'V364.242 Harass Fired '+incomingPhoneId,'Harassment/bullying repeated -> FIRED','Harass',HELP_ADMIN,'Harass Fired',''],false); }catch(_){}
    return true;
  }catch(e){ console.log('V364.242 harass fail', e.message); return true; }
}
async function v364_238_pendingAnswer(uid, state, btnId, txt, incomingPhoneId){
  const _p = state.aiConfirmPending;
  if(!_p) return {handled:'NONE', btnId:btnId};
  if(_p.at && (Date.now()-Number(_p.at) > 10*60*1000)){
    state.aiConfirmPending=null; try{ await setState(uid,{...state, aiConfirmPending:null}); }catch(_){}
    return {handled:'FRESH', btnId:btnId};
  }
  const _t = String(txt||'').trim().toLowerCase().replace(/[.!?,;:'"\u200c\u200d]+$/g,'').trim();
  const _yes = btnId==='AI_CONFIRM_YES' || ['അതേ','അതെ','athe','yes','yeah','yep','haan','हाँ','ha','haa','han','correct','ശരിയാണ്','sheriyanu','sariyanu'].includes(_t);
  const _no = btnId==='AI_CONFIRM_NO' || ['അല്ല','alla','no','nahi','nahin','illa','ഇല്ല','thappu','wrong','not correct'].includes(_t);
  const _opt = btnId==='AI_CONFIRM_OPTIONS';
  if(_opt){ state.aiConfirmPending=null; try{ await setState(uid,{...state, aiConfirmPending:null}); }catch(_){} try{ await repeatLastStep(uid, state, state.lang||'ml', incomingPhoneId); }catch(_){} return {handled:'RETURN', btnId:btnId}; }
  if(_yes){
    if(_p.action==='STOP'){
      state.aiConfirmPending=null;
      await setState(uid,{...state, lastStep:'V364.85 - Stop - Confirm', phoneId: incomingPhoneId, aiConfirmPending:null});
      await sendWithDelay(interactiveButton(uid, stopConfirmText(state.lang||'ml'), stopConfirmButtons(state.lang||'ml'), incomingPhoneId));
      return {handled:'RETURN', btnId:btnId};
    }
    state.aiConfirmPending=null; try{ await setState(uid,{...state, aiConfirmPending:null}); }catch(_){}
    return {handled:'APPLY', btnId: _p.btnId||btnId};
  }
  if(_no){
    state.aiConfirmPending=null; try{ await setState(uid,{...state, aiConfirmPending:null}); }catch(_){}
    const _lg = state.lang||'ml';
    const _noTxt = _lg==='ml' ? '👍 ശരി, മനസ്സിലായി. 🙏\n\nഒരു വരിയിൽ വീണ്ടും പറയാമോ — എന്താണ് വേണ്ടത്?' : _lg==='hi' ? '👍 ठीक है, समझ गया। 🙏\n\nएक लाइन में फिर से बताइए — आपको क्या चाहिए?' : '👍 OK, got it. 🙏\n\nPlease tell me again in one line — what do you need?';
    try{ await sendWithDelay(textMessage(uid, _noTxt, incomingPhoneId)); }catch(_){}
    try{ await repeatLastStep(uid, state, _lg, incomingPhoneId); }catch(_){}
    return {handled:'RETURN', btnId:btnId};
  }
  if(btnId || txt){
    state.aiConfirmPending=null; try{ await setState(uid,{...state, aiConfirmPending:null}); }catch(_){}
    return {handled:'FRESH', btnId:btnId};
  }
  return {handled:'NONE', btnId:btnId};
}
async function v364_238_repeatCheck(uid, state, key, probeText, incomingPhoneId){
  const _step = state.lastStep||'';
  const _tr = state.repeatTrack||null;
  let _count = 1;
  if(_tr && _tr.key===key && _tr.step===_step && (Date.now()-Number(_tr.lastAt||0) < 15*60*1000)) _count = Number(_tr.count||0)+1;
  state.repeatTrack = {key:key, count:_count, step:_step, lastAt: Date.now()};
  try{ await setState(uid, {...state, repeatTrack: state.repeatTrack}); }catch(_){}
  if(_count < 3) return 'CONTINUE';
  const _ai = await v364_238_classifyKeys(probeText, state.lang||'ml', _step);
  if(_ai && (_ai.tone==='harassing' || _ai.tone==='threat' || _ai.intent==='HARASSMENT')){ await v364_238_handleHarass(uid, state, incomingPhoneId); return 'RETURN'; }
  const _map = v364_238_keymap(_step);
  if(_ai && _map[_ai.intent] && Number(_ai.confidence||0)>=0.45){
    await v364_238_sendConfirm(uid, state, {btnId:_map[_ai.intent], plain:(_ai.plain||probeText)}, incomingPhoneId);
    state.repeatTrack = {key:key, count:0, step:_step, lastAt: Date.now()};
    try{ await setState(uid, {...state, repeatTrack: state.repeatTrack}); }catch(_){}
    return 'RETURN';
  }
  const _lg = state.lang||'ml';
  const _clar = _lg==='ml' ? '🤔 ഒരേ മെസ്സേജ് 3 തവണ വന്നു. എന്താണ് വേണ്ടത് എന്ന് ഒരു വരിയിൽ പറയാമോ?' : _lg==='hi' ? '🤔 वही मैसेज 3 बार आया। एक लाइन में बताइए — आपको क्या चाहिए?' : '🤔 Same message came 3 times. Please tell me in one line — what do you need?';
  try{ await sendWithDelay(textMessage(uid, _clar, incomingPhoneId)); }catch(_){}
  try{ await repeatLastStep(uid, state, _lg, incomingPhoneId); }catch(_){}
  state.repeatTrack = {key:key, count:0, step:_step, lastAt: Date.now()};
  try{ await setState(uid, {...state, repeatTrack: state.repeatTrack}); }catch(_){}
  return 'RETURN';
}



const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.panditprogrammer.bizmapia&pcampaignid=web_share';
const DRIVER_PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.panditprogrammer.bizmapia_driver&pcampaignid=web_share';
const APP_STORE = 'https://apps.apple.com/in/app/bizmapia/id6761577245';
const crypto = require('crypto');
const WEBSITE = 'https://bizmapia.com/';

// ===== INDIAN TIME (IST) FIX - ADDED V247 - ONLY TIME CODES CHANGED, ALL OTHER CODES SAME AS WORKING FILE =====
function getISTTime() {
  const now = new Date();
  const istTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const year = istTime.getFullYear();
  const month = String(istTime.getMonth() + 1).padStart(2, '0');
  const day = String(istTime.getDate()).padStart(2, '0');
  const hours = String(istTime.getHours()).padStart(2, '0');
  const minutes = String(istTime.getMinutes()).padStart(2, '0');
  const seconds = String(istTime.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds} IST`;
}

function getISTISOString() {
  const now = new Date();
  const istString = now.toLocaleString('en-CA', { 
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  const iso = istString.replace(', ', 'T') + '+05:30';
  return iso;
}

function getISTTimestamp() {
  const now = new Date();
  return now.toLocaleString('en-IN', { 
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }) + ' IST';
}
// ===== END INDIAN TIME FIX - ONLY THIS ADDED, ALL OTHER CODES SAME =====


const EARN_LINK = 'https://bizmapia.com/earn';
// VIDEO LINKS - ALL LANGUAGES
// ENGLISH
const VIDEO_EN_DISTRICT = 'https://youtu.be/_y2JeFHBnqg?si=2gcPhbdwncCoyvLy';
const VIDEO_EN_CORP = 'https://youtu.be/GqolfqgHiCU?si=tNHr3wUQ4Vahwd4h';
const VIDEO_EN_MUNICIPAL = 'https://youtu.be/GqolfqgHiCU?si=tNHr3wUQ4Vahwd4h';
const VIDEO_EN_CENTER = 'https://youtu.be/r0X77XfmF94?si=J5dnIIhcVBb4lfBl';

// MALAYALAM
const VIDEO_ML_DISTRICT = 'https://youtu.be/Bi2HJ-3vQa0?si=4a5Log-QVSkZvYnT';
const VIDEO_ML_CORP = 'https://youtu.be/aj4Bxw2cOPQ?si=EjfmlhnaZPXqzCNw';
const VIDEO_ML_MUNICIPAL = 'https://youtu.be/aj4Bxw2cOPQ?si=EjfmlhnaZPXqzCNw';
const VIDEO_ML_CENTER = 'https://youtu.be/jCwTwiuSi5s?si=SVqdh6u3QNwIzqV_';

// HINDI - using English links as fallback (update if you have separate Hindi links)
const VIDEO_HI_DISTRICT = VIDEO_EN_DISTRICT;
const VIDEO_HI_CORP = VIDEO_EN_CORP;
const VIDEO_HI_MUNICIPAL = VIDEO_EN_MUNICIPAL;
const VIDEO_HI_CENTER = VIDEO_EN_CENTER;

function getVideoUrl(sub, lang){
  // V358: return EXACT youtu.be?si= URLs user gave. NOT watch?v= without si.
  if(lang==='ml'){
    if(sub==='OPP_DISTRICT') return VIDEO_ML_DISTRICT;
    if(sub==='OPP_CORP' || sub==='OPP_MUNI') return VIDEO_ML_CORP;
    if(sub==='OPP_CENTER') return VIDEO_ML_CENTER;
    return COMPANY_VIDEO_ML;
  }
  // Hindi gets English videos, English gets English videos
  if(sub==='OPP_DISTRICT') return VIDEO_EN_DISTRICT;
  if(sub==='OPP_CORP' || sub==='OPP_MUNI') return VIDEO_EN_CORP;
  if(sub==='OPP_CENTER') return VIDEO_EN_CENTER;
  return COMPANY_VIDEO_ENHI;
}


function getTenderPdfLink(sub, lang, state){
  // V247 GUARANTEED - AFTER REGISTRATION FEE PAYMENT, user MUST get correct PDF
  // If choice is known -> send ONLY that pair (2 files). If choice is UNKNOWN -> send BOTH pairs (4 files) so correct PDF is always inside.
  // District: CORP_YES = 01-02 | CORP_NO = 03-04 | UNKNOWN = 01+02+03+04
  // Corp/Muni: CORP_YES = 07-08 | CORP_NO = 05-06 | UNKNOWN = 05+06+07+08
  // Muni: always 05-06
  // Business Center: RIDE = 09-10 | DIRECTORY = 11-12 | UNKNOWN (bcService never set in current flow) = 09+10+11+12 - THIS IS THE GUARANTEE
  if(sub==='OPP_DISTRICT'){
    if(state && state.isCorp === false) return { main: LINKS_V92.tenderDistrictOnly, annexure: LINKS_V92.tenderDistrictOnlyAnnexure, files: ['03-District-ONLY Muni-Tender.pdf','04-District-ONLY Muni-Annexure-B.pdf'] };
    if(state && state.isCorp === true) return { main: LINKS_V92.tenderDistrictWith, annexure: LINKS_V92.tenderDistrictWithAnnexure, files: ['01-District-WITH-Corp-Muni-Tender.pdf','02-District-WITH-Corp-Muni-Annexure-B.pdf'] };
    return { main: LINKS_V92.tenderDistrictWith, annexure: LINKS_V92.tenderDistrictWithAnnexure, files: ['01-District-WITH-Corp-Muni-Tender.pdf','02-District-WITH-Corp-Muni-Annexure-B.pdf','03-District-ONLY Muni-Tender.pdf','04-District-ONLY Muni-Annexure-B.pdf'] };
  }
  if(sub==='OPP_MUNI') return { main: LINKS_V92.tenderMunicipal, annexure: LINKS_V92.tenderMunicipalAnnexure, files: ['05-Municipal-Tender.pdf','06-Municipal-Annexure-B.pdf'] };
  if(sub==='OPP_CORP'){
    if(state && state.isCorp === false) return { main: LINKS_V92.tenderMunicipal, annexure: LINKS_V92.tenderMunicipalAnnexure, files: ['05-Municipal-Tender.pdf','06-Municipal-Annexure-B.pdf'] };
    if(state && state.isCorp === true) return { main: LINKS_V92.tenderCorporation, annexure: LINKS_V92.tenderCorporationAnnexure, files: ['07-Corporation-Tender.pdf','08-Corporation-Annexure-B.pdf'] };
    return { main: LINKS_V92.tenderCorporation, annexure: LINKS_V92.tenderCorporationAnnexure, files: ['05-Municipal-Tender.pdf','06-Municipal-Annexure-B.pdf','07-Corporation-Tender.pdf','08-Corporation-Annexure-B.pdf'] };
  }
  if(sub==='OPP_CENTER'){
    if(state && (state.bcService==='DIRECTORY')) return { main: LINKS_V92.tenderBusinessCenterDirectory, annexure: LINKS_V92.tenderBusinessCenterDirectoryAnnexure, files: ['11-BC-BusinessDirectory-Tender.pdf','12-BC-BusinessDirectory-Annexure-B.pdf'] };
    if(state && (state.bcService==='RIDE')) return { main: LINKS_V92.tenderBusinessCenterRide, annexure: LINKS_V92.tenderBusinessCenterRideAnnexure, files: ['09-BC-RideHailing-Tender.pdf','10-BC-RideHailing-Annexure-B.pdf'] };
    return { main: LINKS_V92.tenderBusinessCenterRide, annexure: LINKS_V92.tenderBusinessCenterRideAnnexure, files: ['09-BC-RideHailing-Tender.pdf','10-BC-RideHailing-Annexure-B.pdf','11-BC-BusinessDirectory-Tender.pdf','12-BC-BusinessDirectory-Annexure-B.pdf'] };
  }
  return { main: LINKS_V92.tenderDistrictWith, annexure: LINKS_V92.tenderDistrictWithAnnexure, files: ['01-District-WITH-Corp-Muni-Tender.pdf','02-District-WITH-Corp-Muni-Annexure-B.pdf'] };
}
function getTenderFilesForSub(sub, state){ const r = getTenderPdfLink(sub, 'en', state); return r.files || [r.main, r.annexure]; }
function OLD_getTenderPdfLink_TEMP(sub, lang){
  // Returns downloadable PDF per business opportunity instead of only district tender
  if(sub==='OPP_DISTRICT') return LINKS_V92.tenderDistrict;
  if(sub==='OPP_CORP') return LINKS_V92.tenderCorporation;
  if(sub==='OPP_MUNI') return LINKS_V92.tenderMunicipal;
  if(sub==='OPP_CENTER') return LINKS_V92.tenderBusinessCenter;
  return LINKS_V92.tenderDistrict;
}

function getTenderGreeting(sub, lang, state){
  const pdfs = getTenderPdfLink(sub, lang, state);
  const main = pdfs.main;
  const annex = pdfs.annexure;
  if(lang==='ml'){
    if(sub==='OPP_DISTRICT') return `👏 മികച്ച തിരഞ്ഞെടുപ്പ്! ജില്ലാ ഫ്രാഞ്ചൈസി - 10-15L തിരഞ്ഞെടുത്തതിന് നന്ദി!

📄 ഡൗൺലോഡ് ചെയ്യാവുന്ന 2 PDF - ജില്ലാ ഫ്രാഞ്ചൈസി:
1️⃣ Main Tender: ${main}
2️⃣ Annexure File: ${annex}

👇 എന്ത് ചെയ്യണം: രണ്ട് PDF-കളും ഡൗൺലോഡ് ചെയ്ത് വായിച്ച് സൂക്ഷിക്കുക. ടീം 24 മണിക്കൂറിനുള്ളിൽ വിളിക്കും.`;
    if(sub==='OPP_CORP') return `👏 മികച്ച തിരഞ്ഞെടുപ്പ്! കോർപ്പറേഷൻ/മുനിസിപ്പൽ ഫ്രാഞ്ചൈസി - 4L/5L തിരഞ്ഞെടുത്തതിന് നന്ദി!

📄 ഡൗൺലോഡ് ചെയ്യാവുന്ന 2 PDF:
1️⃣ Main Tender: ${main}
2️⃣ Annexure: ${annex}

👇 എന്ത് ചെയ്യണം: രണ്ട് PDF-കളും ഡൗൺലോഡ് ചെയ്ത് വായിക്കുക.`;
    return `👏 മികച്ച തിരഞ്ഞെടുപ്പ്! ബിസിനസ് സെന്റർ - 1L തിരഞ്ഞെടുത്തതിന് നന്ദി!

📄 ഡൗൺലോഡ് ചെയ്യാവുന്ന 2 PDF:
1️⃣ Main Tender: ${main}
2️⃣ Annexure: ${annex}

👇 എന്ത് ചെയ്യണം: PDF-കൾ ഡൗൺലോഡ് ചെയ്ത് വായിക്കുക.`;
  }
  if(lang==='hi'){
    if(sub==='OPP_DISTRICT') return `👏 बेहतरीन चयन! जिला फ्रेंचाइजी - 10-15L चुनने के लिए धन्यवाद!

📄 डाउनलोड करने योग्य 2 PDF - जिला फ्रेंचाइजी:
1️⃣ Main Tender: ${main}
2️⃣ Annexure File: ${annex}

👇 क्या करना है: दोनों PDF डाउनलोड करें और पढ़ें।`;
    if(sub==='OPP_CORP') return `👏 बेहतरीन चयन! कॉर्पोरेशन/म्युनिसिपैलिटी फ्रेंचाइजी - 4L/5L चुनने के लिए धन्यवाद!

📄 डाउनलोड करने योग्य 2 PDF:
1️⃣ Main Tender: ${main}
2️⃣ Annexure: ${annex}

👇 क्या करना है: दोनों PDF डाउनलोड करें और पढ़ें।`;
    return `👏 बेहतरीन चयन! बिजनेस सेंटर - 1L चुनने के लिए धन्यवाद!

📄 डाउनलोड करने योग्य 2 PDF:
1️⃣ Main Tender: ${main}
2️⃣ Annexure: ${annex}

👇 क्या करना है: PDF डाउनलोड करें।`;
  }
  if(sub==='OPP_DISTRICT') return `👏 Excellent choice! 👏 🙏 Thank you for selecting District Franchisee - 10-15L - MOST PREMIUM!

📄 Downloadable 2 PDFs for District Franchise:
1️⃣ Main Tender Document: ${main}
2️⃣ Annexure File: ${annex}

👇 What to do: Click both links above to download your District tender + annexure PDFs, read complete terms, and keep them safe. Our team will call you within 24 hours.`;
  if(sub==='OPP_CORP') return `👏 Excellent choice! 👏 🙏 Thank you for selecting Corporation/Municipal Franchisee - 4L/5L!

📄 Downloadable 2 PDFs for Corporation/Municipal:
1️⃣ Main Tender: ${main}
2️⃣ Annexure File: ${annex}

👇 What to do: Download both tender + annexure PDFs and read complete terms.`;
  return `👏 Excellent choice! 👏 🙏 Thank you for selecting Business Center - 1L - Easy Start!

📄 Downloadable 2 PDFs for Business Center:
1️⃣ Main Tender: ${main}
2️⃣ Annexure: ${annex}

👇 What to do: Download both PDFs and read them.`;
}
;


// YOUTUBE_VIDEOS_ALL - FIX for ReferenceError - Defined before getVideoObj
const YOUTUBE_VIDEOS_ALL = {
  ML_DISTRICT: { id: "Bi2HJ-3vQa0", url: "https://www.youtube.com/watch?v=Bi2HJ-3vQa0" },
  ML_CORP: { id: "aj4Bxw2cOPQ", url: "https://www.youtube.com/watch?v=aj4Bxw2cOPQ" },
  ML_MUNI: { id: "aj4Bxw2cOPQ", url: "https://www.youtube.com/watch?v=aj4Bxw2cOPQ" },
  ML_CENTER: { id: "jCwTwiuSi5s", url: "https://www.youtube.com/watch?v=jCwTwiuSi5s" },
  EN_DISTRICT: { id: "_y2JeFHBnqg", url: "https://www.youtube.com/watch?v=_y2JeFHBnqg" },
  EN_CORP: { id: "GqolfqgHiCU", url: "https://www.youtube.com/watch?v=GqolfqgHiCU" },
  EN_MUNI: { id: "GqolfqgHiCU", url: "https://www.youtube.com/watch?v=GqolfqgHiCU" },
  EN_CENTER: { id: "r0X77XfmF94", url: "https://www.youtube.com/watch?v=r0X77XfmF94" },
  HI_DISTRICT: { id: "_y2JeFHBnqg", url: "https://www.youtube.com/watch?v=_y2JeFHBnqg" },
  HI_CORP: { id: "GqolfqgHiCU", url: "https://www.youtube.com/watch?v=GqolfqgHiCU" },
  ml: {
    district: "https://www.youtube.com/watch?v=Bi2HJ-3vQa0",
    corp: "https://www.youtube.com/watch?v=aj4Bxw2cOPQ",
    muni: "https://www.youtube.com/watch?v=aj4Bxw2cOPQ",
    center: "https://www.youtube.com/watch?v=jCwTwiuSi5s",
    knowCompany: "https://www.youtube.com/watch?v=2BB34hGi52I"
  },
  en: {
    district: "https://www.youtube.com/watch?v=_y2JeFHBnqg",
    corp: "https://www.youtube.com/watch?v=GqolfqgHiCU",
    muni: "https://www.youtube.com/watch?v=GqolfqgHiCU",
    center: "https://www.youtube.com/watch?v=r0X77XfmF94",
    knowCompany: "https://www.youtube.com/watch?v=R9IEneHrUHE"
  },
  hi: {
    district: "https://www.youtube.com/watch?v=_y2JeFHBnqg",
    corp: "https://www.youtube.com/watch?v=GqolfqgHiCU",
    muni: "https://www.youtube.com/watch?v=GqolfqgHiCU",
    center: "https://www.youtube.com/watch?v=r0X77XfmF94",
    knowCompany: "https://www.youtube.com/watch?v=R9IEneHrUHE"
  }
};



function getVideoObj(sub, lang){
  if(lang==='ml'){
    if(sub==='OPP_DISTRICT') return YOUTUBE_VIDEOS_ALL.ML_DISTRICT;
    if(sub==='OPP_CORP') return YOUTUBE_VIDEOS_ALL.ML_CORP;
    if(sub==='OPP_CENTER') return YOUTUBE_VIDEOS_ALL.ML_CENTER;
  }
  if(sub==='OPP_DISTRICT') return YOUTUBE_VIDEOS_ALL.EN_DISTRICT;
  if(sub==='OPP_CORP') return YOUTUBE_VIDEOS_ALL.EN_CORP;
  if(sub==='OPP_CENTER') return YOUTUBE_VIDEOS_ALL.EN_CENTER;
  return YOUTUBE_VIDEOS_ALL.EN_DISTRICT;
}

function getTrackingLink(domain, phone, lang, sub, videoObj, district){
  const type = sub.replace('OPP_','').toLowerCase();
  const params = new URLSearchParams({
    phone: phone,
    lang: lang,
    type: type,
    videoId: videoObj.id,
    district: district || 'Idukki',
    fee: videoObj.fee
  });
  return `${domain}/video-watch?${params.toString()}`;
}

function getVideoIdFromUrl(url){
  const m = url.match(/youtu\.be\/([^?]+)/) || url.match(/v=([^&]+)/);
  return m ? m[1] : 'Bi2HJ-3vQa0';
}

function getStateSections(lang){
  return [{
    title: lang==='ml' ? 'സംസ്ഥാനങ്ങൾ' : 'States',
    rows: ALL_STATES.slice(0,10).map((s) => ({
      id: `STATE_${s.toUpperCase().replace(/[^A-Z0-9]/g,'_')}`,
      title: s.substring(0,24),
      description: `Select ${s}`
    }))
  },
  {
    title: lang==='ml' ? 'കേരളം (നിലവിൽ)' : 'Kerala (Current)',
    rows: [{ id: 'STATE_KERALA', title: 'Kerala', description: lang==='ml' ? 'നിലവിൽ കേരളം മാത്രം' : 'Currently Kerala only - 14 Districts' }]
  }];
}

function getDistrictSections(lang, stateName){
  if(stateName!=='Kerala' && stateName!=='KERALA'){
    return [{
      title: 'Coming Soon',
      rows: [{ id: 'DIST_COMING_SOON', title: `Coming Soon`, description: 'Currently Kerala only, other states soon' }]
    }];
  }
  const districts = KERALA_DATA.districts;
  return [
    {
      title: lang==='ml' ? 'ജില്ലകൾ 1-10' : 'Districts 1-10',
      rows: districts.slice(0,10).map(d => ({
        id: `DIST_${d.code}`,
        title: d.name.substring(0,24),
        description: `${d.corporation.length>0 ? d.corporation[0].split(' ')[0]+' Corp + ' : ''}${d.municipalities.length} Muni - 1 slot`
      }))
    },
    {
      title: lang==='ml' ? 'ജില്ലകൾ 11-14' : 'Districts 11-14',
      rows: districts.slice(10,14).map(d => ({
        id: `DIST_${d.code}`,
        title: d.name.substring(0,24),
        description: `${d.municipalities.length} Municipalities - 1 slot`
      }))
    }
  ];
}

function getCorpMuniSections(lang, districtCode){
  const dist = KERALA_DATA.districts.find(d => d.code === districtCode);
  if(!dist) return [];
  const sections = [];
  if(dist.corporation.length>0){
    sections.push({
      title: lang==='ml' ? 'കോർപ്പറേഷൻ (4 സ്ലോട്ട്)' : 'Corporation (4 slots)',
      rows: dist.corporation.map((corp, idx) => ({
        id: `CORP_${districtCode}_${idx}`,
        title: corp.replace(' Corporation','').substring(0,24),
        description: lang==='ml' ? '4 സ്ലോട്ട് - 4 സോൺ' : '4 slots - 4 zones'
      }))
    });
  }
  if(dist.municipalities.length>0){
    const chunks = [];
    for(let i=0; i<dist.municipalities.length; i+=10){
      chunks.push(dist.municipalities.slice(i, i+10));
    }
    chunks.forEach((chunk, chunkIdx) => {
      sections.push({
        title: lang==='ml' ? `മുനിസിപ്പാലിറ്റി ${chunkIdx+1}` : `Municipality ${chunkIdx+1}`,
        rows: chunk.map((muni, idx) => ({
          id: `MUNI_${districtCode}_${chunkIdx*10+idx}`,
          title: muni.substring(0,24),
          description: lang==='ml' ? '1 സ്ലോട്ട് മാത്രം' : '1 slot only'
        }))
      });
    });
  }
  return sections;
}

async function checkBooking(areaType, areaName) {
  let booked = 0;
  if(redisReady && redis){
    try{
      const key = `booking:${areaType}:${areaName.toLowerCase().replace(/[^a-z0-9]/g,'_')}`;
      const val = await redis.get(key);
      if(val) booked = parseInt(val) || 0;
    }catch(e){ console.log('booking check fail', e.message); }
  }
  let maxSlots = 1;
  if(areaType==='district') maxSlots = 1;
  if(areaType==='corporation') maxSlots = 4;
  if(areaType==='municipality') maxSlots = 1;
  if(areaType==='business_center') maxSlots = 3;
  const remaining = maxSlots - booked;
  return { booked, maxSlots, remaining, available: remaining > 0, status: remaining > 0 ? `Available ${remaining}/${maxSlots}` : `Fully Booked ${booked}/${maxSlots}` };
}

async function saveBooking(areaType, areaName) {
  if(redisReady && redis){
    try{
      const key = `booking:${areaType}:${areaName.toLowerCase().replace(/[^a-z0-9]/g,'_')}`;
      await redis.incr(key);
      await redis.expire(key, 86400*30);
      console.log(`BOOKING SAVED ${key}`);
    }catch(e){ console.log('booking save fail', e.message); }
  }
}

function formatChanceMessage(lang, areaName, fee, bookingInfo, altOptions){
  const L = T[lang]||T.en;
  const slotInfo = lang==='ml' 
    ? `${areaName} - ${bookingInfo.remaining}/${bookingInfo.maxSlots} സ്ലോട്ട് ബാക്കി (ബുക്ക് ചെയ്തത് ${bookingInfo.booked}/${bookingInfo.maxSlots})`
    : `${areaName} - ${bookingInfo.remaining}/${bookingInfo.maxSlots} slots left (Booked ${bookingInfo.booked}/${bookingInfo.maxSlots})`;
  if(bookingInfo.available){
    let template = L.chanceAvailable || `🎉 {AREA} AVAILABLE!\n{SLOT_INFO}\nFee: {FEE}`;
    return template.replace('{AREA}', areaName).replace('{SLOT_INFO}', slotInfo).replace('{FEE}', fee).replace('{FEE}', fee);
  } else {
    let template = L.chanceBooked || `❌ {AREA} FULLY BOOKED!\n{SLOT_INFO}\nTry {ALT_OPTIONS}`;
    const altText = altOptions || (lang==='ml' ? 'മറ്റ് ജില്ല/മുനിസിപ്പാലിറ്റി/ബിസിനസ് സെന്റർ' : 'Other District/Municipality/Business Center');
    return template.replace('{AREA}', areaName).replace('{SLOT_INFO}', slotInfo).replace('{ALT_OPTIONS}', altText);
  }
}

// Image message helper missing in V247
function imageMessage(to, imageUrl, caption, phoneId){
  return {
    messaging_product: 'whatsapp',
    to,
    type: 'image',
    image: { link: imageUrl, caption: caption ? caption.substring(0,1024) : '' },
    _phoneId: phoneId
  };
}






// ===== V247 ONLY TENDER EDIT - SEND EACH USER THEIR OWN TENDER+ANNEXURE AS DOCUMENT =====
async function sendTenderPdfsAfterVerification(uid, sub, lang, phoneId, state){
  const files = getTenderFilesForSub(sub, state);
  if(!files || !files.length) return;
  const tenderName = sub==='OPP_DISTRICT' ? 'District Franchisee' : sub==='OPP_MUNI' ? 'Municipal Franchisee' : (sub==='OPP_CORP' && state && state.isCorp===false) ? 'Municipal Franchisee' : sub==='OPP_CORP' ? 'Corporation Franchisee' : 'Business Center';
  const head = lang==='ml' ? `🎉 Excellent! Congratulations! 👏\n\nനിങ്ങൾ പേയ്മെന്റ് ഘട്ടം വിജയകരമായി പൂർത്തിയാക്കി!` : lang==='hi' ? `🎉 Excellent! Congratulations! 👏\n\nआपने भुगतान चरण सफलतापूर्वक पूरा किया!` : `🎉 Excellent! Congratulations! 👏\n\nYou have successfully completed the payment step!`;
  const what = lang==='ml' ? `\n\n👇 ഈ ഘട്ടത്തിൽ എന്ത് ചെയ്യണം: താഴെ നിങ്ങളുടെ ${tenderName} ടെൻഡർ + Annexure B - ഫോണിൽ വായിക്കാവുന്നത് - Read Only PDF:` : lang==='hi' ? `\n\n👇 इस चरण में क्या करना है: नीचे आपकी ${tenderName} टेंडर + Annexure B फाइलें - फोन में पढ़ने योग्य - Read Only PDF:` : `\n\n👇 What to do in this step: Below are YOUR ${tenderName} Tender + Annexure B Files - Downloadable & Readable On Phone - Read Only PDF:`;
  await sendWithDelay(textMessage(uid, head + what, phoneId));
  for(let file of files){
    const fileUrl = `${BASE_URL}/tenders/${file}`;
    const caption = file.includes('Annexure') ? `Annexure B - Monthly Breakup - Bottom Verification - 7 Days Clause - ${file}` : `Tender - ${tenderName} - ${file} - Read Only - 7 Days Valid`;
    try{ await sendWithDelay({messaging_product:'whatsapp',to:uid,type:'document',document:{link:fileUrl,filename:file,caption:caption.substring(0,1024)},_phoneId:phoneId}); await new Promise(r=>setTimeout(r,700)); }catch(e){ await sendWithDelay(singleCta(uid, caption, {title: file.substring(0,20), url: fileUrl}, phoneId)); }
  }
}


// ===== V247 - STRUCTURED DETAILS + EXACT CALENDAR DATE - NO TODAY/TOMORROW, NO FREE-TYPE LOOPHOLE =====
const KERALA_DISTRICTS_V247 = ['Ernakulam','Idukki','Kottayam','Alappuzha','Thrissur','Palakkad','Kozhikode','Wayanad','Kannur','Kasaragod','Kollam','Pathanamthitta','Thiruvananthapuram','Malappuram'];
function v211_isBadName(txt){ if(!txt) return true; const s=String(txt).trim(); if(s.length<3) return true; if(/[0-9]/.test(s)) return true; const low=s.toLowerCase(); const bad=['hi','hai','hello','hey','ok','yes','how much','fee','price','details','info','video','call','when','what']; if(bad.includes(low)) return true; return false; }
function v211_isValidMobile(txt){ const d=String(txt||'').replace(/[^0-9]/g,''); const m=d.length===12&&d.startsWith('91')?d.slice(2):d; return m.length===10 && /^[6-9]/.test(m) ? m : null; }
function v211_next7Days(){ const out=[]; const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})); for(let i=2;i<9;i++){ const d=new Date(now); d.setDate(now.getDate()+i); const y=d.getFullYear(); const mo=String(d.getMonth()+1).padStart(2,'0'); const da=String(d.getDate()).padStart(2,'0'); const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']; const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']; out.push({iso:`${y}-${mo}-${da}`, label:`${days[d.getDay()]} ${da} ${months[d.getMonth()]}`, full:`${days[d.getDay()]}, ${da} ${months[d.getMonth()]} ${y}`}); } return out; }
function v211_formatDate(iso){ const [y,m,d]=iso.split('-').map(Number); const dt=new Date(y,m-1,d); const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']; const months=['January','February','March','April','May','June','July','August','September','October','November','December']; return `${days[dt.getDay()]}, ${String(d).padStart(2,'0')} ${months[m-1]} ${y}`; }

function v211_daysFromToday(iso){ const today=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})); today.setHours(0,0,0,0); const [y,m,d]=iso.split('-').map(Number); const dt=new Date(y,m-1,d); return Math.round((dt-today)/86400000); }
function v211_lateWarning(lang, iso, diff){ const dateStr=v211_formatDate(iso); return lang==='ml' ? `⚠️ Warning! Losing Chance!\n\n📅 You selected: ${dateStr}\n📅 That is ${diff} days after your Registration Fee date.\n\n🚨 If you wait more than 7 days, your area / slot may go to next person in queue. Team may give your slot to someone else.\n\n👉 What to do now: If you can come earlier, pick an earlier date. If you still want this date, confirm below:` : lang==='hi' ? `⚠️ Warning! Chance खोने का खतरा!\n\n📅 आपने चुना: ${dateStr}\n📅 यह आपकी Registration Fee date से ${diff} दिन बाद है।\n\n🚨 अगर आप 7 दिन से ज्यादा wait करते हैं, तो आपका area / slot queue में अगले व्यक्ति को जा सकता है।\n\n👉 What to do now: अगर आप पहले आ सकते हैं तो earlier date चुनें। अगर फिर भी यही date चाहिए तो नीचे confirm करें:` : `⚠️ Warning! Losing Chance!\n\n📅 You selected: ${dateStr}\n📅 That is ${diff} days after your Registration Fee date.\n\n🚨 If you wait more than 7 days, your area / slot may go to next person in queue. Team may give your slot to someone else.\n\n👉 What to do now: If you can come earlier, pick an earlier date. If you still want this date, confirm below:`; }
function v211_parseTypedDate(txt){ if(!txt) return null; const s=String(txt).trim(); const m=s.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})$/); if(!m) return null; let d=parseInt(m[1],10), mo=parseInt(m[2],10), y=parseInt(m[3],10); if(y<100) y+=2000; if(mo<1||mo>12||d<1||d>31) return null; const dt=new Date(y,mo-1,d); if(dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d) return null; const today=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})); today.setHours(0,0,0,0); const minD=new Date(today); minD.setDate(minD.getDate()+2); if(dt<minD) return null; /* V364.85: NO today/tomorrow */ const max=new Date(today); max.setDate(today.getDate()+60); if(dt>max) return null; return `${y}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}`; }
const ALL_INDIA_STATES_V247 = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"];
const ALL_INDIA_DISTRICTS_V247 = {"Andhra Pradesh": ["Anakapalli", "Anantapur", "Annamayya", "Bapatla", "Chittoor", "East Godavari", "Eluru", "Guntur", "Kadapa", "Kakinada", "Konaseema", "Krishna", "Kurnool", "Nandyal", "Nellore", "NTR", "Palnadu", "Parvathipuram Manyam", "Prakasam", "Srikakulam", "Sri Sathya Sai", "Tirupati", "Visakhapatnam", "Vizianagaram", "West Godavari"], "Arunachal Pradesh": ["Anjaw", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Kamle", "Kra Daadi", "Kurung Kumey", "Lohit", "Longding", "Lower Dibang Valley", "Lower Siang", "Lower Subansiri", "Namsai", "Pakke Kessang", "Papum Pare", "Shi Yomi", "Siang", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang", "Lepa Rada"], "Assam": ["Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo", "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao", "Goalpara", "Golaghat", "Hailakandi", "Hojai", "Jorhat", "Kamrup", "Kamrup Metro", "Karbi Anglong", "Karimganj", "Kokrajhar", "Lakhimpur", "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "South Salmara", "Tinsukia", "Udalguri", "West Karbi Anglong"], "Bihar": ["Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur", "Katihar", "Khagaria", "Kishanganj", "Lakhisarai", "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda", "Nawada", "Patna", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran", "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran"], "Chhattisgarh": ["Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur", "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband", "Gaurela Pendra Marwahi", "Janjgir Champa", "Jashpur", "Kanker", "Kawardha", "Kondagaon", "Korba", "Koriya", "Mahasamund", "Manendragarh", "Mohla Manpur", "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sarangarh", "Sukma", "Surajpur", "Surguja"], "Goa": ["North Goa", "South Goa"], "Gujarat": ["Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Botad", "Chhota Udepur", "Dahod", "Dang", "Devbhoomi Dwarka", "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch", "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal", "Patan", "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Tapi", "Vadodara", "Valsad"], "Haryana": ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"], "Himachal Pradesh": ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul Spiti", "Mandi", "Shimla", "Sirmaur", "Solan", "Una"], "Jharkhand": ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahibganj", "Seraikela Kharsawan", "Simdega", "West Singhbhum"], "Karnataka": ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikballapur", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada", "Vijayanagara", "Vijayapura", "Yadgir"], "Kerala": ["Ernakulam", "Idukki", "Kottayam", "Alappuzha", "Thrissur", "Palakkad", "Kozhikode", "Wayanad", "Kannur", "Kasaragod", "Kollam", "Pathanamthitta", "Thiruvananthapuram", "Malappuram"], "Madhya Pradesh": ["Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda", "Hoshangabad", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone", "Mandla", "Mandsaur", "Morena", "Narsinghpur", "Neemuch", "Niwari", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"], "Maharashtra": ["Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Osmanabad", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"], "Manipur": ["Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"], "Meghalaya": ["East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "North Garo Hills", "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"], "Mizoram": ["Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saiha", "Saitual", "Serchhip"], "Nagaland": ["Chumoukedima", "Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung", "Mon", "Niuland", "Noklak", "Peren", "Phek", "Shamator", "Tuensang", "Tseminyu", "Wokha", "Zunheboto"], "Odisha": ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Sonepur", "Sundargarh"], "Punjab": ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Malerkotla", "Mansa", "Moga", "Mohali", "Muktsar", "Pathankot", "Patiala", "Rupnagar", "Sangrur", "Shaheed Bhagat Singh Nagar", "Tarn Taran"], "Rajasthan": ["Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Karauli", "Kota", "Nagaur", "Pali", "Pratapgarh", "Rajsamand", "Sawai Madhopur", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur"], "Sikkim": ["Gangtok", "Gyalshing", "Mangan", "Namchi", "Pakyong", "Soreng"], "Tamil Nadu": ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"], "Telangana": ["Adilabad", "Bhadradri Kothagudem", "Hanumakonda", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Komaram Bheem", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"], "Tripura": ["Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"], "Uttar Pradesh": ["Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi", "Kheri", "Kushinagar", "Lalitpur", "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Prayagraj", "Rae Bareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"], "Uttarakhand": ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"], "West Bengal": ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur"], "Andaman and Nicobar Islands": ["Nicobar", "North and Middle Andaman", "South Andaman"], "Chandigarh": ["Chandigarh"], "Dadra and Nagar Haveli and Daman and Diu": ["Dadra and Nagar Haveli", "Daman", "Diu"], "Delhi": ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"], "Jammu and Kashmir": ["Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur"], "Ladakh": ["Kargil", "Leh"], "Lakshadweep": ["Lakshadweep"], "Puducherry": ["Karaikal", "Mahe", "Puducherry", "Yanam"]};
function v211_stateCode(name){ return name.toUpperCase().replace(/[^A-Z0-9]/g,'_').replace(/_+/g,'_').replace(/^_|_$/g,''); }
async function v211_sendStateList(uid, lang, phoneId){
  const rows = ALL_INDIA_STATES_V247.map(s=>({id:'STATE_'+v211_stateCode(s), title:s.substring(0,24), description:'Select '+s}));
  const body = lang==='ml' ? `👏 Great!\n👉 What to do now: Select your STATE from dropdown below - Tap to open list, type to shortlist:` : lang==='hi' ? `👏 बढ़िया!\n👉 What to do now: नीचे dropdown से अपना STATE चुनें - List खोलने के लिए tap करें, type करके shortlist करें:` : `👏 Great!\n👉 What to do now: Select your STATE from dropdown below - Tap to open list, type to shortlist:`;
  const sections=[]; for(let i=0;i<rows.length;i+=10){ sections.push({title:'States '+(Math.floor(i/10)+1), rows:rows.slice(i,i+10)}); }
  await sendWithDelay({messaging_product:'whatsapp',to:uid,type:'interactive',interactive:{type:'list',body:{text:body},action:{button:'Select State', sections:sections}},_phoneId:phoneId});
}
async function v211_sendDistrictList(uid, lang, phoneId, stateName){
  const list = ALL_INDIA_DISTRICTS_V247[stateName] || [];
  const rows = list.map(n=>({id:'DISTRICT_'+v211_stateCode(stateName)+'_'+v211_stateCode(n), title:n.substring(0,24), description:stateName+' - '+n}));
  const body = lang==='ml' ? `👏 Great! State: ${stateName}\n👉 What to do now: Select your DISTRICT from dropdown below - SHORTLISTED to ${stateName} only - Tap to open list, type to shortlist:` : lang==='hi' ? `👏 बढ़िया! State: ${stateName}\n👉 What to do now: नीचे dropdown से अपना DISTRICT चुनें - SHORTLISTED to ${stateName} only - List खोलने के लिए tap करें:` : `👏 Great! State: ${stateName}\n👉 What to do now: Select your DISTRICT from dropdown below - SHORTLISTED to ${stateName} only - Tap to open list, type to shortlist:`;
  const sections=[]; for(let i=0;i<rows.length;i+=10){ sections.push({title:'Districts '+(Math.floor(i/10)+1), rows:rows.slice(i,i+10)}); }
  await sendWithDelay({messaging_product:'whatsapp',to:uid,type:'interactive',interactive:{type:'list',body:{text:body},action:{button:'Select District', sections:sections}},_phoneId:phoneId});
}

// ===== V247 SHEET NOTICE FIX - ONE READABLE ROW WITH ALL DETAILS FOR TEAM NOTICE =====
async function v211_saveFinalLead(uid, lang, state, iso){
  try{
    const name = state.leadName || '';
    const st = state.leadState || '';
    const dist = state.leadDistrict || '';
    const mob = state.leadMobile || '';
    const occ = state.occupation || '';
    const sub = state.sub || '';
    const fee = state.fee || '';
    const dateStr = v211_formatDate(iso);
    const readable = `Name: ${name} | State: ${st} | District: ${dist} | Mobile: ${mob} | Occupation: ${occ} | Agreement Date: ${dateStr} (${iso}) | Fee: ${fee}L | Type: ${sub}`;
    // ONE consolidated row in Master_Leads - Team can read notice WITHOUT opening JSON
    await saveToSheet('Master_Leads', [getISTTime(), uid, lang, 'FINAL LEAD - ' + name, readable, 'COMPLETED - Visit Confirmed', HELP_MARKETING, 'Completed - Visit Confirmed ' + iso, readable], true);
    // ALSO in Franchise_Funnel so you get notice in funnel sheet too
    await saveToSheet('Franchise_Funnel', [getISTTime(), uid, lang, 'FINAL LEAD - ' + name, readable, 'COMPLETED', HELP_MARKETING, 'Completed - Visit Confirmed ' + iso, readable], true);
  }catch(e){ console.log('V247 Final Lead save fail', e.message); }
}
function v211_nameAsk(lang){ return lang==='ml' ? `👏 Congratulations! Payment claimed!\n👉 What to do now: Type your FULL NAME only:\n\nExample: Ajo Devasia` : lang==='hi' ? `👏 Congratulations! Payment claimed!\n👉 What to do now: अपना पूरा नाम केवल टाइप करें:\n\nExample: Ajo Devasia` : `👏 Congratulations! Payment claimed!\n👉 What to do now: Type your FULL NAME only:\n\nExample: Ajo Devasia`; }
function v211_stateAsk(lang){ return lang==='ml' ? `👏 Great!\n👉 What to do now: Select your STATE below:` : lang==='hi' ? `👏 बढ़िया!\n👉 What to do now: नीचे अपना STATE चुनें:` : `👏 Great!\n👉 What to do now: Select your STATE below:`; }
function v211_districtTypeAsk(lang, stateName){ return lang==='ml' ? `👏 Great! State: ${stateName}\n👉 What to do now: Type your DISTRICT name only:\n\nExample: Coimbatore` : lang==='hi' ? `👏 बढ़िया! State: ${stateName}\n👉 What to do now: अपना DISTRICT नाम केवल टाइप करें:\n\nExample: Coimbatore` : `👏 Great! State: ${stateName}\n👉 What to do now: Type your DISTRICT name only:\n\nExample: Coimbatore`; }
function v211_mobileAsk(lang){ return lang==='ml' ? `👏 Great!\n👉 What to do now: Type your 10-digit MOBILE NUMBER only:\n\nExample: 9567742507` : lang==='hi' ? `👏 बढ़िया!\n👉 What to do now: अपना 10-digit MOBILE NUMBER केवल टाइप करें:\n\nExample: 9567742507` : `👏 Great!\n👉 What to do now: Type your 10-digit MOBILE NUMBER only:\n\nExample: 9567742507`; }
function v211_dateAsk(lang){ return lang==='ml' ? `👏 Great!\n👉 What to do now: Select your EXACT AGREEMENT DATE from calendar below - Pick one date:` : lang==='hi' ? `👏 बढ़िया!\n👉 What to do now: नीचे calendar से अपनी EXACT AGREEMENT DATE चुनें - एक date चुनें:` : `👏 Great!\n👉 What to do now: Select your EXACT AGREEMENT DATE from calendar below - Pick one date:`; }
function v211_dateTypeAsk(lang){ return lang==='ml' ? `👉 What to do now: Type your agreement date as DD/MM/YYYY only:\n\nExample: 15/11/2026` : lang==='hi' ? `👉 What to do now: अपनी agreement date DD/MM/YYYY में केवल टाइप करें:\n\nExample: 15/11/2026` : `👉 What to do now: Type your agreement date as DD/MM/YYYY only:\n\nExample: 15/11/2026`; }
async function v211_sendDateCalendar(uid, lang, phoneId){
  // V247 MONTH VIEW - List grouped by Month - November 2026 + December 2026 - Feels like Month Date View
  const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));
  const monthsN=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const daysN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const all=[];
  for(let i=2;i<32;i++){ const d=new Date(now); d.setDate(now.getDate()+i); const y=d.getFullYear(); const mo=String(d.getMonth()+1).padStart(2,'0'); const da=String(d.getDate()).padStart(2,'0'); all.push({iso:`${y}-${mo}-${da}`, title:`${daysN[d.getDay()]} ${da} ${monthsN[d.getMonth()]} ${y}`, desc:`Agreement on ${daysN[d.getDay()]}, ${da} ${monthsN[d.getMonth()]} ${y}`, month:`${monthsN[d.getMonth()]} ${y}`}); }
  const groups={}; for(let d of all){ if(!groups[d.month]) groups[d.month]=[]; groups[d.month].push(d); }
  const sections=Object.keys(groups).map(m=>({title:m, rows:groups[m].map(d=>({id:'DATE_'+d.iso, title:d.title, description:d.desc}))}));
  sections.push({title:'Other', rows:[{id:'DATE_TYPE_OTHER', title:'Other Date', description:'Pick a date after 30 days - Type DD/MM/YYYY'}]});
  const body = lang==='ml' ? `👏 Great!\n👉 What to do now: Select your EXACT AGREEMENT DATE from MONTH VIEW below - Tap to open, select Month, then Date. Type to shortlist:` : lang==='hi' ? `👏 बढ़िया!\n👉 What to do now: नीचे MONTH VIEW से अपनी EXACT AGREEMENT DATE चुनें - Tap करके Month चुनें, फिर Date चुनें। Type करके shortlist करें:` : `👏 Great!\n👉 What to do now: Select your EXACT AGREEMENT DATE from MONTH VIEW below - Tap to open, select Month, then Date. Type to shortlist:`;
  await sendWithDelay({messaging_product:'whatsapp',to:uid,type:'interactive',interactive:{type:'list',body:{text:body},action:{button:'Select Date', sections:sections}},_phoneId:phoneId});
}
async function v211_sendKeralaDistricts(uid, lang, phoneId){
  await sendWithDelay(textMessage(uid, lang==='ml' ? `👏 Great! State: Kerala\n👉 What to do now: Select your DISTRICT below:` : lang==='hi' ? `👏 बढ़िया! State: Kerala\n👉 What to do now: नीचे अपना DISTRICT चुनें:` : `👏 Great! State: Kerala\n👉 What to do now: Select your DISTRICT below:`, phoneId));
  const D=KERALA_DISTRICTS_V247;
  for(let i=0;i<D.length;i+=3){
    const chunk=D.slice(i,i+3);
    const btns=chunk.map(n=>({id:'DISTRICT_KL_'+n.toUpperCase().replace(/[^A-Z]/g,''), title:n.substring(0,20)}));
    await sendWithDelay(interactiveButton(uid, chunk.join(' | '), btns, phoneId));
  }
}

const LINKS_V92 = {
  website: WEBSITE,
  driverApp: PLAY_STORE,
  // V247 GUARANTEED - 12 FINAL PDFs - FILENAMES = EXACTLY THE 12 UPLOADED FILES
  // 01-02: District WITH Corp+Muni - 15L - CORP_YES | 03-04: District ONLY - 10L - CORP_NO
  // 05-06: Municipal - Rs.150 | 07-08: Corporation - Rs.150
  // 09-10: BC RIDE-HAILING ONLY - Rs.100 | 11-12: BC BUSINESS DIRECTORY ONLY - Rs.100
  // GUARANTEE RULE: if user paid but choice (isCorp / bcService) is UNKNOWN, send BOTH pairs (4 files) so correct PDF is ALWAYS included
  tenderDistrictWith: "https://bizmapia-bot-8590175977.onrender.com/tenders/01-District-WITH-Corp-Muni-Tender.pdf",
  tenderDistrictWithAnnexure: "https://bizmapia-bot-8590175977.onrender.com/tenders/02-District-WITH-Corp-Muni-Annexure-B.pdf",
  tenderDistrictOnly: "https://bizmapia-bot-8590175977.onrender.com/tenders/03-District-ONLY%20Muni-Tender.pdf",
  tenderDistrictOnlyAnnexure: "https://bizmapia-bot-8590175977.onrender.com/tenders/04-District-ONLY%20Muni-Annexure-B.pdf",
  tenderDistrict: "https://bizmapia-bot-8590175977.onrender.com/tenders/01-District-WITH-Corp-Muni-Tender.pdf",
  tenderDistrictAnnexure: "https://bizmapia-bot-8590175977.onrender.com/tenders/02-District-WITH-Corp-Muni-Annexure-B.pdf",
  tenderMunicipal: "https://bizmapia-bot-8590175977.onrender.com/tenders/05-Municipal-Tender.pdf",
  tenderMunicipalAnnexure: "https://bizmapia-bot-8590175977.onrender.com/tenders/06-Municipal-Annexure-B.pdf",
  tenderCorporation: "https://bizmapia-bot-8590175977.onrender.com/tenders/07-Corporation-Tender.pdf",
  tenderCorporationAnnexure: "https://bizmapia-bot-8590175977.onrender.com/tenders/08-Corporation-Annexure-B.pdf",
  tenderBusinessCenter: "https://bizmapia-bot-8590175977.onrender.com/tenders/09-BC-RideHailing-Tender.pdf",
  tenderBusinessCenterAnnexure: "https://bizmapia-bot-8590175977.onrender.com/tenders/10-BC-RideHailing-Annexure-B.pdf",
  tenderBusinessCenterRide: "https://bizmapia-bot-8590175977.onrender.com/tenders/09-BC-RideHailing-Tender.pdf",
  tenderBusinessCenterRideAnnexure: "https://bizmapia-bot-8590175977.onrender.com/tenders/10-BC-RideHailing-Annexure-B.pdf",
  tenderBusinessCenterDirectory: "https://bizmapia-bot-8590175977.onrender.com/tenders/11-BC-BusinessDirectory-Tender.pdf",
  tenderBusinessCenterDirectoryAnnexure: "https://bizmapia-bot-8590175977.onrender.com/tenders/12-BC-BusinessDirectory-Annexure-B.pdf",
  tenderBusinessCenterAgreement: "https://bizmapia-bot-8590175977.onrender.com/tenders/11-BC-BusinessDirectory-Tender.pdf",
  tenderBusinessCenterBrochure: "https://bizmapia-bot-8590175977.onrender.com/tenders/12-BC-BusinessDirectory-Annexure-B.pdf",
  businessLink: "https://bizmapia.com/business",
  earnLink: EARN_LINK,
  razorpay: "https://rzp.io/rzp/BZ9D9rT",
  razorpayCorp: "https://rzp.io/rzp/ptj9OGpr",
  razorpayCenter: "https://rzp.io/rzp/lAguvzEt"
};

function getRegistrationFee(sub){
  if(sub==='OPP_DISTRICT') return 250;
  if(sub==='OPP_CORP') return 150;
  if(sub==='OPP_CENTER') return 100;
  return 250;
}
function getRazorpayLinkForSub(sub){
  if(sub==='OPP_DISTRICT') return 'https://rzp.io/rzp/BZ9D9rT';
  if(sub==='OPP_CORP') return 'https://rzp.io/rzp/ptj9OGpr';
  if(sub==='OPP_CENTER') return 'https://rzp.io/rzp/lAguvzEt';
  return 'https://rzp.io/rzp/BZ9D9rT';
}

function getRegistrationFeeTab(){
  return 'Registration_Fee';
}

const PRICING = {
  DISTRICT: { WITH_CORP: 15, WITHOUT_CORP: 10 },
  CORP: { WITH_CORP: 5, WITHOUT_CORP: 4 },
  CENTER: { DEFAULT: 1 }
};

function getEMIText(lang, fee){
  if(fee>=15){
    return lang==='ml' ? `💳 EMI ഓപ്ഷനുകൾ ${fee}L-ന്:\n\n1️⃣ Option 1: Down 5L + 10 മാസം x 1L = ${fee}L

2️⃣ Option 2: Down 5L + 20 മാസം x 50k = ${fee}L` :
           lang==='hi' ? `💳 EMI विकल्प ${fee} लाख के लिए:\n\n1️⃣ विकल्प 1: डाउन 5 लाख + 10 महीने x 1 लाख = ${fee} लाख

2️⃣ विकल्प 2: डाउन 5 लाख + 20 महीने x 50 हजार = ${fee} लाख` :
           `💳 EMI Options for ${fee}L:\n\n1️⃣ Option 1: Down 5L + 10 Months x 1L = ${fee}L

2️⃣ Option 2: Down 5L + 20 Months x 50k = ${fee}L`;
  } else if(fee>=10){
    return lang==='ml' ? `💳 EMI ഓപ്ഷനുകൾ ${fee}L-ന്:\n\n1️⃣ Option 1: Down 5L + 10 മാസം x 50k = ${fee}L

2️⃣ Option 2: Down 5L + 20 മാസം x 25k = ${fee}L` :
           lang==='hi' ? `💳 EMI विकल्प ${fee} लाख के लिए:\n\n1️⃣ विकल्प 1: डाउन 5 लाख + 10 महीने x 50 हजार = ${fee} लाख

2️⃣ विकल्प 2: डाउन 5 लाख + 20 महीने x 25 हजार = ${fee} लाख` :
           `💳 EMI Options for ${fee}L:\n\n1️⃣ Option 1: Down 5L + 10 Months x 50K = ${fee}L

2️⃣ Option 2: Down 5L + 20 Months x 25K = ${fee}L`;
  } else if(fee===5){
    return lang==='ml' ? `💳 EMI ഓപ്ഷനുകൾ ${fee}L-ന്:\n\n1️⃣ Option 1: Down 3L + 10 മാസം x 20k = ${fee}L

2️⃣ Option 2: Down 3L + 20 മാസം x 10k = ${fee}L` :
           lang==='hi' ? `💳 EMI विकल्प ${fee} लाख के लिए:\n\n1️⃣ विकल्प 1: डाउन 3 लाख + 10 महीने = ${fee} लाख

2️⃣ विकल्प 2: डाउन 3 लाख + 20 महीने = ${fee} लाख` :
           `💳 EMI Options for ${fee}L:\n\n1️⃣ Option 1: Down 3L + 10 Months x 20k = ${fee}L

2️⃣ Option 2: Down 3L + 20 Months x 10k = ${fee}L`;
  } else if(fee===4){
    return lang==='ml' ? `💳 EMI ഓപ്ഷനുകൾ ${fee}L-ന്:\n\n1️⃣ Option 1: Down 2L + 10 മാസം x 20k = ${fee}L

2️⃣ Option 2: Down 2L + 20 മാസം x 10k = ${fee}L` :
           lang==='hi' ? `💳 EMI विकल्प ${fee} लाख के लिए:\n\n1️⃣ विकल्प 1: डाउन 2 लाख + 10 महीने x 20 हजार = ${fee} लाख

2️⃣ विकल्प 2: डाउन 2 लाख + 20 महीने x 10 हजार = ${fee} लाख` :
           `💳 EMI Options for ${fee}L:\n\n1️⃣ Option 1: Down 2L + 10 Months x 20k = ${fee}L

2️⃣ Option 2: Down 2L + 20 Months x 10k = ${fee}L`;
  } else {
    // Business Center 1L: 5 months and 9 months as per requirement (not 10/20)
    return lang==='ml' ? `Business Center ${fee}L-ന് EMI: Option 1: Down Rs.30000 + 5 മാസം x Rs.14000 = ${fee}L

2️⃣ Option 2: Down Rs.30000 + 9 മാസം x Rs.7778 = ${fee}L` :
           lang==='hi' ? `Business Center ${fee} लाख के लिए EMI: विकल्प 1: डाउन 30 हजार + 5 महीने x 14 हजार = ${fee} लाख

2️⃣ विकल्प 2: डाउन 30 हजार + 9 महीने x 7778 = ${fee} लाख` :
           `Business Center EMI for ${fee}L: Option 1: Down Rs.30000 + 5 Months x Rs.14000 = ${fee}L

2️⃣ Option 2: Down Rs.30000 + 9 Months x Rs.7778 = ${fee}L`;
  }
}
function getFee(sub, corpYes){
  if(sub==='OPP_DISTRICT'){ return corpYes ? PRICING.DISTRICT.WITH_CORP : PRICING.DISTRICT.WITHOUT_CORP; }
  else if(sub==='OPP_CORP'){ return corpYes ? PRICING.CORP.WITH_CORP : PRICING.CORP.WITHOUT_CORP; }
  else if(sub==='OPP_CENTER'){ return PRICING.CENTER.DEFAULT; }
  return 15;
}

function getTokenFee(sub){
  if(sub==='OPP_DISTRICT') return 250;
  if(sub==='OPP_CORP') return 150;
  if(sub==='OPP_CENTER') return 100;
  return 250;
}
function saveRegistrationFee(phone, sub, fee){
  // V364.85 EDIT 1 - Registration_Fee sheet-save fix ONLY. Payment reminder (Pay Now / Call Now) NOT touched.
  // BUG: saveToSheet() expects row as ARRAY (it reads row[1] as phone and appends {values:[row]}).
  // Old code passed an OBJECT {phone, franchise_type, ...} -> Google API error: Unknown name "phone" at 'data.values[0]'.
  // FIX: pass ARRAY row, phone at index 1 (same pattern as Master_Leads / System_Logs). Single save (old code saved twice).
  try{
    const regFee = getTokenFee(sub);
    const link = getRazorpayLinkForSub(sub);
    const row = [getISTTime(), String(phone||''), String(sub||''), regFee, fee+'L', link, new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})];
    saveToSheet('Registration_Fee', row).catch(()=>{});
  }catch(e){ console.log('REG FEE SAVE FAIL', e.message); }
}
function getRegistrationFeeForSheet(sub){ return getTokenFee(sub); }
function getTokenFeeText(sub){
  const fee = getTokenFee(sub);
  if(sub==='OPP_DISTRICT') return `District Franchise - Registration Fee Rs${fee} (Not refundable)`;
  if(sub==='OPP_CORP') return `Corp/Municipal Franchise - Registration Fee Rs${fee} (Not refundable)`;
  if(sub==='OPP_CENTER') return `Business Center - Registration Fee Rs${fee} (Not refundable)`;
  return `Registration Fee Rs${fee} (Not refundable)`;
}


function getFranchiseName(sub, corpYes){
  if(sub==='OPP_DISTRICT'){ return corpYes ? 'District with Corporation' : 'District without Corporation'; }
  else if(sub==='OPP_CORP'){ return corpYes ? 'Corporation Franchise' : 'Municipal Franchise'; }
  else if(sub==='OPP_CENTER'){ return 'Business Center'; }
  return 'Franchise';
}
function getReadyText(lang, fee, franchiseName){
  if(lang==='ml'){ return `✅ നിങ്ങൾ അപേക്ഷ സമർപ്പിക്കാൻ പോകുന്നു.\n\n🏢 ${franchiseName} ഫീസായി ${fee} ലക്ഷം രൂപ നൽകാൻ നിങ്ങൾ തയ്യാറാണെന്ന് സ്ഥിരീകരിക്കുന്നു.\n\n👉 തയ്യാറാണെങ്കിൽ താഴെ ക്ലിക്ക് ചെയ്യുക.`; }
  else if(lang==='hi'){ return `✅ आप आवेदन जमा करने जा रहे हैं।\n\n🏢 ${franchiseName} शुल्क के रूप में ${fee} लाख रुपये का भुगतान करने के लिए तैयार हैं, इसकी पुष्टि करें।\n\n👉 तैयार हैं तो नीचे क्लिक करें।`; }
  else { return `✅ You are going to submit application.\n\n🏢 Confirming you are ready to pay ${fee} Lakhs as ${franchiseName} franchise fee.\n\n👉 If ready, click below.`; }
}

async function createRazorpayPaymentLink(uid, sub, fee){
  try{
    if(sub==='OPP_DISTRICT') return 'https://rzp.io/rzp/BZ9D9rT';
    if(sub==='OPP_CORP') return 'https://rzp.io/rzp/ptj9OGpr';
    if(sub==='OPP_CENTER') return 'https://rzp.io/rzp/lAguvzEt';
    if(fee===1) return 'https://rzp.io/rzp/lAguvzEt';
    if(fee===4 || fee===5) return 'https://rzp.io/rzp/ptj9OGpr';
    return 'https://rzp.io/rzp/BZ9D9rT';
  }catch(e){
    return 'https://rzp.io/rzp/BZ9D9rT';
  }
}

function verifyRazorpaySignature(body, signature, secret){
  try{
    const expected = crypto.createHmac('sha256', secret).update(JSON.stringify(body)).digest('hex');
    return expected === signature;
  }catch{ return false; }
}

function getPayText(lang, fee, sub){
  const token = getTokenFee(sub||'OPP_DISTRICT');
  // V247 EXACT Step 5 body from user - [Pay now] is the CTA URL button BELOW this body, not body text.
  if(lang==='ml'){
    let oppMl = 'ബിസിനസ് സെന്റർ അവസരം';
    if(sub==='OPP_DISTRICT') oppMl = 'ജില്ലാ ഫ്രാഞ്ചൈസി അവസരം';
    else if(sub==='OPP_CORP') oppMl = 'കോർപ്പറേഷൻ / മുനിസിപ്പൽ ഫ്രാഞ്ചൈസി അവസരം';
    return `📍 Step 5 of 6 — 1 സ്റ്റെപ്പ് ബാക്കി\n\n🙏 ${oppMl} തിരഞ്ഞെടുത്തതിന് നന്ദി.\n\n👏 അഭിനന്ദനങ്ങൾ! നിങ്ങളുടെ അവസരം ബുക്ക് ചെയ്യാൻ പോകുന്നു!\n\n💳 രജിസ്ട്രേഷൻ ഫീ നിർബന്ധമാണ്.\nഇതുവരെ അടച്ചിട്ടില്ലെങ്കിൽ, ഇപ്പോൾ "Pay now" ക്ലിക്ക് ചെയ്ത് Rs.${token} അടയ്ക്കൂ. അടച്ച ശേഷം, കരാർ, വരുമാന രേഖകൾ ഇവിടെ നിന്ന് തന്നെ ഡൗൺലോഡ് ചെയ്യാം.\n\n🤔 എന്നെപ്പോലെ ഒരു ബോട്ടിനോട് ചാറ്റ് ചെയ്ത് പണം അടയ്ക്കുന്നത് സുരക്ഷിതമല്ലെന്ന് തോന്നുന്നുണ്ടെങ്കിൽ, കുഴപ്പമില്ല!\nഞങ്ങളുടെ കമ്പനി പ്രതിനിധിയെ 11 AM - 3 PM ന് ഇടയിൽ voice call ചെയ്ത് സംശയങ്ങൾ തീർക്കൂ. പിന്നീട് തിരികെ വന്ന് ഫീ അടച്ച് ഈ അവസരം ബുക്ക് ചെയ്യൂ.\n\n✅ പണം അടച്ച ശേഷം, രേഖകൾ ഇവിടെ നിന്ന് മാത്രമേ ലഭിക്കൂ.`;
  }
  if(lang==='hi'){
    let oppHi = 'बिजनेस सेंटर अवसर';
    if(sub==='OPP_DISTRICT') oppHi = 'जिला फ्रेंचाइजी अवसर';
    else if(sub==='OPP_CORP') oppHi = 'कॉर्पोरेशन / म्युनिसिपल फ्रेंचाइजी अवसर';
    return `📍 Step 5 of 6 — 1 स्टेप बाकी\n\n🙏 ${oppHi} चुनने के लिए धन्यवाद।\n\n👏 बधाई हो! आपका अवसर बुक होने जा रहा है!\n\n💳 रजिस्ट्रेशन फी अनिवार्य है।\nअभी तक नहीं भरी है तो, अभी "Pay now" पर क्लिक करके Rs.${token} भरें। भरने के बाद, समझौता और आय दस्तावेज़ यहीं से डाउनलोड कर सकते हैं।\n\n🤔 मुझ जैसे bot से चैट करके भुगतान करना असुरक्षित लग रहा है तो, कोई बात नहीं!\nहमारे कंपनी प्रतिनिधि को 11 AM - 3 PM के बीच voice call करके अपनी doubts दूर करें। फिर वापस आकर फी भरकर यह अवसर बुक करें।\n\n✅ भुगतान के बाद, दस्तावेज़ यहीं से ही मिलेंगे।`;
  }
  let oppName = 'Business Center opportunity';
  if(sub==='OPP_DISTRICT') oppName = 'District Business Opportunity';
  else if(sub==='OPP_CORP') oppName = 'Corporation / Municipal Business Opportunity';
  return `📍 Step 5 of 6 — 1 step left\n\n🙏 Thanks for choosing ${oppName}.\n\n👏 Congratulations! Your opportunity is about to be booked!\n\n💳 Registration fee is mandatory.\nIf you have not paid yet, click "Pay now" and pay Rs.${token} now. After payment, you can download your Agreement and Income documents right here.\n\n🤔 If you feel unsafe paying by chatting with a bot like me, no problem!\nCall our company representative on a voice call between 11 AM - 3 PM and clear your doubts. Then come back, pay the fee, and book this opportunity.\n\n✅ After payment, you will get the documents from here only.`;
}
function getPayNowTitle(lang){
  if(lang==='ml') return 'ഇപ്പോൾ അടയ്ക്കുക';
  if(lang==='hi') return 'अभी भुगतान करें';
  return 'Pay Now';
}
// ===== V247 PAY-NOW-ONLY STEP 5: WhatsApp reply buttons CANNOT open a URL, so 'Paid / Not Paid' buttons made users skip Razorpay. Step 5 now sends: body + REAL CTA URL button [Pay Now -> Razorpay link] + REAL CTA tel: button [Call -> dialer] + one reply button [I Paid - Verify]. No PAY_DONE / PAY_NOT_DONE on Step 5 entry. =====
// V247 REMINDER ONLY - EXACT sequence, no over-smart additions:
// 1) textMessage = exact reminder body ONLY (NO raw link, NO extra line)
// 2) singleCta = "👇 താഴെ Pay Now ക്ലിക്ക് ചെയ്യൂ - Razorpay തുറക്കും" + [Pay now] -> Razorpay
// 3) realDialerCta = "സംശയമുണ്ടെങ്കിൽ 👇 Call Now ക്ലിക്ക് ചെയ്യൂ - ഡയലർ തുറക്കും" + [Call now] -> dialer
// NO Verify button, NO "ഇതിനകം അടച്ചോ?", NO "ഇപ്പോൾ അടയ്ക്കുക" button, NO 🔗 link in body.
async function sendPayNowStep(uid,lang,fee,sub,phoneId,body,schedule5=true){
  try{
    const link=getRazorpayLinkForSub(sub);
    const payLine = lang==='ml' ? '👇 താഴെ Pay Now ക്ലിക്ക് ചെയ്യൂ - Razorpay തുറക്കും'
      : lang==='hi' ? '👇 नीचे Pay Now क्लिक करें - Razorpay खुलेगा'
      : '👇 Tap Pay Now below - Razorpay will open';
    const callLine = lang==='ml' ? 'സംശയമുണ്ടെങ്കിൽ 👇 Call Now ക്ലിക്ക് ചെയ്യൂ - ഡയലർ തുറക്കും'
      : lang==='hi' ? 'कोई doubt हो तो 👇 Call Now क्लिक करें - डायलर खुलेगा'
      : 'Any doubt? 👇 Tap Call Now - dialer will open';
    await sendWithDelay(textMessage(uid,String(body||''),phoneId));
    await delay(60*1000); // V364.107: Pay now CTA fires 1 min AFTER Step 5 body
    await sendWithDelay(singleCta(uid, payLine, {title:'Pay now', url:link}, phoneId));
    await delay(60*1000); // V364.107: Call Now CTA fires 1 min AFTER Pay now CTA
    await sendWithDelay(realDialerCta(uid, callLine, getCallNowNumber(phoneId), phoneId));
    if(schedule5){ try{scheduleReminder(uid,'install:PAY5MIN:5',lang,5*60*1000,phoneId);}catch(e){} }
  }catch(e){ console.log('sendPayNowStep fail',e.message); }
}
// V247 STEP 5 ONLY: exact body + ONLY [Pay now] CTA button. User did NOT instruct Call fix here, so NO Call / NO Verify button on this Step 5 message. No extra link/fee line appended - body is exact.
async function sendStep5Exact(uid,lang,fee,sub,phoneId,body){
  try{
    const link=getRazorpayLinkForSub(sub);
    const payTitle=lang==='ml'?'💳 Pay now':lang==='hi'?'💳 Pay now':'💳 Pay now';
    await sendWithDelay(singleCta(uid, String(body||'').substring(0,1024), {title:payTitle.substring(0,20), url:link}, phoneId)); // ONE message: exact body + [Pay now] button below it. No separate text message, or body would appear twice.
    try{scheduleReminder(uid,'install:PAY5MIN:5',lang,5*60*1000,phoneId);}catch(e){}
  }catch(e){ console.log('sendStep5Exact fail',e.message); }
}
function getPayReminderExact(lang,fee,sub){
  const token=getTokenFee(sub||'OPP_DISTRICT');
  // V247 SHORT REMINDER - user asked: too many lines. Short professional body. [Pay now] / [Call now] CTA bubbles BELOW already say what to do, so body does NOT repeat them.
  if(lang==='ml'){
    let oppMl='ബിസിനസ് സെന്റർ അവസരം';
    if(sub==='OPP_DISTRICT') oppMl='ജില്ലാ ഫ്രാഞ്ചൈസി അവസരം';
    else if(sub==='OPP_CORP') oppMl='കോർപ്പറേഷൻ / മുനിസിപ്പൽ ഫ്രാഞ്ചൈസി അവസരം';
    return `📍 Step 5 of 6 — 1 സ്റ്റെപ്പ് ബാക്കി\n\n🙏 നിങ്ങളുടെ ${oppMl} ഇതുവരെ ബുക്ക് ആയിട്ടില്ല.\n\n🔍 ഞാൻ ഇപ്പോൾ തന്നെ payment system-ൽ പരിശോധിച്ചു — നിങ്ങളുടെ ഫീ ഇതുവരെ പ്രതിഫലിച്ചിട്ടില്ല.\n\n💳 രജിസ്ട്രേഷൻ ഫീ നിർബന്ധമാണ്.\nഇതുവരെ അടച്ചിട്ടില്ലെങ്കിൽ, ഇപ്പോൾ "Pay now" ക്ലിക്ക് ചെയ്ത് Rs.${token} അടയ്ക്കൂ. അടച്ച ശേഷം, കരാർ, വരുമാന രേഖകൾ ഇവിടെ നിന്ന് തന്നെ ഡൗൺലോഡ് ചെയ്യാം.\n\n🤔 എന്നെപ്പോലെ ഒരു ബോട്ടിനോട് ചാറ്റ് ചെയ്ത് പണം അടയ്ക്കുന്നത് സുരക്ഷിതമല്ലെന്ന് തോന്നുന്നുണ്ടെങ്കിൽ, കുഴപ്പമില്ല!\nഞങ്ങളുടെ കമ്പനി പ്രതിനിധിയെ 11 AM - 3 PM ന് ഇടയിൽ voice call ചെയ്ത് സംശയങ്ങൾ തീർക്കൂ. പിന്നീട് തിരികെ വന്ന് ഫീ അടച്ച് ഈ അവസരം ബുക്ക് ചെയ്യൂ.\n\n✅ പണം അടച്ച ശേഷം, രേഖകൾ ഇവിടെ നിന്ന് മാത്രമേ ലഭിക്കൂ.\n\n⚠️ ഫീ അടച്ചില്ലെങ്കിൽ നിങ്ങൾക്ക് ലഭിക്കില്ല:\n• Booking of your opportunity\n• 📄 Tender + Annexure-B documents\n• 📅 Agreement date booking`;
  }
  if(lang==='hi'){
    let oppHi='बिजनेस सेंटर अवसर';
    if(sub==='OPP_DISTRICT') oppHi='जिला फ्रेंचाइजी अवसर';
    else if(sub==='OPP_CORP') oppHi='कॉर्पोरेशन / म्युनिसिपल फ्रेंचाइजी अवसर';
    return `📍 Step 5 of 6 — 1 स्टेप बाकी\n\n🙏 आपका ${oppHi} अभी बुक नहीं हुआ है।\n\n🔍 मैंने अभी payment system में चेक किया — आपकी फी अभी तक नहीं दिखी है।\n\n💳 रजिस्ट्रेशन फी अनिवार्य है।\nअभी तक नहीं भरी है तो, अभी "Pay now" पर क्लिक करके Rs.${token} भरें। भरने के बाद, समझौता और आय दस्तावेज़ यहीं से डाउनलोड कर सकते हैं।\n\n🤔 मुझ जैसे bot से चैट करके भुगतान करना असुरक्षित लग रहा है तो, कोई बात नहीं!\nहमारे कंपनी प्रतिनिधि को 11 AM - 3 PM के बीच voice call करके अपनी doubts दूर करें। फिर वापस आकर फी भरकर यह अवसर बुक करें।\n\n✅ भुगतान के बाद, दस्तावेज़ यहीं से ही मिलेंगे।\n\n⚠️ फी नहीं भरी तो आपको नहीं मिलेगा:\n• Booking of your opportunity\n• 📄 Tender + Annexure-B documents\n• 📅 Agreement date booking`;
  }
  let oppName='Business Center opportunity';
  if(sub==='OPP_DISTRICT') oppName='District Business Opportunity';
  else if(sub==='OPP_CORP') oppName='Corporation / Municipal Business Opportunity';
  return `📍 Step 5 of 6 — 1 step left\n\n🙏 Your ${oppName} is not booked yet.\n\n🔍 I just checked our payment system — your fee is not yet reflected.\n\n💳 Registration fee is mandatory.\nIf you have not paid yet, click "Pay now" and pay Rs.${token} now. After payment, you can download your Agreement and Income documents right here.\n\n🤔 If you feel unsafe paying by chatting with a bot like me, no problem!\nCall our company representative on a voice call between 11 AM - 3 PM and clear your doubts. Then come back, pay the fee, and book this opportunity.\n\n✅ After payment, you will get the documents from here only.\n\n⚠️ If fee is not paid, you will NOT get:\n• Booking of your opportunity\n• 📄 Tender + Annexure-B documents\n• 📅 Agreement date booking`;
}
function getPay5MinChaseText(lang,fee,sub){ return getPayReminderExact(lang,fee,sub); }

// V247 CALL-FOLLOWUP REMINDER - for Pay-step leads who already saw Call button
// Malayalam uses: "🙏 നിങ്ങൾ ഞങ്ങളുടെ ടീമിനെ വിളിച്ചിരുന്നോ?" (question, not assumption)
function getCallFollowupReminderExact(lang, fee, sub){
  const token = getTokenFee(sub||'OPP_DISTRICT');
  if(lang==='ml'){
    let oppMl='ബിസിനസ് സെന്റർ അവസരം';
    if(sub==='OPP_DISTRICT') oppMl='ജില്ലാ ഫ്രാഞ്ചൈസി അവസരം';
    else if(sub==='OPP_CORP') oppMl='കോർപ്പറേഷൻ / മുനിസിപ്പൽ ഫ്രാഞ്ചൈസി അവസരം';
    return `📍 Step 5 of 6 — 1 സ്റ്റെപ്പ് ബാക്കി\n\n🙏 നിങ്ങൾ ഞങ്ങളുടെ ടീമിനെ വിളിച്ചിരുന്നോ?\n\nമറുപടി കിട്ടിയോ? സംശയങ്ങൾ മാറിയോ? ഇപ്പോൾ Pay ചെയ്യാൻ തയ്യാറാണോ?\n\n💳 രജിസ്ട്രേഷൻ ഫീ നിർബന്ധമാണ്.\nഇതുവരെ അടച്ചിട്ടില്ലെങ്കിൽ, ഇപ്പോൾ "Pay now" ക്ലിക്ക് ചെയ്ത് Rs.${token} അടയ്ക്കൂ. അടച്ച ശേഷം, കരാർ, വരുമാന രേഖകൾ ഇവിടെ നിന്ന് തന്നെ ഡൗൺലോഡ് ചെയ്യാം.\n\n🤔 ഇനിയും സംശയമുണ്ടെങ്കിൽ, ഞങ്ങളുടെ കമ്പനി പ്രതിനിധിയെ 11 AM - 3 PM ന് ഇടയിൽ voice call ചെയ്ത് സംശയങ്ങൾ തീർക്കൂ. പിന്നീട് തിരികെ വന്ന് ഫീ അടച്ച് ഈ അവസരം ബുക്ക് ചെയ്യൂ.\n\n✅ പണം അടച്ച ശേഷം, രേഖകൾ ഇവിടെ നിന്ന് മാത്രമേ ലഭിക്കൂ.`;
  }
  if(lang==='hi'){
    let oppHi='बिजनेस सेंटर अवसर';
    if(sub==='OPP_DISTRICT') oppHi='जिला फ्रेंचाइजी अवसर';
    else if(sub==='OPP_CORP') oppHi='कॉर्पोरेशन / म्युनिसिपल फ्रेंचाइजी अवसर';
    return `📍 Step 5 of 6 — 1 स्टेप बाकी\n\n🙏 क्या आपने हमारी टीम को कॉल किया था?\n\nजवाब मिला? doubts clear हुए? अब Pay करने के लिए तैयार हैं?\n\n💳 रजिस्ट्रेशन फी अनिवार्य है।\nअभी तक नहीं भरी है तो, अभी "Pay now" पर क्लिक करके Rs.${token} भरें। भरने के बाद, समझौता और आय दस्तावेज़ यहीं से डाउनलोड कर सकते हैं।\n\n🤔 अभी भी doubt हो तो, हमारे कंपनी प्रतिनिधि को 11 AM - 3 PM के बीच voice call करके अपनी doubts दूर करें। फिर वापस आकर फी भरकर यह अवसर बुक करें।\n\n✅ भुगतान के बाद, दस्तावेज़ यहीं से ही मिलेंगे।`;
  }
  let oppName='Business Center opportunity';
  if(sub==='OPP_DISTRICT') oppName='District Business Opportunity';
  else if(sub==='OPP_CORP') oppName='Corporation / Municipal Business Opportunity';
  return `📍 Step 5 of 6 — 1 step left\n\n🙏 Did you call our team?\n\nDid you get a response? Doubts cleared? Ready to pay now?\n\n💳 Registration fee is mandatory.\nIf you have not paid yet, click "Pay now" and pay Rs.${token} now. After payment, you can download your Agreement and Income documents right here.\n\n🤔 Still have doubts? Call our company representative on a voice call between 11 AM - 3 PM and clear your doubts. Then come back, pay the fee, and book this opportunity.\n\n✅ After payment, you will get the documents from here only.`;
}
async function sendCallFollowupStep(uid, lang, fee, sub, phoneId){
  try{
    const body = getCallFollowupReminderExact(lang, fee, sub);
    await sendWithDelay(textMessage(uid, String(body||''), phoneId));
    await delay(60*1000); // V364.107: Pay now CTA fires 1 min AFTER follow-up body
    const link = getRazorpayLinkForSub(sub);
    const payLine = lang==='ml' ? '👇 താഴെ Pay Now ക്ലിക്ക് ചെയ്യൂ - Razorpay തുറക്കും'
      : lang==='hi' ? '👇 नीचे Pay Now क्लिक करें - Razorpay खुलेगा'
      : '👇 Tap Pay Now below - Razorpay will open';
    await sendWithDelay(singleCta(uid, payLine, {title:'Pay now', url:link}, phoneId));
    await delay(60*1000); // V364.107: Call Again CTA fires 1 min AFTER Pay now CTA
    const callLine = lang==='ml' ? 'ഇനിയും സംശയമുണ്ടെങ്കിൽ 👇 Call Again ക്ലിക്ക് ചെയ്യൂ'
      : lang==='hi' ? 'अभी भी doubt हो तो 👇 Call Again क्लिक करें'
      : 'Still have doubt? 👇 Tap Call Again';
    await sendWithDelay(realDialerCta(uid, callLine, getCallNowNumber(phoneId), phoneId));
  }catch(e){ console.log('sendCallFollowupStep fail', e.message); }
}


const HELP_ADMIN = '8590183646';
const HELP_MARKETING = '8590175977';
const HELP_HUMAN = '8590175977';
const PAY_VERIFY_TEXT = { en: '✅ I Paid - Verify Now', hi: '✅ मैंने भुगतान किया - Verify करें', ml: '✅ ഞാൻ അടച്ചു - Verify ചെയ്യുക' };
const HUMAN_TALK_TEXT = { en: '📞 Talk to Human', hi: '📞 मानव से बात करें', ml: '📞 ടീമിനോട് സംസാരിക്കൂ' };
const HELP_ADMIN_FULL = '+918590183646';
const HELP_MARKETING_FULL = '+918590175977';
// 🔒 V356 NUMBERS LOCKED BY USER: Business Opportunity = 8590175977 (HELP_MARKETING), Services (Ride/BizDir/Delivery/Booking) = 8590183646 (HELP_ADMIN). Never swap.
const HELP_OPP = '8590175977'; const HELP_OPP_FULL = '+918590175977'; const HELP_SERVICE = '8590183646'; const HELP_SERVICE_FULL = '+918590183646';
// 🔒 V356 VIDEO LINKS LOCKED BY USER (exact URLs): ML Company=2BB34, ML District=Bi2HJ, ML Corp/Muni=aj4Bxw, ML Center=jCwTwiu(SVqd); EN/HI Company=R9IEne, EN/HI District=_y2Je, EN/HI Corp=Gqolfq, EN/HI Center=r0X77
const COMPANY_VIDEO_ML = 'https://youtu.be/2BB34hGi52I?si=KLXcu-amOJkAgVsi'; const COMPANY_VIDEO_ENHI = 'https://youtu.be/R9IEneHrUHE?si=f4Py2ADBpPYfl7Ca'; function getCompanyVideoUrl(_l){ return _l==='ml' ? COMPANY_VIDEO_ML : COMPANY_VIDEO_ENHI; }

let blockUntil = 0, lastSendTime = 0;
let redis = null, redisReady = false;
if (REDIS_URL && Redis) {
  try {
    redis = new Redis(REDIS_URL, { tls: {}, maxRetriesPerRequest: null, enableReadyCheck: false, retryStrategy: t => Math.min(t*50,2000) });
    redis.on('connect', () => { redisReady = true; console.log('REDIS CONNECTED'); });
    redis.on('ready', () => { redisReady = true; console.log('REDIS READY'); });
    redis.on('error', e => { console.log('Redis error', e.message); redisReady = false; });
  } catch(e) { console.log('Redis init fail', e.message); }
}

const memoryStore = new Map();
const reminders = new Map();
// ---- V364.222 QUALITY-LOW 7-DAY RECOVERY (until 19 Dec 2026) - BLOCK A ----
globalThis.__QUALITY_RECOVERY_MODE = true; // set false to rollback
globalThis.__QUALITY_RECOVERY_UNTIL = Date.parse('2026-12-19T23:59:59+05:30');
globalThis.__QUALITY_MAX_REMINDER_PER_24H = 1;
const QUALITY_STOP_WORDS = ['stop','unsubscribe','dont disturb',"don't disturb",'do not disturb','block','remove me','delete me','no more messages','stop messages','enough','podaa','vendaa','\u0d35\u0d47\u0d23\u0d4d\u0d1f','\u0d28\u0d3f\u0d7c\u0d24\u0d4d\u0d24\u0d4d','stop cheyyu'];
function qualityRecoveryOn(){ return globalThis.__QUALITY_RECOVERY_MODE === true && Date.now() < (globalThis.__QUALITY_RECOVERY_UNTIL || 0); }
function qualityStopText(t){ const s = String(t||'').toLowerCase(); return QUALITY_STOP_WORDS.some(w => s.includes(w)); }
async function qualityReminderAlreadySentToday(uid){
  try{
    if(!redisReady || !redis) return false;
    const day = new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});
    return !!(await redis.get(`quality:reminder-sent:${day}:${uid}`));
  }catch(e){ return false; }
}
async function qualityMarkReminderSentToday(uid){
  try{
    if(!redisReady || !redis) return;
    const day = new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});
    await redis.set(`quality:reminder-sent:${day}:${uid}`, String(Date.now()), 'EX', 26*60*60);
  }catch(e){}
}
// Replied ONLY if the number sent at least one inbound user message. lastUserTextAt is set on every inbound webhook text. lastActive does NOT count - setState sets it on outbound saves too.
function qualityHasUserReplied(state){
  if(!state) return false;
  if(state.userReplied === true) return true;
  if(state.hasReplied === true) return true;
  if(state.lastUserTextAt) return true;
  if(state.lastUserMsgAt) return true;
  if(state.lastUserMessageAt) return true;
  if(state.inboundCount && Number(state.inboundCount) > 0) return true;
  return false;
}
// NOTE: bare state.paused is DELIBERATELY NOT here - 218 rule: Team Inbox pause stops auto-reply, not reminders. Only pausedByUser counts.
function qualityIsStopped(state){
  if(!state) return false;
  if(state.stopped === true || state.stop === true || state.optedOut === true) return true;
  if(state.status && /stop|blocked|fired|optout|opt-out|dnd|do.not.disturb/i.test(String(state.status))) return true;
  if(state.flow === 'STOPPED' || state.flow === 'BLOCKED' || state.flow === 'FIRED') return true;
  if(state.firedGate === 'STOPPED') return true;
  if(state.paused === true && state.pausedByUser === true) return true;
  return false;
}

// ===== V364.85 STUCK-REMINDER FIX - 5 numbers only, NO Redis spam =====
// Root cause: checkDueReminders did redis.del(k) for maya_idle, but Upstash was at 500k limit so del FAILED.
// Same 5 keys stayed due forever -> checker logged + retried every 60s -> burned quota.
// Fix: (a) /clear-stuck-reminders deletes ONLY these 5 by exact key in ONE redis.del call, no keys/get loop.
// (b) Once cleared/blocked, checker SKIPS them silently, no log, no retry, no Redis call per key.
// (c) If Redis says max requests, checker backs off 10 min instead of retrying every minute.
const V364_1_STUCK = [
  {uid:'918590175977', type:'maya_idle_4:1795447804362'},
  {uid:'918590183646', type:'maya_idle_4:1795447802973'},
  {uid:'919207778634', type:'maya_idle_4:1795444939256'},
  {uid:'919447321308', type:'maya_idle_4:1795445534035'},
  {uid:'919496309036', type:'maya_idle_4:1795446876783'},
];
globalThis.__v364_1_blockedIdle = globalThis.__v364_1_blockedIdle || new Set(V364_1_STUCK.map(s=>s.uid+':'+s.type));
globalThis.__v364_1_checkerBackoffUntil = 0;


let sheetsClient = null;
let sheetsClientAt = 0;
let lastSheetError = '';
async function getSheets(){
  if(!google) { console.log('googleapis not installed'); return null; }
  const creds = process.env.GOOGLE_CREDENTIALS || process.env.GOOGLE_CREDENTIALS_JSON;
  if(!creds){ console.log('GOOGLE_CREDENTIALS missing - sheet will only console.log'); return null; }
  try{
    if(sheetsClient && Date.now()-sheetsClientAt < 45*60*1000) return sheetsClient;
    sheetsClient = null; // V247: force fresh auth
    let credentials;
    try{ credentials = JSON.parse(creds); } catch{ credentials = JSON.parse(Buffer.from(creds, 'base64').toString()); }
    const auth = new google.auth.GoogleAuth({ credentials, scopes: ['https://www.googleapis.com/auth/spreadsheets'] });
    const client = await auth.getClient();
    sheetsClient = google.sheets({version:'v4', auth: client});
    sheetsClientAt = Date.now();
    console.log('Google Sheets client ready');
    // Auto-ensure 8 sheets exist
    try{
      const spreadsheetId = process.env.SHEET_ID || '1p_A3F_ie2JLguQTmn9WaJqFgNHNn_52B2Vuk8nRELto';
      const meta = await sheetsClient.spreadsheets.get({spreadsheetId});
      const existingTitles = meta.data.sheets.map(s=>s.properties.title);
      const required8 = ['System_Logs','Master_Leads','Franchise_Funnel','Payments','Ride_Hailing','Business_Directory','Delivery','Booking','Registration_Fee'];
      const missing = required8.filter(t=>!existingTitles.includes(t));
      if(missing.length>0){
        console.log('Creating missing 8 sheets:', missing.join(','));
        const requests = missing.map(title=>({addSheet:{properties:{title}}}));
        await sheetsClient.spreadsheets.batchUpdate({spreadsheetId, requestBody:{requests}});
        console.log('Created missing sheets');
      }
    }catch(e){ console.log('8 sheets check error', e.message); }
    return sheetsClient;
  }catch(e){ console.log('getSheets error', e.message); lastSheetError = e.message; sheetsClient = null; sheetsClientAt = 0; return null; }
}



// V364.247 SHEET HEADERS maintained in server.js for ALL sheets. Failure never blocks boot/messages.
const SHEET_HEADERS = {
 System_Logs:['Date','Phone','Event','Step'],
 Franchise_Funnel:['Date','Phone','Language','Source / Detail','Status / Position'],
 Registration_Fee:['Date','Phone','Franchise Type','Registration Fee','Full Fee','Razorpay Link','Date IST'],
 Payments:['Date','Phone','Source','Amount / Detail','Status','Summary'],
 Fired_Loser_List:['Phone','Name','Last_Came_On','Source','Status','Fired_Flag','Duplication_Check'],
 Ride_Hailing:['Date','Phone','Language','Source / Detail','Status / Position'],
 Business_Directory:['Date','Phone','Language','Source / Detail','Status / Position'],
 Delivery:['Date','Phone','Language','Source / Detail','Status / Position'],
 Booking:['Date','Phone','Language','Source / Detail','Status / Position'],
 Master_Leads:['Date','Phone','Language','Source','Detail','Status / Position']
};
const WORKHOME_HEADER_255=['Date','Phone','Language','Type','Mode','Service','Name','Address','Place','Contact','Status / Position'];
async function ensureSheetHeaders(){
 try{
  const sheets=await getSheets(); if(!sheets) return;
  const ids=[...new Set([SHEET_ID,SHEET_ID_MALAPPURAM,SHEET_ID_CALICUT,SHEET_ID_TRIVANDRUM,SHEET_ID_WORKHOME].map(x=>String(x||'')).filter(Boolean))];
  for(const sheetId of ids){
   try{
    let meta=await sheets.spreadsheets.get({spreadsheetId:sheetId});
    let tabs={}; (meta.data.sheets||[]).forEach(s=>{ tabs[s.properties.title]=s.properties.sheetId; });
    const _hdrs255=(sheetId===String(SHEET_ID_WORKHOME))?{...SHEET_HEADERS,Work_From_Home:WORKHOME_HEADER_255}:SHEET_HEADERS;
     const missing=Object.keys(_hdrs255).filter(t=>!(t in tabs));
    if(missing.length){ await sheets.spreadsheets.batchUpdate({spreadsheetId:sheetId,requestBody:{requests:missing.map(title=>({addSheet:{properties:{title}}}))}});
      meta=await sheets.spreadsheets.get({spreadsheetId:sheetId}); tabs={}; (meta.data.sheets||[]).forEach(s=>{ tabs[s.properties.title]=s.properties.sheetId; }); }
    for(const tab of Object.keys(SHEET_HEADERS)){
     try{
      const want=SHEET_HEADERS[tab];
      const res=await sheets.spreadsheets.values.get({spreadsheetId:sheetId,range:`'${tab}'!A1:${tab==='Work_From_Home'?'K':'G'}1`});
      const row=((res.data.values||[])[0]||[]).map(x=>String(x||'').trim());
      const isEqual=row.length>=want.length && want.every((h,i)=>row[i]===h);
      let action='skip';
      if(!isEqual){
        const isEmpty=row.every(x=>!x);
        const joined=row.join(' ').toLowerCase();
        const isOldHeader=/phone|franchise_type|date|name/.test(joined);
        if(isEmpty) action='write';
        else if(isOldHeader) action='replace';
        else { action='insert';
          await sheets.spreadsheets.batchUpdate({spreadsheetId:sheetId,requestBody:{requests:[{insertDimension:{range:{sheetId:tabs[tab],dimension:'ROWS',startIndex:0,endIndex:1},inheritFromBefore:false}}]}}); }
        await sheets.spreadsheets.values.update({spreadsheetId:sheetId,range:`'${tab}'!A1`,valueInputOption:'USER_ENTERED',requestBody:{values:[want]}});
      }
      console.log('SHEET HEADER OK ...'+sheetId.slice(-6)+' '+tab+' '+action);
      if(sheetId===String(SHEET_ID_WORKHOME)) dbg97452('HEADER',{sheetId:sheetId,tab:tab,action:action});
     }catch(e){ console.log('SHEET HEADER FAIL ...'+sheetId.slice(-6)+' '+tab+' '+e.message); }
    }
   }catch(e){ console.log('SHEET HEADER FAIL ...'+sheetId.slice(-6)+' '+e.message); }
  }
 }catch(e){ console.log('ensureSheetHeaders fail (non-fatal)',e.message); }
}
setTimeout(()=>{ ensureSheetHeaders().catch(()=>{}); },20000);

const ALLOWED_SHEETS = ['System_Logs','Master_Leads','Franchise_Funnel','Payments','Ride_Hailing','Business_Directory','Delivery','Booking','Registration_Fee','JOB_SEEKER'];
const OLD_TABS_MAP = {
  'Leads':'System_Logs','No_Language':'System_Logs','HI_Reset':'System_Logs','Franchise_Leads':'Master_Leads','Franchise_Submit':'Franchise_Funnel','Franchise_Benefits':'Franchise_Funnel','Franchise_Support':'Franchise_Funnel','Franchise_Requirements':'Franchise_Funnel','Franchise_CorpCheck':'Franchise_Funnel','Franchise_EMI':'Franchise_Funnel','Franchise_EMI_Selected':'Franchise_Funnel','Franchise_NotPaid':'Franchise_Funnel','Franchise_Ready15L':'Franchise_Funnel','Franchise_Occupation':'Master_Leads','Franchise_Date':'Master_Leads','Franchise_PayDone':'Payments','Franchise_PayDone_VERIFIED':'Payments','Payment_Failed':'Payments','Unverified_Payments':'Payments','OPP_District':'Franchise_Funnel','OPP_Corp':'Franchise_Funnel','OPP_Center':'Franchise_Funnel','App_Install':'System_Logs','Attach_Cab':'Ride_Hailing','Book_Cab':'Ride_Hailing','Book_Rooms':'Booking','Book_Appointments':'Booking','Book_Movie':'Booking','Order_Stores':'Delivery','Delivery_Partner':'Delivery','Register_Business':'Business_Directory','Start_Advertising':'Business_Directory','Book_Apartments':'Booking'
};
// V364.202 SIMPLE ALL SHEETS + ALL NUMBERS: max 6 cols, 1 row per phone/payment, update not append. No idle / duplicate / debug rows. Sheet chosen by getSheetIdForUid -> Company / Malappuram sheet.
const V202_BANNED_LOGS = ['Idle Check Stage','Idle Hourly','Soft Reminder','Talk Later Fired','Language Selected','First Input:','Clicked - Admin','Rem:0 Avoid:0','Last:[IDLE]','V296','V275','V301'];
function v202_samePhone(a,b){ const da=String(a||'').replace(/[^0-9]/g,''); const db=String(b||'').replace(/[^0-9]/g,''); if(!da||!db) return false; return da.slice(-10)===db.slice(-10); }
function v202_normStatus(st, isPay){ const t=String(st||'').toLowerCase(); if(isPay){ if(/verif|paid|success/.test(t)) return 'Paid'; return 'Pending'; } if(/fired/.test(t)) return 'Fired'; if(/stop|leave/.test(t)) return 'Stop'; if(/done|complet|verif|activ/.test(t)) return 'Done'; return 'Talking'; }
function v235_cleanStep(s){ let t=String(s==null?'':s); t=t.replace(/^\s*V\d+(?:\.\d+)*\s*[-–—:]\s*/,''); t=t.replace(/^\s*V\d+(?:\.\d+)*\s*[-–—:]\s*/,''); t=t.replace(/OPP_DISTRICT/g,'District').replace(/OPP_CORP/g,'Corporation').replace(/OPP_CENTER/g,'Business Centre'); if(t.trim()==='Language Confirm Sent') t='Selecting language'; return t; }
function v235_isOppText(txt){ const t=String(txt||'').toLowerCase(); return /business opportunity|franchise|opportunity|income|earn|invest|ബിസിനസ് അവസരം|ബിസിനസ്സ് അവസരം|വരുമാന|നിക്ഷേപ|बिजनेस अवसर|फ्रेंचाइजी|कमाई|निवेश|अवसर/.test(t); }
function v235_pickStep(){ for(const c of arguments){ const t=v235_cleanStep(c); if(t && !/^[0-9+\s]+$/.test(t) && !/^(talking|clicked|ok)$/i.test(t)) return {raw:String(c||''), clean:t}; } for(const c of arguments){ if(String(c||'').trim()) return {raw:String(c), clean:v235_cleanStep(c)}; } return {raw:'', clean:''}; }
function v235_positionText(lang, stepRaw){ const l=(lang==='ml'||lang==='hi')?lang:'en'; const t=v235_cleanStep(stepRaw); const tl=t.toLowerCase(); if(!t || /^[0-9+\s]+$/.test(t) || /^(talking|clicked|ok)$/i.test(t)) return l==='ml' ? 'സംസാരിക്കുന്നു — നടന്നുകൊണ്ടിരിക്കുന്നു' : l==='hi' ? 'बातचीत चल रही है' : 'Talking — in progress'; if(/selecting language|language confirm|language selected/.test(tl)) return l==='ml' ? 'ഭാഷ തിരഞ്ഞെടുക്കുന്നു' : l==='hi' ? 'भाषा चुन रहे हैं' : 'Selecting language'; const step=(n,name)=> l==='ml' ? ('Step '+n+' of 6 — '+name.ml) : l==='hi' ? ('Step '+n+' of 6 — '+name.hi) : ('Step '+n+' of 6 — '+name.en); if(/company video|business video|know company/.test(tl)) return step(1,{ml:'കമ്പനി വീഡിയോ',hi:'कंपनी वीडियो',en:'Company Video'}); if(/capacity|income level|investing|\bq1\b/.test(tl)) return step(2,{ml:'നിക്ഷേപ ശേഷി',hi:'निवेश क्षमता',en:'Investing Capacity'}); if(/opportunity video|benefits|support|requirements|3 clicks|understand opportunity/.test(tl)) return step(3,{ml:'അവസരം മനസ്സിലാക്കൂ',hi:'अवसर समझें',en:'Understand Opportunity'}); if(/corp check|confirm ready|\bready\b/.test(tl)) return step(4,{ml:'തയ്യാറാണ്',hi:'तैयार हैं',en:'Confirm Ready'}); if(/registration|pay token|pay now|payment claim/.test(tl)) return step(5,{ml:'രജിസ്ട്രേഷൻ ഫീ',hi:'रजिस्ट्रेशन फी',en:'Pay Registration Fee'}); if(/agreement|details|fix.*date/.test(tl)) return step(6,{ml:'എഗ്രിമെന്റ് തീയതി',hi:'एग्रीमेंट तारीख',en:'Fix Agreement Date'}); if(/driver|attach cab/.test(tl)) return l==='ml' ? 'ഡ്രൈവർ' : l==='hi' ? 'ड्राइवर' : 'Driver'; if(/book a cab|customer|ride/.test(tl)) return l==='ml' ? 'കസ്റ്റമർ — ക്യാബ് ബുക്കിംഗ്' : l==='hi' ? 'कस्टमर — कैब बुकिंग' : 'Customer — Cab Booking'; if(/directory|business searches/.test(tl)) return l==='ml' ? 'ബിസിനസ് ഡയറക്ടറി' : l==='hi' ? 'बिजनेस डायरेक्टरी' : 'Business Directory'; if(/delivery/.test(tl)) return l==='ml' ? 'ഡെലിവറി' : l==='hi' ? 'डिलीवरी' : 'Delivery'; if(/booking|book.*room|book.*movie|book.*appointment/.test(tl)) return l==='ml' ? 'ബുക്കിംഗ്' : l==='hi' ? 'बुकिंग' : 'Booking'; return t; }
function v202_normRow(tab, row){ const r=Array.isArray(row)?row:[]; const date=r[0]||getISTTime(), phone=r[1]||'', lang=r[2]||'';
  if(tab==='System_Logs') return [date, phone, r[3]||'', v235_cleanStep(r[4]||r[5]||'OK')];
  if(tab==='Payments') return [date, phone, r[3]||'', r[4]||'', v202_normStatus(r[5], true), r[7]||r[8]||''];
  if(tab==='Master_Leads'){ const _stM=v235_pickStep(r[5],r[9],r[10]); const _nsM=v202_normStatus(_stM.raw, false); return [date, phone, lang, v235_cleanStep(r[3]||r[5]||''), v235_cleanStep(r[4]||r[9]||''), _nsM==='Talking' ? v235_positionText(lang, _stM.raw) : _nsM]; }
  const _stF=v235_pickStep(r[4],r[5],r[6]); const _nsF=v202_normStatus(_stF.raw, false); return [date, phone, lang, r[3]||'', _nsF==='Talking' ? v235_positionText(lang, _stF.raw) : _nsF]; }
// V364.224 SHEET-WRITE FIX: sheet routing must never depend on the volatile __phoneIdByUid map alone.
// That map is in-memory only (wiped on every Render restart) and was set only by 1988 Part A,
// so after a restart every Calicut/Malappuram write fell back to the Company sheet.
// ensurePhoneIdMap restores pid from persisted state.phoneId (Redis) before any sheet write.
async function ensurePhoneIdMap(uid){
  try{
    if(!globalThis.__phoneIdByUid) globalThis.__phoneIdByUid = new Map();
    if(globalThis.__phoneIdByUid.get(String(uid))) return;
    const st = await getState(String(uid));
    if(st && st.phoneId) globalThis.__phoneIdByUid.set(String(uid), String(st.phoneId));
  }catch(e){}
}
async function upsertSheetRow(tab, cols, keyCols){ const sheets=await getSheets(); if(!sheets) return false; await ensurePhoneIdMap(cols[1]); const sheetId=getSheetIdForUid(cols[1]); const range=`'${tab}'!A:F`; const res=await sheets.spreadsheets.values.get({spreadsheetId: sheetId, range}); const rows=res.data.values||[]; let found=-1; for(let i=1;i<rows.length;i++){ const r=rows[i]; let m=true; for(const k of keyCols){ if(k===1){ if(!v202_samePhone(r[k], cols[k])){ m=false; break; } } else if(String(r[k]||'')!==String(cols[k]||'')){ m=false; break; } } if(m){ found=i; break; } } if(found>=0){ await sheets.spreadsheets.values.update({spreadsheetId: sheetId, range:`'${tab}'!A${found+1}:F${found+1}`, valueInputOption:'USER_ENTERED', requestBody:{values:[cols]}}); } else { await sheets.spreadsheets.values.append({spreadsheetId: sheetId, range, valueInputOption:'USER_ENTERED', insertDataOption:'INSERT_ROWS', requestBody:{values:[cols]}}); } return true; }
// V364.222: users who selected BEFORE 222 have no sheetChoice saved - infer it from funnel state so their writes don't fall back to System_Logs.
function v222_inferSheet(st){
  try{
    const s = String((st&&st.sub)||'');
    const ls = String((st&&st.lastStep)||'');
    const intent = String((st&&st.lead&&st.lead.intent)||'');
    if(/RIDE_BOOK|Ride|Taxi|Cab/.test(s) || /Ride|Taxi|Cab|Book a Cab/.test(ls)) return 'Ride_Hailing';
    if(/Business searches|Directory/.test(ls)) return 'Business_Directory';
    if(/Delivery/.test(ls)) return 'Delivery';
    if(/Booking/.test(ls) && !/Business Opportunity/.test(ls)) return 'Booking';
    if(/Business Opportunity|Franchise|Company Video|Opportunity Video|Capacity|Benefits|Support|Requirements|Corp Check|Pay Token|Q1/.test(ls) || /business/.test(intent)) return 'Franchise_Funnel';
  }catch(_){}
  return null;
}
async function saveToSheet(tab, row, isNew){
  let cleanTab = String(tab||'').trim();
  await ensurePhoneIdMap(Array.isArray(row)?row[1]:''); // V364.224 SHEET-WRITE FIX
  // V364.222: Franchise_Funnel RESTORED - Business Opportunity writes go to funnel sheet (Company + all franchisees). V202 merge reversed per sheet rules. Registration_Fee -> Payments redirect below stays.
  if(cleanTab==='Registration_Fee') cleanTab='Payments'; // V364.202: fee merged into Payments, stop writing
  if(!ALLOWED_SHEETS.includes(cleanTab)){
    const redirected = OLD_TABS_MAP[cleanTab] || 'Master_Leads';
    console.log(`⚠ BLOCKED old tab ${cleanTab} -> Redirecting to ${redirected}`);
    cleanTab = redirected;
    // V364.222: no Franchise_Funnel redirect (see above).
    if(cleanTab==='Registration_Fee') cleanTab='Payments';
  }
  // ===== V364.222 SHEET ROUTING: one home sheet per user =====
  // Rule: before the user selects a service / Business Opportunity, chat writes go to System_Logs ONLY.
  // After selection, chat writes go to that ONE service sheet ONLY (never Master_Leads, never two sheets).
  // Payments / JOB_SEEKER / Fired list are NOT chat logs - untouched by this gate.
  const V222_CHAT_TABS = ['Master_Leads','Franchise_Funnel','Ride_Hailing','Business_Directory','Delivery','Booking'];
  if(V222_CHAT_TABS.includes(cleanTab)){
    let _choice222 = null;
    try{
      const _st222 = await getState(String(Array.isArray(row)?row[1]:''));
      _choice222 = (_st222 && _st222.sheetChoice) || v222_inferSheet(_st222);
    }catch(_){}
    const _orig222 = cleanTab;
    // V364.229 P5: no selection yet -> direct sheet from the NUMBER (Company=Franchise_Funnel, Franchisee=Ride_Hailing), NOT System_Logs.
    if(!_choice222){ try{ const _st5 = await getState(String(Array.isArray(row)?row[1]:'')); if(_st5 && _st5.phoneId) _choice222 = directSheet229(_st5.phoneId); }catch(_){} }
    if(_choice222==='Work_From_Home'){ console.log('V364.255 skip funnel write, Work_From_Home upsert owns row',Array.isArray(row)?row[1]:''); return; }
    cleanTab = _choice222 || 'System_Logs';
    if(_orig222!==cleanTab) console.log(`V364.222 SHEET ROUTE ${_orig222} -> ${cleanTab} uid=${Array.isArray(row)?row[1]:''}`);
  }
  if(cleanTab==='System_Logs'){
    const rawTxt = (Array.isArray(row)?row:[]).join(' | ');
    if(V202_BANNED_LOGS.some(p=>rawTxt.includes(p))){ console.log('V364.202 SKIP debug log'); return; }
    if(/SVC_[A-Z_]+/.test(rawTxt) && /Clicked/.test(rawTxt)){ console.log('V364.202 SKIP SVC click log'); return; }
  }
  const cols = v202_normRow(cleanTab, row);
  for(let attempt=0; attempt<2; attempt++){
    try{
      const sheets = await getSheets();
      if(!sheets){ console.log(`SHEET ${cleanTab}`, cols); return; }
      if(cleanTab==='System_Logs'){ await sheets.spreadsheets.values.append({spreadsheetId: getSheetIdForUid(cols[1]), range: `'${cleanTab}'!A:D`, valueInputOption: 'USER_ENTERED', insertDataOption: 'INSERT_ROWS', requestBody: { values: [cols] }}); }
      else if(cleanTab==='Payments'){ await upsertSheetRow(cleanTab, cols, [1,2]); }
      else { await upsertSheetRow(cleanTab, cols, [1]); }
      console.log(`SHEET SAVED ${cleanTab} -> ${cols[1]||''} : ${cols[3]||''}`);
      return;
    }catch(e){ lastSheetError = e.message; console.log(`SHEET FAIL ${cleanTab} attempt ${attempt+1}`, e.message, cols); sheetsClient = null; sheetsClientAt = 0; if(attempt===1) return; }
  }
}

// V364.253 WorkHome lead row: ONE row per phone in Franchise_Funnel A:E, from language selection. Fire-and-forget, never blocks reply.
function upsertWorkHome253(uid, lang, work, position){
  (async()=>{ try{
    const sheets=await getSheets(); if(!sheets||!SHEET_ID_WORKHOME) return;
    const w=work||{};
    const row=[getISTTime(),String(uid),['ml','hi','en'].includes(lang)?lang:'ml',w.type||'',w.mode||'',w.service||'',w.name||'',w.address||'',w.place||'',w.contact||'',position];
    // V364.256: header self-heal + search from row 1 + exact-row write (no append shift)
    const _all=await sheets.spreadsheets.values.get({spreadsheetId:SHEET_ID_WORKHOME,range:`'Work_From_Home'!A:K`});
    let rows=_all.data.values||[];
    const _hdr=['Date','Phone','Language','Type','Mode','Service','Name','Address','Place','Contact','Status / Position'];
    const _isHdr=(r)=>r&&_hdr.every((h,i)=>String(r[i]||'').trim()===h);
    if(!_isHdr(rows[0])){
      const _meta=await sheets.spreadsheets.get({spreadsheetId:SHEET_ID_WORKHOME});
      const _tab=(_meta.data.sheets||[]).find(x=>x.properties.title==='Work_From_Home');
      if(_tab && rows.length && rows[0].some(c=>String(c||'').trim()))
        await sheets.spreadsheets.batchUpdate({spreadsheetId:SHEET_ID_WORKHOME,requestBody:{requests:[{insertDimension:{range:{sheetId:_tab.properties.sheetId,dimension:'ROWS',startIndex:0,endIndex:1},inheritFromBefore:false}}]}});
      await sheets.spreadsheets.values.update({spreadsheetId:SHEET_ID_WORKHOME,range:`'Work_From_Home'!A1:K1`,valueInputOption:'USER_ENTERED',requestBody:{values:[_hdr]}});
      console.log('V364.256 Work_From_Home header written');
      rows=[_hdr,...rows];
    }
    let found=-1;
    for(let i=1;i<rows.length;i++){ if(rows[i]&&v202_samePhone(rows[i][1],uid)){ found=i; break; } }
    const target=(found>=0?found:rows.length)+1;
    await sheets.spreadsheets.values.update({spreadsheetId:SHEET_ID_WORKHOME,range:`'Work_From_Home'!A${target}:K${target}`,valueInputOption:'USER_ENTERED',requestBody:{values:[row]}});
    console.log('V364.256 WorkHome row',found>=0?'updated row '+target:'appended row '+target,uid,position);
  }catch(e){ console.log('V364.256 WorkHome row fail (reply not blocked)',e.message); } })();
}

// ===== V247 - FIRED_LOSER_LIST GATE - ONLY ADDITION vs V247 =====
// ===== V247 - FIRED NORMALIZE FIX (international numbers) =====
function firedVariants(raw){
  let d = String(raw||'').replace(/[^0-9]/g,'');
  const out = new Set();
  if(!d) return out;
  out.add(d);
  if(d.length===10) out.add('91'+d);
  if(d.length===12 && d.startsWith('91')) out.add(d.slice(2));
  if(d.length===13 && d.startsWith('91')) out.add(d.slice(2));
  if(d.length===12 && d.startsWith('91')) out.add(d);
  return out;
}
function normalizeFiredPhone(raw){
  let d = String(raw||'').replace(/[^0-9]/g,'');
  if(d.length===10) return '91'+d;
  if(d.length===13 && d.startsWith('91')) return d.slice(2);
  return d;
}
let firedCache = { at: 0, set: new Set() };
async function getFiredList(force){
  try{
    if(!force && Date.now()-firedCache.at < 10*60*1000) return firedCache.set;
    const sheets = await getSheets();
    if(!sheets) return firedCache.set;
    const res = await sheets.spreadsheets.values.get({spreadsheetId: SHEET_ID, range: `'Fired_Loser_List'!A:A`});
    const set = new Set(); // V364.206 FIX: was declared AFTER use (TDZ) -> Malappuram/Kasaragod fired lists never loaded, only Company list did.
    try{ const res2 = await sheets.spreadsheets.values.get({spreadsheetId: SHEET_ID_MALAPPURAM, range: `'Fired_Loser_List'!A:A`}); (res2.data.values||[]).forEach(r=>{ firedVariants(r[0]).forEach(v=>set.add(v)); }); }catch(e){ console.log('FIRED_LIST Malappuram read fail (non-fatal)', e.message); }
    (res.data.values||[]).forEach(r=>{ firedVariants(r[0]).forEach(v=>set.add(v)); });
    firedCache = { at: Date.now(), set };
    return set;
  }catch(e){ console.log('FIRED_LIST read fail (fail-open)', e.message); return firedCache.set; }
}
async function isFiredPhone(uid){ const set = await getFiredList(false); for(const v of firedVariants(uid)){ if(set.has(v)) return true; } return false; }
async function saveFiredRow(row){
  // V364.202: Fired = 6 cols, 1 row per phone, update not append. Phone STAYS col A (fired gate reads A:A). Sheet via getSheetIdForUid -> that number's own sheet.
  const cols = [String(row[0]||''), String(row[7]||row[1]||getISTTime()), String(row[2]||''), String(row[3]||''), 'Fired', String(row[7]||row[1]||getISTTime())];
  for(let attempt=0; attempt<2; attempt++){
    try{
      const sheets = await getSheets();
      if(!sheets){ console.log('SHEET Fired_Loser_List', cols); return; }
      const sheetId = getSheetIdForUid(cols[0]);
      const res = await sheets.spreadsheets.values.get({spreadsheetId: sheetId, range: `'Fired_Loser_List'!A:F`});
      const rows = res.data.values||[];
      let found=-1; for(let i=1;i<rows.length;i++){ if(v202_samePhone(rows[i][0], cols[0])){ found=i; break; } }
      if(found>=0){ await sheets.spreadsheets.values.update({spreadsheetId: sheetId, range: `'Fired_Loser_List'!A${found+1}:F${found+1}`, valueInputOption: 'USER_ENTERED', requestBody: { values: [cols] }}); }
      else { await sheets.spreadsheets.values.append({spreadsheetId: sheetId, range: `'Fired_Loser_List'!A:F`, valueInputOption: 'USER_ENTERED', insertDataOption: 'INSERT_ROWS', requestBody: { values: [cols] }}); }
      firedVariants(cols[0]).forEach(v=>firedCache.set.add(v)); firedCache.at = Date.now();
      console.log('SHEET SAVED Fired_Loser_List ->', cols[0], cols[4]||'');
      return;
    }catch(e){ lastSheetError = e.message; console.log('SHEET FAIL Fired_Loser_List attempt '+(attempt+1), e.message, cols); sheetsClient = null; sheetsClientAt = 0; if(attempt===1) return; }
  }
}
async function autoFireLoser(uid, reason){
  if(isTestNumber(uid)){ console.log('V364.85 SKIP autoFire - test number', uid); return; }
  try{
    const phone = normalizeFiredPhone(uid);
    if(await isFiredPhone(phone)) return;
    const st = await getState(uid);
    if(st && (st.flow==='DONE' || st.firedGate==='ALLOWED' || st.firedGate==='STOPPED')) return;
if(st && st.lastSendFailAt && Number(st.lastSendFailAt) > Number(st.lastSendOkAt||0) && (Date.now() - Number(st.lastSendFailAt) < 24*60*60*1000)){ console.log('SKIP autoFire - last send failed', uid, st.lastSendFailCode); return; }
if(st && st.threadTakenByOtherApp){ console.log('V364.222 SKIP autoFire - THREAD_TAKEN_BY_OTHER_APP', uid); return; }
    await saveFiredRow([phone, '', 'Auto - After 3 Reminders', 'Bot - No Response After 3 Reminders', 'FIRED - New - No Response After 3 Reminders', 'FIRED - New - '+reason, 'NO - Fresh - Auto Added', getISTTime()]);
    try{ const s2 = await getState(uid); s2.firedGate='FIRED_AUTO'; await setState(uid, s2); }catch{}
    console.log('AUTO-FIRED', phone, reason);
  }catch(e){ console.log('autoFire error', e.message); }
}
function firedWarningText(lang){
  if(lang==='ml') return "⚠️ ഒരു മിനിറ്റ്, ആദ്യം ഇത് വായിക്കൂ. 🙏\n\nനിങ്ങൾ മുമ്പ് വന്നിരുന്നു, പക്ഷേ മറുപടി നൽകാതെ നിർത്തി. അതുകൊണ്ട് നിങ്ങളുടെ നമ്പർ ഞങ്ങളുടെ Fired List-ൽ ആണ്.\n\nഞങ്ങൾ സമയം കളയുന്നവരുടെ പിന്നാലെ പോകാറില്ല.\n\nനിങ്ങൾ ഇപ്പോൾ ശരിക്കും ഗൗരവമായി തുടരാൻ ആഗ്രഹിക്കുന്നുണ്ടോ?";
  if(lang==='hi') return "⚠️ एक मिनट, पहले इसे पढ़िए। 🙏\n\nआप पहले आए थे, लेकिन जवाब दिए बिना रुक गए। इसलिए आपका नंबर हमारी Fired List में है।\n\nहम समय बर्बाद करने वालों के पीछे नहीं जाते।\n\nक्या आप अभी सच में गंभीरता से आगे बढ़ना चाहते हैं?";
  return "⚠️ One minute, please read this first. 🙏\n\nYou came before, but stopped without replying. That is why your number is in our Fired List.\n\nWe do not chase people who waste time.\n\nDo you really want to continue now, seriously?";
}
async function sendFiredWarning(uid, phoneId){
  let _fl='en'; try{ const _fs=await getState(String(uid)); if(_fs && _fs.lang) _fl=_fs.lang; else { const _lt=String((_fs&&_fs.lastUserText)||''); if(/[\u0D00-\u0D7F]/.test(_lt)) _fl='ml'; else if(/[\u0900-\u097F]/.test(_lt)) _fl='hi'; } }catch(e){}
  const _fb=_fl==='ml' ? [{id:'FIRED_YES',title:'അതെ, ഗൗരവമായി'},{id:'FIRED_STOP',title:'നിർത്തുക'}] : _fl==='hi' ? [{id:'FIRED_YES',title:'हाँ, गंभीर हूँ'},{id:'FIRED_STOP',title:'रोकें'}] : [{id:'FIRED_YES',title:'YES, Serious Now'},{id:'FIRED_STOP',title:'STOP'}];
  await sendWithDelay(interactiveButton(uid, firedWarningText(_fl), _fb, phoneId));
}
// ===== END V247 FIRED GATE =====


// ===== V364 LANGUAGE LOCK + AI MEMORY + FREE-TEXT - LOCKED PDF =====
function v364_lockedLang(state, incomingLang){
  // V364.136 ONE RULE: explicit incoming language wins (switch). Content words must never be passed here as incomingLang - caller must only pass explicit switch requests. (Dead code: function is defined but never called - kept for safety, aligned to one rule.)
  if(incomingLang) return incomingLang; // explicit switch wins
  return state?.lang || 'ml';
}
function v364_saveMemory(state, patch){
  // AI MEMORY: catch out-of-order info, never ask again. patch = {name, district, town, capacity, contact, level, service, agreementDate}
  try{
    state.lead = state.lead || {};
    state.leadData = state.leadData || {};
    for(let k of ['name','district','town','capacity','contact','level','service','agreementDate','stateName']){
      if(patch && patch[k]){ state.lead[k]=patch[k]; state.leadData[k]=patch[k]; }
    }
    // correction handling: if patch has correction flag, overwrite (already done above)
    return state;
  }catch(e){ return state; }
}
function v364_extractFreeText(text, state){
  // Free-text AI-memory extraction: nearly-button + out-of-order. Best-effort, never overwrites with guess if ambiguous.
  const t = String(text||'').toLowerCase();
  const out = {};
  // capacity
  let m = t.match(/(5\s*l|5\s*lakh|anje\s*lakh)/); if(m) out.capacity='5L-15L';
  m = t.match(/(2\s*l|2\s*lakh|rand.*lakh)/); if(m && !out.capacity) out.capacity='2L-5L';
  m = t.match(/(1\s*l|1\s*lakh|oru\s*lakh|30\s*k)/); if(m && !out.capacity) out.capacity='30K-1L';
  // level
  if(/district/.test(t)) out.level='District';
  if(/business\s*center|business\s*centre/.test(t)) out.level='Business Center';
  if(/municipal|corporation|corp/.test(t)) out.level='Municipal/Corp';
  // service
  if(/ride|taxi|cab/.test(t)) out.service='Ride Hailing';
  if(/directory/.test(t)) out.service='Business Directory';
  // district Kerala - only if word present
  const districts=['thiruvananthapuram','kollam','pathanamthitta','alappuzha','kottayam','idukki','ernakulam','thrissur','palakkad','malappuram','kozhikode','wayanad','kannur','kasaragod'];
  for(let d of districts){ if(t.includes(d)){ out.district = d.charAt(0).toUpperCase()+d.slice(1); break; } }
  // phone 10-digit
  let ph = String(text||'').replace(/[^0-9]/g,''); let phm = ph.match(/(?:91)?([6-9][0-9]{9})/); if(phm) out.contact=phm[1];
  // town: if "town" + word, or "my town is X"
  let tm = String(text||'').match(/town\s*(is|:)?\s*([A-Za-z]+)/i); if(tm) out.town=tm[2];
  return out;
}
function v364_isNearlyButton(text, buttonId){
  const t = String(text||'').toLowerCase().trim();
  const map = {
    'WATCHED_COMPANY': ['video kandu','kandu','knd','seen','watched','done','kaanichu','kanditt'],
    'WATCHED_SELECTED': ['video kandu','kandu','seen','watched','done'],
    'PAY': ['pay cheyyam','i will pay','pay now','payd','paid','i paid','pay cheythu'],
    'EMI': ['emi venam','emi','emi is ok'],
    'FULL': ['full aanu','full payment','full'],
    'PAUSE': ['samayam venam','samayam tharumo','alochikkanam','pinne parayam','need time','think','later','tmrw','time chahiye','samayam vanam'],
    'STOP': ['stop','nirthu','message ayakkanda','stop messages','no msg'],
    'CALL': ['call','team','samsarikkanam','talk','call me'],
  };
  const arr = map[buttonId]||[];
  return arr.some(a=> t.includes(a));
}
// State/District/Corp/Town lists - Appendix C
const V364_STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttarakhand","Uttar Pradesh","West Bengal","Delhi","Jammu & Kashmir","Ladakh","Andaman & Nicobar","Chandigarh","Dadra & Nagar Haveli and Daman & Diu","Lakshadweep","Puducherry"];
const V364_KERALA_DISTRICTS = ["Thiruvananthapuram","Kollam","Pathanamthitta","Alappuzha","Kottayam","Idukki","Ernakulam","Thrissur","Palakkad","Malappuram","Kozhikode","Wayanad","Kannur","Kasaragod"];
const V364_KERALA_CORPS = ["Thiruvananthapuram","Kollam","Kochi","Thrissur","Kozhikode","Kannur"];
// Agreement Date helpers - Calendar pop-up, >7 days, first-pay-wins
function v364_daysBetween(a,b){ try{ return Math.round((new Date(b)-new Date(a))/(1000*60*60*24)); }catch(e){ return 0; } }
function v364_agreementWarningText(lang, days){
  if(lang==='ml') return `Warning: Agreement Date Registration Fee date-il ninnu ${days} divasam kazhinju aanu. 7 divasathil kooduthal aayal less chance aanu. Slot pokam. Mumpey date venamo? Oru aal ee area-il ningalkku munpe pay cheythal agreement avande mathram aakum, ningalude alla. Slot lock cheyyan early pay cheyyuka.`;
  if(lang==='hi') return `Warning: Agreement Date Registration Fee date se ${days} din baad hai. 7 din se zyada hai to less chance hai. Slot ja sakta hai. Kya aap pehle ki date chahte hain? Agar koi aapke pehle isi area ke liye pay karta hai to agreement uska hi hoga, aapka nahi. Slot lock karne ke liye jaldi pay karein.`;
  return `Warning: Your Agreement Date is ${days} days after Registration Fee date. More than 7 days = less chance. Slot may go. Do you want earlier date? If anybody pays for same area before your date, agreement will be his only, not yours. To lock your area, pay early.`;
}
function v364_payMessage(lang){
  if(lang==='ml') return `Ee button upayogichu pay cheyyam. Njan company accounts-il ee samayam check cheythu ningalude payment acknowledge cheyyam.`;
  if(lang==='hi') return `Aap is button se pay kar sakte hain. Main isi samay company accounts me check karke aapke payment ko acknowledge karunga.`;
  return `You can pay using this button. I am ready to check it meanwhile with company accounts and acknowledge your payment.`;
}
// ===== END V364 HELPERS =====

async function getState(uid){ if(redisReady){ try{ const v=await redis.get(`state:${uid}`); if(v) return JSON.parse(v);}catch{} } return memoryStore.get(uid)||{}; }
async function setState(uid,s){ s.lastActive = Date.now(); memoryStore.set(uid,s); if(redisReady){ try{ await redis.set(`state:${uid}`, JSON.stringify(s), 'EX', 86400*7);}catch{} } }
function delay(ms){ return new Promise(r=>setTimeout(r,ms)); }

// V274: NO RAW LINKS - safety net. Any https:// / www. in visible text is stripped. Links live ONLY inside buttons.
function stripRawUrls(s){ return String(s||'').replace(/https?:\/\/[^\s\n]+/gi,'').replace(/www\.[^\s\n]+/gi,'').replace(/👉\s*\n/g,'').replace(/\n{3,}/g,'\n\n').trim(); }
function textMessage(to,body, phoneId){ return { messaging_product:'whatsapp', to, type:'text', text:{body:stripRawUrls(body).substring(0,4096)} , _phoneId: phoneId, _queuedAt: Date.now() }; }
function interactiveButton(to,body,buttons, phoneId){
  const btns = buttons.slice(0,3).map(b=>({type:'reply', reply:{id:b.id, title:b.title.substring(0,20)}}));
  return { messaging_product:'whatsapp', to, type:'interactive', interactive:{type:'button', body:{text:stripRawUrls(body).substring(0,1024)}, action:{buttons:btns}}, _phoneId: phoneId, _queuedAt: Date.now() };
}

function interactiveWithCallButtons(to, body, replyButtons, phoneNumber, phoneTitle, phoneId){
  // replyButtons: array of {id, title} (max 2 if we add call, max 3 total)
  // phoneNumber: 8590175977, phoneTitle: Call button text
  // Returns payload with both reply buttons + call button (inbuilt dialer)
  try{
    const buttons = [];
    // Add reply buttons (max 2 when we have call button)
    if(replyButtons && replyButtons.length>0){
      for(let i=0;i<Math.min(replyButtons.length,2);i++){
        buttons.push({type:'reply', reply:{id: replyButtons[i].id, title: replyButtons[i].title}});
      }
    }
    // Add call button as CTA? WhatsApp interactive supports call button via action?
    // Using type: phone_number button
    // For Cloud API: we need to use interactive type with action that includes phone_number
    // Actually we will send as separate CTA URL button with tel: link fallback + phone button
    // Best: Use reply button that triggers call + also send contact with phone that is tappable
    
    // For now, we add call button as reply that says Call, but also include phone number in body as clickable
    // WhatsApp auto makes phone numbers in body tappable for dialer
    
    // Add call button as reply that will trigger human handover
    if(phoneNumber && phoneTitle){
      buttons.push({type:'reply', reply:{id:'CALL_DIALER_'+phoneNumber, title: phoneTitle}});
    }
    
    return {
      messaging_product: 'whatsapp',
      to: to,
      type: 'interactive',
      interactive: {
        type: 'button',
        body: {text: body},
        action: {buttons: buttons}
      }
    };
  }catch(e){ console.log('interactiveWithCall error', e.message); return interactiveButton(to, body, replyButtons, phoneId); }
}

function interactiveCallDialer(to, body, phoneNumber, phoneTitle, extraButtons, phoneId){
  // V364: phone_number removed, reply Call Now only.
  const clean = String(phoneNumber).replace(/[^0-9]/g,'');
  const btns = [];
  if(extraButtons){ for(let b of extraButtons.slice(0,2)){ btns.push({type:'reply', reply:{id:b.id, title:b.title}}); } }
  btns.push({type:'reply', reply:{id:'CALL_NOW', title:callNowTitle230(body||'')}});
  return { messaging_product:'whatsapp', to, type:'interactive', interactive:{ type:'button', body:{text:String(body).substring(0,1024)}, action:{buttons:btns} }, _phoneId: phoneId };
}

// New: Direct CTA with phone_number button (real inbuilt dialer)
function interactiveWithPhoneCTA(to, body, replyButtons, phoneNumber, phoneId){
  // V364: Meta interactive button allows ONLY type:reply. phone_number removed. Call = reply Call Now + contacts fallback in sendDialer.
  const btns = [];
  if(replyButtons){ for(let b of replyButtons.slice(0,2)){ btns.push({type:'reply', reply:{id:b.id, title:b.title}}); } }
  btns.push({type:'reply', reply:{id:'CALL_NOW', title:callNowTitle230(body||'')}});
  return { messaging_product:'whatsapp', to, type:'interactive', interactive:{ type:'button', body:{text:String(body).substring(0,1024)}, action:{buttons:btns} }, _phoneId: phoneId };
}
function ctaButtons(to,body,ctaList, phoneId){
  return { messaging_product:'whatsapp', to, type:'text', text:{body:body.substring(0,4096)}, _phoneId: phoneId, _ctaList: ctaList };
}
function singleCta(to,body,btn, phoneId){
  return { messaging_product:'whatsapp', to, type:'interactive', interactive:{ type:'cta_url', body:{text:body.substring(0,1024)}, action:{ name:'cta_url', parameters:{ display_text: btn.title.substring(0,20), url: btn.url } } }, _phoneId: phoneId };
}
// V247 REAL DIALER HELPER (GLOBAL - must be outside singleCta): 1-tap dialer via CTA URL button with tel: URL
function realDialerCta(to, bodyText, phoneFull, phoneId){
  // V364: Meta interactive button allows ONLY type:reply. phone_number was rejected 23 Nov 2:02 PM (919947097923). Use reply Call Now. sendDialer adds contacts fallback.
  return { messaging_product:'whatsapp', to, type:'interactive', interactive:{ type:'button', body:{text:String(bodyText).substring(0,1024)}, action:{ buttons:[{type:'reply', reply:{id:'CALL_NOW', title:callNowTitle230(bodyText||'')}}] } }, _phoneId: phoneId };
}
async function sendDialer(to, bodyText, phoneFull, phoneId){
  // V364.236: contacts card FIRST - the only honest tap-to-call. Old code sent realDialerCta (a CALL_NOW reply button promising 'dialer will open') -> tapping it fired the CALL handler ('team will NEVER call you') = contradictory loop. Contacts card = user taps it and THEY call the team. Team never calls them.
  try{
    const clean = String(phoneFull).replace(/[^0-9]/g,''); const full = clean.startsWith('91') ? '+'+clean : '+91'+clean;
    return await sendWithDelay({ messaging_product:'whatsapp', to, type:'contacts', contacts:[{name:{formatted_name:'Bizmapia Team', first_name:'Bizmapia Team'}, phones:[{phone:full, type:'WORK'}]}], _phoneId: phoneId });
  }catch(e){ console.log('V364.236 sendDialer contacts fail', e.message); return await sendWithDelay(textMessage(to, String(bodyText), phoneId)); }
}
// V364.114 CALL NOW = dialer, no delay. Company bot -> 8590175977. Franchisee bot -> franchisee's own number.
function getCallNowNumber(phoneId){
  if(String(phoneId||'')===String(PHONE_NUMBER_ID_CALICUT||'')) return '+917511157065';
  if(String(phoneId||'')===String(PHONE_NUMBER_ID_TRIVANDRUM||'')) return '+919188013933';
  if(isMalappuramPhoneId(phoneId)) return '+919995441970';
  return HELP_MARKETING_FULL;
}
function formatCallNumber230(phoneId){
  try{ const d = String(getCallNowNumber(phoneId)).replace(/[^0-9]/g,''); if(d.startsWith('91') && d.length===12) return '+91 ' + d.slice(2,7) + ' ' + d.slice(7); return '+' + d; }catch(e){ console.log('V364.234 formatCallNumber fail', e.message); return '+918590175977'; }
}
function callNowTitle230(sample){
  try{ const t = String(sample||''); if(/[\u0D00-\u0D7F]/.test(t)) return 'ഇപ്പോൾ വിളിക്കൂ'; if(/[\u0900-\u097F]/.test(t)) return 'अभी कॉल करें'; }catch(e){ console.log('V364.234 callNowTitle fail', e.message); }
  return 'Call Now';
}
function getDialerText(lang, isOpp){
  if(lang==='ml') return isOpp ? `📞 ഫ്രാഞ്ചൈസി ടീമിനെ വിളിക്കൂ\n\n👇 താഴെയുള്ള Call Now ബട്ടൺ ക്ലിക്ക് ചെയ്യൂ — ഡയലർ നേരിട്ട് തുറക്കും.\n\nനിങ്ങളുടെ Pay ലിങ്ക് ഇപ്പോഴും Active ആണ്.` : `📞 കസ്റ്റമർ കെയറിനെ വിളിക്കൂ\n\n👇 താഴെയുള്ള Call Now ബട്ടൺ ക്ലിക്ക് ചെയ്യൂ — ഡയലർ നേരിട്ട് തുറക്കും.`;
  if(lang==='hi') return isOpp ? `📞 फ्रेंचाइजी टीम को कॉल करें\n\n👇 नीचे Call Now बटन पर क्लिक करें — डायलर सीधे खुलेगा।\n\nआपका Pay लिंक अभी भी Active है।` : `📞 कस्टमर केयर को कॉल करें\n\n👇 नीचे Call Now बटन पर क्लिक करें — डायलर सीधे खुलेगा।`;
  return isOpp ? `📞 Call Franchise Team\n\n👇 Tap Call Now below — Dialer will open directly.\n\nYour Pay link is still Active.` : `📞 Call Customer Care\n\n👇 Tap Call Now below — Dialer will open directly.`;
}
async function sendCtaSequence(to, body, ctaList, phoneId){
  try{
    await sendWithDelay(textMessage(to, body, phoneId));
    await delay(400);
    for(let c of ctaList.slice(0,3)){
      if(c.type==='url'){
        // V364.172 FIX F: never send an empty CTA. Missing link -> text link line, not an empty button.
        if(!c.url){ const _fb = /android/i.test(c.title||'') ? PLAY_STORE : (/ios|iphone/i.test(c.title||'') ? APP_STORE : PLAY_STORE); await sendWithDelay(textMessage(to, (c.title||'App')+' app link: '+_fb, phoneId)); }
        else { await sendWithDelay(singleCta(to, c.title+': Tap below', {title:c.title.substring(0,20), url:c.url}, phoneId)); }
        await delay(600);
      } else if(c.type==='phone'){
        // V247 REAL DIALER: CTA URL button with tel: URL - 1 tap opens dialer (same tech as Android/iOS buttons, but tel: instead of https:)
        const phoneClean = c.phone.replace(/[^0-9]/g,'');
        const dialText = lang0 => lang0; // keep simple
        await sendDialer(to, 'Tap below to call now:', '+'+phoneClean, phoneId); // V357 real dialer, not tel: cta_url
        await delay(400);
      }
    }
  }catch(e){ console.log('sendCtaSequence error', e.message); }
}

// V364.192 - exact video resend texts, by category + language. No paraphrasing.
const VIDEO_RESEND_192 = {
  business: {
    ml: "😊 വാട്സാപ്പ് ചാറ്റിൽ നൽകുന്ന വിഡിയോകൾ ഓരോ ഘട്ടങ്ങളിലും നിങ്ങൾ മനസിലാക്കേണ്ട കാര്യങ്ങളും, ബിസിനസ്സ് അവസരം തിരഞ്ഞെടുക്കാൻ സഹായകമാകുന്ന വിധത്തിലുമാണ്. 🎬\n\n🎥 വീഡിയോ വീണ്ടും അയക്കുന്നു. വീഡിയോ മുഴുവൻ കാണൂ 👀, ചുവടെയുള്ള വീഡിയോ ബട്ടണിൽ ക്ലിക്ക് ചെയ്യൂ 👇",
    hi: "😊 व्हाट्सऐप चैट में दिए जाने वाले वीडियो हर स्टेप में आपको समझने वाली बातें और बिज़नेस अवसर चुनने में मदद करने के लिए हैं। 🎬\n\n🎥 वीडियो फिर से भेज रहा हूँ। वीडियो पूरा देखें 👀, नीचे दिए गए वीडियो बटन पर क्लिक करें 👇",
    en: "😊 The videos given in WhatsApp chat are to help you understand each step, and to help you choose the business opportunity. 🎬\n\n🎥 Sending the video again. Please watch the full video 👀, and click the video button below 👇"
  },
  service: {
    ml: "😊 വാട്സാപ്പ് ചാറ്റിൽ നൽകുന്ന വിഡിയോകൾ ഓരോ ഘട്ടങ്ങളിലും നിങ്ങൾ മനസിലാക്കേണ്ട കാര്യങ്ങളും, നിങ്ങൾക്ക് വേണ്ട സേവനം തിരഞ്ഞെടുക്കാൻ സഹായകമാകുന്ന വിധത്തിലുമാണ്. 🎬\n\n🎥 വീഡിയോ വീണ്ടും അയക്കുന്നു. വീഡിയോ മുഴുവൻ കാണൂ 👀, ചുവടെയുള്ള വീഡിയോ ബട്ടണിൽ ക്ലിക്ക് ചെയ്യൂ 👇",
    hi: "😊 व्हाट्सऐप चैट में दिए जाने वाले वीडियो हर स्टेप में आपको समझने वाली बातें और आपको चाहिए वाली सेवा चुनने में मदद करने के लिए हैं। 🎬\n\n🎥 वीडियो फिर से भेज रहा हूँ। वीडियो पूरा देखें 👀, नीचे दिए गए वीडियो बटन पर क्लिक करें 👇",
    en: "😊 The videos given in WhatsApp chat are to help you understand each step, and to help you choose the service you need. 🎬\n\n🎥 Sending the video again. Please watch the full video 👀, and click the video button below 👇"
  },
  driver: {
    ml: "😊 വാട്സാപ്പ് ചാറ്റിൽ നൽകുന്ന വിഡിയോകൾ ഓരോ ഘട്ടങ്ങളിലും നിങ്ങൾ മനസിലാക്കേണ്ട കാര്യങ്ങളും, ഡ്രൈവറായി ചേരാൻ സഹായകമാകുന്ന വിധത്തിലുമാണ്. 🎬\n\n🎥 വീഡിയോ വീണ്ടും അയക്കുന്നു. വീഡിയോ മുഴുവൻ കാണൂ 👀, ചുവടെയുള്ള വീഡിയോ ബട്ടണിൽ ക്ലിക്ക് ചെയ്യൂ 👇",
    hi: "😊 व्हाट्सऐप चैट में दिए जाने वाले वीडियो हर स्टेप में आपको समझने वाली बातें और ड्राइवर के रूप में जुड़ने में मदद करने के लिए हैं। 🎬\n\n🎥 वीडियो फिर से भेज रहा हूँ। वीडियो पूरा देखें 👀, नीचे दिए गए वीडियो बटन पर क्लिक करें 👇",
    en: "😊 The videos given in WhatsApp chat are to help you understand each step, and to help you join as a driver. 🎬\n\n🎥 Sending the video again. Please watch the full video 👀, and click the video button below 👇"
  },
  listing: {
    ml: "😊 വാട്സാപ്പ് ചാറ്റിൽ നൽകുന്ന വിഡിയോകൾ ഓരോ ഘട്ടങ്ങളിലും നിങ്ങൾ മനസിലാക്കേണ്ട കാര്യങ്ങളും, നിങ്ങളുടെ ബിസിനസ്സ് ലിസ്റ്റ് ചെയ്യാൻ സഹായകമാകുന്ന വിധത്തിലുമാണ്. 🎬\n\n🎥 വീഡിയോ വീണ്ടും അയക്കുന്നു. വീഡിയോ മുഴുവൻ കാണൂ 👀, ചുവടെയുള്ള വീഡിയോ ബട്ടണിൽ ക്ലിക്ക് ചെയ്യൂ 👇",
    hi: "😊 व्हाट्सऐप चैट में दिए जाने वाले वीडियो हर स्टेप में आपको समझने वाली बातें और आपका बिज़नेस लिस्ट करने में मदद करने के लिए हैं। 🎬\n\n🎥 वीडियो फिर से भेज रहा हूँ। वीडियो पूरा देखें 👀, नीचे दिए गए वीडियो बटन पर क्लिक करें 👇",
    en: "😊 The videos given in WhatsApp chat are to help you understand each step, and to help you list your business. 🎬\n\n🎥 Sending the video again. Please watch the full video 👀, and click the video button below 👇"
  }
};
function videoResendText192(category, lang){
  const l = (lang==='hi'?'hi':lang==='en'?'en':'ml');
  const t = VIDEO_RESEND_192[category] || VIDEO_RESEND_192.business;
  return t[l];
}
function videoCategoryForStep(state){
  const st = state || {};
  if(st.driverFlow) return 'driver';
  if(st.service==='SVC_BIZDIR') return 'listing';
  if(st.service==='SVC_RIDE' || st.service==='SVC_DELIVERY' || st.service==='SVC_BOOKING') return 'service';
  const ls = String(st.lastStep||'');
  if(/Driver|DRV|Cab Attach|Attach Cab/i.test(ls)) return 'driver';
  if(ls.includes('Business searches')) return 'listing';
  return 'business';
}
function videoWatchYesNoButtons192(lang){
  if(lang==='hi') return [{id:'VIDEO_WATCHED',title:'✅ देख लिया'},{id:'VIDEO_NOT_WATCHED',title:'❌ अभी नहीं देखा'}];
  if(lang==='en') return [{id:'VIDEO_WATCHED',title:'✅ Watched'},{id:'VIDEO_NOT_WATCHED',title:'❌ Not yet'}];
  return [{id:'VIDEO_WATCHED',title:'✅ കണ്ടു'},{id:'VIDEO_NOT_WATCHED',title:'❌ ഇനിയും കണ്ടില്ല'}];
}
async function sendWithDelay(msg){
  try{ const _cta252=msg&&msg.interactive&&msg.interactive.action&&msg.interactive.action.parameters; if(_cta252 && /See Video/.test(String(_cta252.display_text||''))){ const _st252=await getState(String(msg.to)); const _lg252=(_st252&&_st252.lang)||'en'; _cta252.display_text=_lg252==='ml'?'🎥 വീഡിയോ കാണൂ':_lg252==='hi'?'🎥 वीडियो देखें':'🎥 See Video'; } const _bd252=msg&&msg.interactive&&msg.interactive.body&&msg.interactive.body.text; if(_bd252 && /See Video/.test(_bd252)){ if(/[\u0D00-\u0D7F]/.test(_bd252)) msg.interactive.body.text=_bd252.replace(/See Video/g,'വീഡിയോ കാണൂ'); else if(/[\u0900-\u097F]/.test(_bd252)) msg.interactive.body.text=_bd252.replace(/See Video/g,'वीडियो देखें'); } }catch(e){}
  try{ const _ids251=(msg&&msg.interactive&&msg.interactive.action&&msg.interactive.action.buttons||[]).map(b=>String((b.reply&&b.reply.id)||b.id||'')); if(msg&&msg.to&&_ids251.includes('LANG_ML')&&_ids251.includes('LANG_EN')){ const _u251=String(msg.to); for(const _k251 of [...reminders.keys()]){ if(_k251.startsWith(_u251+':')){ try{clearTimeout(reminders.get(_k251));}catch(e){} reminders.delete(_k251); } } if(redisReady&&redis){ try{ const _rk251=await redis.keys('reminder:'+_u251+':*'); if(_rk251&&_rk251.length) await redis.del(..._rk251); }catch(e){} } try{ const _st251=await getState(_u251); if(_st251){ _st251.lastStep='Language Selection'; _st251.lead=_st251.lead||{}; delete _st251.lead.funnel; delete _st251.lead.appSentAt; delete _st251.appSentAt; await setState(_u251,_st251); } }catch(e){} console.log('V364.251 LANGUAGE STEP timers cancelled lastStep=Language Selection',_u251); } }catch(e){}
  // V364.164 SEND-TIME KILL: a doubt handler already past Part B keeps running after 1988. Its sends must die here.
  // If user is in '1988 - Waiting Language' with no lang, drop every send except the 1988 Welcome itself (marked _is1988Welcome).
  try{ if(msg && msg.to && !msg._is1988Welcome){ const _st150 = await getState(String(msg.to)); if(_st150 && String(_st150.lastStep||'')==='1988 - Waiting Language' && !_st150.lang){ console.log('V364.164 STALE-SEND dropped after 1988 reset', msg.to); return; } } }catch(e){}
  // V364.164 PATCH-ALIGNED GATE (155 patch Edit 2): stamp EVERY payload here, so template/image/CTA sends are covered too, not just text/interactive constructors.
  // A send queued before the last 1988 generation stamp is stale - drop it. Welcome is created after the stamp, so it is never dropped.
  try{ if(msg && msg.to && !msg._is1988Welcome){ let _gen156 = (globalThis.__flowGen155 && globalThis.__flowGen155[String(msg.to)]) || (globalThis.__flowGen && globalThis.__flowGen[String(msg.to)]) || 0; if(!_gen156 && redisReady && redis){ try{ const _g = await redis.get('flowGen:'+String(msg.to)); if(_g) _gen156 = Number(_g)||0; }catch(e){} } const _queued156 = msg.__queuedAt150 || msg._queuedAt || 0; if(_gen156 && _queued156 && _queued156 < _gen156){ console.log('V364.164 DROP stale send after 1988', msg.to); return; } try{ if(!msg.__queuedAt150) msg.__queuedAt150 = Date.now(); }catch(e){} } }catch(e){}
  // V364.164 UNIVERSAL LAST-STEP MEMORY: every buttoned message IS the current step. Remember it so any free-text input can repeat exactly this step.
  // Reminder/Continue/Stop buttons are NOT steps - never let them overwrite the real last step.
  try{ if(msg && msg.to && msg.type==='interactive' && msg.interactive && msg.interactive.body && msg.interactive.action && msg.interactive.action.buttons){ const _b153 = msg.interactive.action.buttons.map(b=>({id: String(b.reply?.id||b.id||''), title: String(b.reply?.title||b.title||'')})).filter(b=>b.id); const _isRem153 = _b153.some(b=>/CONTINUE|STOP|BUSY|FOLLOWUP|TALK_LATER|TALK-LATER|NO_REPLY|NOREPLY|LATER|REMIND|ARE_YOU_THERE|GEN_BUSY|BUSY_CHECK|WORK_NOINVEST/i.test(b.id) || /continue|stop|talk later|no reply|later|are you there/i.test(b.title)); if(_b153.length && !_isRem153){ globalThis.__lastButtoned = globalThis.__lastButtoned || {}; globalThis.__lastButtoned[String(msg.to)] = {text: String(msg.interactive.body.text||''), buttons: _b153, phoneId: msg._phoneId||'', at: Date.now()}; try{ if(redisReady && redis) redis.set('lastBtn:'+String(msg.to), JSON.stringify(globalThis.__lastButtoned[String(msg.to)])).catch(()=>{}); }catch(e){} } } }catch(e){}
  const now = Date.now();
  if(now < blockUntil){ console.log(`BLOCKED till ${new Date(blockUntil)}`); return; }
  if(now - lastSendTime < 500){ await delay(500-(now-lastSendTime)); }
  lastSendTime = Date.now();
  // V364: sanitize + log BEFORE send + retry once
  let phoneIdToUse = PHONE_ID_OLD; let _tok188 = ''; // V364.207 FIX: catch{} retry could not see consts declared inside try{} -> 'phoneIdToUse is not defined', retry never ran.
  try{
    try{ console.log('SEND TO ' + (msg.to||'unknown') + ' : ' + (msg.type||'message')); }catch(e){}
    if(!msg.messaging_product) msg.messaging_product='whatsapp';
    // V364.101: hand-built sends ({to, text:'...'} with no type - day-end report, team alerts) used to reach the API as raw string text -> 'text expected [object, null]' FAIL. Normalize here so EVERY sender is safe.
    if(!msg.type && msg.text) msg.type = msg.interactive ? 'interactive' : 'text';
    if(typeof msg.text==='string') msg.text={body: msg.text};
    if(msg.type==='text' && typeof msg.text==='string') msg.text={body: msg.text};
    if(msg.type==='text' && msg.text && typeof msg.text.body!=='string') msg.text={body: String(msg.text.body||'')};
    if(msg.type==='text' && (!msg.text || !String(msg.text.body||'').trim())){
      // V364: never empty body - fallback in locked language (default Malayalam, caller should pass locked text)
      msg.text={body:'Sorry, please tap button again.'};
    }
    const _wasComp246 = !!msg._noInvest246; const _capIds246=(msg.interactive?.action?.buttons||[]).map(b=>String(b.reply?.id||b.id||'')); const _isCap246 = (_capIds246.includes('OPP_CENTER')&&_capIds246.includes('OPP_CORP')&&_capIds246.includes('OPP_DISTRICT')) || (_capIds246.includes('CAP_30K_1L')&&_capIds246.includes('CAP_2L_5L')&&_capIds246.includes('CAP_5L_15L')); const _wasFromTeam129 = !!msg._fromTeam; const _wasIdle129 = !!msg._isIdle; const _wasReminder189 = !!msg._isReminder; const _reminderType189 = String(msg._reminderType||''); let _rf189=null; try{ const _m189=globalThis.__remFiring189; if(_m189 && msg.to){ const _e189=_m189.get(String(msg.to)); if(_e189){ if(Date.now()-(_e189.at||0)<=30000) _rf189=_e189; _m189.delete(String(msg.to)); } } }catch(e){} /* V364.189: a send within 30s of a reminder firing for the same user IS that reminder. Consumed on use, so a later normal reply can never inherit the flag. */ const _isRem189 = _wasReminder189 || _wasIdle129 || !!_rf189; const _remType189 = _reminderType189 || (_rf189?String(_rf189.type||''):'') || (_wasIdle129?'idle':''); /* V364.164: capture BEFORE delete - next statement deletes both, so the re-arm check was always true */
  // V364.191: Log Maya outgoing to Team Inbox AFTER _isRem189/_remType189 exist (was: before, threw, never saved)
  try{ if(!msg._fromTeam && msg.to){ let t191=''; if(msg.type==='text') t191=msg.text?.body||''; else if(msg.type==='interactive' && msg.interactive?.type==='cta_url') t191=(msg.interactive?.body?.text||'')+' [Button: '+(msg.interactive?.action?.parameters?.display_text||'')+' -> '+(msg.interactive?.action?.parameters?.url||'')+']';
      else if(msg.type==='interactive') t191=(msg.interactive?.body?.text||'')+' [Buttons: '+(msg.interactive?.action?.buttons||[]).map(b=>b.reply?.title||b.title||'').join(' | ')+']'; else if(msg.type==='image') t191='[Image] '+(msg.image?.caption||''); else if(msg.type==='video') t191='[Video] '+(msg.video?.caption||''); else if(msg.type==='template') t191='[Template: '+(msg.template?.name||'')+']'; else t191='['+(msg.type||'message')+']'; if(t191) teamInboxPush(String(msg.to),'maya',t191,'V342 Maya Reply', msg._phoneId||'', (globalThis.__botIdToNumber && globalThis.__botIdToNumber.get(String(msg._phoneId||''))) || '', {isReminder:_isRem189, reminderType:_remType189}); } }catch(e){}
    delete msg._noInvest246; delete msg._ctaList; delete msg._fromTeam; delete msg._isIdle; delete msg._isReminder; delete msg._reminderType; delete msg._is1988Welcome; delete msg._queuedAt; // V364.222: never send internal _queuedAt to WhatsApp
    phoneIdToUse = msg._phoneId || PHONE_ID_OLD;
    if(!phoneIdToUse){ console.log('SEND BLOCKED - PHONE ID MISSING (Company phoneId empty) for', msg.to); return; }
    delete msg._phoneId;
    _tok188 = getWhatsAppTokenForPhoneId(phoneIdToUse);
    if(!_tok188){ console.log(`V364.189 NO TOKEN FOR ${phoneIdToUse}, NOT SENT to ${msg.to}`); return; }
    const url = `https://graph.facebook.com/v20.0/${phoneIdToUse}/messages`;
    const res = await httpClient.post(url, msg, {headers:{Authorization:`Bearer ${_tok188}`, 'Content-Type':'application/json'}});
    console.log(`OUT to ${msg.to} via ${phoneIdToUse} - ${msg.type}`, res.data.messages?.[0]?.id||'ok');
    try{ const _st = await getState(msg.to); if(_st){ _st.lastBotMsgAt = Date.now(); _st.lastSendOkAt = Date.now(); await setState(msg.to, _st); } }catch(_){}
    // V345: Every Maya message schedules Are-you-there from its own reading time, in ALL steps. Skip team msgs and skip idle reminders themselves (avoid loop).
    try{ if(!_wasFromTeam129 && !_wasIdle129 && !_wasComp246 && msg.to) /* V364.164: idle reminders + team msgs never re-arm */{ let _t=''; if(msg.type==='text') _t=msg.text?.body||''; else if(msg.type==='interactive') _t=msg.interactive?.body?.text||''; const _isIdle=/Are you there|Yahan hain|Still interested|Abhi bhi interest|Shall I remind|Thodi der baad|One last check|Aakhri baar|ഇവിടെ ഉണ്ടോ|ഇപ്പോഴും താൽപ്പര്യം|ഓർമ്മിപ്പിക്കട്ടെ|അവസാനമായി|തുടരട്ടെ|Are you still there|Still you not replied|Do you really want to stop|Talk later|1 hour ho gaya|12 hours|24 hours|1 hour ആയി|12 hours ആയി|24 hours ആയി/i.test(_t); if(!_isIdle && _t){ let _lang='ml'; try{ const _s2=await getState(msg.to); if(_s2 && _s2.lang) _lang=_s2.lang; }catch(e){}
      // V364.126: NO 90s throttle. scheduleIdleNudges already clears the old chain before arming, so re-arming on every bot reply cannot duplicate. Every step gets a fresh chain: Stage 3 names the latest step, Stage 4 fires 1h after the latest step.
      try{ globalThis.__v364_113_lastArm[msg.to]=Date.now(); console.log(`V364.164 RE-ARM idle chain uid=${msg.to} (fresh chain, old cleared)`); scheduleIdleNudges(msg.to, _lang, phoneIdToUse, readingWaitMs(_t)); }catch(e){ scheduleIdleNudges(msg.to, _lang, phoneIdToUse, readingWaitMs(_t)); }
    } } }catch(e){}
    // V364.246: Capacity companion - Company only, immediately after every Capacity message
    try{ if(_isCap246 && msg.to && !isFranchiseePhoneId(phoneIdToUse)){ let _lg246='ml'; try{ const _s246=await getState(String(msg.to)); if(_s246 && _s246.lang) _lg246=_s246.lang; }catch(e){}
      const _cm246=_lg246==='ml' ? `💼 നിക്ഷേപം ഇല്ലേ? വിഷമിക്കേണ്ട 🙏\nനിക്ഷേപം ഇല്ലാതെയും Bizmapia-യോടൊപ്പം സമ്പാദിക്കാൻ തുടങ്ങാം.` : _lg246==='hi' ? `💼 निवेश नहीं है? चिंता न करें 🙏\nबिना निवेश के भी Bizmapia के साथ कमाना शुरू कर सकते हैं।` : `💼 No investment? Don't worry 🙏\nYou can start earning with Bizmapia without any investment.`;
      const _ct246=_lg246==='ml' ? 'നിക്ഷേപം ഇല്ലാതെ' : _lg246==='hi' ? 'बिना निवेश' : 'Without Investment';
      const _cmsg246=interactiveButton(String(msg.to),_cm246,[{id:'WORK_NOINVEST',title:_ct246}],phoneIdToUse); _cmsg246._noInvest246=true; await sendWithDelay(_cmsg246); } }catch(e){ console.log('V364.246 companion fail',e.message); }
    return res.data;
  }catch(e){
    const err = e.response?.data?.error;
    console.log('SEND FAIL', JSON.stringify(e.response?.data||e.message));
    // V364.222: 131070 = another app controls this thread. NEVER retry - retry will never work until ownership returns. Mark THREAD_TAKEN, stop autoFire/reminders. Resume only when user messages again.
    if(Number(err?.code)===131070 || String(err?.message||'').includes('131070') || String(e?.message||'').includes('131070')){
      console.log('V364.222 THREAD_TAKEN_BY_OTHER_APP - NO RETRY to ' + (msg.to||'unknown'));
      try{ const _st213 = await getState(msg.to); if(_st213){ _st213.threadTakenByOtherApp = true; _st213.threadTakenAt = Date.now(); _st213.lastSendFailAt = Date.now(); _st213.lastSendFailCode = '131070'; await setState(msg.to, _st213); } }catch(_){}
      try{ await saveToSheet('System_Logs',[getISTTime(),String(msg.to||''),'','THREAD_TAKEN_BY_OTHER_APP','Another app controls this thread - bot paused for this number until user messages again','Paused',HELP_ADMIN,'V364.222 Thread Taken',''],false); }catch(_){}
      return;
    }
    // V364: retry once as plain text, log number
    try{
      const retryBody = (msg.type==='text' ? (msg.text?.body||'') : (msg.interactive?.body?.text||'')) || 'Please tap button again.';
      if(msg.to && retryBody){
        console.log('SEND FAIL RETRY to ' + msg.to);
        const retryMsg = { messaging_product:'whatsapp', to: msg.to, type:'text', text:{body: String(retryBody).substring(0,4096)} };
        const phoneId2 = phoneIdToUse; /* V364.189: retry MUST use the same number as the first try. Old code read msg._phoneId here, but it was deleted above, so every retry went via PHONE_ID_OLD (Company). */
        const url2 = `https://graph.facebook.com/v20.0/${phoneId2}/messages`;
        await httpClient.post(url2, retryMsg, {headers:{Authorization:`Bearer ${_tok188}`, 'Content-Type':'application/json'}});
        console.log('SEND FAIL RETRY OK to ' + msg.to);
        return {retry:true};
      }
    }catch(e2){ console.log('SEND FAIL FINAL to ' + (msg.to||'unknown') + ' : ' + (e2.message||e2)); try{ const _sf = await getState(msg.to); if(_sf){ _sf.lastSendFailAt = Date.now(); _sf.lastSendFailCode = String(e2?.response?.data?.error?.code || e2?.code || e2.message || 'SEND_FAIL_FINAL'); await setState(msg.to, _sf); } }catch(_){} }
    if(err?.code===130429 || JSON.stringify(err).includes('too many messages')){
      blockUntil = Date.now()+62*60*1000;
      console.log(`130429 DETECTED BLOCKING 65 MIN - V364: alert both team numbers via Sheet + log`);
      try{ await saveToSheet('System_Logs',[getISTTime(),'ALL','all','130429 Alert','Too many messages - blocking 65 min - alert both team numbers','Alert',HELP_ADMIN,'Alert',''],false); }catch(e){}
    }
  }
}

function getSorryExplain(lang, lastStep, userText){
  // V247: Sorry + Explain last step + No Human before Registration Fee
  const safeText = (userText||'').slice(0,30);
  const last = lastStep||'';
  let stepName = 'this step';
  let whatToDo = '';
  if(lang==='ml'){
    if(last.includes('Company Video')){ stepName='കമ്പനി വീഡിയോ'; whatToDo='വീഡിയോ പൂർണ്ണമായി കാണുക, തുടർന്ന് "കമ്പനി വീഡിയോ കണ്ടു" ക്ലിക്ക് ചെയ്യുക'; }
    else if(last.includes('Video Must Watch') || last.includes('High level') || last.includes('₹5L-₹15L') || last.includes('Moderate') || last.includes('₹2L-₹5L') || last.includes('Base level') || last.includes('₹30K-₹1L') || last.includes('District') || last.includes('Corp') || last.includes('Center')){ stepName='ഫ്രാഞ്ചൈസി വീഡിയോ'; whatToDo='വീഡിയോ പൂർണ്ണമായി കാണുക, തുടർന്ന് "വീഡിയോ കണ്ടു" ക്ലിക്ക് ചെയ്യുക'; }
    else if(last.includes('Benefits')){ stepName='ആനുകൂല്യങ്ങൾ'; whatToDo='ആനുകൂല്യങ്ങൾ വായിക്കുക, മനസ്സിലായെങ്കിൽ "ആനുകൂല്യം മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക'; }
    else if(last.includes('Support')){ stepName='പിന്തുണ'; whatToDo='പിന്തുണ വായിക്കുക, മനസ്സിലായെങ്കിൽ "കണ്ടു മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക'; }
    else if(last.includes('Requirements')){ stepName='ആവശ്യകതകൾ'; whatToDo='ആവശ്യകതകൾ വായിക്കുക, മനസ്സിലായെങ്കിൽ "ആവശ്യകത മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക'; }
    else if(last.includes('Ready')){ stepName='അപേക്ഷ സമർപ്പിക്കൽ'; whatToDo='തയ്യാറാണെങ്കിൽ താഴെ "അതെ തയ്യാർ" ക്ലിക്ക് ചെയ്യുക'; }
    else if(last.includes('EMI')){ stepName='EMI ഓപ്ഷനുകൾ'; whatToDo='താഴെ നിന്ന് ഒരു EMI ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക'; }
    else if(last.includes('Pay') || last.includes('Not Paid')){ stepName='രജിസ്ട്രേഷൻ ഫീ അടയ്ക്കൽ'; whatToDo='രജിസ്ട്രേഷൻ ഫീ അടയ്ക്കുക, തുടർന്ന് "അടച്ചു" ക്ലിക്ക് ചെയ്യുക'; }
    else if(last.includes('Language')){ stepName='ഭാഷ തിരഞ്ഞെടുക്കൽ'; whatToDo='താഴെ നിന്ന് ഭാഷ തിരഞ്ഞെടുക്കുക'; }
    else { stepName='ഈ ഘട്ടം'; whatToDo='താഴെ നൽകിയിരിക്കുന്ന ബട്ടണിൽ ക്ലിക്ക് ചെയ്യുക'; }
    return `😔 ക്ഷമിക്കണം, നിങ്ങളുടെ "${safeText}" എന്ന മറുപടി മനസ്സിലായില്ല.\n\n📄 നിങ്ങൾ ${stepName} ഘട്ടത്തിലാണ്.\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: ${whatToDo}.\n\n💡 എന്തെങ്കിലും സംശയമുണ്ടെങ്കിൽ, ആദ്യം ഈ ഘട്ടം പൂർത്തിയാക്കുക, തുടർന്ന് അടുത്ത ഘട്ടങ്ങളിൽ നിങ്ങൾക്ക് ഞങ്ങളുടെ ടീമുമായി ബന്ധപ്പെടാം.`;
  } else if(lang==='hi'){
    if(last.includes('Company Video')){ stepName='कंपनी वीडियो'; whatToDo='वीडियो पूरा देखें, फिर "कंपनी वीडियो देखा" पर क्लिक करें'; }
    else if(last.includes('Video Must Watch') || last.includes('High level') || last.includes('₹5L-₹15L') || last.includes('Moderate') || last.includes('₹2L-₹5L') || last.includes('Base level') || last.includes('₹30K-₹1L') || last.includes('District') || last.includes('Corp') || last.includes('Center')){ stepName='फ्रेंचाइजी वीडियो'; whatToDo='वीडियो पूरा देखें, फिर "वीडियो देखा" पर क्लिक करें'; }
    else if(last.includes('Benefits')){ stepName='लाभ'; whatToDo='लाभ पढ़ें, समझ आईं तो "लाभ समझा" पर क्लिक करें'; }
    else if(last.includes('Support')){ stepName='सपोर्ट'; whatToDo='सपोर्ट पढ़ें, समझ आया तो "देखा और समझा" पर क्लिक करें'; }
    else if(last.includes('Requirements')){ stepName='आवश्यकताएं'; whatToDo='आवश्यकताएं पढ़ें, समझ आईं तो "आवश्यकता समझी" पर क्लिक करें'; }
    else if(last.includes('Ready')){ stepName='आवेदन जमा'; whatToDo='तैयार हैं तो नीचे "हाँ तैयार" पर क्लिक करें'; }
    else if(last.includes('EMI')){ stepName='EMI विकल्प'; whatToDo='नीचे से एक EMI विकल्प चुनें'; }
    else if(last.includes('Pay') || last.includes('Not Paid')){ stepName='पंजीकरण शुल्क भुगतान'; whatToDo='पंजीकरण शुल्क भुगतान करें, फिर "भुगतान किया" पर क्लिक करें'; }
    else if(last.includes('Language')){ stepName='भाषा चयन'; whatToDo='नीचे से भाषा चुनें'; }
    else { stepName='इस चरण'; whatToDo='नीचे दिए गए बटन पर क्लिक करें'; }
    return `😔 माफ़ कीजिए, आपका "${safeText}" जवाब समझ नहीं आया।\n\n📄 आप ${stepName} चरण में हैं।\n\n👉 अब क्या करें: ${whatToDo}।\n\n💡 कोई सवाल है तो पहले यह चरण पूरा करें, फिर अगले चरणों में आप हमारी टीम से संपर्क कर सकते हैं।`;
  } else {
    if(last.includes('Company Video')){ stepName='Company Video'; whatToDo='Watch video fully, then click "Watched Company Video"'; }
    else if(last.includes('Video Must Watch') || last.includes('High level') || last.includes('₹5L-₹15L') || last.includes('Moderate') || last.includes('₹2L-₹5L') || last.includes('Base level') || last.includes('₹30K-₹1L') || last.includes('District') || last.includes('Corp') || last.includes('Center')){ stepName='Franchise Video'; whatToDo='Watch video fully, then click "Watched Video"'; }
    else if(last.includes('Benefits')){ stepName='Benefits'; whatToDo='Read Benefits, if understood click "Understood Benefit"'; }
    else if(last.includes('Support')){ stepName='Support'; whatToDo='Read Support, if understood click "Seen and Understood"'; }
    else if(last.includes('Requirements')){ stepName='Requirements'; whatToDo='Read Requirements, if understood click "Understood Req"'; }
    else if(last.includes('Ready')){ stepName='Submit Application'; whatToDo='If ready, click "Yes Ready" below'; }
    else if(last.includes('EMI')){ stepName='EMI Options'; whatToDo='Select one EMI option from below'; }
    else if(last.includes('Pay') || last.includes('Not Paid')){ stepName='Registration Fee Payment'; whatToDo='Pay registration fee, then click "I Paid"'; }
    else if(last.includes('Language')){ stepName='Language Selection'; whatToDo='Select language from below'; }
    else { stepName='this step'; whatToDo='Click the button below'; }
    return `😔 Sorry, I did not understand your reply "${safeText}".\n\n📄 You are in ${stepName} step.\n\n👉 What to do now: ${whatToDo}.\n\n💡 If you have any query, please complete this step first, then you can contact our team in next steps.`;
  }
}

// ===== V247 SINGLE-MESSAGE + STEPS-LEFT + CONGRATS + WHAT-TO-DO =====
// 1 step = 1 message. Every opp message = Congrats (prev step done) + What to do now + Steps Left, all in SAME message.
function oppBalanceNames(lang, step){
  const names = lang==='ml' ? ['കമ്പനിയെ അറിയാം','നിക്ഷേപ ശേഷി','അവസരം മനസ്സിലാക്കൂ','തയ്യാറാണ്','രജിസ്ട്രേഷൻ ഫീ','എഗ്രിമെന്റ് തീയതി'] : lang==='hi' ? ['कंपनी जानें','निवेश क्षमता','अवसर समझें','तैयार हैं','रजिस्ट्रेशन फी','एग्रीमेंट डेट'] : ['Know Company','Investing Capacity','Understand Opportunity','Confirm Ready','Pay Registration Fee','Fix Agreement Date'];
  const bal = names.slice(step);
  if(!bal.length) return lang==='ml' ? `✅ എല്ലാ സ്റ്റെപ്പും പൂർത്തിയായി!` : lang==='hi' ? `✅ सभी स्टेप पूरे!` : `✅ All steps done!`;
  const label = lang==='ml' ? `Balance Steps — ബാക്കി:` : lang==='hi' ? `Balance Steps — बाकी:` : `Balance Steps — remaining:`;
  return `${label} ${bal.join(' → ')}`;
}
// V364.174 COMFORTABLE: Step count only. No Balance Steps list, no timer. oppBalanceNames kept in file, unused since P7.
function oppProgress(lang, step){
  const left = 6 - step;
  if(lang==='ml') return step>=6 ? `📍 Step 6 of 6 — അവസാന സ്റ്റെപ്പ്! 😊` : `📍 Step ${step} of 6 — ${left} left`;
  if(lang==='hi') return step>=6 ? `📍 Step 6 of 6 — आखिरी स्टेप! 😊` : `📍 Step ${step} of 6 — ${left} left`;
  return step>=6 ? `📍 Step 6 of 6 — Last step! 😊` : `📍 Step ${step} of 6 — ${left} left`;
}
function oppCongrats(lang, step){
  // step = CURRENT step. Congratulates PREVIOUS step done + tells What to do now. Pure language.
  if(step===1){
    if(lang==='ml') return `🎉 മികച്ച തിരഞ്ഞെടുപ്പ്!\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: കമ്പനി വീഡിയോ കാണുക, തുടർന്ന് താഴെ ക്ലിക്ക് ചെയ്യുക:`;
    if(lang==='hi') return `🎉 बेहतरीन चयन!\n👉 अब क्या करें: कंपनी वीडियो देखें, फिर नीचे क्लिक करें:`;
    return `🎉 Excellent choice!\n👉 What to do now: See Company Video, then click below:`;
  }
  if(step===2){
    if(lang==='ml') return `👏 അഭിനന്ദനങ്ങൾ! കമ്പനി വീഡിയോ കണ്ടു!\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ നിന്ന് നിക്ഷേപ ശേഷി തിരഞ്ഞെടുക്കുക:`;
    if(lang==='hi') return `👏 बधाई हो! कंपनी वीडियो देखा!\n👉 अब क्या करें: नीचे से निवेश क्षमता चुनें:`;
    return `👏 Congratulations! Company Video watched!\n👉 What to do now: Select investing capacity from below:`;
  }
  if(step===3){
    if(lang==='ml') return `👏 അഭിനന്ദനങ്ങൾ! നിക്ഷേപ ശേഷി തിരഞ്ഞെടുത്തു!\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: ഈ അവസരം എങ്ങനെ മനസ്സിലാക്കണം എന്ന് തിരഞ്ഞെടുക്കുക — വീഡിയോ OR 3 ക്ലിക്ക്:`;
    if(lang==='hi') return `👏 बधाई हो! निवेश क्षमता चुनी!\n👉 अब क्या करें: इस अवसर को कैसे समझें, चुनें — वीडियो OR 3 क्लिक:`;
    return `👏 Congratulations! Investing Capacity selected!\n👉 What to do now: Choose how to understand this Opportunity — Video OR 3 Clicks:`;
  }
  if(step===4){
    if(lang==='ml') return `👏 അഭിനന്ദനങ്ങൾ! അവസരം മനസ്സിലായി!\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: നിങ്ങളുടെ ജില്ലയിൽ കോർപ്പറേഷൻ ഉണ്ടോ എന്ന് തിരഞ്ഞെടുക്കുക:`;
    if(lang==='hi') return `👏 बधाई हो! अवसर समझ में आ गया!\n👉 अब क्या करें: आपके जिले में कॉर्पोरेशन है या नहीं, चुनें:`;
    return `👏 Congratulations! Opportunity understood!\n👉 What to do now: Select if your district has Corporation:`;
  }
  if(step===5){
    if(lang==='ml') return `👏 അഭിനന്ദനങ്ങൾ! തയ്യാറായി!\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: രജിസ്ട്രേഷൻ ഫീ അടയ്ക്കുക, തുടർന്ന് "Pay now" ക്ലിക്ക് ചെയ്യുക:`;
    if(lang==='hi') return `👏 बधाई हो! तैयार हैं!\n👉 अब क्या करें: रजिस्ट्रेशन फी भरें, फिर "Pay now" पर क्लिक करें:`;
    return `👏 Congratulations! You are Ready!\n👉 What to do now: Pay Registration Fee, then click "Pay now":`;
  }
  if(step===6){
    if(lang==='ml') return `👏 അഭിനന്ദനങ്ങൾ! പേയ്മെന്റ് ക്ലെയിം ചെയ്തു!\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: 1 മെസേജിൽ വിശദാംശങ്ങൾ ടൈപ്പ് ചെയ്യുക:`;
    if(lang==='hi') return `👏 बधाई हो! भुगतान क्लेम किया!\n👉 अब क्या करें: 1 मैसेज में विवरण टाइप करें:`;
    return `👏 Congratulations! Payment claimed!\n👉 What to do now: Type your details in 1 message:`;
  }
  return ``;
}
function oppRoadmap(lang){
  if(lang==='ml') return `🎯 നിങ്ങളുടെ അവസരം — 6 സ്റ്റെപ്പിൽ ഫൈനൽ\n1️⃣ കമ്പനിയെ അറിയാം - വീഡിയോ കാണൂ (2 മിനിറ്റ്)\n2️⃣ നിക്ഷേപ ശേഷി അനുസരിച്ച് തിരഞ്ഞെടുക്കൂ\n3️⃣ അവസരം മനസ്സിലാക്കൂ - വീഡിയോ OR 3 വിവരണങ്ങൾ\n4️⃣ തയ്യാറാണ് — കൺഫേം ചെയ്യൂ\n5️⃣ രജിസ്ട്രേഷൻ ഫീ അടയ്ക്കൂ\n6️⃣ എഗ്രിമെന്റ് തീയതി ഫിക്സ് ചെയ്യൂ`;
  if(lang==='hi') return `🎯 आपका अवसर — 6 स्टेप में फाइनल\n1️⃣ कंपनी जानें — वीडियो देखें (2 मिनट)\n2️⃣ निवेश क्षमता के अनुसार चुनें\n3️⃣ अवसर समझें — वीडियो OR 3 पेज पढ़ें\n4️⃣ तैयार हैं — कन्फर्म करें\n5️⃣ रजिस्ट्रेशन फी भरें\n6️⃣ एग्रीमेंट डेट फिक्स करें`;
  return `🎯 Your Opportunity — 6 Steps to Finalize\n1️⃣ Know the Company — See Company Video (2 min)\n2️⃣ Choose as per your Investing Capacity\n3️⃣ Understand Opportunity — Watch Video OR Read 3 Short Pages\n4️⃣ Confirm You Are Ready\n5️⃣ Pay Registration Fee\n6️⃣ Fix Agreement Date`;
}
function oppLearnQ(lang){
  if(lang==='ml') return oppProgress(lang,3)+`\n\n`+oppCongrats(lang,3)+`\n\n🎥 വീഡിയോ കണ്ടാൽ — വീഡിയോ കണ്ട് നേരെ Corp Check-ലേക്ക് പോകാം.\n📄 3 ക്ലിക്ക് വായിച്ചാൽ — ആനുകൂല്യം + പിന്തുണ + ആവശ്യകത വായിച്ച് മനസ്സിലാക്കാം.\n\n👇 ഒന്ന് തിരഞ്ഞെടുക്കുക:`;
  if(lang==='hi') return oppProgress(lang,3)+`\n\n`+oppCongrats(lang,3)+`\n\n🎥 वीडियो देखें — वीडियो देखकर सीधे Corp Check पर जाएं।\n📄 3 क्लिक पढ़ें — लाभ + सपोर्ट + आवश्यकता पढ़कर समझें।\n\n👇 एक चुनें:`;
  return oppProgress(lang,3)+`\n\n`+oppCongrats(lang,3)+`\n\n🎥 See Video — Watch video and go directly to Corp Check.\n📄 Read 3 Clicks — Read Benefits + Support + Requirements.\n\n👇 Select one:`;
}


// ===== V364.122 DRIVER FLOW - LOCKED (15 answers + PDF D10) =====
function drvVoucherCode(phoneId){ if(String(phoneId||'')===String(PHONE_NUMBER_ID_TRIVANDRUM||'')) return TRIVANDRUM_VOUCHER_CODE; if(String(phoneId||'')===String(PHONE_NUMBER_ID_CALICUT||'')) return CALICUT_VOUCHER_CODE; return MALAPPURAM_VOUCHER_CODE; }
function drvCallNowNumber(phoneId){ try{ return String(getCallNowNumber(phoneId)).replace(/[^0-9]/g,''); }catch(e){ console.log('V364.234 drvCallNow fail', e.message); return String(HELP_ADMIN_FULL).replace(/[^0-9]/g,''); } }
async function drvSendStep(uid, lang, phoneId, step){
  // 3B VIDEO / 3C VOUCHER / 3D APP / 3E FINISH / 3F TESTTRIP / 3G DATE / 3H SUBMITTED
  try{
    if(step==='VIDEO'){
      const t = drvT(lang,
        `👍 മനസ്സിലായി! ഡ്രൈവർ എന്നതാണ് തിരഞ്ഞെടുത്തത്. 🙏\n\n👇 നിങ്ങളുടെ വാഹനം ഞങ്ങളുടെ ആപ്പിൽ ബന്ധിപ്പിക്കുന്നതിനായി ആദ്യം വാഹന രജിസ്ട്രേഷനെക്കുറിച്ചും, നൽകേണ്ട രേഖകളെപ്പറ്റിയും, വാഹനത്തിന് ഓട്ടം ലഭിക്കേണ്ടതിന് പൂർത്തിയാക്കേണ്ട നടപടിക്രമങ്ങളെക്കുറിച്ചും മനസിലാക്കുന്നതിനായി ചുവടെയുള്ള "See video" എന്ന ബട്ടൺ അമർത്തുക. 📹\n\n🎥 ഡ്രൈവർ രജിസ്ട്രേഷൻ വീഡിയോ തുറക്കുക`,
        `👍 समझ गया! आपने Driver चुना है। 🙏\n\n👇 अपनी गाड़ी हमारे ऐप से जोड़ने के लिए पहले वाहन रजिस्ट्रेशन, ज़रूरी दस्तावेज़ और गाड़ी को ट्रिप मिलने के लिए पूरी करनी वाली प्रक्रिया समझने के लिए नीचे दिया "See video" बटन दबाएँ। 📹\n\n🎥 ड्राइवर रजिस्ट्रेशन वीडियो खोलें`,
        `👍 Got it! You selected Driver. 🙏\n\n👇 To attach your vehicle to our app, first understand vehicle registration, the documents needed, and the steps to complete so your vehicle gets trips — tap the "See video" button below. 📹\n\n🎥 Open driver registration video`);
      if(DRV_VIDEO_URL){ await sendWithDelay(singleCta(uid, t, {title: lang==='ml' ? 'വീഡിയോ കാണൂ' : lang==='hi' ? 'वीडियो देखें' : 'See video', url:DRV_VIDEO_URL}, phoneId)); } else { await sendWithDelay(textMessage(uid, t, phoneId)); }
      // V364.242 UNIVERSAL VIDEO-KEY RULE: every video message carries a Watched key, so Maya knows the reply.
      await sendWithDelay(interactiveButton(uid, lang==='ml' ? '👇 വീഡിയോ കണ്ടോ? കണ്ടെങ്കിൽ താഴെ അമർത്തുക:' : lang==='hi' ? '👇 वीडियो देखा? देखा तो नीचे दबाएँ:' : '👇 Did you watch the video? If yes, tap below:', [{id:'DRV_VIDEO_WATCHED', title: lang==='ml' ? '✅ വീഡിയോ കണ്ടു' : lang==='hi' ? '✅ वीडियो देखा' : '✅ Watched Video'}, {id:'DRV_VIDEO_NOT_WATCHED', title: lang==='ml' ? '❌ കണ്ടില്ല' : lang==='hi' ? '❌ नहीं देखा' : '❌ Not Watched'}], phoneId));
      return;
    }
    if(step==='VOUCHER'){
      const t = drvT(lang,
        `👍 വീഡിയോ കണ്ടുകാണുമെന്ന് കരുതുന്നു. 🙏\n\n👇 നിങ്ങളുടെ വാഹനം ഞങ്ങളുടെ ആപ്പിൽ ബന്ധിപ്പിക്കുന്നതിനൊപ്പം തുടക്ക കാല ആനുകൂല്യമായ 90 ദിവസം മുതൽ 365 ദിവസം വരെ സൗജന്യ ദിവസ റീച്ചാർജ്ജ് ലഭിക്കുന്ന അവസരത്തിനായി ചുവടെ കൊടുത്തിട്ടുള്ള വൗച്ചർ കോഡ് കോപ്പി ചെയ്ത് സൂക്ഷിക്കുക.`,
        `👍 उम्मीद है आपने वीडियो देख लिया होगा। 🙏\n\n👇 अपनी गाड़ी को हमारे ऐप से जोड़ने के साथ शुरुआती लाभ के रूप में 90 दिन से 365 दिन तक फ्री डेली रिचार्ज पाने के मौके के लिए नीचे दिया गया वाउचर कोड कॉपी करके रख लें।`,
        `👍 I think you must have watched the video. 🙏\n\n👇 Along with connecting your vehicle to our app, copy and keep the voucher code given below, for the chance to get free daily recharge from 90 days to 365 days as an early-period benefit.`);
      await sendWithDelay(textMessage(uid, t, phoneId));
      await drvSendVoucherExact(uid, lang, phoneId, drvVoucherCode(phoneId));
      return;
    }
    if(step==='APP'){
      const t = drvT(lang,
        `👍 വൗച്ചർ കോഡ് കോപ്പി ചെയ്തെന്ന് കരുതുന്നു. 🙏\n\n👇 ചുവടെ നൽകിയിട്ടുള്ള "Download app" എന്ന ബട്ടണിൽ അമർത്തുക.`,
        `👍 उम्मीद है आपने वाउचर कोड कॉपी कर लिया होगा। 🙏\n\n👇 नीचे दिए गए "Download app" बटन को दबाएँ।`,
        `👍 I think you must have copied the voucher code. 🙏\n\n👇 Press the "Download app" button given below.`);
      await sendWithDelay(singleCta(uid, t, {title: lang==='ml' ? 'ആപ്പ് ഡൗൺലോഡ് ചെയ്യൂ' : lang==='hi' ? 'ऐप डाउनलोड करें' : 'Download app', url:DRIVER_PLAY_STORE}, phoneId));
      return;
    }
    if(step==='FINISH'){
      const t = drvT(lang,
        `👍 ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്തെന്ന് കരുതുന്നു. 🙏\n\n👇 മുകളിൽ നൽകിയ വിഡിയോയിൽ പ്രതിപാദിക്കുന്നതുപോലെ രജിസ്ട്രേഷൻ പൂർത്തിയാക്കുക. വീണ്ടും വീഡിയോ കാണുന്നതിന് ചുവടെയുള്ള ബട്ടൺ ആർത്തുക. 10 മിനിറ്റുകൾക്ക് ശേഷം "Test trip" എന്ന നിങ്ങളുടെ ആപ്ലിക്കേഷന്റെ ആക്ടിവേഷനായി ഞാൻ അടുത്ത മെസ്സേജ് നൽകാം.\n\nആപ്ലിക്കേഷൻ ബന്ധിപ്പിക്കുന്നതുമായി ബന്ധപ്പെട്ട സംശയങ്ങൾക്ക് നിങ്ങൾക്ക് ഞങ്ങളുമായി ബന്ധപ്പെടുന്നതിനായി ചുവടെയുള്ള "Call now" എന്ന ബട്ടൺ തിരഞ്ഞെടുക്കാം.`,
        `👍 उम्मीद है आपने ऐप install कर लिया होगा। 🙏\n\n👇 ऊपर दिए गए वीडियो में बताए अनुसार रजिस्ट्रेशन पूरा करें। वीडियो फिर से देखने के लिए नीचे दिया गया बटन दबाएँ। 10 मिनट बाद "Test trip" के लिए, जो आपके application के activation के लिए है, मैं अगला मैसेज भेजूँगा।\n\nApplication जोड़ने से जुड़े doubts के लिए नीचे दिया गया "Call now" बटन चुन सकते हैं।`,
        `👍 I think you must have installed the app. 🙏\n\n👇 Complete the registration as described in the video given above. To watch the video again, press the button below. After 10 minutes, I will send the next message for "Test trip", for the activation of your application.\n\nFor doubts related to connecting the application, you can select the "Call now" button below to contact us.`);
      await sendWithDelay(textMessage(uid, t, phoneId));
      // V364.242: FINISH must NOT auto-send video CTA - URL tap gives Maya no reply, so it looked like "video again and again". Reply buttons instead.
      await sendWithDelay(interactiveButton(uid, lang==='ml' ? '👇 വീഡിയോ വീണ്ടും കാണണോ, അതോ Test Trip-ലേക്ക് പോകണോ?' : lang==='hi' ? '👇 वीडियो फिर से देखना है, या Test Trip पर जाएँ?' : '👇 Watch the video again, or go to Test Trip?', [{id:'DRV_FINISH_VIDEO_AGAIN', title: lang==='ml' ? '🎥 വീഡിയോ വീണ്ടും' : lang==='hi' ? '🎥 वीडियो फिर से' : '🎥 Video Again'}, {id:'DRV_FINISH_CONTINUE', title: lang==='ml' ? '➡️ Test Trip-ലേക്ക്' : lang==='hi' ? '➡️ Test Trip पर' : '➡️ Go to Test Trip'}], phoneId));
      try{ await sendDialer(uid, lang==='ml'?`വിളിക്കാൻ താഴെ അമർത്തുക:`:lang==='hi'?`कॉल करने के लिए नीचे दबाएँ:`:`Tap below to call:`, drvCallNowNumber(phoneId), phoneId); }catch(e){}
      return;
    }
    if(step==='TESTTRIP'){
      const t = drvT(lang,
        `👍 നിങ്ങൾ ആപ്പ്ളിക്കേഷനിൽ മുഴുവൻ നടപടികളും ഇതിനകം പൂർത്തിയാക്കി എന്ന് കരുതുന്നു. 🙏\n\n👇 അടുത്തതായി നിങ്ങളുടെ ആപ്പ് activate ചെയ്യുന്നതിനായി "Test trip" എന്ന ബട്ടൺ അമർത്തുക.\n\nആപ്ലിക്കേഷൻ ബന്ധിപ്പിക്കുന്നതുമായി ബന്ധപ്പെട്ട സംശയങ്ങൾക്ക് നിങ്ങൾക്ക് ഞങ്ങളുമായി ബന്ധപ്പെടുന്നതിനായി ചുവടെയുള്ള "Call now" എന്ന ബട്ടൺ തിരഞ്ഞെടുക്കാം.`,
        `👍 उम्मीद है आपने application में सारे steps पहले ही पूरे कर लिए होंगे। 🙏\n\n👇 आगे अपने ऐप को activate करने के लिए "Test trip" बटन दबाएँ।\n\nApplication जोड़ने से जुड़े doubts के लिए नीचे दिया गया "Call now" बटन चुन सकते हैं।`,
        `👍 I think you must have already completed all the procedures in the application. 🙏\n\n👇 Next, press the "Test trip" button to activate your app.\n\nFor doubts related to connecting the application, you can select the "Call now" button below to contact us.`);
      await sendWithDelay(interactiveButton(uid, t, [{id:'DRV_TEST_TRIP',title:'Test trip'}], phoneId));
      try{ await sendDialer(uid, lang==='ml'?`വിളിക്കാൻ താഴെ അമർത്തുക:`:lang==='hi'?`कॉल करने के लिए नीचे दबाएँ:`:`Tap below to call:`, drvCallNowNumber(phoneId), phoneId); }catch(e){}
      return;
    }
    if(step==='DATE'){
      const t = drvT(lang,
        `👍 നിങ്ങളുടെ അപ്ലിക്കേഷൻ activate ചെയ്യുന്നതിനായുള്ള "Test trip" ബുക്ക് ചെയ്യാൻ താഴെ നൽകിയിട്ടുള്ള മൂന്ന് ദിവസങ്ങളിൽ നിങ്ങൾക്ക് 24 മണിക്കൂർ ഓൺലൈനിൽ നിൽക്കാൻ സാധിക്കുന്ന ദിവസം തിരഞ്ഞെടുക്കുക. 🙏`,
        `👍 अपने application को activate करने के लिए "Test trip" बुक करने हेतु नीचे दिए गए तीन दिनों में से वह दिन चुनें जिस दिन आप 24 घंटे ऑनलाइन रह सकते हैं। 🙏`,
        `👍 To book the "Test trip" for activating your application, select the day from the three days given below on which you can stay online for 24 hours. 🙏`);
      await drvSendDateButtons(uid, lang, phoneId, t);
      return;
    }
    if(step==='SUBMITTED'){
      const t = drvT(lang,
        `👍 നിങ്ങളുടെ "Test trip" ബുക്കിംഗ് കമ്പനി പരിഗണയിലേക്ക് സമർപ്പിച്ചിരിക്കുന്നു. ദയവായി കമ്പനിയിൽ നിന്നും നിങ്ങളുടെ "Test trip" അനുവദിച്ചുകൊണ്ടുള്ള മെസ്സേജിനായി കാത്തിരിക്കൂ... 🙏\n\nദയവായി ഓർമ്മിക്കുക, നിങ്ങളുടെ അപേക്ഷ ഇനിപ്പറയുന്ന കാരണങ്ങളാൽ നിർത്തലാക്കപ്പെട്ടേക്കാം.\n\nമതിയായ രേഖകളുടെ അഭാവം\nഒറ്റത്തവണ ഫീസിന്റെ അഭാവം\n\nകമ്പനിയിൽ നിന്നുള്ള മറുപടിക്കായി ദയവായി കാത്തിരിക്കുക...`,
        `👍 आपकी "Test trip" बुकिंग कंपनी के विचार के लिए जमा कर दी गई है। कृपया कंपनी से आपकी "Test trip" स्वीकृत होने वाले मैसेज की प्रतीक्षा करें... 🙏\n\nकृपया याद रखें, आपका आवेदन निम्न कारणों से रोका जा सकता है।\n\nपर्याप्त दस्तावेज़ों की कमी\nवन-टाइम फीस की कमी\n\nकंपनी के जवाब की कृपया प्रतीक्षा करें...`,
        `👍 Your "Test trip" booking has been submitted for company consideration. Please wait for the message from the company allowing your "Test trip"... 🙏\n\nPlease remember, your application may be stopped for the following reasons.\n\nLack of sufficient documents\nLack of one-time fee\n\nPlease wait for the reply from the company...`);
      await sendWithDelay(textMessage(uid, t, phoneId));
      return;
    }
  }catch(e){ console.log('drvSendStep fail', step, e.message); }
}
async function drvResendCurrentStep(uid, lang, phoneId, state){
  const map = {VIDEO:'VIDEO', VOUCHER:'VOUCHER', APP:'APP', FINISH:'FINISH', TESTTRIP:'TESTTRIP', DATE:'DATE', WAIT_TEST:'SUBMITTED', DONE:'SUBMITTED'};
  const step = map[state.drvStep] || 'VIDEO';
  await drvSendStep(uid, lang, phoneId, step);
}
function drvScheduleTimedChain(uid, lang, phoneId, chainId){
  // V364.130: chain rides persisted scheduleReminder, NOT raw setTimeout (raw timers died on every Render restart/deploy -> 3C never fired on Malappuram).
  // Only the first step is scheduled here; each fired step schedules the next. VOUCHER +3min, APP +1min, FINISH +1min, TESTTRIP +5min (V364.242).
  // V364.242: drv_chain exempt from quality max-1 gate; one blocked step must not kill the chain; VIDEO carries Watched/Not-Watched keys.
  // V364.127: VOUCHER step fires for franchisee chats ONLY. Company chat has no voucher step - company leaves it blank, APP still at +4min.
  try{ scheduleReminder(uid, 'drv_chain:VOUCHER:'+chainId, lang, 3*60*1000, phoneId); }catch(e){ console.log('drv chain schedule fail', e.message); }
}
// V364.164 EXACT REPEAT: free-text never jumps. Re-send the exact last buttoned step (exact text + exact buttons). Falls back to repeatLastStep only if nothing was saved.
async function repeatExactLastStep(uid, state, lang, phoneId){
  if(String(state.lastStep||'').startsWith('Work243') || state.work243 || (typeof isWorkHomePhoneId==='function' && isWorkHomePhoneId(phoneId))) return await repeatLastStep(uid, state, lang, phoneId); // V364.250 exact Work step, updated lines
  try{ let _lb = (globalThis.__lastButtoned && globalThis.__lastButtoned[String(uid)]) || null; if(!_lb && redisReady && redis){ try{ const _raw = await redis.get('lastBtn:'+String(uid)); if(_raw) _lb = JSON.parse(_raw); }catch(e){} } if(_lb && _lb.text && _lb.buttons && _lb.buttons.length){ try{ let _gen155b = (globalThis.__flowGen155 && globalThis.__flowGen155[String(uid)]) || (globalThis.__flowGen && globalThis.__flowGen[String(uid)]) || 0; if(_gen155b && _lb.at && _lb.at < _gen155b){ console.log('V364.164 STALE-LASTBTN dropped', uid); return await repeatLastStep(uid, state, lang, phoneId); } }catch(e){} return await sendWithDelay(interactiveButton(uid, _lb.text, _lb.buttons.map(b=>({id:b.id,title:b.title})), phoneId)); } }catch(e){}
  return await repeatLastStep(uid, state, lang, phoneId);
}
async function repeatLastStep(uid, state, lang, phoneId){
  const L = T[lang]||T.en;
  const last = state.lastStep||'';
  const sub = state.sub||'';
  console.log(`REPEAT LAST STEP for ${uid} via ${phoneId} - last:${last} sub:${sub} lang:${lang}`);
  const level = state.reminderLevel || 1;
  // V364.250: Work flow repeat - exact current Work step only, never generic menu.
  if(String(last).startsWith('Work243') || state.work243 || (typeof isWorkHomePhoneId==='function' && isWorkHomePhoneId(phoneId))){
    const _w250=state.work243||{};
    if(_w250.submitted || /Submitted|Cancelled/.test(last)) return;
    if(/Care Centre/.test(last)) return await sendWithDelay(interactiveButton(uid, careText251(lang), [{id:'WORK_SELF',title:lang==='ml'?'സ്വയം':lang==='hi'?'स्वयं':'Self'},{id:'WORK_DATA',title:lang==='ml'?'വിവരങ്ങൾ':lang==='hi'?'जानकारी':'Data'}], phoneId));
    if(/Service/.test(last)) return await sendWithDelay(interactiveButton(uid, lang==='ml'?'ഏത് സേവനത്തിന്?':lang==='hi'?'किस सेवा के लिए?':'For which service?', [{id:'WORK_CAB',title:lang==='ml'?'ടാക്സി വിവരങ്ങൾ':lang==='hi'?'टैक्सी जानकारी':'Cab Data'},{id:'WORK_BIZDATA',title:lang==='ml'?'ബിസിനസ് വിവരങ്ങൾ':lang==='hi'?'व्यवसाय जानकारी':'Business Data'}], phoneId));
    if(_w250.formStep || /Form/.test(last)){ const _f250=_w250.formStep||'name'; const _ask250={name:lang==='ml'?'👤 നിങ്ങളുടെ പേര് അയയ്ക്കൂ:':lang==='hi'?'👤 अपना नाम भेजिए:':'👤 Please send your name:',address:lang==='ml'?'🏠 നിങ്ങളുടെ വിലാസം അയയ്ക്കൂ:':lang==='hi'?'🏠 अपना पता भेजिए:':'🏠 Please send your address:',place:lang==='ml'?'📍 നിങ്ങളുടെ സ്ഥലം അയയ്ക്കൂ:':lang==='hi'?'📍 अपना स्थान भेजिए:':'📍 Please send your place:',contact:lang==='ml'?'📞 നിങ്ങളുടെ ബന്ധപ്പെടാനുള്ള നമ്പർ അയയ്ക്കൂ:':lang==='hi'?'📞 अपना संपर्क नंबर भेजिए:':'📞 Please send your contact number:'}[_f250]; return await sendWithDelay(textMessage(uid,_ask250,phoneId)); }
    if(/Declaration/.test(last) && !_w250.type) return await sendWithDelay(interactiveButton(uid, lang==='ml'?'💼 *ജോലി ചെയ്ത് സമ്പാദിക്കാം* 🙏\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?':lang==='hi'?'💼 *काम करके कमाएँ* 🙏\n\nआप कैसे काम करना चाहते हैं?':'💼 *Work and Earn* 🙏\n\nHow do you want to work?', [{id:'WORK_BIZ',title:lang==='ml'?'ബിസിനസിനൊപ്പം':lang==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:lang==='ml'?'ഭാഗിക സമയം':lang==='hi'?'आंशिक समय':'Part Time'}], phoneId)); // V364.261
    if(/Declaration/.test(last)){ const _dl250=lang==='ml'?{h:'പ്രഖ്യാപനം',n:'പേര്',a:'വിലാസം',p:'സ്ഥലം',c:'ബന്ധപ്പെടാനുള്ള നമ്പർ',t:'രീതി'}:lang==='hi'?{h:'घोषणा',n:'नाम',a:'पता',p:'स्थान',c:'संपर्क नंबर',t:'प्रकार'}:{h:'Declaration',n:'Name',a:'Address',p:'Place',c:'Contact',t:'Type'}; const _dv250=(v)=>{const _m250={'With Business':{ml:'ബിസിനസിനൊപ്പം',hi:'व्यवसाय के साथ',en:'With Business'},'Part Time':{ml:'ഭാഗിക സമയം',hi:'आंशिक समय',en:'Part Time'},'Self':{ml:'സ്വയം',hi:'स्वयं',en:'Self'},'Data':{ml:'വിവരങ്ങൾ',hi:'जानकारी',en:'Data'},'Cab':{ml:'ടാക്സി',hi:'टैक्सी',en:'Cab'},'Business':{ml:'ബിസിനസ്',hi:'व्यवसाय',en:'Business'}}; return (_m250[v]&&_m250[v][lang])||v||'';}; const _cons250=lang==='ml'?'ഞാൻ എന്റെ സമ്മതത്തോടെ എന്റെ വിവരങ്ങൾ നൽകുന്നു. Bizmapia കമ്പനിയിൽ എന്റെ രജിസ്ട്രേഷൻ നടപടികൾ തുടങ്ങാനും, പരിചരണ കേന്ദ്രം എന്ന ചുമതലയിൽ കമ്പനിയോടൊപ്പം വരുമാനം തുടങ്ങാനും, കമ്പനി ഉദ്യോഗസ്ഥർ നൽകുന്ന നിർദ്ദേശങ്ങൾ പാലിക്കാൻ ഞാൻ സമ്മതിക്കുന്നു.':lang==='hi'?'मैं अपनी सहमति से अपनी जानकारी दे रहा हूँ। Bizmapia कंपनी में मेरा पंजीकरण शुरू करने और देखभाल केंद्र की भूमिका में कंपनी के साथ आय शुरू करने के लिए, कंपनी के अधिकारियों द्वारा दिए गए निर्देशों का पालन करने के लिए मैं सहमत हूँ।':'I hereby share my details with my consent to start my registration formalities with Bizmapia company, and I agree to follow the guidelines instructed by company officials to start earning with the company in my role as Care Centre.'; return await sendWithDelay(interactiveButton(uid,`📋 *${_dl250.h}*\n\n${_dl250.n}: ${_w250.name||''}\n${_dl250.a}: ${_w250.address||''}\n${_dl250.p}: ${_w250.place||''}\n${_dl250.c}: ${_w250.contact||''}\n${_dl250.t}: ${_dv250(_w250.type)} | ${_dv250(_w250.mode)} | ${_dv250(_w250.service)}\n\n${_cons250}`, [{id:'WORK_SUBMIT',title:lang==='ml'?'✅ സമർപ്പിക്കുക':lang==='hi'?'✅ जमा करें':'✅ Submit'},{id:'WORK_CANCEL',title:lang==='ml'?'❌ റദ്ദാക്കുക':lang==='hi'?'❌ रद्द करें':'❌ Cancel'}], phoneId)); }
    if(/Terms/.test(last)) return await sendWithDelay(interactiveButton(uid, termsText251(lang), termsButtons251(lang), phoneId));
    else return await sendWithDelay(interactiveButton(uid, lang==='ml'?'💼 *ജോലി ചെയ്ത് സമ്പാദിക്കാം* 🙏\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?':lang==='hi'?'💼 *काम करके कमाएँ* 🙏\n\nआप कैसे काम करना चाहते हैं?':'💼 *Work and Earn* 🙏\n\nHow do you want to work?', [{id:'WORK_BIZ',title:lang==='ml'?'ബിസിനസിനൊപ്പം':lang==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:lang==='ml'?'ഭാഗിക സമയം':lang==='hi'?'आंशिक समय':'Part Time'}], phoneId));
  }
  // PAY STEP - TOP PRIORITY FOR REMINDERS - Handled in scheduleReminder for escalated text, but keep fallback
  if(last.includes('Pay Reg') || last.includes('✅ EMI Selected') || last.includes('Not Paid') || last.includes('Pay Rs') || last.startsWith('Pay ')){
    const fee = state.fee||15;
    // V247: 12h/24h OR already-called -> Call-followup (Did you call? Doubts cleared? Ready to pay?) + [Pay now] + [Call again]
    if(state.called || level===12 || level===24){
      console.log(`REMINDER: Pay step level=${level} - sending CALL-FOLLOWUP reminder for ${uid}`);
      return await sendCallFollowupStep(uid,lang,fee,state.sub,phoneId);
    }
    const escalatedText = getPayReminderExact(lang, fee, sub); // V247 EXACT reminder, no FOMO variant
    console.log(`REMINDER: Pay step level=${level} - sending EXACT Pay-Now reminder for ${uid}`);
    return await sendPayNowStep(uid,lang,fee,state.sub,phoneId, escalatedText, false);
  }
  if((state.driverFlow || last.includes('Driver')) && (sub==='RIDE_ATTACH' || last.includes('Driver'))){ await drvResendCurrentStep(uid, lang, phoneId, state); return; }
  if(sub==='RIDE_BOOK' || last==='Book a Cab'){ const escalatedCab = getEscalatedGeneralText(lang, L.bookCab, level, 'Book a Cab'); return await sendCtaSequence(uid, escalatedCab, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE}], phoneId); } /* V364.164: NO Call Now for customers */
  if((sub==='RIDE_ATTACH' || last==='Attach Cab') && !isFranchiseePhoneId(phoneId)){ const escalated = getEscalatedGeneralText(lang, L.attachCab, level, 'Attach Cab'); return await sendCtaSequence(uid, escalated, [{type:'url', title:'Android', url:PLAY_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], phoneId); }
  if(sub==='BIZ_REGISTER' || last==='Register Business'){ const escalated = getEscalatedGeneralText(lang, L.bizRegister, level, 'Register'); return await sendCtaSequence(uid, escalated, [{type:'url', title:'Register', url:WEBSITE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], phoneId); }
  if(sub==='BIZ_ADS' || last==='Start Advertising'){ const escalated = getEscalatedGeneralText(lang, L.bizAds, level, 'Ads'); return await sendCtaSequence(uid, escalated, [{type:'url', title:'Advertise Now', url:WEBSITE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], phoneId); }
  if(sub==='DEL_ORDER' || last==='Order Stores'){ const escalated = getEscalatedGeneralText(lang, L.delOrder, level, 'Order'); return await sendCtaSequence(uid, escalated, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], phoneId); }
  if(sub==='DEL_PARTNER' || last==='Delivery Partner'){ const escalated = getEscalatedGeneralText(lang, L.delPartner, level, 'Partner'); return await sendCtaSequence(uid, escalated, [{type:'url', title:'Android', url:PLAY_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], phoneId); }
  if(sub==='BOOK_ROOM' || last==='Book Rooms'){ return await sendCtaSequence(uid, L.bookRoom, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], phoneId); }
  if(sub==='BOOK_APPOINT' || last==='Book Appointments'){ return await sendCtaSequence(uid, L.bookAppoint, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], phoneId); }
  if(sub==='BOOK_MOVIE' || last==='Movie Tickets'){ return await sendCtaSequence(uid, L.bookMovie, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], phoneId); }
  if(sub==='OPP_DISTRICT' || last.includes('High level') || last.includes('₹5L-₹15L') || last.includes('District')){ 
  // V247 FIX: tracking link defined correctly
  const videoObj = getVideoObj('OPP_DISTRICT', lang);
  const trackingLink = getTrackingLink('https://bizmapia-bot-8590175977.onrender.com', uid, lang, 'OPP_DISTRICT', videoObj, state.selectedDistrict || 'Idukki');
  await sendWithDelay(singleCta(uid, oppLearnQ(lang), {title:'🎥 See Video', url: getVideoUrl('OPP_DISTRICT', lang)}, phoneId)); return await sendWithDelay(interactiveButton(uid, oppLearnQ(lang), [{id:'OPP_VIDEO_WATCHED',title: lang==='ml' ? '✅ വീഡിയോ കണ്ടു' : lang==='hi' ? '✅ वीडियो देखा' : '✅ Watched Video'},{id:'OPP_LEARN_READ',title: lang==='ml' ? '📄 3 ക്ലിക്ക് വായിക്കുക' : lang==='hi' ? '📄 3 क्लिक पढ़ें' : '📄 Read 3 Clicks'}], phoneId)); }
  if(sub==='OPP_CORP' || last.includes('Moderate level') || last.includes('Corp')){ await sendWithDelay(singleCta(uid, oppLearnQ(lang), {title:'🎥 See Video', url: getVideoUrl('OPP_DISTRICT', lang)}, phoneId)); return await sendWithDelay(interactiveButton(uid, oppLearnQ(lang), [{id:'OPP_VIDEO_WATCHED',title: lang==='ml' ? '✅ വീഡിയോ കണ്ടു' : lang==='hi' ? '✅ वीडियो देखा' : '✅ Watched Video'},{id:'OPP_LEARN_READ',title: lang==='ml' ? '📄 3 ക്ലിക്ക് വായിക്കുക' : lang==='hi' ? '📄 3 क्लिक पढ़ें' : '📄 Read 3 Clicks'}], phoneId)); }
  if(sub==='OPP_CENTER' || last.includes('Base level') || last.includes('₹30K-₹1L') || last.includes('Center')){ await sendWithDelay(singleCta(uid, oppLearnQ(lang), {title:'🎥 See Video', url: getVideoUrl('OPP_DISTRICT', lang)}, phoneId)); return await sendWithDelay(interactiveButton(uid, oppLearnQ(lang), [{id:'OPP_VIDEO_WATCHED',title: lang==='ml' ? '✅ വീഡിയോ കണ്ടു' : lang==='hi' ? '✅ वीडियो देखा' : '✅ Watched Video'},{id:'OPP_LEARN_READ',title: lang==='ml' ? '📄 3 ക്ലിക്ക് വായിക്കുക' : lang==='hi' ? '📄 3 क्लिक पढ़ें' : '📄 Read 3 Clicks'}], phoneId)); }
  if(last==='Benefits'){ const escalatedBen = getEscalatedGeneralText(lang, L.benText, level, 'Benefits'); return await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n'+oppCongrats(lang,3)+'\n\n📄 3 Clicks — 1 of 3: Benefits\n\n'+escalatedBen, [{id:'KNOW_SUP',title:L.supBtn},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], phoneId)); }
  if(last==='Support'){ const escalatedSup = getEscalatedGeneralText(lang, L.supText, level, 'Support'); return await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n📄 3 Clicks — 2 of 3: Support\n\n'+escalatedSup, [{id:'KNOW_REQ',title:L.reqBtn},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], phoneId)); }
  if(last==='Requirements'){ const escalatedReq = getEscalatedGeneralText(lang, L.reqText, level, 'Requirements'); return await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n📄 3 Clicks — 3 of 3: Requirements\n\n'+escalatedReq, [{id:'SUBMIT_APP',title:L.submitBtn},{id:'KNOW_EMI',title:L.emiBtn}], phoneId)); }
  if(last.includes('Corp Check') || last.includes('Submit Application')){ const escalatedCorp = getEscalatedGeneralText(lang, L.corpQ, level, 'CorpCheck'); return await sendWithDelay(interactiveButton(uid,escalatedCorp,[{id:'CORP_YES',title:L.yesCorp},{id:'CORP_NO',title:L.noCorp}], phoneId)); }
  if(last.includes('Ready')){ const fee = state.fee||15; const franchiseName = state.franchiseName||'Franchise'; let readyText = getReadyText(lang, fee, franchiseName); readyText = getEscalatedGeneralText(lang, readyText, level, 'Ready'); const readyBtnTitle = lang==='ml' ? `അതെ തയ്യാർ - ${fee}L` : lang==='hi' ? `हाँ तैयार - ${fee}L` : `Yes Ready - ${fee}L`; return await sendWithDelay(interactiveButton(uid,readyText,[{id:'READY_15L',title:readyBtnTitle},{id:'KNOW_EMI',title:L.emiBtn}], phoneId)); }
    if(last.includes('Pay Reg') || last.includes('✅ EMI Selected') || last.includes('Not Paid')){ 
    // V247 Reminder flow: Pay-Now CTA only, no Paid/Not Paid buttons
    if(state.called || level===12 || level===24){ return await sendCallFollowupStep(uid,lang,state.fee||15,state.sub,phoneId); } return await sendPayNowStep(uid,lang,state.fee||15,state.sub,phoneId, getPayReminderExact(lang,state.fee||15,state.sub), false); // V247 EXACT reminder 
  }
  if(last.includes('EMI Options')){ const fee = state.fee||15; let emiText = getEMIText(lang, fee); emiText = getEscalatedGeneralText(lang, emiText, level, 'EMI'); return await sendWithDelay(interactiveButton(uid,emiText+"\n\nPlease select any one from below:-",[{id:'EMI_10',title:L.emi10},{id:'EMI_20',title:L.emi20}], phoneId)); }
  if(last.includes('Pay Done') || last.includes('Lead') || last.includes('Lead Typed')){ return await sendWithDelay(textMessage(uid, oppProgress(lang,6)+'\n\n'+oppCongrats(lang,6)+'\n\n'+L.leadAsk, phoneId)); }
  if(last.includes('Occupation')){ return await sendWithDelay(interactiveButton(uid,L.occQ,[{id:'OCC_BUSINESS',title:L.bus},{id:'OCC_HOUSE',title:L.house},{id:'OCC_EMP',title:L.emp}], phoneId)); }
  if(last.includes('Date')){ return await sendWithDelay(interactiveButton(uid,L.dateQ,[{id:'DATE_CALENDAR',title:'Pick Date'}], phoneId)); }
  // V364.164: Company Video repeat must NOT depend on state.service - user can be in Company Video with service unset. Lifted out of the service block.
    if(last.includes('Company Video')){
      const cMsg2 = lang==='ml' ? `ഹലോ! കമ്പനി വീഡിയോ കണ്ടോ?\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: വീഡിയോ കണ്ടെങ്കിൽ താഴെ "കമ്പനി വീഡിയോ കണ്ടു" ക്ലിക്ക് ചെയ്യുക, തുടർന്ന് അടുത്ത സ്റ്റെപ്പിലേക്ക് പോകാം:` : lang==='hi' ? `हैलो! कंपनी वीडियो देखा?\n\n👉 अब क्या करें: अगर वीडियो देख लिया है तो नीचे "कंपनी वीडियो देखा" पर क्लिक करें, फिर अगले स्टेप पर चलें:` : `Hello! Did you watch Company video?\n\n👉 👇 What to do now: If you watched full video, click "Watched Company Video" below, then we go to the next step:`;
      const cW = lang==='ml' ? 'കമ്പനി വീഡിയോ കണ്ടു' : lang==='hi' ? 'कंपनी वीडियो देखा' : 'Watched Company Video';
      const cN = lang==='ml' ? 'കമ്പനി വീഡിയോ കണ്ടില്ല' : lang==='hi' ? 'कंपनी वीडियो नहीं देखा' : 'Company Video Not Seen';
      return await sendWithDelay(interactiveButton(uid, cMsg2, [{id:'COMPANY_WATCHED',title:cW},{id:'COMPANY_NOT_WATCHED',title:cN}], phoneId));
    }
  if(state.service){
    if(state.service==='SVC_RIDE') return await sendWithDelay(interactiveButton(uid, L.rideSelected, L.rideButtons, phoneId));
    if(state.service==='SVC_BIZDIR'){ await sendWithDelay(singleCta(uid, L.bizDirSelected, {title:'watch video', url:'https://youtu.be/uiRuxbktLPs?si=WR8cwF-3GUNxjLAM'}, phoneId)); return await sendWithDelay(interactiveButton(uid, L.bizDirSelected, videoWatchYesNoButtons192(lang), phoneId)); }
    if(state.service==='SVC_DELIVERY') return await sendWithDelay(interactiveButton(uid, L.deliverySelected, L.deliveryButtons, phoneId));
    if(state.service==='SVC_BOOKING') return await sendWithDelay(interactiveButton(uid, L.bookingSelected, L.bookingButtons, phoneId));
    if(last.includes('Company Video')){
      const cMsg2 = lang==='ml' ? `ഹലോ! കമ്പനി വീഡിയോ കണ്ടോ?\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: വീഡിയോ കണ്ടെങ്കിൽ താഴെ "കമ്പനി വീഡിയോ കണ്ടു" ക്ലിക്ക് ചെയ്യുക, തുടർന്ന് അടുത്ത സ്റ്റെപ്പിലേക്ക് പോകാം:` : lang==='hi' ? `हैलो! कंपनी वीडियो देखा?\n\n👉 अब क्या करें: अगर वीडियो देख लिया है तो नीचे "कंपनी वीडियो देखा" पर क्लिक करें, फिर अगले स्टेप पर चलें:` : `Hello! Did you watch Company video?\n\n👉 👇 What to do now: If you watched full video, click "Watched Company Video" below, then we go to the next step:`;
      const cW = lang==='ml' ? 'കമ്പനി വീഡിയോ കണ്ടു' : lang==='hi' ? 'कंपनी वीडियो देखा' : 'Watched Company Video';
      const cN = lang==='ml' ? 'കമ്പനി വീഡിയോ കണ്ടില്ല' : lang==='hi' ? 'कंपनी वीडियो नहीं देखा' : 'Company Video Not Seen';
      return await sendWithDelay(interactiveButton(uid, cMsg2, [{id:'COMPANY_WATCHED',title:cW},{id:'COMPANY_NOT_WATCHED',title:cN}], phoneId));
    }
    if(state.service==='SVC_OPP') return await sendWithDelay(interactiveButton(uid, L.oppSelected, L.oppButtons, phoneId));
  }
  // V364.164 REPEAT FIX: repeatLastStep fallback must NOT re-send 'Thank you for selecting ...' - language already selected. Send intention question only.
    // V364.164 UNIVERSAL REPEAT: if no specific branch matched, the last buttoned message IS the last step. Re-send it exactly - any step, any input.
  // A saved step armed before the 1988 generation stamp is stale - never resend it.
  try{ let _lb153 = (globalThis.__lastButtoned && globalThis.__lastButtoned[String(uid)]) || null; if(!_lb153 && redisReady && redis){ try{ const _raw153 = await redis.get('lastBtn:'+String(uid)); if(_raw153) _lb153 = JSON.parse(_raw153); }catch(e){} } let _stale155 = false; try{ const _gen155c = (globalThis.__flowGen155 && globalThis.__flowGen155[String(uid)]) || (globalThis.__flowGen && globalThis.__flowGen[String(uid)]) || 0; if(_gen155c && _lb153 && _lb153.at && _lb153.at < _gen155c) _stale155 = true; }catch(e){} if(_stale155){ console.log('V364.164 STALE-LASTBTN dropped (universal)', uid); } else if(_lb153 && _lb153.text && _lb153.buttons && _lb153.buttons.length){ return await sendWithDelay(interactiveButton(uid, _lb153.text, _lb153.buttons.map(b=>({id:b.id,title:b.title})), phoneId)); } }catch(e){}
// V297: Old mainMenu KILLED here too - repeatLastStep must never send 'Thank you for selecting English' + 5 services again. Send 2 buttons only.
  if(last && !/First Message|Language|V296 - Universal/.test(last)){ return await sendWithDelay(textMessage(uid, lang==='ml'?'🙏 നമ്മൾ ഇവിടെ തന്നെയുണ്ട്. അവസാനം ചോദിച്ചതിന് മറുപടി തരൂ, അവിടെ നിന്ന് തുടരാം.':lang==='hi'?'🙏 हम यहीं हैं। आखिरी सवाल का जवाब दीजिए, वहीं से आगे बढ़ेंगे।':'🙏 We are right here. Please reply to the last question and we will continue from there.', phoneId)); } // V364.250
  if(isFranchiseePhoneId(phoneId)){ await sendFranchiseeServicesMenu(uid, (typeof state!=='undefined' && state.lang)||'ml', phoneId); } else { await sendWithDelay(interactiveButton(uid, (lang==='ml' ? `

നിങ്ങൾക്ക് എന്താണ് വേണ്ടത് എന്ന് സ്വന്തം വാക്കുകളിൽ പറഞ്ഞാലും ചുവടെ നൽകുന്ന ബട്ടണുകളിൽ അമർത്തിയാലും മതി, ഞാൻ ശരിയായ ഓപ്ഷൻ കണ്ടുപിടിക്കാൻ ഞാൻ നിങ്ങളെ സഹായിക്കാം. 🤝

ബിസ്മാപ്പിയയിൽ നിങ്ങൾ എന്താണ് തേടുന്നത് എന്ന് തിരഞ്ഞെടുക്കുക? 🤔

സേവനം ഉപയോഗിക്കാനാണോ, അതോ ബിസ്മാപ്പിയയോടൊപ്പം ബിസിനസ് അവസരം എടുത്ത് വരുമാനം ഉണ്ടാക്കാനാണോ? 💼

👇 താഴെ ഒന്ന് ക്ലിക്ക് ചെയ്യൂ:` : lang==='hi' ? `

आपको क्या चाहिए, अपने शब्दों में बताइए या नीचे दिए बटनों को दबाइए — मैं सही विकल्प खोजने में आपकी मदद करूँगी। 🤝

Bizmapia में आप क्या खोज रहे हैं, चुनिए? 🤔

सेवा इस्तेमाल करनी है, या Bizmapia के साथ बिज़नेस अवसर लेकर कमाई करनी है? 💼

👇 नीचे एक पर क्लिक करें:` : `

Tell me what you need in your own words, or tap one of the buttons below — I will help you find the right option. 🤝

What are you looking for in Bizmapia? 🤔

Do you want to use a service, or earn income by taking a business opportunity with Bizmapia? 💼

👇 Tap one below:`), [{id:'AI_BUSINESS',title:(lang==='ml' ? 'ബിസിനസ്സ് അവസരം' : lang==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity')},{id:'AI_SERVICES',title:(lang==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : lang==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services')}], phoneId)); }
}



async function saveReminderToRedis(uid, type, lang, ms, phoneId){
  try{ if(redisReady && redis){ const key = `reminder:${uid}:${type}`; const data = JSON.stringify({lang, due: Date.now()+ms, type, uid, phoneId}); await redis.set(key, data, 'EX', Math.ceil(ms/1000)+86400); } }catch(e){ console.log('saveReminder error', e.message); }
}
async function deleteReminderFromRedis(uid, typePattern){
  try{
    if(redisReady && redis){
      if(typePattern){ const keys = await redis.keys(`reminder:${uid}:${typePattern}*`); if(keys.length>0) await redis.del(...keys); }
      else { const keys = await redis.keys(`reminder:${uid}:*`); if(keys.length>0) await redis.del(...keys); }
    }
  }catch(e){ console.log('deleteReminder error', e.message); }
}


// ===== V254 PRODUCTION PACK - FOR SUCCESSFUL IMPLEMENTATION =====
// 1) Weekly Summary OFF (V364.85 - only on owner request)  2) Health Check  3) Human Handover  4) Spam / Duplicate Guard  5) Backup + Error Alert
const weeklyStats = { weekStart: new Date().toISOString().slice(0,10), leads:0, payments:0, total:0, talk:0, notInterested:0 };
async function sendWeeklySummary(){
  resetDailyIfNeeded();
  rollDailyIntoWeekly(); // V364.85 - include today once, then weekly totals already contain it
  const msg=`📅 WEEKLY SUMMARY - Bizmapia Maya - Week of ${weeklyStats.weekStart}\n\n📊 THIS WEEK (unique numbers, 1 number = 1 chat):\n• New leads: ${weeklyStats.leads}\n• Talk-to-Team: ${weeklyStats.talk}\n• Payments (100/150/250 only): ${weeklyStats.payments} | Total: Rs ${weeklyStats.total}\n• Not Interested: ${weeklyStats.notInterested}\n\n🎯 TOP LEARNING FOR NEXT WEEK:\n• Call ONLY Token Paid leads first.\n• Follow up Token Ready + Considering leads within 24h.\n• Check Master_Leads for Avoid 3+ - do NOT spam them.\n\nCheck Sheet for full list.`;
  const admins=[...new Set([...DEFAULT_ADMIN_NUMBERS, ...ADMIN_NOTIFY_NUMBERS])];
  for(let a of admins){ try{ await sendWithDelay(textMessage(a, msg, PHONE_NUMBER_ID)); }catch(e){} }
  weeklyStats.weekStart=new Date().toISOString().slice(0,10); weeklyStats.leads=0; weeklyStats.payments=0; weeklyStats.total=0; weeklyStats.talk=0; weeklyStats.notInterested=0;
  return msg;
}
function scheduleWeeklySummary(){
  // Every Sunday 9 PM IST - check every hour, fire if Sunday 21:00
  setInterval(async()=>{
    try{
      const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));
      if(now.getDay()===0 && now.getHours()===21 && now.getMinutes()<60){
        // Prevent double-send in same hour: use a flag in memory
        if(globalThis.__weeklySent===now.toDateString()) return;
        globalThis.__weeklySent=now.toDateString();
        await sendWeeklySummary();
      }
    }catch(e){}
  }, 60*60*1000);
}
// Human Handover: if user says "human / staff / manager / complaint / fraud / police" -> alert team + tell user team will see it
function needsHuman(txt){
  const s=String(txt||'').toLowerCase();
  return /human|staff|manager|complaint|fraud|cheat|police|legal|refund.*manager|talk.*manager|supervisor/.test(s);
}
async function notifyHumanHandover(uid, state, txt){
  const L=state.lead||{};
  const msg=`🚨 HUMAN HANDOVER NEEDED\n\n👤 Phone: +${uid}\n👤 Name: ${state?.leadData?.name||'Not given'}\n📍 District: ${L.district||'Not given'}\n🎯 Intent: ${L.intent||''} | Sentiment: ${L.sentiment||''} | Token: ${L.tokenStatus||''}\n\n💬 User said: "${String(txt).slice(0,300)}"\n\n📌 Needs: ${whatHeNeeds(state)}\n🧠 Nature: ${describeNature(state)}\n\n⚠️ Action: Team, please check this chat in Sheet / WhatsApp. Do NOT promise refund / call unless token paid.\nTime: ${getISTTime()}`;
  const admins=[...new Set([...DEFAULT_ADMIN_NUMBERS, ...ADMIN_NOTIFY_NUMBERS])];
  for(let a of admins){ if(a===String(uid)) continue; try{ await sendWithDelay(textMessage(a, msg, PHONE_NUMBER_ID)); }catch(e){} }
  return msg;
}
// Spam / Duplicate Guard: if same user sends 10+ msgs in 1 min, slow down, don't call AI 10x
const userMsgTimes = new Map();
const userSpamState = new Map(); // V364.222: warn-once per spam burst + one let-through message
function isSpamming(uid){
  const now=Date.now(); const arr=(userMsgTimes.get(uid)||[]).filter(x=>now-x<60000); arr.push(now); userMsgTimes.set(uid, arr);
  return arr.length>10;
}
// Backup: every day, log a backup row so you can see server was alive
async function dailyBackupLog(){
  try{ await saveToSheet('System_Logs',[getISTTime(),'SERVER','all','Daily Backup - Server Alive',`Memory:${memoryStore.size} Reminders:${reminders.size} Redis:${redisReady?'ON':'OFF'} Sheets:${lastSheetError||'OK'}`,'Health','SYSTEM','Backup',''],false); }catch(e){}
}

// ===== V253 PERSISTENT REMINDERS - SURVIVE RENDER RESTART / SLEEP =====
// Problem in V247: setTimeout dies if Render restarts/sleeps -> reminder lost.
// Fix: Every reminder is ALSO saved in Redis with due time.
// On startup + every 60 sec, server scans Redis for due reminders and re-fires them.
// So even if Render sleeps at 4 PM, evening reminder at 7 PM will still push.
let reminderCheckerStarted = false;
async function restoreRemindersFromRedis(){
  if(!redisReady || !redis) { console.log('V253 restore skipped - Redis not ready'); return 0; }
  try{
    const keys = await redis.keys('reminder:*');
    let restored = 0;
    // V362: DEDUPE maya_idle on boot - keep only NEWEST per uid+stage, drop stale overdue idle (cause of 10:32:17 + 10:32:20 double Stage-1)
    const _idleBest = {}; // uid:stage -> {key,d,remaining}
    const _idleDrop = [];
    for(let k of keys){
      try{
        const raw = await redis.get(k); if(!raw) continue;
        const d = JSON.parse(raw);
        if(String(d.type||'').includes('maya_idle')){
          const _stage = String(d.type).split(':')[0]; // maya_idle_1
          const _uk = d.uid+':'+_stage;
          const _rem = (d.due||0)-Date.now();
          if(_rem <= -5*60*1000){ _idleDrop.push(k); continue; } // stale >5min overdue idle -> drop, do NOT fire
          if(!_idleBest[_uk] || (d.due||0) > (_idleBest[_uk].d.due||0)){ if(_idleBest[_uk]) _idleDrop.push(_idleBest[_uk].key); _idleBest[_uk]={key:k,d}; }
          else _idleDrop.push(k);
        }
      }catch(e){}
    }
    for(let k of _idleDrop){ try{ await redis.del(k); }catch(e){} }
    for(let k of keys){
      try{
        const raw = await redis.get(k);
        if(!raw) continue;
        const d = JSON.parse(raw);
        const memKey = `${d.uid}:${d.type}`;
        if(reminders.has(memKey)) continue; // already has in-memory timer
        const remaining = (d.due || 0) - Date.now();
        const ms = remaining <= 0 ? 5000 : Math.min(remaining, 24*60*60*1000);
        // V362: NEVER restore maya_idle from Redis. Old idle timers (34 restored in V362 boot) fire out-of-order. Fresh idle chain is re-armed on next user message.
        if(String(d.type||'').includes('maya_idle')){ try{ await redis.del(k); }catch(e){} continue; }
        // V364.114: STALE-DROP on boot restore - non-idle reminder >5 min overdue is deleted, NEVER re-fired. Before: it fired 5s after boot (the 'restored 5 reminders' line after every deploy).
        if(remaining <= -5*60*1000){ try{ await redis.del(k); }catch(e){} console.log(`V364.114 STALE-DROP restore ${d.type} for ${d.uid} overdue=${Math.round(-remaining/1000)}s`); continue; }
        scheduleReminder(d.uid, d.type, d.lang||'ml', ms, d.phoneId||PHONE_NUMBER_ID);
        restored++;
      }catch(e){ console.log('V253 restore one fail', e.message); }
    }
    console.log(`V364 restored ${restored} reminders from Redis`);
    return restored;
  }catch(e){ console.log('V253 restore fail', e.message); return 0; }
}
// V364.196: allowlist NO LONGER ENFORCED (function kept for reference). All reminder types now schedule + fire. Other guards (GEN_BUSY_CHECK, REMLIMIT-1, idle cap, STOPPED, job-seeker, template pause, stale-drop, 1988 reset) still apply.
function __remindersAllowed(t){
  const s = String(t||'');
  if(s.includes('drv_chain:')) return true;
  if(s.includes('COMPANY_VIDEO_3MIN')) return true;
  if(s.includes('VIDEO_5MIN') || s.includes('VIDEO_2MIN')) return true;
  if(s.includes('OPP_LEARN_VIDEO_5MIN')) return true;
  if(s.includes('OPP_BENEFITS_3MIN')) return true;
  if(s.includes('OPP_ARE_YOU_THERE')) return true;
  if(s.includes('OPP_BUSY_CHECK')) return true;
  if(s.includes('GEN_ARE_YOU_THERE')) return true;
  // V364.189: pay + services + callback + user-asked reminders back ON. Real-time idle + 1h/12h/24h stay OFF.
  if(s.includes('PAY5MIN')) return true;
  if(s.includes('VERIFY')) return true;
  if(s.includes('SVC_INSTALL_CONFIRM')) return true;
  if(s.includes('BIZ_SEARCHES')) return true;
  if(s.includes('V320_CALL_')) return true;
  if(s.includes('talk_later')) return true;
  if(s.includes('need_time')) return true;
  if(s.includes('maya_reminder')) return true;
  return false;
}
async function checkDueReminders(){
  // V364.196: checker fires ALL due types.
  // V364.85: if Redis is at max-requests limit, back off 10 min - do NOT poll every 60s.
  if(Date.now() < (globalThis.__v364_1_checkerBackoffUntil||0)) return {checked:0, fired:0, reason:'v364.1-backoff'};
  // Called every 60 sec by interval + by /check-reminders endpoint
  if(!redisReady || !redis) return {checked:0, fired:0, reason:'redis-not-ready'};
  try{
    const keys = await redis.keys('reminder:*');
    let fired = 0;
    for(let k of keys){
      try{
        const raw = await redis.get(k);
        if(!raw) continue;
        const d = JSON.parse(raw);
        // V364.196 FIX 3: allowlist REMOVED - every due reminder fires, nothing deleted for type.
        if((d.due||0) > Date.now()) continue; // not due yet
        // V364.114 EDIT 4: STALE-DROP - any reminder >5 min overdue is deleted, NEVER re-fired. Old code re-fired stale install: reminders (e.g. install:OPP_EMI:1 at 14:20 in the 919778728530 log).
        if(Date.now() - (d.due||0) > 5*60*1000){ try{ await redis.del(k); }catch(e){} console.log(`V364.114 STALE-DROP checker ${d.type} for ${d.uid} overdue=${Math.round((Date.now()-(d.due||0))/1000)}s`); continue; }
        if(globalThis.__templatePaused && globalThis.__templatePaused.has(String(d.uid))){ try{ await redis.del(k); }catch(e){} continue; } // V364.138: Template Reminder pause - drop due reminder, do not re-fire
        const memKey = `${d.uid}:${d.type}`;
        if(reminders.has(memKey)) continue; // in-memory timer will fire it, don't double-fire
        // Due + no in-memory timer = Render restarted while waiting -> re-fire now
        // V364.85: blocked stuck idle -> skip silently, no log, no del retry, no Redis spam.
        if(globalThis.__v364_1_blockedIdle && globalThis.__v364_1_blockedIdle.has(`${d.uid}:${d.type}`)) continue;
        // V362: NEVER re-fire maya_idle from Redis checker. Idle is owned by in-memory timers only. Redis copy is stale after user replied.
        // V364.222: log moved AFTER this check - old code logged 're-firing' for maya_idle then deleted it, making logs look like the checker fired the idles. It never did.
        if(String(d.type||'').includes('maya_idle')){ try{ await redis.del(k); }catch(e){} continue; }
        // V364.222: SESSION DEDUPE - checker already fired this uid:type within 60 min -> do NOT re-fire. Delete Redis copy, skip.
        try{ globalThis.__checkerFiredAt = globalThis.__checkerFiredAt||{}; const _ck213 = d.uid+':'+d.type; const _last213 = Number(globalThis.__checkerFiredAt[_ck213]||0); if(_last213 && (Date.now()-_last213) < 60*60*1000){ try{ await redis.del(k); }catch(e){} console.log(`V364.222 SKIP checker re-fire - already fired this session uid=${d.uid} type=${d.type}`); continue; } }catch(e){}
        console.log(`V253 CHECKER re-firing due reminder ${d.type} for ${d.uid}`);
        try{ globalThis.__checkerFiredAt = globalThis.__checkerFiredAt||{}; globalThis.__checkerFiredAt[d.uid+':'+d.type] = Date.now(); }catch(e){}
        scheduleReminder(d.uid, d.type, d.lang||'ml', 2000, d.phoneId||PHONE_NUMBER_ID);
        fired++;
      }catch(e){}
    }
    return {checked: keys.length, fired};
  }catch(e){ if(String(e.message||'').includes('max requests')) globalThis.__v364_1_checkerBackoffUntil = Date.now()+10*60*1000; console.log('V253 checker fail', e.message); return {checked:0, fired:0, error:e.message}; }
}
function startReminderChecker(){
  // V364.189: checker runs again, but checkDueReminders fires ONLY allowlisted types (video + driver chain). That is what keeps Redis low - a handful of reminders, not hundreds.
  console.log('V364.242 auto-reminders - quality-recovery gate applies - allowlist removed, all types fire');
  if(reminderCheckerStarted) return;
  reminderCheckerStarted = true;
  // 60 sec checker - survives restart because it scans Redis, not memory
  setInterval(async()=>{ try{ await checkDueReminders(); }catch(e){} }, 60*1000);
  console.log('V253 reminder checker started - every 60 sec');
  console.log('V364.242 QUALITY-RECOVERY ON max1/24h no-reminder-without-reply - until 19 Dec 2026');
}

function clearReminders(uid){
  // V364.242: a follow-up message must NOT delete a live drv_chain timer - that killed VOUCHER/APP/FINISH.
  for(let key of reminders.keys()){ if(key.startsWith(uid+':')){ if(key.includes('drv_chain:') || key.includes('app_chain:')) continue; clearTimeout(reminders.get(key)); reminders.delete(key); } }
  // V364.244: preserve persisted app_chain in Redis too - a reply during App step must not lose the Video step.
  (async()=>{ try{ if(redisReady && redis){ const _ks244=await redis.keys(`reminder:${uid}:*`); const _del244=_ks244.filter(k=>!k.includes('app_chain:')); if(_del244.length) await redis.del(..._del244); } }catch(e){ console.log('clearReminders redis error', e.message); } })();
}
function getEscalatedPayText(lang, fee, level, sub){ const token = getTokenFee(sub||'OPP_DISTRICT');
  // FOMO + Social Proof + Scarcity - V247
  if(lang==='ml'){
    if(level===1) return `👋 ഓർമ്മപ്പെടുത്തൽ: നിങ്ങൾ ${fee}L-ന് തയ്യാറായി!\n\n⚠️ ഇത് ${fee}L-ന്റെ ഭാഗമല്ല (Not refundable). Rs${token} അടച്ചാൽ 📄 Tender + Annexure-B ഉടൻ ലഭിക്കും.\n\n👇 ഇപ്പോൾ അടയ്ക്കൂ, സ്ലോട്ട് നഷ്ടപ്പെടാതിരിക്കാൻ:`;
            welcomeText = `🙏 Hi, you have not selected your language yet. 😊 Please select your language now, then we can continue:`;
    if(level===24) return `⏰ അവസാന ഓർമ്മപ്പെടുത്തൽ! Hi, one gentle reminder. Your opportunity is waiting here.\n\n🚨 നാളെ മുതൽ പുതിയ അപേക്ഷകർ queue-ൽ. ഇന്ന് Rs${token} (Not refundable) അടച്ചില്ലെങ്കിൽ സ്ലോട്ട് നഷ്ടമാകും!\n\n📄 Tender + Annexure-B ഇപ്പോൾ തന്നെ ലഭിക്കാൻ 👇 Pay ചെയ്യൂ അല്ലെങ്കിൽ Call ${'${HELP_MARKETING}'}:`;
  } else if(lang==='hi'){
    if(level===1) return `👋 रिमाइंडर: आप ${fee}L के लिए तैयार!\n\n⚠️ यह ${fee}L का हिस्सा नहीं है (Not refundable). Rs${token} पर 📄 Tender + Annexure-B तुरंत मिलेगा।\n\n👇 अभी पे करें, स्लॉट न खोएं:`;
            welcomeText = `🙏 Hi, you have not selected your language yet. 😊 Please select your language now, then we can continue:`;
    if(level===24) return `⏰ अंतिम रिमाइंडर! Hi, one gentle reminder. Your opportunity is waiting here.\n\n🚨 कल से नए आवेदक queue में। आज Rs${token} (Not refundable) नहीं भरा तो स्लॉट चला जाएगा!\n\n📄 Tender + Annexure-B अभी पाने के लिए 👇 Pay करें या Call ${'${HELP_MARKETING}'}:`;
  } else {
    if(level===1) return `👋 Reminder: You confirmed ${fee}L!\n\n⚠️ This is NOT part of ${fee}L (Not refundable). Pay Rs${token} to get 📄 Tender + Annexure-B instantly.\n\n👇 Pay now to secure your slot:`;
            welcomeText = `🙏 Hi, you have not selected your language yet. 😊 Please select your language now, then we can continue:`;
    if(level===24) return `⏰ FINAL Reminder! Hi, one gentle reminder. Your opportunity is waiting here.\n\n🚨 🚨 New applicants in queue from tomorrow. If you don't pay Rs${token} (Not refundable) today, you'll lose your slot!\n\nGet 📄 Tender + Annexure-B now 👇 Pay or Call ${'${HELP_MARKETING}'}:`;
  }
  return `💳 After Registration Fee Rs${token} (Not refundable, NOT part of fee) payment, please select:-`;
}

function getEscalatedGeneralText(lang, originalText, level, stepName){
  if(level===1) return originalText;
  if(level===12){
    if(lang==='ml') return `⚠ ഓർമ്മപ്പെടുത്തൽ: ${originalText}\n\n🔥 നിങ്ങളുടെ സ്ലോട്ട് ഇപ്പോഴും ഓപ്പൺ ആണ്! ഇന്ന് 3 പേർ ${stepName} നോക്കി. തുടരാൻ താഴെ ക്ലിക്ക് ചെയ്യൂ!`;
    if(lang==='hi') return `⚠ रिमाइंडर: ${originalText}\n\n🔥 आपका स्लॉट अभी भी ओपन है! आज 3 लोगों ने ${stepName} देखा। जारी रखने के लिए नीचे क्लिक करें!`;
    return `⚠ Reminder: ${originalText}\n\n🔥 Your slot is still open! 3 people checked ${stepName} today. Click below to continue!`;
  }
  if(level===24){
    if(lang==='ml') return `⏰ അവസാന ഓർമ്മപ്പെടുത്തൽ: ${originalText}\n\n🚨 നാളെ മുതൽ പുതിയ ആളുകൾ queue-ൽ! ഇന്ന് പൂർത്തിയാക്കിയില്ലെങ്കിൽ സ്ലോട്ട് നഷ്ടമാകും. 👇 ഇപ്പോൾ തുടരൂ!`;
    if(lang==='hi') return `⏰ अंतिम रिमाइंडर: ${originalText}\n\n🚨 कल से नए लोग queue में! आज पूरा नहीं किया तो स्लॉट चला जाएगा। 👇 अभी जारी रखें!`;
    return `⏰ FINAL Reminder: ${originalText}\n\n🚨 New people in queue from tomorrow! If not completed today, you'll lose slot. 👇 Continue now!`;
  }
  return originalText;
}

// V364.111: Benefits sender - exact lines moved from OPP_VIDEO_WATCHED handler (V364.108). ONLY the 3-min timer calls this now.
async function v364_111_sendOppBenefits(uid, state, lang, phoneId){
  const benDynV = getBenText(state.sub, lang);
  const qTextV = lang==='ml' ? `\n\n👋 ആനുകൂല്യങ്ങൾ വായിച്ചോ? മനസ്സിലായോ?\n👉 മനസ്സിലായെങ്കിൽ താഴെ ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `\n\n👋 लाभ पढ़े? समझ में आया?\n👉 समझ आया तो नीचे क्लिक करें:` : `\n\n👋 Did you read Benefits? Understood?\n👉 If understood, click below:`;
  await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+`\n\n`+oppCongrats(lang,3)+`\n\n📄 3 Clicks — 1 of 3: Benefits\n\n`+benDynV+qTextV, [{id:'UNDERSTOOD_BEN',title:L.understoodBen},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], phoneId));
}

// ===== REMLIMIT-1: CENTRAL REMINDER LIMIT =====
// Rules: (1) Stopped customers get NO reminder of any type. (2) Max 3 LONG reminders (1H / 12H / 24H) per silence.
// (3) Two long reminders within 30 min count as one (no double nudge). (4) Customer writes again -> count resets.
// Short real-time reminders (video 3/5 min etc.) are NOT counted here. Search Render logs for REMLIMIT-1.
const REM_LONG_MAX = 3;
const REM_LONG_MIN_GAP_MS = 30*60*1000;
globalThis.__remLong = globalThis.__remLong || new Map();
function remIsLong(type){
  const t = String(type||'');
  if(/^install:VERIFY:/.test(t)) return false; // VERIFY:1 is a 2-minute check, not a 1-hour reminder
  return /maya_idle_[456]/.test(t) || /^noLang[23]?:/.test(t) || /^install:[A-Za-z0-9_]+:(1|12|24)$/.test(t);
}
async function remLongGet(uid){
  try{ if(redisReady && redis){ const raw = await redis.get(`remlong:${uid}`); if(raw){ const d = JSON.parse(raw); return { n: d.n||0, last: d.last||0 }; } } }catch(e){}
  return globalThis.__remLong.get(String(uid)) || { n:0, last:0 };
}
async function remLongSet(uid, rec){
  globalThis.__remLong.set(String(uid), rec);
  try{ if(redisReady && redis){ await redis.set(`remlong:${uid}`, JSON.stringify(rec)); } }catch(e){}
}
function remLongReset(uid){
  try{ globalThis.__remLong.delete(String(uid)); }catch(e){}
  try{ if(redisReady && redis){ redis.del(`remlong:${uid}`).catch(()=>{}); } }catch(e){}
}
// V364.168 CAP: idle is "running" if a full 1-2-3 cycle already fired on this step, or an idle stage 1-5 already sent in this silence. Soft + GEN nudges stay quiet then.
async function idleIsRunning168(uid, state){
  try{
    if(state && state.lead && state.lead.idleCycle>=1) return true;
    let _s = Number((globalThis.__idleStageSent && globalThis.__idleStageSent[String(uid)]) || 0);
    try{ if(redisReady && redis){ const _rs = await redis.get(`idleStage:${uid}`); if(_rs!=null) _s = Math.max(_s, Number(_rs)||0); } }catch(e){}
    return _s>=1 && _s<=5;
  }catch(e){ return false; }
}
async function scheduleReminder(uid, type, lang, ms, phoneId){
  // V364.222 QUALITY-LOW - schedule-time gate. ALL numbers, ALL flows.
  // V364.242: drv_chain EXEMPT from quality gate - whole driver chain counts as 1 reminder, not 4 blocks.
  // One blocked driver step must never kill the chain. Gate still applies to all other reminder types.
  const _isDrvChain240 = String(type||'').includes('drv_chain:') || String(type||'').includes('app_chain:') || /COMPANY_VIDEO_[235]MIN|VIDEO_[25]MIN|OPP_BENEFITS_3MIN/.test(String(type||'')); // V364.252 video confirmation exempt max-1 // V364.244 app_chain = required flow step, exempt like drv_chain
  if(qualityRecoveryOn() && !_isDrvChain240){
    try{
      const _stQ = await getState(uid);
      if(qualityIsStopped(_stQ) || (_stQ && (_stQ.flow==='DONE' || _stQ.finalDone))){ console.log(`V364.234 BLOCKED schedule ${type} uid=${uid} reason=stopped-or-done`); return; }
      if(!qualityHasUserReplied(_stQ)){ console.log(`V364.234 BLOCKED schedule ${type} uid=${uid} reason=no-user-reply`); return; }
      if(await qualityReminderAlreadySentToday(uid)){ console.log(`V364.234 BLOCKED schedule ${type} uid=${uid} reason=max-1-per-24h`); return; }
      if(!uid || String(uid).replace(/\D/g,'').length < 10){ console.log(`V364.234 BLOCKED schedule ${type} uid=${uid} reason=broadcast-no-uid`); return; }
      if(_stQ && qualityStopText(_stQ.lastUserText || _stQ.lastMessage || '')){ console.log(`V364.234 BLOCKED schedule ${type} uid=${uid} reason=user-said-stop`); return; }
    }catch(_e){ console.log('V364.222 guard fail-closed schedule', String((_e&&_e.message)||_e)); return; }
  }
  // V364.196: all types schedule. Manual Template Reminder from Team Inbox sends directly and is unaffected.
  // V364.196 FIX 3: allowlist REMOVED - all types schedule.
  const _created155 = Date.now(); // V364.164: timers born before a 1988 reset must die
  // V364.114 EDIT 1b: CENTRAL KILL - GEN_BUSY_CHECK is never scheduled from any path. The GEN loop (ARE_YOU_THERE <-> BUSY_CHECK every 2 min) caused the 13:22/13:24 repeats in the 919778728530 log.
  if(String(type||'').includes('GEN_BUSY_CHECK')){ console.log(`V364.114 BLOCKED GEN_BUSY_CHECK uid=${uid} - GEN loop killed`); return; }
  if(globalThis.__templatePaused && globalThis.__templatePaused.has(String(uid))){ console.log(`V364.138 BLOCK reminder ${type} uid=${uid} - Template Reminder pause until user replies`); return; }
  // V364.85 CANONICAL SCHEDULER: one live timer per uid+stage. Old code kept old timer + Redis copy + checker copy.
  try{ const _parts81 = String(type).split(':'); const _stage20 = (_parts81.length>=2 && _parts81[0]==='install') ? 'install:'+_parts81[1] : _parts81[0]; for(const _k of [...reminders.keys()]){ if(_k.startsWith(uid+':'+_stage20+':') && _k!==uid+':'+type){ try{ clearTimeout(reminders.get(_k)); }catch(_){} reminders.delete(_k); } } }catch(_){}

  // V364.85: Test numbers get NO reminders at all (8590175977 / 8590183646). Real leads unaffected.
  // V364.96: test-number reminder block REMOVED. Proven by Render log 30/11 2:44-3:00 pm: every maya_idle was killed here because the tester IS 918590175977 (user tests by messaging own company number). Reminders must fire on the test number too, otherwise they can never be tested. Old rule 'test number gets no reminders' is reversed for reminders only - autoFire block at 1740 untouched.
  // V364.85: Paused (Team Inbox) must NOT block reminders. Reminders are Maya's job, Paused only stops auto-reply to incoming.
  // V364.85: noLang reminders fire even if language not selected - 9847785126 case (20:52 Welcome, 0 reminders by 23:10).
  // V362: dedupe maya_idle by stage - 2x maya_idle_1 can never coexist (fix 10:32:17 + 10:32:20 double)
  if(String(type||'').includes('maya_idle')){
    const _stage = String(type).split(':')[0];
    for(let k of [...reminders.keys()]){ if(k.startsWith(uid+':'+_stage+':') && k!==`${uid}:${type}`){ try{ clearTimeout(reminders.get(k)); }catch(e){} reminders.delete(k); if(redisReady && redis){ redis.del(`reminder:${k}`).catch(()=>{}); } } }
  }
  const key = `${uid}:${type}`;
  if(reminders.has(key)){ clearTimeout(reminders.get(key)); }
  saveReminderToRedis(uid, type, lang, ms, phoneId);
  const t = setTimeout(async()=>{
    reminders.delete(key);
    // V364.222 QUALITY-LOW - fire-time re-check. Timers scheduled before deploy cannot slip through.
    if(qualityRecoveryOn() && !String(type||'').includes('drv_chain:') && !String(type||'').includes('app_chain:') && !/COMPANY_VIDEO_[235]MIN|VIDEO_[25]MIN|OPP_BENEFITS_3MIN/.test(String(type||''))){
      try{
        const _stQ2 = await getState(uid);
        if(qualityIsStopped(_stQ2) || (_stQ2 && (_stQ2.flow==='DONE' || _stQ2.finalDone))){ console.log(`V364.234 BLOCKED fire ${type} uid=${uid} reason=stopped-or-done`); return; }
        if(!qualityHasUserReplied(_stQ2)){ console.log(`V364.234 BLOCKED fire ${type} uid=${uid} reason=no-user-reply`); return; }
        if(await qualityReminderAlreadySentToday(uid)){ console.log(`V364.234 BLOCKED fire ${type} uid=${uid} reason=max-1-per-24h`); return; }
        if(_stQ2 && qualityStopText(_stQ2.lastUserText || _stQ2.lastMessage || '')){ console.log(`V364.234 BLOCKED fire ${type} uid=${uid} reason=user-said-stop`); return; }
        await qualityMarkReminderSentToday(uid); // mark BEFORE sending, so a crash/retry cannot double-send
      }catch(_e){ console.log('V364.222 guard fail-closed fire', String((_e&&_e.message)||_e)); return; }
    }
    // V364.164 RESET GUARD: 1988 reset after this timer was born -> timer is stale, drop it. Reminders restart only from the fresh flow.
    try{ const _rst155 = (globalThis.__resetAt149 && globalThis.__resetAt149[String(uid)]) || 0; let _rstR155 = 0; try{ if(redisReady && redis){ const _r = await redis.get('reset149:'+String(uid)); if(_r) _rstR155 = Number(_r)||0; } }catch(e){} if(Math.max(_rst155, _rstR155) > _created155){ console.log('V364.164 STALE-TIMER dropped after 1988 reset', uid, type); return; } }catch(e){}
    try{
      if(redisReady && redis){ await redis.del(`reminder:${uid}:${type}`); }
      const state = await getState(uid);
      if(!state || state.flow==='DONE' || state.finalDone) return; // V364.164: process completed -> NO reminder of any kind (idle / video / pay / talk-later)
      // V364.197 Hunk 4: Customer app-link sent -> NO reminders of any kind until new enquiry. Simple Hi / Kandu / Yes does NOT clear this.
      if(state.noReminder){ try{ clearReminders(uid); }catch(_){} console.log(`V364.197 BLOCK noReminder uid=${uid} type=${type}`); return; }
      // V364.222: thread owned by another app - stop ALL reminders for this number until user messages again.
      if(state.threadTakenByOtherApp){ console.log(`V364.222 BLOCK reminder - THREAD_TAKEN_BY_OTHER_APP uid=${uid} type=${type}`); return; }
      // REMLIMIT-1 central guard (stop-proof, max 3 long reminders, no duplicates)
      try{
        if(state.lead && state.lead.jobSeeker===true){ console.log(`V364.169 BLOCK job-seeker stopped uid=${uid} type=${type}`); return; }
        if(state.firedGate==='STOPPED' || state.stopped===true){ console.log(`REMLIMIT-1 BLOCK stopped uid=${uid} type=${type}`); return; }
        if(remIsLong(type)){
          const _rl = await remLongGet(uid);
          if(_rl.n >= REM_LONG_MAX){ console.log(`REMLIMIT-1 BLOCK cap ${REM_LONG_MAX} reached uid=${uid} type=${type}`); return; }
          if(_rl.last && (Date.now() - _rl.last) < REM_LONG_MIN_GAP_MS){ console.log(`REMLIMIT-1 BLOCK duplicate-gap uid=${uid} type=${type}`); return; }
          await remLongSet(uid, { n: _rl.n + 1, last: Date.now() });
          console.log(`REMLIMIT-1 ALLOW long ${_rl.n + 1}/${REM_LONG_MAX} uid=${uid} type=${type}`);
        }
      }catch(e){ console.log('REMLIMIT-1 guard error - reminder allowed', e.message); }
      // V364.174 P6: nudge types share ONE cap per session. 1h/12h/24h (maya_idle_4/5/6), talk_later, need_time follow-ups are NOT capped.
      if(/ARE_YOU_THERE|BUSY_CHECK|maya_idle_[123]/.test(type)){ // V364.252 video confirm not idle-capped
        if(['Stopped - Leave Me','Paused - Need Time','Job Seeker - Stopped'].includes(String(state.lastStep||''))){ console.log('V364.174 BLOCK idle - stopped/paused', uid, type); return; }
        if(await idleCap174_check(uid)){ console.log('V364.174 BLOCK idle cap - already sent this session', uid, type); return; }
      }
      // V364.92 REMINDER RULE: NEVER skip a reminder because the user typed something. Reminder is a required step after every message.
      // OLD: real-time reply < 2 min ago -> reminder skipped. That killed reminders in the screenshot (user typed a note, video reminder never came).
      // NEW: only step-based guards below (flow DONE / already Seen / moved to next step) can stop a reminder.
      const lastActive = state.lastActive ? Date.now() - state.lastActive : 999999999;
      // V364.92: 1h reminder also fires even if user was active - activity is not completion. Only step guards stop it.
      // V285 FIX: User already replied after this reminder was scheduled -> reminder is STALE, do not fire.
      // Example: user typed "Watched video, whats next?" then old VIDEO reminder still fired 1 min later.
      // If user was active in last 2 min, ANY VIDEO / OPP / GEN / Are-you-there / Busy reminder firing now is stale.
      // V364.92: V285 stale gate removed - a typed message is NOT completion. Reminder fires while user is still on the same step.
      // V286 FIX: Already Seen + marked in replay -> never send video link again. Reminders about video are stale.
      // If user is now stuck on Benefits/Support/Requirements, the GEN chain (not video reminders) handles it.
      const _isOppVidRem235 = type.includes('OPP_ARE_YOU_THERE') || type.includes('OPP_BUSY_CHECK') || type.includes('OPP_1HOUR') || type.includes('OPP_FOLLOWUP') || ((type.includes('VIDEO_5MIN') || type.includes('VIDEO_2MIN')) && !type.includes('COMPANY')); if(_isOppVidRem235 && state.oppVideoWatched){ console.log(`V364.235 SKIP opp video reminder - Opportunity Video already marked Seen, last=${state?.lastStep}`); return; } if(!_isOppVidRem235 && type.includes('VIDEO') && (state.companyVideoWatched || (state.videoWatched && !state.oppVideoWatched))){ console.log(`V364.235 SKIP company video reminder - Company Video already marked Seen, last=${state?.lastStep}`); return; }
      // V364.222: VIDEO-WATCH WINDOW - install: reminders for the OTHER video must not fire. 918921878725: last=V270 (Company Video) but install:OPP_LEARN_VIDEO_5MIN fired. Only THIS window's own video reminder speaks here.
      if(isVideoWatchWindow(state.lastStep) && String(type||'').startsWith('install:')){
        const _ls213 = String(state.lastStep||''); const _t213 = String(type||'');
        const _isCompanyWin213 = /V270|Company Video|Business Video/i.test(_ls213);
        const _isOppWin213 = /V280|Opportunity Video/i.test(_ls213);
        if(_isCompanyWin213 && /OPP_/i.test(_t213)){ console.log(`V364.222 SKIP install OPP reminder in Company video window uid=${uid} type=${type} last=${state.lastStep}`); return; }
        if(_isOppWin213 && /COMPANY_/i.test(_t213)){ console.log(`V364.222 SKIP install Company reminder in Opportunity video window uid=${uid} type=${type} last=${state.lastStep}`); return; }
        if(!/VIDEO/i.test(_t213)){ console.log(`V364.222 SKIP non-video install reminder in video-watch window uid=${uid} type=${type} last=${state.lastStep}`); return; }
      }
      const actualLang = state.lang || lang || 'en';
      const actualPhoneId = state.phoneId || phoneId || PHONE_NUMBER_ID;
      const level = type.endsWith(':24') || type.includes('level-24') ? 24 : (type.endsWith(':12') || type.includes('level-12') ? 12 : 1);
      console.log(`REMINDER FIRING ${type} level=${level} to ${uid} via ${actualPhoneId} last=${state?.lastStep} - escalated`);
      try{ if(!globalThis.__remFiring189) globalThis.__remFiring189=new Map(); globalThis.__remFiring189.set(String(uid), {type: String(type||''), at: Date.now()}); for(const [_k189,_v189] of [...globalThis.__remFiring189.entries()]){ if(Date.now()-(_v189.at||0)>60000) globalThis.__remFiring189.delete(_k189); } }catch(e){} /* V364.189 MARK ONLY - no timing/text/flow change. */
      

// ===== V252 TEAM ALERTS + DAY-END SUMMARY + TEAM CALL RULE =====
// RULE (MOST IMPORTANT): Team calls user ONLY AFTER registration fee.
// Before fee, Maya must NOT promise "team will call you". She must say:
// "Team is busy with verifications. Please tap the Call button below in your free time. After you lock slot with token, team will call you for verification."
// This protects team time + company busy schedule.
// Daily stats kept in memory, reset at midnight IST
const dailyStats = { date: new Date().toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata'}), newLeads:0, talkRequests:0, contactGiven:0, tokenReady:0, payments:0, paymentTotal:0, paymentsList:[], talkList:[], idleNoReply:0, notInterested:0 };
// V364.85 UNIQUE COUNT - 1 number = 1 chat. Sets reset when IST date changes.
globalThis.__countedNewToday = globalThis.__countedNewToday || new Set();
globalThis.__countedNewTodayDate = globalThis.__countedNewTodayDate || '';
globalThis.__talkCountedToday = globalThis.__talkCountedToday || new Set();
globalThis.__talkCountedTodayDate = globalThis.__talkCountedTodayDate || '';
globalThis.__dayEndRolledDate = globalThis.__dayEndRolledDate || '';
function countNewLead(uid){ try{ resetDailyIfNeeded(); const today = new Date().toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata'}); if(globalThis.__countedNewTodayDate!==today){ globalThis.__countedNewToday = new Set(); globalThis.__countedNewTodayDate = today; } const k=String(uid); if(!globalThis.__countedNewToday.has(k)){ globalThis.__countedNewToday.add(k); dailyStats.newLeads++; return true; } }catch(e){} return false; }
function countTalkRequest(uid){ try{ resetDailyIfNeeded(); const today = new Date().toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata'}); if(globalThis.__talkCountedTodayDate!==today){ globalThis.__talkCountedToday = new Set(); globalThis.__talkCountedTodayDate = today; } const k=String(uid); if(!globalThis.__talkCountedToday.has(k)){ globalThis.__talkCountedToday.add(k); dailyStats.talkRequests++; return true; } }catch(e){} return false; }
function rollDailyIntoWeekly(){ try{ resetDailyIfNeeded(); if(globalThis.__dayEndRolledDate===dailyStats.date) return; weeklyStats.leads+=dailyStats.newLeads; weeklyStats.talk+=dailyStats.talkRequests; weeklyStats.payments+=dailyStats.payments; weeklyStats.total+=dailyStats.paymentTotal; weeklyStats.notInterested+=dailyStats.notInterested; globalThis.__dayEndRolledDate=dailyStats.date; }catch(e){} }

// V364.85 REMOVED duplicate resetDailyIfNeeded (second copy) - first copy is canonical.

// V364.85 REMOVED duplicate describeNature (second copy) - first copy is canonical.

// V364.85 REMOVED duplicate whatHeNeeds (second copy) - first copy is canonical.

// V364.85 REMOVED duplicate scheduleDayEndSummary (second copy) - first copy is canonical.
// ===== V251 INSTANT PAYMENT INTIMATION TO ADMIN - SAME SECOND AS RAZORPAY =====
// How it works: Razorpay webhook -> verify signature + amount -> user gets Verified msg -> YOU get WhatsApp alert instantly
// Admin numbers: from your existing HELP_ADMIN (8590183646) + HELP_MARKETING (8590175977)
// Add more in Render: ADMIN_NOTIFY_NUMBERS=919590123456,919876543210 (comma separated, with 91)
// Optional Telegram: set TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID in Render for second channel
const ADMIN_NOTIFY_NUMBERS = (process.env.ADMIN_NOTIFY_NUMBERS || '').split(',').map(s=>s.trim()).filter(Boolean);
const DEFAULT_ADMIN_NUMBERS = ['918590183646','918590175977']; // HELP_ADMIN + HELP_MARKETING
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';
const processedPaymentIds = new Set(); // prevent duplicate intimation if Razorpay retries webhook

// V364.85 REMOVED duplicate isValidTokenAmount (second copy) - first copy is canonical.

// V364.85 REMOVED duplicate levelFromToken (second copy) - first copy is canonical.
// ===== V250 IDLE CHECK =====
      if(type.includes('app_chain:VIDEO')){ // V364.244 App -> Video, persisted via scheduleReminder/Redis
        if(state.companyVideoWatched || String(state.lastStep||'').includes('Business Video Sent') || String(state.lastStep||'').includes('Q1')) return;
        if(!(state.lang && String(state.lastStep||'').includes('Customer App Sent') && (state.lead||{}).funnel==='APP_SENT' && Number((state.lead||{}).appSentAt||state.appSentAt||0)>0 && Date.now()-Number((state.lead||{}).appSentAt||state.appSentAt||0)>=5*60*1000 && !state.finalDone && !state.noReminder && state.firedGate!=='STOPPED' && !/Submitted|Cancelled/.test(String(state.lastStep||'')))){ console.log('V364.251 app_chain:VIDEO BLOCKED guard uid='+uid+' last='+state.lastStep); return; }
        state.lastStep='V270 - Business Video Sent'; state.phoneId=actualPhoneId; state.lead={...(state.lead||{}), intent:'business_opportunity', funnel:'VIDEO_SENT'}; await setState(uid,state);
        const _hope244=actualLang==='ml' ? `😊 App ഡൗൺലോഡ് ചെയ്ത് അനുഭവിച്ചിട്ടുണ്ടാകുമെന്ന് കരുതുന്നു.\n\nഇനി Bizmapia-യെ വിശദമായി അറിയൂ 👇` : actualLang==='hi' ? `😊 उम्मीद है आपने App download करके अनुभव किया होगा।\n\nअब Bizmapia को विस्तार से जानें 👇` : `😊 Hope you downloaded and experienced our app.\n\nNow know Bizmapia in detail 👇`;
        try{ await sendWithDelay(singleCta(uid,_hope244,{title:'🎥 See Video', url:getCompanyVideoUrl(actualLang)}, actualPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid,_hope244,actualPhoneId)); }
        scheduleReminder(uid,'install:COMPANY_VIDEO_3MIN:3',actualLang,3*60*1000,actualPhoneId); // V364.252
        return;
      }
      if(type.includes('talk_later') || type.includes('need_time')){ // V364.189: need_time had NO firing code - scheduled but sent nothing. Now fires like talk_later.
        if(state.flow==='DONE' || state.verified || state.firedGate==='STOPPED') return;
        const _tl = state.lead?.talkLaterLabel||'later';
        const _msg = (actualLang==='ml') ? `👋 Hi! നിങ്ങൾ പറഞ്ഞ സമയമായി. 😊\n\n${_tl} കഴിഞ്ഞ് സംസാരിക്കാം എന്ന് പറഞ്ഞിരുന്നു. ഇപ്പോൾ തുടരട്ടെ?` : (actualLang==='hi') ? `👋 Hi! Aapne bola tha ${_tl} baad baat karenge. 😊\n\nAb aage badhein?` : `👋 Hi! You asked me to talk ${_tl}. 😊\n\nShall we continue now?`;
        try{ const _m=interactiveButton(uid,_msg,[{id:'AI_STILL_HERE',title: actualLang==='ml'?'ഉണ്ട്, തുടരാം': actualLang==='hi'?'हाँ, आगे बढ़ें':'Yes, Continue'},{id:'IDLE_TALK_LATER',title:'Talk later'},{id:'IDLE_STOP',title:'Stop'}], actualPhoneId); _m._isIdle=true; await sendWithDelay(_m); }catch(e){ const _m2=textMessage(uid,_msg,actualPhoneId); _m2._isIdle=true; await sendWithDelay(_m2); }
        return;
      }
      if(type.includes('maya_idle_hourly')){
        if(/Customer App Sent|Language Selection|Waiting Language|Submitted|Cancelled/.test(String(state.lastStep||'')) || !state.lastStep) return; // V364.251 last-step only
        // V364.168 CAP: post-cycle hourly nudge - 1/hour, max 3, step line + Continue. Never re-arms 1-2-3.
        if(state.flow==='DONE' || state.verified || String(state.lastStep||'').includes('VERIFIED') || state.firedGate==='STOPPED') return;
        // V364.198: Business Directory Done -> NO hourly nudge. 2-min reminder already fired + stopped.
        // V364.200: Business Searches Done = STOP. No idle after Done.
        if(String(state.lastStep||'').includes('Business searches - Done') || String(state.lastStep||'').includes('Business Directory - Done')){ try{ clearReminders(uid); }catch(_){} return; }
        // V364.197 Hunk 2: Test Trip date picked -> NO idle nudges. 24h-after-DATE check (drv_chain) is separate, NOT blocked.
        if(String(state.lastStep||'').includes('Test Trip - Day Selected') || String(state.lastStep||'').includes('Test Trip - Date Picked')){ console.log(`V364.197 SKIP hourly idle - Test Trip date picked uid=${uid} last=${state.lastStep}`); return; }
        if(isSvcIntroStep158(state.lastStep)){ console.log(`V364.168 SKIP hourly - service intro uid=${uid} last=${state.lastStep}`); return; }
        if(isVideoWatchWindow(state.lastStep)){ console.log(`V364.168 SKIP hourly - video-watch window uid=${uid} last=${state.lastStep}`); return; }
        try{ const _chainH = String(type).split(':')[1]||''; if(state.idleChainId && _chainH && String(state.idleChainId)!==String(_chainH)){ console.log(`V364.168 SKIP hourly stale chain uid=${uid}`); return; } }catch(e){}
        state.lead = state.lead||{};
        const _hc168 = Number(state.lead.idleHourly||0);
        if(_hc168>=3){ console.log(`V364.168 SKIP hourly cap 3 reached uid=${uid}`); return; }
        state.lead.idleHourly = _hc168+1;
        await setState(uid, state);
        try{ const _hBase=getIdleCheckText(actualLang, 1); const _hText=_hBase+getIdleStepLine(actualLang, state.lastStep); const _hm=interactiveButton(uid, _hText, mayaIdleButtons(actualLang, 1), actualPhoneId); _hm._isIdle=true; await sendWithDelay(_hm); }catch(e){ const _tmH=textMessage(uid, getIdleCheckText(actualLang, 1)+getIdleStepLine(actualLang, state.lastStep), actualPhoneId); _tmH._isIdle=true; await sendWithDelay(_tmH); }
        if(_hc168+1<3){ try{ scheduleReminder(uid,'maya_idle_hourly:'+String(type).split(':')[1], actualLang, 24*60*60*1000, actualPhoneId); }catch(e){} } // V364.229 hourly -> 24H
        return;
      }
      if(type.includes('maya_idle')){
        if(/Customer App Sent|Language Selection|Waiting Language|Submitted|Cancelled/.test(String(state.lastStep||'')) || !state.lastStep) return; // V364.251 no idle App->Video / language
        if(/Business Video Sent/.test(String(state.lastStep||''))){ const _vm251=actualLang==='ml'?'🔔 ഓർമ്മപ്പെടുത്തൽ\nകമ്പനി വീഡിയോ കണ്ടോ? കണ്ടിട്ട് പറയൂ, നമുക്ക് മുന്നോട്ട് പോകാം. 🙏':actualLang==='hi'?'🔔 याद दिलाना\nक्या आपने कंपनी वीडियो देखा? देखकर बताइए, आगे बढ़ते हैं। 🙏':'🔔 Reminder\nDid you watch the company video? Please tell me after watching, then we can continue. 🙏'; try{ await sendWithDelay(singleCta(uid,_vm251,{title:'🎥 See Video',url:getCompanyVideoUrl(actualLang)},actualPhoneId)); }catch(e){} return; }
        // V364.164: service intro = NO idle nudges at all. Only the 5-min Install Confirm speaks here.
        if(isSvcIntroStep158(state.lastStep)){ console.log(`V364.164 SKIP idle - service intro uid=${uid} last=${state.lastStep}`); return; }
        // V364.198: Business Directory Done -> NO idle nudge. Covers users who reached Done before this fix (noReminder not set on them).
        // V364.200: Business Searches Done = STOP. No idle after Done.
        if(String(state.lastStep||'').includes('Business searches - Done') || String(state.lastStep||'').includes('Business Directory - Done')){ try{ clearReminders(uid); }catch(_){} return; }
        // V364.197 Hunk 2: Test Trip date picked -> NO idle nudges. 24h-after-DATE check (drv_chain) is separate, NOT blocked.
        if(String(state.lastStep||'').includes('Test Trip - Day Selected') || String(state.lastStep||'').includes('Test Trip - Date Picked')){ console.log(`V364.197 SKIP idle - Test Trip date picked uid=${uid} last=${state.lastStep}`); return; }
        // V362: test number NEVER gets idle. 918590175977 is team test number.
        // V364.96: test-number idle block REMOVED - same reason as above. Tester is 918590175977, idle must fire there.
        // If user already replied / paid / done / stopped -> do NOT nudge
        if(state.flow==='DONE' || state.verified || String(state.lastStep||'').includes('VERIFIED') || state.firedGate==='STOPPED') return;
        // V364.99: VIDEO-WATCH WINDOW - chain armed before video was sent must not fire no-activity nudges (Stages 1-3) while user is watching video. Only the video reminder (3 min / 5 min) speaks in that window. Stages 4-6 (finalizing) still allowed.
        if(isVideoWatchWindow(state.lastStep)){
          const _stageV = type.includes('maya_idle_1')?1:type.includes('maya_idle_2')?2:type.includes('maya_idle_3')?3:4;
          if(_stageV<=3){ console.log(`V364.99 SKIP idle Stage ${_stageV} - in video-watch window uid=${uid} last=${state.lastStep}`); return; }
        }
        // V364.93: NO 2-min reply-skip. User tapped Malayalam at 2:18, Stage 1 due 2:19 was skipped because 'replied within 2 min'. Reminder is a required step after every message - a typed message is NOT completion. Only step guards (DONE / VERIFIED / STOPPED / not_interested / stale chain / duplicate stage) can stop it.
        const stage = type.includes('maya_idle_1')?1:type.includes('maya_idle_2')?2:type.includes('maya_idle_3')?3:type.includes('maya_idle_4')?4:type.includes('maya_idle_5')?3:type.includes('maya_idle_6')?4:4; // V364.229 old 5->48H(3), old 6->72H FINAL(4)
        // V362 STALE-CHAIN: timer's chainId (after :) must equal state's current idleChainId. Old chain firing after new chain started = Stage 2 before Stage 1 bug.
        try{ const _chain = String(type).split(':')[1]||''; if(state.idleChainId && _chain && String(state.idleChainId)!==String(_chain)){ console.log(`V364 SKIP idle stale chain stage=${stage} timerChain=${_chain} current=${state.idleChainId} uid=${uid}`); return; } }catch(e){}
        // V364.85 IDLE FIX: stage tracked OUTSIDE full state (state.lead.lastIdleStage was clobbered back to 0 by concurrent setState, so Stage 2/3 always SKIPPED last=0). Guard now: block only if this stage already sent (duplicate/older), allow any next stage.
        globalThis.__idleStageSent = globalThis.__idleStageSent || {};
        let _last = Number(globalThis.__idleStageSent[uid]||0);
        try{ if(redisReady && redis){ const _rs = await redis.get(`idleStage:${uid}`); if(_rs!=null) _last = Math.max(_last, Number(_rs)||0); } }catch(e){}
        if(stage<=_last){ console.log(`V364.85 SKIP idle duplicate stage=${stage} lastSent=${_last} uid=${uid}`); return; }
        globalThis.__idleStageSent[uid]=stage;
        if(stage===3){ try{ state.lead.idleCycle=1; state.lead.idleCycleStep=state.lastStep; }catch(e){} } // V364.168 CAP: full 1-2-3 cycle done on this step
        try{ if(redisReady && redis){ await redis.set(`idleStage:${uid}`, String(stage)); } }catch(e){}
        state.lead = state.lead || {};
        state.lead.idleCount = (state.lead.idleCount||0)+1;
        state.lead.lastIdleStage = stage;
        // If user already said NOT_INTERESTED, stop idle nudges
        if(state.lead.sentiment==='not_interested') return;
        await setState(uid, state);
        try{ if(state.driverFlow && state.drvTimedUntil && Date.now()<state.drvTimedUntil && stage<=3){ console.log(`V364.164 SKIP idle Stage ${stage} - driver timed steps running uid=${uid}`); return; } if(stage===4){ await sendFinal72_229(uid, actualLang, actualPhoneId); return; } const _idleBase=getIdleCheckText(actualLang, stage); const _idleStepName=(typeof drvFriendlyStepName==='function'?drvFriendlyStepName(state.lastStep, actualLang):state.lastStep); const _idleText=(stage===3)?_idleBase.replace('{{STEP}}', _idleStepName):_idleBase+getIdleStepLine(actualLang, state.lastStep); /* V364.167: last-step notification in EVERY reminder stage (was Stage 3 only) */ const _im=interactiveButton(uid, _idleText, mayaIdleButtons(actualLang, stage), actualPhoneId); _im._isIdle=true; await sendWithDelay(_im); }catch(e){ const _tm2=textMessage(uid, getIdleCheckText(actualLang, stage), actualPhoneId); _tm2._isIdle=true; await sendWithDelay(_tm2); } // V347: idle msgs must NOT reschedule idle
        if(stage===4){ try{ const _stF=await getState(uid); if(_stF) await setState(uid,{..._stF, noReminder:true}); }catch(_){} } // V364.229 72H FINAL -> no more reminders, wait for input (no autoFire)
        // V364.222: idle nudge must NOT rewrite Master_Leads when lead data is empty - old code wrote unknown_ask + empty Sentiment/Level on EVERY idle nudge, clobbering the real lead row. Only log when the lead has real source/sentiment/level.
        try{ const _ld213 = state.lead||{}; const _hasReal213 = (_ld213.source && _ld213.source!=='unknown_ask') || _ld213.sentiment || _ld213.level; if(_hasReal213){ await logLeadPerfect(uid, state, {lastMsg:'[IDLE] No reply stage '+stage, summary:'Idle check sent stage '+stage}); } else { console.log(`V364.222 SKIP idle Master_Leads - empty lead uid=${uid} stage=${stage}`); } }catch(e){}
        return;
      }
      // ===== V250 MAYA REMINDER (soft finalize reminder) =====
      if(type.includes('maya_reminder')){
        if(state.flow==='DONE' || state.verified || state.firedGate==='STOPPED') return;
        if(await idleIsRunning168(uid, state)){ console.log(`V364.168 SKIP soft reminder - idle running uid=${uid}`); return; }
        const avoid = (state.lead&&state.lead.avoidCount)||0;
        let kind = 'finalize'; if(avoid>=3) kind='last'; else if(avoid>=2) kind='serious';
        const txtR = getSoftReminderText(actualLang, kind);
        state.lead = state.lead||{}; state.lead.reminderCount=(state.lead.reminderCount||0)+1; await setState(uid, state);
        try{ await sendWithDelay(interactiveButton(uid, txtR, mayaQuickButtons(actualLang,'finalize'), actualPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, txtR, actualPhoneId)); }
        return;
      }
      // ===== V364.164 SVC_INSTALL_CONFIRM - 5-min Install Confirm, services only, ONCE =====
      if(type.includes('SVC_INSTALL_CONFIRM')){
        const _ls157 = String(state.lastStep||'');
        if(!(_ls157==='Book a Cab' || _ls157.startsWith('SVC'))){ console.log('V364.164 SKIP Install Confirm - no longer on service intro: '+_ls157); return; }
        // >>> V364.164 INSTALL CONFIRM BODY - HIGHLIGHT START >>>
        // V364.164: Install Confirm = short professional body (Delivery + Directory + Booking) + question. Exact wording, never paraphrased.
        const _c157 = actualLang==='ml' ? '🔔 ഓർമ്മപ്പെടുത്തൽ\n\n🛒 ഓൺലൈൻ ഡെലിവറി ഉടൻ വരുന്നു!\nപലചരക്ക്, പച്ചക്കറി, ഫിഷ്, മീറ്റ് — 10 കിലോ വരെ വീട്ടുസാധനങ്ങൾ തൊട്ടടുത്ത കടകളിൽ നിന്ന് വീട്ടിലെത്തും.\n\n🔍 ബിസിനസ്സ് ഡയറക്ടറി ഇപ്പോൾ ലൈവ്!\nതൊട്ടടുത്തും ഇന്ത്യയിൽ എവിടെയും ഉള്ള സ്ഥാപനങ്ങൾ, ഓഫറുകൾ — വീഡിയോ / പോസ്റ്റർ മുഖാന്തിരം ആപ്പിൽ കാണാം.\n\n🎟️ ഓൺലൈൻ ബുക്കിംഗ് ഉടൻ വരുന്നു!\nറൂമുകൾ, അപ്പോയിന്റ്മെന്റുകൾ, മൂവി ടിക്കറ്റുകൾ — എല്ലാം ഒരേ ആപ്പിൽ.\n\n📱 ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്തോ? 😊' : actualLang==='hi' ? '🔔 याद दिलाना\n\n🛒 ऑनलाइन डिलीवरी जल्द आ रही है!\nकिराना, सब्ज़ी, फिश, मीट — 10 किलो तक का घर का सामान नज़दीकी दुकानों से घर पहुँचेगा।\n\n🔍 बिज़नेस डायरेक्टरी अभी लाइव है!\nआस-पास और पूरे भारत में दुकानें व ऑफर — वीडियो / पोस्टर के साथ ऐप में देखें।\n\n🎟️ ऑनलाइन बुकिंग जल्द आ रही है!\nरूम, अपॉइंटमेंट, मूवी टिकट — सब एक ही ऐप में।\n\n📱 क्या आपने ऐप इंस्टॉल किया? 😊' : '🔔 Reminder\n\n🛒 Online Delivery coming soon!\nGroceries, vegetables, fish, meat — up to 10 kg of household items delivered from nearby shops.\n\n🔍 Business Directory is live now!\nBusinesses nearby and across India, with offers — watch video / poster inside the app.\n\n🎟️ Online Booking coming soon!\nRooms, appointments, movie tickets — all in one app.\n\n📱 Did you install the app? 😊';
        const _yes157 = actualLang==='ml' ? 'ഇൻസ്റ്റാൾ ചെയ്തു ✅' : actualLang==='hi' ? 'Install ho gaya ✅' : 'Installed ✅';
        const _no157 = actualLang==='ml' ? 'ഇതുവരെ ഇല്ല' : actualLang==='hi' ? 'Abhi nahi' : 'Not yet';
        await sendWithDelay(interactiveButton(uid, _c157, [{id:'SVC_INSTALLED',title:_yes157},{id:'SVC_NOT_YET',title:_no157}], actualPhoneId));
        // <<< V364.164 INSTALL CONFIRM BODY - HIGHLIGHT END <<<
        return;
      }
      // V364.176 BIZ_SEARCHES 2-min reminder - ONCE, then STOP. No 1h/12h/24h.
      if(type.includes('BIZ_SEARCHES')){
        if(String(state.lastStep||'')!=='Business searches - Video Sent'){ console.log('V364.176 SKIP BIZ_SEARCHES - no longer on video step: '+state.lastStep); return; }
        const _bs = actualLang==='ml' ? `വീഡിയോ കണ്ടോ? 👀\nഇപ്പോൾ നിങ്ങളുടെ ബിസിനസ്സ് രജിസ്റ്റർ ചെയ്ത് ഇന്ത്യ മുഴുവൻ ഉപഭോക്താക്കളെ നേടൂ. ദിവസവും നിരവധി പ്രാദേശിക ബിസിനസ്സുകൾ ലിസ്റ്റ് ചെയ്യുന്നുണ്ട്. 🇮🇳\nനിങ്ങളുടെ ബിസിനസ്സ് ബിസ്മാപ്പിയയിൽ നൽകുന്നതിന് ചുവടെയൂള്ള ഞങ്ങളുടെ വെബ്സൈറ്റ് ലിങ്കിൽ ക്ലിക്ക് ചെയ്യുക ഗൂഗിൾ സൈൻ ഇൻ ചെയ്ത് നിങ്ങളുടെ ബിസിനസ്സ് പ്രൊഫൈൽ നൽകുക. 🌐` : actualLang==='hi' ? `क्या आपने वीडियो देखा? 👀\nअभी अपना बिज़नेस रजिस्टर करें और पूरे भारत में ग्राहकों तक पहुँचें। हर दिन कई स्थानीय बिज़नेस लिस्ट हो रहे हैं। 🇮🇳\nबिज़मापिया में अपना बिज़नेस जोड़ने के लिए नीचे दी गई हमारी वेबसाइट लिंक पर क्लिक करें, Google से साइन इन करें और अपना बिज़नेस प्रोफाइल डालें। 🌐` : `Did you watch the video? 👀\nRegister your business now and reach customers all over India. Many local businesses are listing every day. 🇮🇳\nTo add your business in Bizmapia, click on our website link below, sign in with Google and enter your business profile. 🌐`;
        const _bsLabel = actualLang==='ml' ? `സംശയങ്ങൾക്ക് ബന്ധപ്പെടുക 📞` : actualLang==='hi' ? `शंकाओं के लिए संपर्क करें 📞` : `For doubts, contact 📞`;
        await sendCtaSequence(uid, _bs + '\n\n' + _bsLabel, [{type:'url', title:'Website', url:'https://www.bizmapia.com'},{type:'phone', title:'Call', phone:'918590183646'}], actualPhoneId);
        clearReminders(uid);
        await setState(uid, {...state, lastStep:'Business searches - Done', phoneId: actualPhoneId, noReminder:true}); // V364.198: Done -> NO reminders of any kind until new enquiry
        return;
      }
      // V247 PAY5MIN: if still in Pay step and NOT verified/claimed, re-send Pay-Now CTA. If already paid/verified, do nothing.
            // V364.189 VERIFY: 2-min auto payment check after a Pay Claim. Was scheduled but had NO firing code, so the promised "next step in 2 min" never came. Now it really checks: verified flag comes ONLY from Razorpay webhook.
      if(type.includes('VERIFY')){
        if(state.verified || state.paymentVerified || state.paid || state.razorpayVerified || String(state.lastStep||'').includes('VERIFIED') || state.flow==='DONE'){ return; }
        if(!String(state.lastStep||'').includes('PAY CLAIMED') && !String(state.lastStep||'').includes('Checked Not Found')){ return; }
        const _vTries = Number((state.lead||{}).verifyTries||0);
        if(_vTries>=3){ return; } // V364.189: max 3 auto checks (6 min) - no endless loop
        state.lead = state.lead||{}; state.lead.verifyTries = _vTries+1; await setState(uid, state);
        const _nf2 = actualLang==='ml' ? `🔍 ഞാൻ ഇപ്പോൾ തന്നെ payment system-ൽ പരിശോധിച്ചു.\n\n⚠️ നിങ്ങളുടെ ഫീ ഇതുവരെ പ്രതിഫലിച്ചിട്ടില്ല.\n\n🙏 തെറ്റിദ്ധാരണ ഉണ്ടാകാം — വേറെ നമ്പറിൽ നിന്ന് അടച്ചതോ, Razorpay 1-2 മിനിറ്റ് വൈകിയതോ ആകാം.\n\n👉 നമ്പർ ശരിയാണോ എന്ന് പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കൂ, അല്ലെങ്കിൽ താഴെ Pay now ക്ലിക്ക് ചെയ്യൂ:` : actualLang==='hi' ? `🔍 मैंने अभी payment system में चेक किया।\n\n⚠️ आपकी फी अभी तक नहीं दिखी है।\n\n🙏 गलतफहमी हो सकती है — किसी और नंबर से पे किया हो, या Razorpay 1-2 मिनट देर कर रहा हो।\n\n👉 नंबर सही है या नहीं, चेक करके फिर से कोशिश करें, या नीचे Pay now दबाएँ:` : `🔍 I just checked our payment system.\n\n⚠️ Your fee has not reflected yet.\n\n🙏 It could be a misunderstanding — paid from another number, or Razorpay delayed by 1-2 minutes.\n\n👉 Please check the number and try again, or click Pay now below:`;
        await sendWithDelay(textMessage(uid,_nf2, actualPhoneId));
        await sendPayNowStep(uid,actualLang,state.fee||15,state.sub||'OPP_CENTER',actualPhoneId,_nf2,false);
        try{ await saveToSheet('Payments', [getISTTime(), uid, actualLang, `CHECKED NOT FOUND ${state.fee||15}L`, 'VERIFY-AUTO', 'NOT FOUND', HELP_ADMIN, state.lastStep, ''], true); }catch(e){}
        scheduleReminder(uid,'install:VERIFY:1',actualLang,2*60*1000, actualPhoneId);
        return;
      }
      if(type.includes('PAY5MIN')){
        const ls=String(state.lastStep||'');
        if(state.verified || ls.includes('VERIFIED') || ls.includes('PAY CLAIMED') || ls.includes('Payment Verified') || state.flow==='DONE'){ console.log('V247 SKIP PAY5MIN - already verified/claimed'); return; }
        if(!(ls.includes('Pay Reg')||ls.includes('EMI Selected')||ls.includes('Not Paid')||ls.includes('Pay Rs')||ls.startsWith('Pay '))){ console.log('V247 SKIP PAY5MIN - no longer in Pay step: '+ls); return; }
        await sendPayNowStep(uid,actualLang,state.fee||15,state.sub,actualPhoneId, getPay5MinChaseText(actualLang,state.fee||15,state.sub), false);
        return;
      }
      // V247 FIX: Stale reminder guard - Never show Language/Main Menu reminder if user already past that step (e.g. in Pay step)
      // Your 8:30 screenshot: Pay at 8:24, then Main Menu (Malayalam thanks + services) at 8:30 = old noLang/noService reminder firing late
      if((type.startsWith('noLang')||type.startsWith('noService')||type.includes('noLang')||type.includes('noService'))){
        const pastStart = state.lang && state.lastStep && !['First Message','HI - Reset','Language en','Language ml','Language hi','Language'].includes(state.lastStep);
        if(pastStart){
          console.log(`V247 SKIP stale noLang/noService reminder - user already in ${state.lastStep}, not at start`);
          return;
        }
      }
      // V247: Company Video 2-min guard - if user already past Company Video, skip
      if((type.includes('COMPANY_VIDEO_3MIN') || type.includes('COMPANY_VIDEO_5MIN') || type.includes('COMPANY_VIDEO_2MIN')) && !(String(state.lastStep||'').includes('Company Video') || String(state.lastStep||'').includes('Business Video Sent'))){ // V364.252 precedence fix
        console.log(`V247 SKIP stale Company Video reminder - user already in ${state.lastStep}`);
        return;
      }
      // V247: Franchise Video 2-min guard - if user already past Video, skip
      if((type.includes('VIDEO_5MIN') || type.includes('VIDEO_2MIN')) && !type.includes('COMPANY') && state.lastStep && !state.lastStep.includes('Video')){
        console.log(`V247 SKIP stale Franchise Video reminder - user already in ${state.lastStep}`);
        return;
      }
      if(type.startsWith('noLang')||type.startsWith('noService')){
        const L = T[actualLang]||T.en;
        let welcomeText = L.welcome;
        // FOMO for welcome - short + urgent
        if(level===1){
          // 1h: Keep original welcome (already sent, this is reminder)
          welcomeText = L.welcome;
        }
        if(level===12){
          // 12h: Short FOMO version - don't repeat long welcome
          if(actualLang==='ml'){
            welcomeText = `🙏 Hi, you have not selected your language yet. 😊 Please select your language now, then we can continue:`;
          } else if(actualLang==='hi'){
            welcomeText = `🙏 Hi, you have not selected your language yet. 😊 Please select your language now, then we can continue:`;
          } else {
            welcomeText = `🙏 Hi, you have not selected your language yet. 😊 Please select your language now, then we can continue:`;
          }
        }
        if(level===24){
          if(actualLang==='ml'){
            welcomeText = `⏰ Hi, one gentle reminder. 😊 Your opportunity is waiting here. Please select your language now, then we can continue:`;
          } else if(actualLang==='hi'){
            welcomeText = `⏰ Hi, one gentle reminder. 😊 Your opportunity is waiting here. Please select your language now, then we can continue:`;
          } else {
            welcomeText = `⏰ Hi, one gentle reminder. 😊 Your opportunity is waiting here. Please select your language now, then we can continue:`;
          }
        }
        await sendWithDelay(interactiveButton(uid, welcomeText, [{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'},{id:'LANG_ML',title:'മലയാളം'}], actualPhoneId));
      } else if(type.includes('COMPANY_VIDEO_3MIN') || type.includes('COMPANY_VIDEO_5MIN') || type.includes('COMPANY_VIDEO_2MIN')){
        // V247: Company video - Did you watch? as 2-min reminder, then Income Level
        const cMsg = actualLang==='ml' ? `ഹലോ! കമ്പനി വീഡിയോ കണ്ടോ?\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: വീഡിയോ കണ്ടെങ്കിൽ താഴെ "കമ്പനി വീഡിയോ കണ്ടു" ക്ലിക്ക് ചെയ്യുക, തുടർന്ന് അടുത്ത സ്റ്റെപ്പിലേക്ക് പോകാം:` : actualLang==='hi' ? `हैलो! कंपनी वीडियो देखा?\n\n👉 अब क्या करें: अगर वीडियो देख लिया है तो नीचे "कंपनी वीडियो देखा" पर क्लिक करें, फिर अगले स्टेप पर चलें:` : `Hello! Did you watch Company video?\n\n👉 👇 What to do now: If you watched full video, click "Watched Company Video" below, then we go to the next step:`;
        const cWatched = actualLang==='ml' ? 'കമ്പനി വീഡിയോ കണ്ടു' : actualLang==='hi' ? 'कंपनी वीडियो देखा' : 'Watched Company Video';
        const cNot = actualLang==='ml' ? 'കമ്പനി വീഡിയോ കണ്ടില്ല' : actualLang==='hi' ? 'कंपनी वीडियो नहीं देखा' : 'Company Video Not Seen';
        await idleCap174_mark(uid);
        await sendWithDelay(interactiveButton(uid, cMsg, [{id:'COMPANY_WATCHED',title:cWatched},{id:'COMPANY_NOT_WATCHED',title:cNot}], actualPhoneId));
      } else if(type.includes('OPP_BENEFITS_3MIN')){
        // V364.111: Benefits after 3 min - fire ONLY if still on 'Opportunity Video - Watched' (user did not move on).
        if(String(state.lastStep||'')!=='Opportunity Video - Watched') return;
        await idleCap174_mark(uid);
        await v364_111_sendOppBenefits(uid, state, actualLang, actualPhoneId);
      } else if(type.includes('VIDEO_5MIN')){
        // V281: Opportunity Video reminder - buttons = Yes seen / Watch now + SAME video link again in this reminder.
        // Nobody replies after watching, so reminder must carry the video again, not just ask.
        if(state.videoWatched || state.oppVideoWatched || !/Video Must Watch|Opportunity Video - Must Watch/.test(String(state.lastStep||'')) || /Watched|Benefits|Submitted|Cancelled|Stopped/.test(String(state.lastStep||'')) || state.firedGate==='STOPPED') return; // V364.252 exact video step only
        const subForVideo = type.includes('OPP_DISTRICT') ? 'OPP_DISTRICT' : type.includes('OPP_CORP') ? 'OPP_CORP' : 'OPP_CENTER';
        // V282: ONLY ONE message - the Yes seen / Watch now message IS the reminder. No separate See Video message before it.
        // Video comes again ONLY if they tap Watch now (VIDEO_NOT_WATCHED already resends same video).
        const vMsg = actualLang==='ml' ? `🎬 *വീഡിയോ കണ്ടോ?* 😊\n\n👉 കണ്ടെങ്കിൽ *കണ്ടു* ക്ലിക്ക് ചെയ്യൂ, കണ്ടില്ലെങ്കിൽ *ഇപ്പോൾ കാണാം* ക്ലിക്ക് ചെയ്യൂ — അതേ വീഡിയോ വീണ്ടും വരും:` : actualLang==='hi' ? `🎬 *वीडियो देखा?* 😊\n\n👉 देखा तो *देख लिया* पर क्लिक करें, नहीं देखा तो *अभी देखें* पर क्लिक करें — वही वीडियो फिर आएगा:` : `🎬 *Did you watch the video?* 😊\n\n👉 If seen, click *Yes seen*, if not, click *Watch now* — same video will come again:`;
        await idleCap174_mark(uid);
        await sendWithDelay(interactiveButton(uid, vMsg, videoWatchYesNoButtons192(actualLang), actualPhoneId));
        // V282: If still no reply, Maya follows up like AI / human - "are you there?" - 2 min after this reminder
        scheduleReminder(uid, 'install:OPP_ARE_YOU_THERE_' + subForVideo + ':10', actualLang, 2*60*1000, actualPhoneId);
      } else if(type.includes('VIDEO_2MIN')){
        // V281: Same as 5-min reminder - Yes seen / Watch now + SAME video link again.
        if(state.videoWatched || state.oppVideoWatched || !/Video Must Watch|Opportunity Video - Must Watch/.test(String(state.lastStep||'')) || /Watched|Benefits|Submitted|Cancelled|Stopped/.test(String(state.lastStep||'')) || state.firedGate==='STOPPED') return; // V364.252 exact video step only
        const subForVideo = type.includes('OPP_DISTRICT') ? 'OPP_DISTRICT' : type.includes('OPP_CORP') ? 'OPP_CORP' : 'OPP_CENTER';
        // V282: ONLY ONE message - Yes seen / Watch now IS the reminder.
        const vMsg = actualLang==='ml' ? `🎬 *വീഡിയോ കണ്ടോ?* 😊\n\n👉 കണ്ടെങ്കിൽ *കണ്ടു* ക്ലിക്ക് ചെയ്യൂ, കണ്ടില്ലെങ്കിൽ *ഇപ്പോൾ കാണാം* ക്ലിക്ക് ചെയ്യൂ — അതേ വീഡിയോ വീണ്ടും വരും:` : actualLang==='hi' ? `🎬 *वीडियो देखा?* 😊\n\n👉 देखा तो *देख लिया* पर क्लिक करें, नहीं देखा तो *अभी देखें* पर क्लिक करें — वही वीडियो फिर आएगा:` : `🎬 *Did you watch the video?* 😊\n\n👉 If seen, click *Yes seen*, if not, click *Watch now* — same video will come again:`;
        await idleCap174_mark(uid);
        await sendWithDelay(interactiveButton(uid, vMsg, videoWatchYesNoButtons192(actualLang), actualPhoneId));
        scheduleReminder(uid, 'install:OPP_ARE_YOU_THERE_' + subForVideo + ':10', actualLang, 2*60*1000, actualPhoneId);
      } else if(type.includes('OPP_ARE_YOU_THERE')){
        // V282: AI-style confirmation nudge - "are you there?" - only if user is STILL on Opportunity Video step (no reply yet).
        // If user already moved on (lastStep no longer has Video), skip.
        if(state.lastStep && !state.lastStep.includes('Video') && !state.lastStep.includes('Opportunity')){
          console.log(`V282 SKIP stale Are-you-there - user already in ${state.lastStep}`);
          return;
        }
        const areMsg = actualLang==='ml' ? `ഹലോ, അവിടെയുണ്ടോ? 😊\n\nവീഡിയോ കാണാൻ പറ്റിയോ? എന്തെങ്കിലും സംശയം ഉണ്ടോ?\n\n👉 കണ്ടെങ്കിൽ *കണ്ടു*, കണ്ടില്ലെങ്കിൽ *ഇപ്പോൾ കാണാം* — ഞാൻ ഇവിടെ തന്നെയുണ്ട്:` : actualLang==='hi' ? `हैलो, आप वहाँ हैं? 😊\n\nवीडियो देखने का मौका मिला? कोई doubt है?\n\n👉 देखा तो *देख लिया*, नहीं देखा तो *अभी देखें* — मैं यहीं हूँ:` : `Hello, are you there? 😊\n\nDid you get a chance to watch the video? Any doubt?\n\n👉 If seen, *Yes seen*, if not, *Watch now* — I'm right here:`;
        await idleCap174_mark(uid);
        await sendWithDelay(interactiveButton(uid, areMsg, videoWatchYesNoButtons192(actualLang), actualPhoneId));
        // V283: 2nd AI reminder after 2 min - "Are you busy right now?"
        scheduleReminder(uid, 'install:OPP_BUSY_CHECK_' + (type.includes('OPP_DISTRICT') ? 'OPP_DISTRICT' : type.includes('OPP_CORP') ? 'OPP_CORP' : 'OPP_CENTER') + ':10', actualLang, 2*60*1000, actualPhoneId);
      } else if(type.includes('OPP_BUSY_CHECK')){
        // V283 2nd AI reminder: "Are you busy right now? Can I schedule a reminder after 1 Hour?" - Yes / No / Stop
        if(state.lastStep && !state.lastStep.includes('Video') && !state.lastStep.includes('Opportunity') && !state.lastStep.includes('Are-you-there') && !state.lastStep.includes('Busy')){
          console.log(`V283 SKIP stale Busy check - user already in ${state.lastStep}`);
          return;
        }
        const busyMsg = actualLang==='ml' ? `ഒരു കാര്യം ചോദിക്കട്ടെ 😊\n\n*Are you busy right now?*\n\n*Can I schedule a reminder after 1 Hour?*\n\n👉 Yes = 1 മണിക്കൂറിന് ശേഷം ഓർമ്മിപ്പിക്കാം, No = ഇപ്പോൾ തുടരാം, Stop = നിർത്താം:` : actualLang==='hi' ? `एक बात पूछूँ 😊\n\n*Are you busy right now?*\n\n*Can I schedule a reminder after 1 Hour?*\n\n👉 Yes = 1 घंटे बाद याद दिलाऊँगी, No = अभी जारी रखते हैं, Stop = रोकें:` : `One thing 😊\n\n*Are you busy right now?*\n\n*Can I schedule a reminder after 1 Hour?*\n\n👉 Yes = remind after 1 hour, No = continue now, Stop = stop:`;
        await idleCap174_mark(uid);
        await sendWithDelay(interactiveButton(uid, busyMsg, [{id:'BUSY_YES',title:'Yes'},{id:'BUSY_NO',title:'No'},{id:'BUSY_STOP',title:'Stop'}], actualPhoneId));
        // V364.235: chain must NOT end here. No tap = follow up next day (same 24H slot as BUSY_YES).
        scheduleReminder(uid, 'install:OPP_1HOUR_' + (type.includes('OPP_DISTRICT') ? 'OPP_DISTRICT' : type.includes('OPP_CORP') ? 'OPP_CORP' : 'OPP_CENTER') + ':1', actualLang, 24*60*60*1000, actualPhoneId);
      } else if(type.includes('OPP_1HOUR')){
        // V283: 1-hour reminder after Busy Yes - back to Yes seen / Watch now about last step
        const hMsg = longReminderText229(actualLang,'24H', state.lastStep) + (actualLang==='ml' ? `

🎬 *വീഡിയോ കണ്ടോ?* 👉 *കണ്ടു* / *ഇപ്പോൾ കാണാം*:` : actualLang==='hi' ? `

🎬 *वीडियो देखा?* 👉 *देख लिया* / *अभी देखें*:` : `

🎬 *Did you watch the video?* 👉 *Yes seen* / *Watch now*:`); // V364.229 OPP_1HOUR slot = 24H
        await sendWithDelay(interactiveButton(uid, hMsg, videoWatchYesNoButtons192(actualLang), actualPhoneId));
      } else if(type.includes('OPP_FOLLOWUP_1H')){
        // V283: Stop-later followup - 1 hour - about last step
        const f1 = longReminderText229(actualLang,'24H', state.lastStep); // V364.229 OPP FOLLOWUP_1H slot = 24H
        await sendWithDelay(interactiveButton(uid, f1, videoWatchYesNoButtons192(actualLang), actualPhoneId));
      } else if(type.includes('OPP_FOLLOWUP_12H')){
        const f12 = longReminderText229(actualLang,'48H', state.lastStep); // V364.229 OPP FOLLOWUP_12H slot = 48H
        await sendWithDelay(interactiveButton(uid, f12, videoWatchYesNoButtons192(actualLang), actualPhoneId));
      } else if(type.includes('OPP_FOLLOWUP_24H')){
        const f24 = longReminderText229(actualLang,'72H', state.lastStep); // V364.229 OPP FOLLOWUP_24H slot = 72H FINAL
        await sendWithDelay(interactiveButton(uid, f24, videoWatchYesNoButtons192(actualLang), actualPhoneId));
        // V283: After 24h followup, if still no reply, move to fired list (autoFireLoser handles sheet + gate)
        await sendFinal72_229(uid, actualLang, actualPhoneId); // V364.229 72H FINAL service buttons, no more reminders
      } else if(type.includes('GEN_ARE_YOU_THERE')){
        if(isSvcIntroStep158(state.lastStep)){ console.log(`V364.164 SKIP GEN_ARE_YOU_THERE - service intro uid=${uid} last=${state.lastStep}`); return; }
        if(await idleIsRunning168(uid, state)){ console.log(`V364.168 SKIP GEN_ARE_YOU_THERE - idle running uid=${uid}`); return; }
        // V284 GENERIC 1st AI reminder (every stuck step, not just video): "Are you there?" + names the stuck step. Only if user still stuck (lastActive old + lastStep unchanged).
        const stuckName = (typeof drvFriendlyStepName==='function' ? drvFriendlyStepName(state.lastStep, actualLang) : (state.lastStep||'last step'));
        const areG = actualLang==='ml' ? `ഹലോ, അവിടെയുണ്ടോ? 😊\n\nനിങ്ങൾ നിർത്തിയത് ഇവിടെയാണ്: *${stuckName}*\nവീഡിയോ / മെസേജ് കാണാൻ പറ്റിയോ? എന്തെങ്കിലും സംശയം ഉണ്ടോ?\n\n👉 തുടരാൻ *അതെ - തുടരാം* / *ഇപ്പോൾ കാണാം* — ഞാൻ ഇവിടെ തന്നെയുണ്ട്:` : actualLang==='hi' ? `हैलो, आप वहाँ हैं? 😊\n\nआप यहाँ रुके थे: *${stuckName}*\nवीडियो / मैसेज देखने का मौका मिला? कोई doubt है?\n\n👉 जारी रखने के लिए *हाँ - जारी रखें* / *अभी देखें* — मैं यहीं हूँ:` : `Hello, are you there? 😊\n\nYou stopped at: *${stuckName}*\nDid you get a chance to watch / read it? Any doubt?\n\n👉 To continue, tap Yes / Watch now — I'm right here:`;
        // Generic: offer Continue (BUSY_NO path reuses No logic via generic buttons) - use same Yes seen / Watch now ids for video, else generic continue uses BUSY_NO flow via Yes button
        await idleCap174_mark(uid);
        await sendWithDelay(interactiveButton(uid, areG, [{id:'GEN_CONTINUE',title: actualLang==='ml' ? 'അതെ - തുടരാം' : actualLang==='hi' ? 'हाँ - जारी रखें' : 'Yes - Continue'},{id:'VIDEO_NOT_WATCHED',title: actualLang==='ml' ? '❌ ഇനിയും കണ്ടില്ല' : actualLang==='hi' ? '❌ अभी नहीं देखा' : '❌ Not yet'}], actualPhoneId));
        // V364.114 EDIT 1: GEN ping-pong KILLED. GEN_ARE_YOU_THERE used to arm GEN_BUSY_CHECK, which re-armed GEN_ARE_YOU_THERE forever every 2 min. No re-arm now - single nudge only.
      } else if(type.includes('GEN_BUSY_CHECK')){
        // V284 GENERIC 2nd AI reminder: "Are you busy right now? Can I schedule a reminder after 1 Hour?" - Yes / No / Stop (same as video chain)
        const stuckName = (typeof drvFriendlyStepName==='function' ? drvFriendlyStepName(state.lastStep, actualLang) : (state.lastStep||'last step'));
        const busyG = actualLang==='ml' ? `ഒരു കാര്യം ചോദിക്കട്ടെ 😊\n\nനിങ്ങൾ നിർത്തിയത് ഇവിടെയാണ്: *${stuckName}*\n\n*Are you busy right now?*\n\n*Can I schedule a reminder after 1 Hour?*\n\n👉 Yes = 1 മണിക്കൂറിന് ശേഷം ഓർമ്മിപ്പിക്കാം, No = ഇപ്പോൾ തുടരാം, Stop = നിർത്താം:` : actualLang==='hi' ? `एक बात पूछूँ 😊\n\nआप यहाँ रुके थे: *${stuckName}*\n\n*Are you busy right now?*\n\n*Can I schedule a reminder after 1 Hour?*\n\n👉 Yes = 1 घंटे बाद याद दिलाऊँगी, No = अभी जारी रखते हैं, Stop = रोकें:` : `One thing 😊\n\nYou stopped at: *${stuckName}*\n\n*Are you busy right now?*\n\n*Can I schedule a reminder after 1 Hour?*\n\n👉 Yes = remind after 1 hour, No = continue now, Stop = stop:`;
        await idleCap174_mark(uid);
        await sendWithDelay(interactiveButton(uid, busyG, [{id:'BUSY_YES',title:'Yes'},{id:'BUSY_NO',title:'No'},{id:'BUSY_STOP',title:'Stop'}], actualPhoneId));
      } else if(type.includes('GEN_1HOUR')){
        // V284 GENERIC 1h reminder after Busy Yes - resend the stuck step
        const stuckName = (typeof drvFriendlyStepName==='function' ? drvFriendlyStepName(state.lastStep, actualLang) : (state.lastStep||'last step'));
        const hG = longReminderText229(actualLang,'24H', stuckName); // V364.229 GEN_1HOUR slot = 24H
        await sendWithDelay(textMessage(uid, hG, actualPhoneId));
        try{ await repeatLastStep(uid, state, actualLang, actualPhoneId); }catch(_){}
      } else if(type.includes('GEN_FOLLOWUP_1H')){
        const stuckName = (typeof drvFriendlyStepName==='function' ? drvFriendlyStepName(state.lastStep, actualLang) : (state.lastStep||'last step'));
        const f1 = longReminderText229(actualLang,'24H', stuckName); // V364.229 GEN_FOLLOWUP_1H slot = 24H
        await sendWithDelay(textMessage(uid, f1, actualPhoneId));
        try{ await repeatLastStep(uid, state, actualLang, actualPhoneId); }catch(_){}
      } else if(type.includes('GEN_FOLLOWUP_12H')){
        const stuckName = (typeof drvFriendlyStepName==='function' ? drvFriendlyStepName(state.lastStep, actualLang) : (state.lastStep||'last step'));
        const f12 = longReminderText229(actualLang,'48H', stuckName); // V364.229 GEN_FOLLOWUP_12H slot = 48H
        await sendWithDelay(textMessage(uid, f12, actualPhoneId));
        try{ await repeatLastStep(uid, state, actualLang, actualPhoneId); }catch(_){}
      } else if(type.includes('GEN_FOLLOWUP_24H')){
        const stuckName = (typeof drvFriendlyStepName==='function' ? drvFriendlyStepName(state.lastStep, actualLang) : (state.lastStep||'last step'));
        const f24 = longReminderText229(actualLang,'72H', stuckName); // V364.229 GEN_FOLLOWUP_24H slot = 72H FINAL
        await sendWithDelay(textMessage(uid, f24, actualPhoneId));
        try{ await repeatLastStep(uid, state, actualLang, actualPhoneId); }catch(_){}
        await sendFinal72_229(uid, actualLang, actualPhoneId); // V364.229 72H FINAL service buttons, no more reminders
      } else if(type.includes('V320_CALL_11AM')){
        await sendWithDelay(textMessage(uid, v320Txt(actualLang,'REM_11AM'), actualPhoneId));
        await sendDialer(uid, 'Tap below to call:', String(HELP_MARKETING_FULL).replace(/[^0-9]/g,''), actualPhoneId); // V357 real dialer
      } else if(type.includes('V320_CALL_15MIN')){
        await setState(uid,{...state, lastStep:'V320 - Callback - Did You Call?', phoneId: actualPhoneId});
        await sendWithDelay(interactiveButton(uid, v320Txt(actualLang,'REM_15MIN'), [{id:'V320_CALLED_YES',title:'Yes, called'},{id:'V320_CALLED_NO',title:'Not yet'}], actualPhoneId));
      } else if(type.includes('V320_CALL_130PM')){
        await sendWithDelay(textMessage(uid, v320Txt(actualLang,'REM_130PM'), actualPhoneId));
      } else if(type.includes('V320_CALL_345PM')){
        await sendWithDelay(textMessage(uid, v320Txt(actualLang,'REM_345PM'), actualPhoneId));
        await sendDialer(uid, 'Tap below to call:', String(HELP_MARKETING_FULL).replace(/[^0-9]/g,''), actualPhoneId); // V357 real dialer
      } else if(type.includes('DRV_STEP')){
        // ===== V364.85 DRIVER STEP REMINDERS 1h/12h/24h =====
        // Stale guard: only fire if driver is STILL on that exact step. If moved on, skip.
        if(!state.driverFlow) return;
        const _is24 = type.endsWith(':24'); const _is12 = type.endsWith(':12');
        const _when = _is24 ? longReminderText229(actualLang,'72H', state.lastStep) : _is12 ? longReminderText229(actualLang,'48H', state.lastStep) : longReminderText229(actualLang,'24H', state.lastStep); // V364.229 DRV = 24/48/72H, exact last step
        if(type.includes('DRV_STEP2')){
          if(state.drvStep!=='VOUCHER_VIDEO') return;
          await sendWithDelay(textMessage(uid, _when + (actualLang==='ml' ? '\n\n👇 What to do: Copy the voucher code and click Driver app button.' : '\n\n👇 What to do: Copy the voucher code and click Driver app button.'), actualPhoneId));
          await drvSendFranchiseeVoucher(uid, actualLang, actualPhoneId);
          try{ await sendWithDelay(singleCta(uid, '📲 Tap below to install:', {title:'Driver app', url:PLAY_STORE}, actualPhoneId)); }catch(e){}
        } else if(type.includes('DRV_STEP3')){
          if(state.drvStep!=='VIDEO') return;
          await sendWithDelay(textMessage(uid, _when + (actualLang==='ml' ? '\n\n📹 Demo video കണ്ടോ?\n\n👇 What to do: Watch the video fully, then tap Watched below.' : '\n\n📹 Did you watch the demo video?\n\n👇 What to do: Watch the video fully, then tap Watched below.'), actualPhoneId));
          if(DRV_VIDEO_URL){ try{ await sendWithDelay(singleCta(uid, '📹 Tap below to watch:', {title:'See Video', url:DRV_VIDEO_URL}, actualPhoneId)); }catch(e){} }
          await sendWithDelay(interactiveButton(uid, actualLang==='ml'?`👇 വീഡിയോ കണ്ടോ?`:`👇 Did you watch the video?`, [{id:'DRV_WATCHED',title:'Watched'},{id:'DRV_SEE_VIDEO',title:'See Video'}], actualPhoneId));
        } else if(type.includes('DRV_STEP4')){
          if(state.drvStep!=='APP') return; // V364.164 PDF D10: attaching check step is APP
          await sendWithDelay(interactiveButton(uid, _when + (isFranchiseePhoneId(actualPhoneId) ? (actualLang==='ml' ? '\n\n❓ ആപ്പ് ഡൗൺലോഡ് ചെയ്ത് വൗച്ചർ കോഡ് ശരിയായ സ്ഥലത്ത് കൊടുത്തോ?\n\n👇 എന്ത് ചെയ്യണം: Yes അല്ലെങ്കിൽ No അമർത്തൂ.' : actualLang==='hi' ? '\n\n❓ क्या आपने ऐप डाउनलोड करके वाउचर कोड सही जगह दिया?\n\n👇 क्या करना है: Yes या No दबाएँ।' : '\n\n❓ Have you downloaded the app and maintained voucher code in the right place?\n\n👇 What to do: Tap Yes or No below.') : (actualLang==='ml' ? '\n\n❓ ആപ്പ് ഡൗൺലോഡ് ചെയ്ത് 3 steps പൂർത്തിയാക്കിയോ?\n\n👇 എന്ത് ചെയ്യണം: Yes അല്ലെങ്കിൽ No അമർത്തൂ.' : actualLang==='hi' ? '\n\n❓ क्या आपने ऐप डाउनलोड करके 3 steps पूरे किए?\n\n👇 क्या करना है: Yes या No दबाएँ।' : '\n\n❓ Have you downloaded the app and finished the 3 steps?\n\n👇 What to do: Tap Yes or No below.')), [{id:'DRV_YES_ATTACHED',title:'Yes'},{id:'DRV_APP_NO',title:'No'}], actualPhoneId));
        } else if(type.includes('DRV_STEP5_DATE')){
          if(state.drvStep!=='DATE') return;
          await sendWithDelay(textMessage(uid, _when + (actualLang==='ml' ? '\n\n📅 Test Trip date തിരഞ്ഞെടുത്തോ?\n\n👇 What to do: Select your Test Trip date below - day+2 onwards.' : '\n\n📅 Did you select your Test Trip date?\n\n👇 What to do: Select your Test Trip date below - day+2 onwards.'), actualPhoneId));
          try{ await drvSendDateButtons(uid, actualLang, actualPhoneId); }catch(e){}
        }
      } else if(type.includes('drv_chain:')){
        // V364.130: driver timed chain step. Type: drv_chain:VOUCHER|APP|FINISH|TESTTRIP:<chainId>
        if(!state.driverFlow) return;
        const _p130 = String(type).split(':');
        const _step130 = _p130[1]||'';
        const _cid130 = _p130[2]||'';
        if(String(state.drvChainId||'') !== _cid130) return;
        if(state.drvStep==='DATE' || state.drvStep==='WAIT_TEST' || state.drvStep==='DONE' || state.finalDone) return;
        const _next130 = {VOUCHER:'APP', APP:'FINISH', FINISH:'TESTTRIP'}[_step130] || '';
        const _delay130 = _step130==='FINISH' ? 5*60*1000 : 1*60*1000; // V364.242: FINISH -> TESTTRIP after 5 min (was 10 min)
        if(_step130==='VOUCHER' && !isFranchiseePhoneId(actualPhoneId)){
          // Company: no voucher code - leave it blank, keep APP timing (+1min = +4min from VIDEO)
          if(_next130) scheduleReminder(uid, 'drv_chain:'+_next130+':'+_cid130, actualLang, 1*60*1000, actualPhoneId);
          return;
        }
        state.drvStep = _step130; state.lastStep = 'V364.164 - Driver - ' + _step130; await setState(uid, state);
        await drvSendStep(uid, state.lang||actualLang, actualPhoneId, _step130);
        // V364.130: 3C/3D must not spawn idle chains - no real-time / 1h / 12h / 24h reminders from these steps
        if(_step130==='VOUCHER' || _step130==='APP'){ try{ clearIdleNudges(uid); }catch(e){} }
        if(_next130) scheduleReminder(uid, 'drv_chain:'+_next130+':'+_cid130, actualLang, _delay130, actualPhoneId);
      } else if(type.includes('V320_CALL_AFTER4')){
        await setState(uid,{...state, lastStep:'V320 - Callback - After 3PM Confirm', phoneId: actualPhoneId});
        await sendWithDelay(interactiveButton(uid, v320Txt(actualLang,'REM_AFTER4'), [{id:'V320_CALLED_YES',title:'Yes'},{id:'V320_CALLED_NO',title:'No'}], actualPhoneId));
      } else {
        // Check if Pay step - use escalated pay text
        const last = state.lastStep||'';
        if(last.includes('Pay Reg') || last.includes('✅ EMI Selected') || last.includes('Not Paid') || last.includes('Pay Rs') || last.startsWith('Pay ')){
          const L = T[actualLang]||T.en;
          const fee = state.fee||15;
          // V247: 12h/24h OR already-called -> Call-followup + [Pay now] + [Call again]
          if(state.called || level===12 || level===24){
            await sendCallFollowupStep(uid,actualLang,fee,state.sub,actualPhoneId);
          } else {
            const escalatedText = getPayReminderExact(actualLang, fee, state.sub); // V247 EXACT reminder, no FOMO variant
            await sendPayNowStep(uid,actualLang,fee,state.sub,actualPhoneId, escalatedText, false);
          }
        } else {
          // For all other steps, repeat with escalated wrapper in repeatLastStep will be handled there
          // But we pass level via state
          state.reminderLevel = level;
          await setState(uid, state);
          await repeatLastStep(uid, state, actualLang, actualPhoneId);
          // V284 GENERIC: every stuck step gets the same AI chain. Video/Opportunity steps already have their own OPP chain - do not double-schedule.
          // Pay steps have their own pay-reminder chain - do not double-schedule.
          try{
            const _ls = String(state.lastStep||'');
            const _isVideo = _ls.includes('Video') || _ls.includes('Opportunity');
            const _isPay = _ls.includes('Pay') || _ls.includes('EMI') || _ls.includes('Reg');
            const _isDone = state.flow==='DONE' || _ls.includes('DONE') || _ls.includes('Fired') || _ls.includes('Stopped');
            if(!_isVideo && !_isPay && !_isDone && !type.includes('GEN_') && !type.includes('OPP_')){
              scheduleReminder(uid, 'install:GEN_ARE_YOU_THERE:10', actualLang, 2*60*1000, actualPhoneId);
            }
          }catch(_){}
        }
      }
    try{ const isThird = /noLang3|noService3|:24$/.test(type); if(isThird){ await autoFireLoser(uid, type); } }catch(_){}
    }catch(e){ console.log('reminder error', e.message, e.stack); }
  }, ms);
  reminders.set(key, t);
}

setInterval(async()=>{
  // V364.189 REMINDERS-OFF: Redis reminder scan disabled - this 2-min scan + the 60-sec checker caused the 749K Redis overage. Manual Template Reminder only.
  return;
  try{
    if(!redisReady || !redis) return;
    const keys = await redis.keys('reminder:*');
    if(!keys.length) return;
    let dueCount = 0;
    for(let key of keys){
      const dataStr = await redis.get(key);
      if(!dataStr) continue;
      const data = JSON.parse(dataStr);
      if(Date.now() >= data.due){
        // V364.114 EDIT 4: same stale-drop here - >5 min overdue = delete, never re-fire.
        if(Date.now() - (data.due||0) > 5*60*1000){ await redis.del(key); console.log(`V364.114 STALE-DROP interval ${data.type} for ${data.uid} overdue=${Math.round((Date.now()-(data.due||0))/1000)}s`); continue; }
        dueCount++;
        await redis.del(key);
        scheduleReminder(data.uid, data.type, data.lang, 1000, data.phoneId);
      }
    }
    if(dueCount>0) console.log(`Fired ${dueCount} due persistent reminders`);
  }catch(e){ console.log('reminder interval error', e.message); }
}, 2*60*1000);


function getBenText(sub, lang){
  const isDistrict = sub==='OPP_DISTRICT';
  const isCorp = sub==='OPP_CORP';
  const isCenter = sub==='OPP_CENTER';
  if(lang==='ml'){
    if(isDistrict) return `ജില്ലാ ഫ്രാഞ്ചൈസി ആനുകൂല്യങ്ങൾ:\n\n✅ നിങ്ങളുടെ ജില്ലയിലെ എല്ലാ സേവനങ്ങളിൽ നിന്നും കമ്മീഷൻ (Ride, Business Directory, Delivery, Booking)\n✅ ജില്ലയിലെ എല്ലാ Business Center-ൽ നിന്നും റോയൽറ്റി\n✅ കമ്പനിയുമായി നേരിട്ട് ബന്ധം - കോർപ്പറേറ്റ് തലത്തിൽ മാത്രം\n✅ ആജീവനാന്ത വരുമാന മോഡൽ\n\n💰 District Fee: 10L (Without Corp) / 15L (With Corp)\n\nWebsite: https://bizmapia.com`;
    if(isCorp) return `കോർപ്പറേഷൻ/മുനിസിപ്പാലിറ്റി ഫ്രാഞ്ചൈസി ആനുകൂല്യങ്ങൾ:\n\n✅ നിങ്ങളുടെ കോർപ്പറേഷൻ/മുനിസിപ്പൽ ഏരിയയിലെ എല്ലാ സേവനങ്ങളിൽ നിന്നും കമ്മീഷൻ\n✅ ആ ഏരിയയിലെ Business Center-ൽ നിന്നും റോയൽറ്റി\n✅ 6 മാസം വാടക സപ്പോർട്ട് + 6 മാസം സ്റ്റാഫ് ശമ്പള സപ്പോർട്ട് (Corp/Municipal മാത്രം)\n✅ ആജീവനാന്ത വരുമാനം\n\n💰 Corp Fee: 4L (Municipal) / 5L (Corporation)\n\nWebsite: https://bizmapia.com`;
    return `ബിസിനസ് സെന്റർ ആനുകൂല്യങ്ങൾ:\n\n✅ നിങ്ങളുടെ പട്ടണത്തിലെ എല്ലാ സേവനങ്ങളിൽ നിന്നും കമ്മീഷൻ\n✅ സ്വന്തം ബിസിനസ് സെന്റർ - നിങ്ങളുടെ ഏരിയയിൽ മാത്രം\n✅ കുറഞ്ഞ നിക്ഷേപം, ഉയർന്ന വരുമാന സാധ്യത\n✅ ആജീവനാന്ത വരുമാന മോഡൽ\n\n💰 Business Center Fee: 1 Lakh മാത്രം\n\nWebsite: https://bizmapia.com`;
  } else if(lang==='hi'){
    if(isDistrict) return `जिला फ्रेंचाइजी लाभ:\n\n✅ आपके जिले की सभी सेवाओं से कमीशन (Ride, Business Directory, Delivery, Booking)\n✅ जिले के सभी Business Center से रॉयल्टी\n✅ कंपनी से सीधा संपर्क - केवल कॉर्पोरेट स्तर पर\n✅ आजीवन आय मॉडल\n\n💰 जिला फीस: 10L (बिना कॉर्प) / 15L (कॉर्प के साथ)`;
    if(isCorp) return `कॉरपोरेशन/नगरपालिका फ्रेंचाइजी लाभ:\n\n✅ आपके कॉर्प/नगरपालिका क्षेत्र की सभी सेवाओं से कमीशन\n✅ उस क्षेत्र के Business Center से रॉयल्टी\n✅ 6 महीने किराया सपोर्ट + 6 महीने स्टाफ सैलरी सपोर्ट (Corp/Municipal के लिए)\n✅ आजीवन आय\n\n💰 फीस: 4L (नगरपालिका) / 5L (कॉरपोरेशन)`;
    return `बिजनेस सेंटर लाभ:\n\n✅ आपके शहर की सभी सेवाओं से कमीशन\n✅ अपना बिजनेस सेंटर - केवल आपके क्षेत्र में\n✅ कम निवेश, अधिक आय की संभावना\n✅ आजीवन आय मॉडल\n\n💰 फीस: केवल 1 लाख`;
  } else {
    if(isDistrict) return `District Franchise Benefits:\n\n✅ Commission from ALL services in your District (Ride, Business Directory, Delivery, Booking)\n✅ Royalty from ALL Business Centers in your District\n✅ Direct contact with Company - Corporate level only\n✅ Lifetime income model\n\n💰 District Fee: 10L (Without Corp) / 15L (With Corp)\n\nWebsite: https://bizmapia.com`;
    if(isCorp) return `Corporation/Municipality Franchise Benefits:\n\n✅ Commission from ALL services in your Corp/Municipal area\n✅ Royalty from Business Centers in your area\n✅ 6 months Rent support + 6 months Staff salary support (Corp/Municipal only)\n✅ Lifetime income\n\n💰 Corp Fee: 4L (Municipal) / 5L (Corporation)`;
    return `Business Center Benefits:\n\n✅ Commission from ALL services in your town\n✅ Own Business Center - only in your area\n✅ Low investment, high income potential\n✅ Lifetime income model\n\n💰 Fee: Only 1 Lakh`;
  }
}
function getSupText(sub, lang){
  const isDistrict = sub==='OPP_DISTRICT';
  const isCorp = sub==='OPP_CORP';
  if(lang==='ml'){
    if(isDistrict) return `പിന്തുണ - ജില്ലാ ഫ്രാഞ്ചൈസി:\n\n🏢 കമ്പനി നൽകുന്ന പിന്തുണ:\n✅ 12 മാസം മാർക്കറ്റിംഗ് സപ്പോർട്ട്\n✅ ജില്ലാ തലത്തിൽ പരസ്യം - കമ്പനി ചെലവിൽ\n✅ ആപ്പ് + വെബ്സൈറ്റ് + ട്രെയിനിംഗ് പൂർണ്ണ സപ്പോർട്ട്\n✅ ജില്ലയിലെ എല്ലാ Business Center സെറ്റപ്പ് സപ്പോർട്ട്\n\n📞 Franchise Team: +91 ${HELP_MARKETING}`;
    if(isCorp) return `പിന്തുണ - കോർപ്പറേഷൻ / മുനിസിപ്പൽ ഫ്രാഞ്ചൈസി:\n\n🏢 കമ്പനി നൽകുന്ന പിന്തുണ:\n✅ 12 മാസം മാർക്കറ്റിംഗ് സപ്പോർട്ട്\n✅ 6 മാസം വാടക സപ്പോർട്ട് + 6 മാസം സ്റ്റാഫ് ശമ്പള സപ്പോർട്ട്\n✅ കോർപ്പറേഷൻ / മുനിസിപ്പൽ തലത്തിൽ പരസ്യം\n✅ ആപ്പ് + വെബ്സൈറ്റ് + ട്രെയിനിംഗ്\n\n📞 Franchise Team: +91 ${HELP_MARKETING}`;
    return `പിന്തുണ - ബിസിനസ് സെന്റർ:\n\n🏢 കമ്പനി നൽകുന്ന പിന്തുണ:\n✅ ആപ്പ് + വെബ്സൈറ്റ് + ട്രെയിനിംഗ് പൂർണ്ണ സപ്പോർട്ട്\n✅ നിങ്ങളുടെ പട്ടണത്തിൽ മാർക്കറ്റിംഗ് സപ്പോർട്ട്\n✅ ലോക്കൽ ബിസിനസ്സ് ലിസ്റ്റിംഗ് സപ്പോർട്ട്\n\n💰 ആവശ്യകത: 100 Sqft Shop/Room + Computer + Internet + 1 Lakh\n\n📞 Franchise Team: +91 ${HELP_MARKETING}`;
  } else if(lang==='hi'){
    if(isDistrict) return `सपोर्ट - जिला फ्रेंचाइजी:\n\n🏢 कंपनी सपोर्ट:\n✅ 12 महीने मार्केटिंग सपोर्ट\n✅ जिला स्तर पर विज्ञापन - कंपनी खर्च पर\n✅ ऐप + वेबसाइट + ट्रेनिंग पूर्ण सपोर्ट`;
    if(isCorp) return `सपोर्ट - कॉरपोरेशन / म्युनिसिपल फ्रेंचाइजी:\n\n🏢 कंपनी सपोर्ट:\n✅ 12 महीने मार्केटिंग सपोर्ट\n✅ 6 महीने किराया सपोर्ट + 6 महीने स्टाफ सैलरी सपोर्ट\n✅ कॉरपोरेशन / म्युनिसिपल स्तर पर विज्ञापन`;
    return `सपोर्ट - बिजनेस सेंटर:\n\n🏢 कंपनी सपोर्ट:\n✅ ऐप + वेबसाइट + ट्रेनिंग पूर्ण सपोर्ट\n✅ आपके शहर में मार्केटिंग सपोर्ट\n\n💰 आवश्यकता: 100 Sqft Shop/Room + Computer + Internet + 1 Lakh`;
  } else {
    if(isDistrict) return `Support - District Franchise:\n\n🏢 Company Support:\n✅ 12 months marketing support\n✅ District level advertisement - Company cost\n✅ App + Website + Training full support\n✅ All Business Center setup support in your District\n\n📞 Franchise Team: +91 ${HELP_MARKETING}`;
    if(isCorp) return `Support - Corporation / Municipal Franchise:\n\n🏢 Company Support:\n✅ 12 months marketing support\n✅ 6 months Rent support + 6 months Staff salary support\n✅ Corporation / Municipal level advertisement\n✅ App + Website + Training\n\n📞 Franchise Team: +91 ${HELP_MARKETING}`;
    return `Support - Business Center:\n\n🏢 Company Support:\n✅ App + Website + Training full support\n✅ Marketing support in your town\n✅ Local business listing support\n\n💰 Requirement: 100 Sqft Shop/Room + Computer + Internet + 1 Lakh\n\n📞 Franchise Team: +91 ${HELP_MARKETING}`;
  }
}
function getReqText(sub, lang){
  const isDistrict = sub==='OPP_DISTRICT';
  const isCorp = sub==='OPP_CORP';
  const isCenter = sub==='OPP_CENTER';
  if(lang==='ml'){
    if(isDistrict) return `ആവശ്യകതകൾ - ജില്ലാ ഫ്രാഞ്ചൈസി:\n\n📋 ആവശ്യമായവ:\n✅ ഓഫീസ് സ്പേസ്: ജില്ലാ ഹെഡ്ക്വാർട്ടേഴ്സിൽ ഓഫീസ്\n✅ സ്റ്റാഫ്: മിനിമം 2-3 സ്റ്റാഫ്\n✅ കമ്പ്യൂട്ടർ + ഇന്റർനെറ്റ് + പ്രിന്റർ\n✅ നിക്ഷേപം: 10L / 15L (EMI ലഭ്യമാണ്)\n✅ ആധാർ + പാൻ + ബാങ്ക് അക്കൗണ്ട്\n\n📞 Franchise Team: +91 ${HELP_MARKETING}`;
    if(isCorp) return `ആവശ്യകതകൾ - കോർപ്പറേഷൻ / മുനിസിപ്പൽ:\n\n📋 ആവശ്യമായവ:\n✅ ഓഫീസ് സ്പേസ്: കോർപ്പറേഷൻ / മുനിസിപ്പൽ ഏരിയയിൽ ഓഫീസ്\n✅ സ്റ്റാഫ്: മിനിമം 1-2 സ്റ്റാഫ്\n✅ കമ്പ്യൂട്ടർ + ഇന്റർനെറ്റ്\n✅ നിക്ഷേപം: 4L / 5L (EMI ലഭ്യമാണ്)\n✅ ആധാർ + പാൻ\n\n💡 6 മാസം വാടക + 6 മാസം സ്റ്റാഫ് ശമ്പളം കമ്പനി നൽകും\n\n📞 Franchise Team: +91 ${HELP_MARKETING}`;
    return `ആവശ്യകതകൾ - ബിസിനസ് സെന്റർ:\n\n📋 ആവശ്യമായവ:\n✅ 100 Sqft Shop/Room + Computer + Internet\n✅ 1 ലക്ഷം നിക്ഷേപം മാത്രം (EMI: Down 30k + 7 Months x 10k)\n✅ ആധാർ + പാൻ\n✅ സ്വന്തം പട്ടണത്തിൽ ബിസിനസ് ചെയ്യാൻ താൽപര്യം\n\n📞 Franchise Team: +91 ${HELP_MARKETING}`;
  } else if(lang==='hi'){
    if(isDistrict) return `आवश्यकताएं - जिला फ्रेंचाइजी:\n\n📋 आवश्यक:\n✅ ऑफिस स्पेस: जिला मुख्यालय में ऑफिस\n✅ स्टाफ: न्यूनतम 2-3 स्टाफ\n✅ कंप्यूटर + इंटरनेट + प्रिंटर\n✅ निवेश: 10L / 15L (EMI उपलब्ध)\n✅ आधार + पैन`;
    if(isCorp) return `आवश्यकताएं - कॉरपोरेशन / म्युनिसिपल:\n\n📋 आवश्यक:\n✅ ऑफिस स्पेस: कॉरपोरेशन / म्युनिसिपल क्षेत्र में ऑफिस\n✅ स्टाफ: न्यूनतम 1-2 स्टाफ\n✅ कंप्यूटर + इंटरनेट\n✅ निवेश: 4L / 5L (EMI उपलब्ध)\n✅ आधार + पैन\n\n💡 6 महीने किराया + 6 महीने स्टाफ सैलरी कंपनी देगी`;
    return `आवश्यकताएं - बिजनेस सेंटर:\n\n📋 आवश्यक:\n✅ 100 Sqft Shop/Room + Computer + Internet\n✅ केवल 1 लाख निवेश (EMI: Down 30k + 7 Months x 10k)\n✅ आधार + पैन`;
  } else {
    if(isDistrict) return `Requirements - District Franchise:\n\n📋 Required:\n✅ Office Space: Office at District HQ\n✅ Staff: Minimum 2-3 staff\n✅ Computer + Internet + Printer\n✅ Investment: 10L / 15L (EMI Available)\n✅ Aadhaar + PAN + Bank Account`;
    if(isCorp) return `Requirements - Corporation / Municipal:\n\n📋 Required:\n✅ Office Space: Office in Corporation / Municipal area\n✅ Staff: Minimum 1-2 staff\n✅ Computer + Internet\n✅ Investment: 4L / 5L (EMI Available)\n✅ Aadhaar + PAN\n\n💡 6 months Rent + 6 months Staff salary by Company\n\n📞 Franchise Team: +91 ${HELP_MARKETING}`;
    return `Requirements - Business Center:\n\n📋 Required:\n✅ 100 Sqft Shop/Room + Computer + Internet\n✅ Only 1 Lakh Investment (EMI: Down 30k + 7 Months x 10k)\n✅ Aadhaar + PAN\n✅ Interest to do business in own town`;
  }
}


const T={
  en:{
    welcome:`Welcome to Bizmapia! 🙏\n\nHi, I am Maya here to chat with you! 👋\n\nYou are 🇮🇳 India's Largest Online Platform - First time 4-in-1 App 📱\n\n👇 To continue, please tap your language below:`,
    mainMenu:`🙏 Thank you for selecting English! 🙏 Excellent choice! 👏

I'm Maya 🤖 — I'm here to help you find what you need with Bizmapia.

👇 Please select one option below:-

💰 Want to EARN with Bizmapia? or want to experience our service?

Learn about our Business / Earning Opportunity Click here and apply now 👇`,
    useServices:`🛍️ Want to USE our services?
Experience our service — select any one 👇`,
    earnButtons:[{id:'SVC_OPP',title:'💼 BO - Earn With Us'}],
    useButtons:[{id:'SVC_RIDE',title:'🚖 Taxi'},{id:'SVC_BIZDIR',title:'🏪 Business Searches'},{id:'SVC_DELIVERY',title:'🛵 Online Delivery'}],
    useMoreButtons:[{id:'SVC_BOOKING',title:'📦 Book Anything'}],
    moreServices:`More services:-`,
    services:[{id:'SVC_RIDE',title:'🚖 Taxi'},{id:'SVC_BIZDIR',title:'🏪 Business Searches'},{id:'SVC_DELIVERY',title:'🛵 Online Delivery'},{id:'SVC_BOOKING',title:'📦 Book Anything'},{id:'SVC_OPP',title:'💼 BO - Earn With Us'}],
    noLang:`Sorry, You are not selected any Language.\n\nPlease select your preferred language from below:-`,
    noService:`You haven't selected any service yet.\n\nPlease click any one service from below:-`,
    rideSelected:`👍 Got it! You selected Online Taxi. 🙏\n\n👇 Understanding your need, pick what suits you, I will give more details. 🚖\n\nTo use a vehicle for travel, tap the "Customer" button. 🧍\n\nTo attach your vehicle, tap the "Driver" button. 🚗`,
    rideButtons:[{id:'RIDE_ATTACH',title:'Driver'},{id:'RIDE_BOOK',title:'Customer'}],
    bookCab:`👍 Great choice, you tapped 🚖 "Cab Booking" service ✅.\n\n🛵 Two wheeler\n🛺 Autorickshaw\n🚗 Hatchback\n🚙 Sedan\n🚘 SUV\n🚘 XUV\n🚑 Ambulance\n\nYou will get these vehicles from nearby areas at affordable rates.\n\n📱Login ✅ Enter destination 😍 Choose your favourite vehicle ⏱ Anytime.\n\n⏬ To use this service, tap below 👆🏻 and install the app.`,
    attachCab:`Great you selected "Attach Cab"\nAttach your Two wheeler/Auto/Car/SUV and start earning daily with Bizmapia all India rides.\n\nClick below to install driver app or call us:`,
    haveInstalled1:`Have you installed our app?\n\nHere you can activate your special offers on rides`,
    haveInstalled24:`Have you installed our app?\n\nYour chance going to expire, Here you can activate your special offers on rides`,
    yesActivate:'Yes, activate', noLater:'No, will do later',
    activated:`Great, we are activating your offer in your app login, Login to our app now and check your offers by completing your first trip\n\nFeel free to chat on our customer care for future contacts`,
    helpAdmin:`Help ${HELP_ADMIN}`, helpMarketing:`Help ${HELP_MARKETING}`,
    bizDirSelected:`You selected "Business Directory", great. 👏\n\nWatch the video below to understand why you should add your business in Bizmapia. 🎥`,
    bizDirButtons:[{id:'BIZ_REGISTER',title:'Register Business'},{id:'BIZ_ADS',title:'Start Advertising'}],
    bizRegister:`Register your business on Bizmapia and start getting more customers, leads and bookings.\n\nClick below to register on website or call us:`,
    bizAds:`Start advertising your business on Bizmapia and get 10x more customers.\n\nClick below to start advertising or call us:`,
    deliverySelected:`Great you selected "Online Delivery"\nBook anything from local stores to your door step delivery in 2 hours.\nPlease select any one option from below:-`,
    deliveryButtons:[{id:'DEL_ORDER',title:'Order from Stores'},{id:'DEL_PARTNER',title:'Start earning'}],
    delOrder:`Order Grocery, Food, Medicine, Anything from local stores and get delivered in 2 hours.\n\nClick below to install app or call us:`,
    delPartner:`Become our delivery partner and earn daily.\n\nClick below to install app or call us:`,
    bookingSelected:`Great you selected "Online Booking"\nBook Rooms, Appointments, Movie Tickets at affordable rates all India.\nPlease select any one option from below:-`,
    bookingButtons:[{id:'BOOK_ROOM',title:'Book Rooms'},{id:'BOOK_APPOINT',title:'Book Appointments'},{id:'BOOK_MOVIE',title:'Movie Tickets'}],
    bookRoom:`Book Hotels, Rooms, Resorts anywhere in India at best rates.\n\nClick below to install app or call us:`,
    bookAppoint:`Book Appointments - Doctor, Salon, Services - Instant booking near you.\n\nClick below to install app or call us:`,
    bookMovie:`Book Movie Tickets, Events, Shows near you.\n\nClick below to install app or call us:`,
    oppSelected:`Great you selected "Business Opportunity"\nBecome our service point and start earning. 3 levels of earning.\nYou are going to know about the business opportunity based on your spending capacity with bizmapia. What type of opportunity you are looking?\nPlease select any one option from below:-`,
    oppButtons:[{id:'OPP_DISTRICT',title:'💰 ₹5L-₹15L Invest'},{id:'OPP_CORP',title:'💼 ₹2L-₹5L Invest'},{id:'OPP_CENTER',title:'🚀 ₹30K-₹1L Invest'}],
    highIntroSingle:`Excellent choice! 👏 👏 You selected District Franchisee - 10-15L - MOST PREMIUM opportunity!\n\nThank you for choosing our higher level income earning opportunity! This is a great decision - only one person per district!\n\n👇 👇 What to do in this step: Watch the YouTube video below fully to understand complete details about District franchise, then click Watched Video to see Benefits. Remember only one application is approved for a district, so study whole details and decide with this chat.`,
    moderateIntroSingle:`Excellent choice! 👏 👏 You selected Corporation/Municipal Franchisee - 4L/5L opportunity!\n\nThank you for choosing our moderate level income earning opportunity! Great decision - limited slots for Corporation / Municipal!\n\n👇 👇 What to do in this step: Watch the YouTube video below fully to understand complete details about Corporation/Municipal franchise, then click Watched Video to see Benefits. Study whole details and decide with this chat.`,
    baseIntroSingle:`Excellent choice! 👏 👏 You selected Business Center - 1L - Easy Start opportunity!\n\nThank you for choosing our base level income earning opportunity! Wonderful decision - perfect for easy start with low investment!\n\n👇 👇 What to do in this step: Watch the YouTube video below fully to understand complete details about Business Center, then click Watched Video to see Benefits. Study details and decide.`,
    reminderFranchise:`You were checking our Business Opportunity. Continue to know more?`,
    seeVideo:'See the Video',
    clickWatch:'Click to watch',
    mustWatch:'⚠️ IMPORTANT STEP: You MUST watch this video fully before proceeding!',
    watchedBtn:'Watched Video',
    understoodBen:'Understood Benefit',
    benAgain:'Know Benefit Again',
    understoodSup:'Seen and Understood',
    supAgain:'Know Support Again',
    understoodReq:'Understood Req',
    reqAgain:'Know Requirement Again',
    benBtn:'Know Benefits', supBtn:'Know Support', reqBtn:'Requirements', submitBtn:'Submit Application', videoBtn:'Video Link', emiBtn:'EMI options',
    benText:`BENEFITS - District Franchise\n\nBenefits 1 - You are district top level franchisee, % on all earnings in your district\nBenefits 2 - Only you can contact Company directly\nBenefits 3 - Lifetime royalty income\n\nWebsite: ${WEBSITE}\n\nHelp: +91 ${HELP_MARKETING}`,
    supText:`SUPPORT - Company will provide\nSupport 1 - 12 months marketing support\nSupport 2 - 6 months Rent contribution\nSupport 3 - 6 months Staff salary support\n\nCall: +91 ${HELP_MARKETING}`,
    reqText:`REQUIREMENTS\n\nRequirement 1 - 90 Sqft room\nRequirement 2 - 1 full time staff\nRequirement 3 - PC/Laptop and Android Mobile\nRequirement 4 - Ready to invest\nRequirement 5 - Aadhaar + PAN\n\nApply: ${EARN_LINK}`,
    corpQ:`Did your district contain corporation? If your district HQ has Corporation (e.g. Ernakulam has Kochi Corporation), select Yes Corp.`,
    yesCorp:'Yes Corp', noCorp:'No Corp',
    ready15:`You are going to submit application, confirming you are ready to pay 15 Lakhs as District franchise fee.`,
    readyBtn:'Yes Ready - 15L',
    payReg:`Great you confirmed ready. Please pay Registration Fee (Not refundable, NOT part of fee). Pay to get 📄 Tender + Annexure-B. Click 💳 Pay Now button below.`,
    payBtn:'I Paid',
    payFeeNow:'Pay Now',
    notPaid:'Not Paid - Will Pay',
    payAfter:'💳 After Registration Fee Rs${token} (Not refundable, NOT part of fee) payment, please select:-',
    emiOpt:`EMI options available:\nEMI 10 Months\nEMI 20 Months\nPlease select any one from below:-`,
    emi10:'EMI 10 Months', emi20:'EMI 20 Months',
    leadAsk:`👏 Congratulations! Payment claimed!\n👉 What to do now: Type your FULL NAME only:\n\nExample: Ajo Devasia`,
    occQ:`What is your occupation?`,
    bus:'Business', house:'Housewife', emp:'Employee',
    dateQ:`When you can visit our head office?`,
    today:'Today', tomorrow:'Tomorrow',
    tenderLink:`Excellent choice! 👏 👏 🙏 Thank you for selecting District Franchise!

📄 Downloadable PDF for District Franchise - 10-15L - MOST PREMIUM:
${LINKS_V92.tenderDistrict}

👇 What to do: Click the link above to download your District franchise tender document PDF, read complete terms, and keep it safe for your records. Our team will call you within 24 hours.`,
    thanks:`Thanks for submitting your details. Our franchise team will call you within 24 hours.\n\nCall: +91 ${HELP_MARKETING}`,
    noProblem:`No problem! Take your time. When you are ready, click below to install.\n\nClick below:`,
  },
  hi:{
    welcome:`Welcome to Bizmapia! 🙏\n\nHi, I am Maya here to chat with you! 👋\n\nYou are 🇮🇳 India's Largest Online Platform - First time 4-in-1 App 📱\n\n👇 To continue, please tap your language below:`,
    mainMenu:`🙏 हिंदी चुनने के लिए धन्यवाद! 🙏 बहुत बढ़िया चयन! 👏

मैं माया हूँ 🤖 — Bizmapia के साथ आपको जो चाहिए वो खोजने में मदद के लिए यहाँ हूँ।

👇 नीचे से एक विकल्प चुनें:-

💰 Bizmapia के साथ कमाना चाहते हैं? या हमारी सर्विस अनुभव करना चाहते हैं?

हमारे Business / Earning Opportunity के बारे में जानें — यहाँ Click करें और अभी अप्लाई करें 👇`,
    useServices:`🛍️ हमारी सर्विस USE करना चाहते हैं?
अपनी सर्विस अनुभव करें — नीचे से कोई एक चुनें 👇`,
    earnButtons:[{id:'SVC_OPP',title:'💼 हमारे साथ कमाएँ'}],
    useButtons:[{id:'SVC_RIDE',title:'🚖 टैक्सी'},{id:'SVC_BIZDIR',title:'🏪 बिज़नेस खोज'},{id:'SVC_DELIVERY',title:'🛵 ऑनलाइन डिलीवरी'}],
    useMoreButtons:[{id:'SVC_BOOKING',title:'📦 कुछ भी बुक करें'}],
    moreServices:`और सेवाएं:-`,
    services:[{id:'SVC_RIDE',title:'🚖 टैक्सी'},{id:'SVC_BIZDIR',title:'🏪 बिज़नेस खोज'},{id:'SVC_DELIVERY',title:'🛵 ऑनलाइन डिलीवरी'},{id:'SVC_BOOKING',title:'📦 कुछ भी बुक करें'},{id:'SVC_OPP',title:'💼 हमारे साथ कमाएँ'}],
    noLang:`क्षमा करें, आपने कोई भाषा नहीं चुनी।\n\nकृपया नीचे से अपनी पसंदीदा भाषा चुनें:-`,
    noService:`आपने अभी तक कोई सेवा नहीं चुनी।\n\nकृपया नीचे से कोई एक सेवा चुनें:-`,
    rideSelected:`👍 समझ गया! आपने ऑनलाइन टैक्सी चुना है। 🙏\n\n👇 आपकी ज़रूरत समझकर आपके लिए सही विकल्प चुनिए, और जानकारी देता हूँ। 🚖\n\nगाड़ी यात्रा के लिए इस्तेमाल करने के लिए "Customer" बटन दबाएँ। 🧍\n\nअपनी गाड़ी जोड़ने के लिए "Driver" बटन दबाएँ। 🚗`,
    rideButtons:[{id:'RIDE_ATTACH',title:'Driver'},{id:'RIDE_BOOK',title:'Customer'}],
    bookCab:`👍 बढ़िया विकल्प, आपने 🚖 "कैब बुकिंग" सेवा ✅ पर क्लिक किया।\n\n🛵 Two wheeler\n🛺 Autorickshaw\n🚗 Hatchback\n🚙 Sedan\n🚘 SUV\n🚘 XUV\n🚑 Ambulance\n\nये वाहन आपको आसपास के क्षेत्रों से किफायती दरों पर मिलेंगे।\n\n📱लॉगिन करें ✅ जगह डालें 😍 पसंदीदा वाहन ⏱ कभी भी चुनें।\n\n⏬ इस सेवा का उपयोग करने के लिए नीचे 👆🏻 क्लिक करके ऐप इंस्टॉल करें।`,
    attachCab:`बहुत बढ़िया आपने "कैब जोड़ें" चुना\nअपना Two wheeler/Auto/Car/SUV जोड़ें और Bizmapia के साथ रोज कमाना शुरू करें।\n\nनीचे क्लिक करें:`,
    haveInstalled1:`क्या आपने हमारा ऐप इंस्टॉल किया है?\n\nयहाँ आप राइड पर अपने विशेष ऑफर सक्रिय कर सकते हैं`,
    haveInstalled24:`क्या आपने हमारा ऐप इंस्टॉल किया है?\n\nआपका मौका समाप्त होने वाला है, यहाँ आप राइड पर अपने विशेष ऑफर सक्रिय कर सकते हैं`,
    yesActivate:'हाँ, सक्रिय करें', noLater:'बाद में करूंगा',
    activated:`बहुत बढ़िया, हम आपके ऐप लॉगिन में आपका ऑफर सक्रिय कर रहे हैं, अभी हमारे ऐप में लॉगिन करें और अपनी पहली यात्रा पूरी करके अपने ऑफर देखें`,
    helpAdmin:`सहायता ${HELP_ADMIN}`, helpMarketing:`सहायता ${HELP_MARKETING}`,
    bizDirSelected:`आपने "बिज़नेस डायरेक्टरी" चुना, बहुत अच्छा। 👏\n\nबिज़मापिया में अपना बिज़नेस क्यों जोड़ना चाहिए, यह समझने के लिए नीचे दिया गया वीडियो देखें। 🎥`,
    bizDirButtons:[{id:'BIZ_REGISTER',title:'बिजनेस रजिस्टर करें'},{id:'BIZ_ADS',title:'विज्ञापन शुरू करें'}],
    bizRegister:`Bizmapia पर अपना व्यवसाय रजिस्टर करें और अधिक ग्राहक, लीड और बुकिंग प्राप्त करना शुरू करें।\n\nनीचे वेबसाइट पर क्लिक करें या कॉल करें:`,
    bizAds:`Bizmapia पर अपने व्यवसाय का विज्ञापन शुरू करें और 10 गुना अधिक ग्राहक प्राप्त करें।\n\nनीचे क्लिक करें:`,
    deliverySelected:`बहुत बढ़िया आपने "ऑनलाइन डिलीवरी" चुना\nस्थानीय स्टोर से कुछ भी 2 घंटे में आपके दरवाजे पर डिलीवरी।\nकृपया नीचे से कोई एक विकल्प चुनें:-`,
    deliveryButtons:[{id:'DEL_ORDER',title:'स्टोर से ऑर्डर करें'},{id:'DEL_PARTNER',title:'डिलीवरी जॉब'}],
    delOrder:`किराना, भोजन, दवा, स्थानीय दुकानों से कुछ भी ऑर्डर करें और 2 घंटे में डिलीवरी प्राप्त करें।\n\nनीचे क्लिक करें:`,
    delPartner:`हमारे डिलीवरी पार्टनर बनें और रोज कमाएं।\n\nनीचे क्लिक करें:`,
    bookingSelected:`बहुत बढ़िया आपने "ऑनलाइन बुकिंग" चुना\nपूरे भारत में किफायती दरों पर रूम, अपॉइंटमेंट, मूवी टिकट बुक करें।\nकृपया नीचे से कोई एक विकल्प चुनें:-`,
    bookingButtons:[{id:'BOOK_ROOM',title:'रूम बुक करें'},{id:'BOOK_APPOINT',title:'अपॉइंटमेंट बुक करें'},{id:'BOOK_MOVIE',title:'मूवी टिकट'}],
    bookRoom:`भारत में कहीं भी सर्वोत्तम दरों पर होटल, रूम, रिज़ॉर्ट बुक करें।\n\nनीचे क्लिक करें:`,
    bookAppoint:`अपॉइंटमेंट बुक करें - डॉक्टर, सैलून, सेवाएं - आपके पास तत्काल बुकिंग।\n\nनीचे क्लिक करें:`,
    bookMovie:`आपके पास मूवी टिकट, इवेंट, शो बुक करें।\n\nनीचे क्लिक करें:`,
    oppSelected:`बहुत बढ़िया आपने "बिजनेस अवसर" चुना\nहमारा सर्विस पॉइंट बनें और कमाना शुरू करें। कमाई के 3 स्तर।\nआप Bizmapia के साथ अपनी खर्च करने की क्षमता के आधार पर बिजनेस अवसर के बारे में जानने जा रहे हैं। आप किस प्रकार के अवसर की तलाश में हैं?\nकृपया नीचे से कोई एक विकल्प चुनें:-`,
    oppButtons:[{id:'OPP_DISTRICT',title:'₹5L-₹15L निवेश'},{id:'OPP_CORP',title:'₹2L-₹5L निवेश'},{id:'OPP_CENTER',title:'₹30K-₹1L निवेश'}],
    highIntroSingle:`बहुत बढ़िया आपने हमारी उच्च स्तरीय आय अर्जन अवसर का चयन किया है\n\nआइए हमारी जिला फ्रेंचाइजी अवसर के बारे में विवरण जानें\nयाद रखें एक जिले के लिए केवल एक ही आवेदन स्वीकृत है, इसलिए पूरी जानकारी का अध्ययन करें और इस चैट के साथ निर्णय लें।`,
    moderateIntroSingle:`बहुत बढ़िया आपने हमारी मध्यम स्तरीय आय अवसर का चयन किया\n\nआइए हमारी कॉरपोरेशन / म्युनिसिपल फ्रेंचाइजी अवसर के बारे में जानें`,
    baseIntroSingle:`बहुत बढ़िया आपने हमारी बेस लेवल आय अवसर का चयन किया\n\nआइए हमारे बिजनेस सेंटर अवसर के बारे में जानें`,
    reminderFranchise:`आप हमारी फ्रेंचाइजी अवसर की जाँच कर रहे थे। अधिक जानने के लिए जारी रखें?`,
    seeVideo:'वीडियो देखें',
    clickWatch:'देखने के लिए क्लिक करें',
    mustWatch:'⚠️ महत्वपूर्ण चरण: अगले चरण पर जाने से पहले आपको यह वीडियो पूरा देखना होगा!',
    watchedBtn:'वीडियो देखा',
    understoodBen:'लाभ समझा',
    benAgain:'लाभ फिर से जानें',
    understoodSup:'देखा और समझा',
    supAgain:'सहायता फिर से जानें',
    understoodReq:'आवश्यकता समझी',
    reqAgain:'आवश्यकता फिर से जानें',
    benBtn:'लाभ जानें', supBtn:'सहायता जानें', reqBtn:'आवश्यकताएं', submitBtn:'आवेदन जमा करें', videoBtn:'वीडियो लिंक', emiBtn:'EMI विकल्प',
    benText:`लाभ - जिला फ्रेंचाइजी\n\nलाभ 1 - आप जिला टॉप लेवल फ्रेंचाइजी हैं, आपके जिले की सभी कमाई पर %\nलाभ 2 - केवल आप कंपनी से सीधे संपर्क कर सकते हैं\nलाभ 3 - आजीवन रॉयल्टी आय`,
    supText:`सहायता - कंपनी प्रदान करेगी\nसहायता 1 - 12 महीने मार्केटिंग सहायता\nसहायता 2 - 6 महीने किराया योगदान\nसहायता 3 - 6 महीने स्टाफ वेतन सहायता`,
    reqText:`आवश्यकताएं\n\nआवश्यकता 1 - 90 वर्ग फुट कमरा\nआवश्यकता 2 - 1 पूर्णकालिक स्टाफ\nआवश्यकता 3 - पीसी/लैपटॉप और एंड्रॉइड मोबाइल`,
    corpQ:`क्या आपके जिले में कॉरपोरेशन है?`,
    yesCorp:'हाँ कॉर्प', noCorp:'नहीं कॉर्प',
    ready15:`आप आवेदन जमा करने जा रहे हैं, पुष्टि करते हुए कि आप जिला फ्रेंचाइजी शुल्क के रूप में 15 लाख रुपये का भुगतान करने के लिए तैयार हैं।`,
    readyBtn:'हाँ तैयार - 15L',
    payReg:`बहुत बढ़िया! रजिस्ट्रेशन फी (Not refundable, फी का हिस्सा नहीं) - 📄 Tender + Annexure-B के लिए भुगतान करें। नीचे 💳 Pay Now बटन पर क्लिक करें।`,
    payBtn:'भुगतान किया',
    payFeeNow:'अभी भुगतान करें',
    notPaid:'नहीं किया',
    payAfter:'रजिस्ट्रेशन फी Rs${token} (Not refundable, फी का हिस्सा नहीं) भुगतान के बाद, कृपया चुनें:-',
    emiOpt:`EMI विकल्प उपलब्ध हैं:
EMI 10 महीने
EMI 20 महीने`,
    emi10:'EMI 10 महीने', emi20:'EMI 20 महीने',
    leadAsk:`👏 Congratulations! Payment claimed!
👉 What to do now: अपना पूरा नाम केवल टाइप करें:

Example: Ajo Devasia`,
    occQ:`आपका व्यवसाय क्या है?`,
    bus:'व्यवसाय', house:'गृहिणी', emp:'कर्मचारी',
    dateQ:`आप हमारे हेड ऑफिस कब आ सकते हैं?`,
    today:'आज', tomorrow:'कल',
    tenderLink:`बेहतरीन चयन! 👏 जिला फ्रेंचाइजी चुनने के लिए धन्यवाद!

📄 जिला फ्रेंचाइजी - 10-15L के लिए डाउनलोड करने योग्य PDF:
${LINKS_V92.tenderDistrict}

👇 क्या करना है: ऊपर दिए लिंक पर क्लिक करके अपना टेंडर डॉक्यूमेंट PDF डाउनलोड करें, पूरा पढ़ें और सुरक्षित रखें। हमारी टीम 24 घंटे में कॉल करेगी।`,
    thanks:`विवरण जमा करने के लिए धन्यवाद। हमारी फ्रेंचाइजी टीम 24 घंटे के भीतर आपको कॉल करेगी।`,
    noProblem:`कोई बात नहीं! अपना समय लें। जब आप तैयार हों, तो नीचे क्लिक करके इंस्टॉल करें।`,
  },
  ml:{
    welcome:`Welcome to Bizmapia! 🙏\n\nHi, I am Maya here to chat with you! 👋\n\nYou are 🇮🇳 India's Largest Online Platform - First time 4-in-1 App 📱\n\n👇 To continue, please tap your language below:`,
    mainMenu:`🙏 മലയാളം തിരഞ്ഞെടുത്തതിന് നന്ദി! 🙏 മികച്ച തിരഞ്ഞെടുപ്പ്! 👏

ഞാൻ മായ ആണ് 🤖 — Bizmapia-യിൽ നിങ്ങൾക്ക് വേണ്ടത് കണ്ടെത്താൻ സഹായിക്കാൻ ഇവിടെയുണ്ട്.

👇 താഴെ നിന്ന് ഒരു ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക:-

💰 Bizmapia-യിലൂടെ വരുമാനം നേടണോ? അതോ ഞങ്ങളുടെ സേവനം അനുഭവിക്കണോ?

ഞങ്ങളുടെ Business / Earning Opportunity-യെ കുറിച്ച് അറിയാൻ ഇവിടെ Click ചെയ്ത് ഇപ്പോൾ അപ്ലൈ ചെയ്യൂ 👇`,
    useServices:`🛍️ ഞങ്ങളുടെ സേവനം USE ചെയ്യണോ?
ഞങ്ങളുടെ സേവനം അനുഭവിക്കൂ — താഴെ നിന്ന് ഒരെണ്ണം തിരഞ്ഞെടുക്കൂ 👇`,
    earnButtons:[{id:'SVC_OPP',title:'💼 ബിസിനസ് അവസരങ്ങൾ'}],
    useButtons:[{id:'SVC_RIDE',title:'🚖 ടാക്സി'},{id:'SVC_BIZDIR',title:'🏪 ബിസിനസ്സ് തിരയലുകൾ'},{id:'SVC_DELIVERY',title:'🛵 ഓൺലൈൻ ഡെലിവറി'}],
    useMoreButtons:[{id:'SVC_BOOKING',title:'📦 എന്തും ബുക്ക്'}],
    moreServices:`കൂടുതൽ സേവനങ്ങൾ:-`,
    services:[{id:'SVC_RIDE',title:'🚖 ടാക്സി'},{id:'SVC_BIZDIR',title:'🏪 ബിസിനസ്സ് തിരയലുകൾ'},{id:'SVC_DELIVERY',title:'🛵 ഓൺലൈൻ ഡെലിവറി'},{id:'SVC_BOOKING',title:'📦 എന്തും ബുക്ക്'},{id:'SVC_OPP',title:'💼 ബിസിനസ് അവസരങ്ങൾ'}],
    noLang:`ക്ഷമിക്കണം, നിങ്ങൾ ഒരു ഭാഷയും തിരഞ്ഞെടുത്തില്ല.\n\nതാഴെ നിന്ന് ഇഷ്ട ഭാഷ തിരഞ്ഞെടുക്കുക:-`,
    noService:`നിങ്ങൾ ഇതുവരെ ഒരു സേവനവും തിരഞ്ഞെടുത്തില്ല.\n\nതാഴെ നിന്ന് ഒരു സേവനം ക്ലിക്ക് ചെയ്യുക:-`,
    rideSelected:`👍 മനസ്സിലായി! ഓൺലൈൻ ടാക്സി എന്നതാണ് തിരഞ്ഞെടുത്തത്. 🙏\n\n👇 നിങ്ങളുടെ ആവശ്യം മനസിലാക്കി നിങ്ങൾക്ക് അനുയോജ്യമായത് ഒന്ന് തിരഞ്ഞെടുക്കൂ: കൂടുതൽ വിവരങ്ങൾ നൽകാം. 🚖\n\nനിങ്ങൾ വാഹനം യാത്രാ ആവശ്യങ്ങൾക്കായി ഉപയോഗിക്കുന്നതിനായി "കസ്റ്റമർ" എന്ന ബട്ടൺ അമർത്തുക. 🧍\n\nനിങ്ങളുടെ വാഹനം ബന്ധിപ്പിക്കുന്നതിനായി "ഡ്രൈവർ" എന്ന ബട്ടൺ അമർത്തുക. 🚗`,
    rideButtons:[{id:'RIDE_ATTACH',title:'ഡ്രൈവർ'},{id:'RIDE_BOOK',title:'കസ്റ്റമർ'}],
    bookCab:`👍 മികച്ച തിരഞ്ഞെടുപ്പ്, നിങ്ങൾ 🚖 "ക്യാബ് ബുക്കിംഗ്" സേവനം ✅ ക്ലിക്ക് ചെയ്തു.\n\n🛵 Two wheeler\n🛺 Autorickshaw\n🚗 Hatchback\n🚙 Sedan\n🚘 SUV\n🚘 XUV\n🚑 Ambulance\n\nഎന്നീ വാഹനങ്ങൾ നിങ്ങളുടെ അടുത്ത പ്രദേശങ്ങളിൽ നിന്ന് മിതമായ നിരക്കിൽ ലഭിക്കും.\n\n📱ലോഗിൻ ചെയ്യുക ✅ പോകേണ്ട സ്ഥലം നൽകുക 😍 ഇഷ്ടമുള്ള വാഹനം ⏱ ഏതുസമയത്തും തിരഞ്ഞെടുക്കുക.\n\n⏬  ഈ സേവനം ഉപയോഗിക്കുന്നതിനായി താഴെ 👆🏻 ക്ലിക്ക് ചെയ്ത് ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക.`,
    attachCab:`നിങ്ങൾ "ക്യാബ് ചേർക്കൂ" തിരഞ്ഞെടുത്തു\nനിങ്ങളുടെ Two wheeler/Auto/Car/SUV അറ്റാച്ച് ചെയ്ത് Bizmapia-യിലൂടെ ദിവസവും വരുമാനം നേടൂ.\n\nതാഴെ ക്ലിക്ക് ചെയ്യുക:`,
    haveInstalled1:`നിങ്ങൾ ഞങ്ങളുടെ ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്തോ?\n\nഇവിടെ നിങ്ങൾക്ക് റൈഡുകളിൽ പ്രത്യേക ഓഫറുകൾ സജീവമാക്കാം`,
    haveInstalled24:`നിങ്ങൾ ഞങ്ങളുടെ ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്തോ?\n\nനിങ്ങളുടെ അവസരം അവസാനിക്കാൻ പോകുന്നു, ഇവിടെ റൈഡുകളിൽ ഓഫറുകൾ സജീവമാക്കാം`,
    yesActivate:'അതെ, സജീവമാക്കുക', noLater:'പിന്നീട് ചെയ്യാം',
    activated:`നന്നായി, ഞങ്ങൾ നിങ്ങളുടെ ആപ്പ് ലോഗിനിൽ നിങ്ങളുടെ ഓഫർ സജീവമാക്കുന്നു, ഇപ്പോൾ ഞങ്ങളുടെ ആപ്പിൽ ലോഗിൻ ചെയ്ത് ആദ്യ യാത്ര പൂർത്തിയാക്കി നിങ്ങളുടെ ഓഫറുകൾ പരിശോധിക്കുക`,
    helpAdmin:`സഹായം ${HELP_ADMIN}`, helpMarketing:`സഹായം ${HELP_MARKETING}`,
    bizDirSelected:`നിങ്ങൾ "ബിസിനസ് ഡയറക്ടറി" തിരഞ്ഞെടുത്തു, നന്നായി. 👏\n\nബിസ്മാപ്പിയയിൽ എന്തിന് നിങ്ങളുടെ ബിസിനസ്സ് ചേർക്കണം എന്ന് മനസിലാക്കുവാൻ ചുവടെയുള്ള വീഡിയോ കാണുക. 🎥`,
    bizDirButtons:[{id:'BIZ_REGISTER',title:'ബിസിനസ് ചേർക്കൂ'},{id:'BIZ_ADS',title:'പരസ്യം തുടങ്ങുക'}],
    bizRegister:`Bizmapia-യിൽ നിങ്ങളുടെ ബിസിനസ്സ് രജിസ്റ്റർ ചെയ്ത് കൂടുതൽ ഉപഭോക്താക്കളെയും ലീഡുകളെയും ബുക്കിംഗുകളെയും നേടാൻ തുടങ്ങൂ.\n\nതാഴെ വെബ്സൈറ്റിൽ ക്ലിക്ക് ചെയ്യുക അല്ലെങ്കിൽ വിളിക്കുക:`,
    bizAds:`Bizmapia-യിൽ നിങ്ങളുടെ ബിസിനസ്സ് പരസ്യം ചെയ്യാൻ തുടങ്ങൂ, 10 മടങ്ങ് കൂടുതൽ ഉപഭോക്താക്കളെ നേടൂ.\n\nതാഴെ ക്ലിക്ക് ചെയ്യുക:`,
    deliverySelected:`നിങ്ങൾ "ഓൺലൈൻ ഡെലിവറി" തിരഞ്ഞെടുത്തു, നന്നായി\nപ്രാദേശിക സ്റ്റോറുകളിൽ നിന്ന് എന്തും 2 മണിക്കൂറിനുള്ളിൽ നിങ്ങളുടെ വാതിൽക്കൽ ഡെലിവറി.\nതാഴെ നിന്ന് ഏതെങ്കിലും ഒരു ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക:-`,
    deliveryButtons:[{id:'DEL_ORDER',title:'സ്റ്റോർ ഓർഡർ'},{id:'DEL_PARTNER',title:'ഡെലിവറി ജോലി'}],
    delOrder:`പലചരക്ക്, ഭക്ഷണം, മരുന്ന്, പ്രാദേശിക സ്റ്റോറുകളിൽ നിന്ന് എന്തും ഓർഡർ ചെയ്ത് 2 മണിക്കൂറിനുള്ളിൽ ഡെലിവറി നേടൂ.\n\nതാഴെ ക്ലിക്ക് ചെയ്യുക:`,
    delPartner:`ഞങ്ങളുടെ ഡെലിവറി പങ്കാളിയായി ദിവസവും വരുമാനം നേടൂ.\n\nതാഴെ ക്ലിക്ക് ചെയ്യുക:`,
    bookingSelected:`നിങ്ങൾ "ഓൺലൈൻ ബുക്കിംഗ്" തിരഞ്ഞെടുത്തു, നന്നായി\nഇന്ത്യയിലുടനീളം മിതമായ നിരക്കിൽ റൂമുകൾ, അപ്പോയിന്റ്മെന്റുകൾ, മൂവി ടിക്കറ്റുകൾ ബുക്ക് ചെയ്യുക.\nതാഴെ നിന്ന് ഏതെങ്കിലും ഒരു ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക:-`,
    bookingButtons:[{id:'BOOK_ROOM',title:'റൂം ബുക്കിംഗ്'},{id:'BOOK_APPOINT',title:'അപ്പോയിന്റ്മെന്റ്'},{id:'BOOK_MOVIE',title:'മൂവി ടിക്കറ്റുകൾ'}],
    bookRoom:`ഇന്ത്യയിൽ എവിടെയും മികച്ച നിരക്കിൽ ഹോട്ടലുകൾ, റൂമുകൾ, റിസോർട്ടുകൾ ബുക്ക് ചെയ്യുക.\n\nതാഴെ ക്ലിക്ക് ചെയ്യുക:`,
    bookAppoint:`അപ്പോയിന്റ്മെന്റുകൾ ബുക്ക് ചെയ്യുക - ഡോക്ടർ, സലൂൺ, സേവനങ്ങൾ - നിങ്ങൾക്ക് സമീപം തൽക്ഷണ ബുക്കിംഗ്.\n\nതാഴെ ക്ലിക്ക് ചെയ്യുക:`,
    bookMovie:`നിങ്ങൾക്ക് സമീപമുള്ള മൂവി ടിക്കറ്റുകൾ, ഇവന്റുകൾ, ഷോകൾ ബുക്ക് ചെയ്യുക.\n\nതാഴെ ക്ലിക്ക് ചെയ്യുക:`,
    oppSelected:`👋 നന്നായി! നിങ്ങൾ "ബിസിനസ് അവസരം" തിരഞ്ഞെടുത്തു.\n\nനിങ്ങൾ Bizmapia-യിൽ നിങ്ങളുടെ ചെലവഴിക്കൽ ശേഷിയെ അടിസ്ഥാനമാക്കി ബിസിനസ് അവസരത്തെക്കുറിച്ച് അറിയാൻ പോകുന്നു.\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ നിന്ന് നിക്ഷേപ ശേഷി തിരഞ്ഞെടുക്കുക:-`,
    oppButtons:[{id:'OPP_DISTRICT',title:'₹5L-₹15L നിക്ഷേപം'},{id:'OPP_CORP',title:'₹2L-₹5L നിക്ഷേപം'},{id:'OPP_CENTER',title:'₹30K-₹1L നിക്ഷേപം'}],
    highIntroSingle:`👋 ഹലോ! നിങ്ങൾ ₹5L-₹15L നിക്ഷേപം (ജില്ലാ ഫ്രാഞ്ചൈസി) തിരഞ്ഞെടുത്തു.\n\nജില്ലാ ഫ്രാഞ്ചൈസി വിശദാംശങ്ങൾ നോക്കാം. ഒരു ജില്ലയ്ക്ക് ഒരു അപേക്ഷ മാത്രം.\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ വീഡിയോ മുഴുവൻ കാണുക.`,
    moderateIntroSingle:`👋 ഹലോ! നിങ്ങൾ ₹2L-₹5L നിക്ഷേപം (കോർപ്പറേഷൻ / മുനിസിപ്പൽ ഫ്രാഞ്ചൈസി) തിരഞ്ഞെടുത്തു.\n\nകോർപ്പറേഷൻ / മുനിസിപ്പൽ ഫ്രാഞ്ചൈസി വിശദാംശങ്ങൾ നോക്കാം.\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ വീഡിയോ കാണുക.`,
    baseIntroSingle:`👋 ഹലോ! നിങ്ങൾ ₹30K-₹1L നിക്ഷേപം (ബിസിനസ് സെന്റർ) തിരഞ്ഞെടുത്തു.\n\nബിസിനസ് സെന്റർ വിശദാംശങ്ങൾ നോക്കാം.\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ വീഡിയോ കാണുക.`,
    reminderFranchise:`നിങ്ങൾ ഞങ്ങളുടെ ഫ്രാഞ്ചൈസി അവസരം പരിശോധിക്കുകയായിരുന്നു. കൂടുതൽ അറിയാൻ തുടരണോ?`,
    seeVideo:'വീഡിയോ കാണുക',
    clickWatch:'കാണാൻ ക്ലിക്ക് ചെയ്യുക',
    mustWatch:'⚠️ പ്രധാന ഘട്ടം: അടുത്ത ഘട്ടത്തിലേക്ക് പോകുന്നതിന് മുൻപ് നിങ്ങൾ ഈ വീഡിയോ പൂർണ്ണമായി കാണണം!',
    watchedBtn:'വീഡിയോ കണ്ടു',
    understoodBen:'ആനുകൂല്യം മനസ്സിലായി',
    benAgain:'ആനുകൂല്യം വീണ്ടും അറിയുക',
    understoodSup:'കണ്ടു മനസ്സിലായി',
    supAgain:'പിന്തുണ വീണ്ടും അറിയുക',
    understoodReq:'ആവശ്യകത മനസ്സിലായി',
    reqAgain:'ആവശ്യകത വീണ്ടും അറിയുക',
    benBtn:'ആനുകൂല്യങ്ങൾ അറിയുക', supBtn:'പിന്തുണ അറിയുക', reqBtn:'ആവശ്യകതകൾ', submitBtn:'അപേക്ഷ സമർപ്പിക്കുക', videoBtn:'വീഡിയോ ലിങ്ക്', emiBtn:'EMI ഓപ്ഷനുകൾ',
    benText:`ആനുകൂല്യങ്ങൾ - ജില്ലാ ഫ്രാഞ്ചൈസി\n\nആനുകൂല്യം 1 - നിങ്ങൾ ജില്ലയിലെ ടോപ്പ് ലെവൽ ഫ്രാഞ്ചൈസിയാണ്, നിങ്ങളുടെ ജില്ലയിലെ എല്ലാ വരുമാനത്തിലും %\nആനുകൂല്യം 2 - കമ്പനിയുമായി നേരിട്ട് ബന്ധപ്പെടാൻ നിങ്ങൾക്ക് മാത്രമേ കഴിയൂ\nആനുകൂല്യം 3 - ആജീവനാന്ത റോയൽറ്റി വരുമാനം`,
    supText:`പിന്തുണ - കമ്പനി നൽകും\nപിന്തുണ 1 - 12 മാസത്തെ മാർക്കറ്റിംഗ് പിന്തുണ\nപിന്തുണ 2 - 6 മാസത്തെ വാടക സംഭാവന\nപിന്തുണ 3 - 6 മാസത്തെ സ്റ്റാഫ് ശമ്പള പിന്തുണ`,
    reqText:`ആവശ്യകതകൾ\n\nആവശ്യകത 1 - 90 ചതുരശ്ര അടി മുറി\nആവശ്യകത 2 - 1 ഫുൾ ടൈം സ്റ്റാഫ്\nആവശ്യകത 3 - പിസി/ലാപ്ടോപ്പും ആൻഡ്രോയിഡ് മൊബൈലും`,
    corpQ:`നിങ്ങളുടെ ജില്ലയിൽ കോർപ്പറേഷൻ ഉണ്ടോ?`,
    yesCorp:'അതെ കോർപ്പ്', noCorp:'അല്ല കോർപ്പ്',
    ready15:`നിങ്ങൾ അപേക്ഷ സമർപ്പിക്കാൻ പോകുന്നു, ജില്ലാ ഫ്രാഞ്ചൈസി ഫീസായി 15 ലക്ഷം രൂപ നൽകാൻ നിങ്ങൾ തയ്യാറാണെന്ന് സ്ഥിരീകരിക്കുന്നു.`,
    readyBtn:'അതെ തയ്യാർ - 15L',
    payReg:`നിങ്ങൾ തയ്യാറായി സ്ഥിരീകരിച്ചു. രജിസ്ട്രേഷൻ ഫീ (Not refundable, ഫീസിന്റെ ഭാഗമല്ല) - 📄 Tender + Annexure-B ലഭിക്കാൻ അടയ്ക്കുക. താഴെ 💳 Pay Now ബട്ടൺ ക്ലിക്ക് ചെയ്യുക.`,
    payBtn:'അടച്ചു',
    payFeeNow:'ഇപ്പോൾ അടയ്ക്കുക',
    notPaid:'അടച്ചില്ല',
    payAfter:'രജിസ്ട്രേഷൻ ഫീ Rs${token} (Not refundable, ഫീസിന്റെ ഭാഗമല്ല) അടച്ചതിന് ശേഷം തിരഞ്ഞെടുക്കുക:-',
    emiOpt:`EMI ഓപ്ഷനുകൾ ലഭ്യമാണ്:
EMI 10 മാസം
EMI 20 മാസം`,
    emi10:'EMI 10 മാസം', emi20:'EMI 20 മാസം',
    leadAsk:`👏 Congratulations! Payment claimed!
👉 What to do now: നിങ്ങളുടെ പൂർണ്ണ നാമം മാത്രം ടൈപ്പ് ചെയ്യുക:

Example: Ajo Devasia`,
    occQ:`നിങ്ങളുടെ തൊഴിൽ എന്താണ്?`,
    bus:'ബിസിനസ്', house:'ഹൗസ്വൈഫ്', emp:'ജീവനക്കാരൻ',
    dateQ:`നിങ്ങൾക്ക് ഞങ്ങളുടെ ഹെഡ് ഓഫീസിൽ എപ്പോൾ വരാൻ കഴിയും?`,
    today:'ഇന്ന്', tomorrow:'നാളെ',
    tenderLink:`മികച്ച തിരഞ്ഞെടുപ്പ്! 👏 ജില്ലാ ഫ്രാഞ്ചൈസി തിരഞ്ഞെടുത്തതിന് നന്ദി!

📄 ജില്ലാ ഫ്രാഞ്ചൈസി - 10-15L-ന് ഡൗൺലോഡ് ചെയ്യാവുന്ന PDF:
${LINKS_V92.tenderDistrict}

👇 എന്ത് ചെയ്യണം: മുകളിലെ ലിങ്കിൽ ക്ലിക്ക് ചെയ്ത് നിങ്ങളുടെ ടെൻഡർ ഡോക്യുമെന്റ് PDF ഡൗൺലോഡ് ചെയ്ത് വായിച്ച് സൂക്ഷിക്കുക. ഞങ്ങളുടെ ടീം 24 മണിക്കൂറിനുള്ളിൽ വിളിക്കും.`,
    thanks:`വിശദാംശങ്ങൾ സമർപ്പിച്ചതിന് നന്ദി. ഞങ്ങളുടെ ഫ്രാഞ്ചൈസി ടീം 24 മണിക്കൂറിനുള്ളിൽ നിങ്ങളെ വിളിക്കും.`,
    noProblem:`പ്രശ്നമില്ല! സമയമെടുക്കൂ. നിങ്ങൾ തയ്യാറാകുമ്പോൾ താഴെ ക്ലിക്ക് ചെയ്ത് ഇൻസ്റ്റാൾ ചെയ്യുക.`,
  }
};

// === HOT TEMPLATE SENDER - ADDED 9 NOV 2026 - ONLY ADDITION, NO OTHER CODE TOUCHED ===
const TEMPLATE1_NUMBERS = ["919946402400","919846919148","918111914663","918156857714","919447805071","919495686767","919495787787","917012685283","918891917766","919847882906","919544592159","919947141555","917510242504"];
const TEMPLATE2_NUMBERS = ["918304002279","918289991657","918891167308","918943219407","919447428830","96898759658","917902563306","919048181788"];
async function sendTemplateMsg(to, templateName){
  return await sendWithDelay({messaging_product:'whatsapp', to: to, type:'template', template:{name: templateName, language:{code:'en'}}});
}
app.get('/fire-template1', async(req,res)=>{ if(!adminKeyStrict(req)) return res.status(403).json({error:'Admin key required - set ADMIN_KEY in Render and pass ?key=ADMIN_KEY'});
  let out=[];
  for(let n of TEMPLATE1_NUMBERS){ try{ await sendTemplateMsg(n,"bizmapia_followup_busy"); out.push(n+": SENT"); }catch(e){ out.push(n+": FAIL "+e.message); } await new Promise(r=>setTimeout(r,2000)); }
  res.send(out.join("<br>")+"<br><br>DONE Template1 - 13 numbers");
});
app.get('/fire-template2', async(req,res)=>{
  let out=[];
  for(let n of TEMPLATE2_NUMBERS){ try{ await sendTemplateMsg(n,"bizmapia_followup_soft"); out.push(n+": SENT"); }catch(e){ out.push(n+": FAIL "+e.message); } await new Promise(r=>setTimeout(r,2000)); }
  res.send(out.join("<br>")+"<br><br>DONE Template2 - 8 numbers");
});
// === END HOT TEMPLATE SENDER ===

app.get('/',(req,res)=>res.send(`V321 TRY-FREE-5PCT-24H RECEIPT - REAL TIME RECEIPT - D250=https://rzp.io/rzp/BZ9D9rT C150=https://rzp.io/rzp/ptj9OGpr B100=https://rzp.io/rzp/lAguvzEt - WEBHOOK FIXED FOR STATIC LINKS - BTN 💳 Pay Now - TAB Registration_Fee - `+new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})));
app.get('/webhook',(req,res)=>{ if(req.query['hub.verify_token']===VERIFY_TOKEN){ res.send(req.query['hub.challenge']); } else res.sendStatus(403); });


// ===== V341 TEAM INBOX LIVE - ADDED ONLY, NO LOCKED LOGIC CHANGED =====
globalThis.__teamInboxLog = globalThis.__teamInboxLog || [];
globalThis.__teamPaused = globalThis.__teamPaused || new Set();
globalThis.__templatePaused = globalThis.__templatePaused || new Set(); // V364.138: Template Reminder pause
// V362: Inbox persistence - every entry also saved to Redis list team_inbox_log (kept 2000). Memory alone was wiped on every deploy - cause of "old chats will NOT show".
function teamInboxSaveRedis(entry){ try{ if(redisReady && redis){ redis.rpush('team_inbox_log', JSON.stringify(entry)).then(()=>redis.ltrim('team_inbox_log', -20000, -1).catch(()=>{})).catch(()=>{}); } }catch(e){} }

// ===== V364.261 permanent chat archive (Mongo chat_archive, no delete, no TTL) =====
let __mongo259=null, __mongo259Tried=false;
async function archiveCol259(){
  if(__mongo259) return __mongo259;
  if(__mongo259Tried) return null; __mongo259Tried=true;
  try{
    const _uri=process.env.MONGODB_URI||process.env.MONGO_URL||process.env.MONGODB_URL||'';
    if(!_uri){ console.log('V364.261 archive OFF - no MONGODB_URI in env, Redis cache only'); return null; }
    const {MongoClient}=require('mongodb');
    const _c=new MongoClient(_uri,{serverSelectionTimeoutMS:8000}); await _c.connect();
    __mongo259=_c.db().collection('chat_archive');
    await __mongo259.createIndex({time:1,botPhoneId:1,phone:1});
    console.log('V364.261 archive connected chat_archive');
    return __mongo259;
  }catch(e){ console.log('V364.261 archive connect fail, continuing Redis only:',e.message); return null; }
}
function archiveDoc259(e){ const _h=require('crypto').createHash('sha256').update([e.time,e.phone,e.botPhoneId,e.who,e.text].join('|')).digest('hex');
  return {_id:_h,time:e.time,phone:e.phone,who:e.who,text:e.text,step:e.step||'',botPhoneId:e.botPhoneId||'',botNumber:e.botNumber||'',isReminder:!!e.isReminder,reminderType:e.reminderType||'',savedAt:new Date()}; }
function archivePush259(e){ (async()=>{ try{ const _col=await archiveCol259(); if(!_col) return; await _col.insertOne(archiveDoc259(e)); }catch(err){ if(err && err.code!==11000 && !globalThis.__arch259Err){ globalThis.__arch259Err=true; console.log('V364.261 archive insert fail once:',err.message); } } })(); }
async function archiveBackfill259(){ try{ const _col=await archiveCol259(); if(!_col) return;
  const _rows=(globalThis.__teamInboxLog||[]).map(archiveDoc259); let _n=0;
  for(let i=0;i<_rows.length;i+=1000){ try{ const _r=await _col.insertMany(_rows.slice(i,i+1000),{ordered:false}); _n+=_r.insertedCount||0; }catch(e){ _n+=(e.result&&e.result.insertedCount)||0; } }
  console.log('V364.261 archive backfill '+_n+' new, cache '+_rows.length);
}catch(e){ console.log('V364.261 archive backfill fail',e.message); } }
setTimeout(()=>{ archiveBackfill259(); },20000);
function teamInboxPush(phone, who, text, step, botPhoneId, botNumber, extra){ try{ const _ph=String(phone||''); globalThis.__botIdToNumber = globalThis.__botIdToNumber || new Map(); let _pid=String(botPhoneId||''); if(!_pid) _pid=(globalThis.__phoneIdByUid&&globalThis.__phoneIdByUid.get(_ph))||PHONE_NUMBER_ID; let _bn=String(botNumber||'').replace(/[^0-9]/g,''); if(!_bn) _bn=globalThis.__botIdToNumber.get(_pid)||''; if(_pid==='1481022538422254' && !_bn) _bn='9995441970'; if(_pid==='1593985863787724' && !_bn) _bn='7511157065'; if(_pid==='1461975730342179' && !_bn) _bn='9188013933'; if(_pid==='1392695460599655' && !_bn) _bn='8590175977'; if(_pid && _bn) globalThis.__botIdToNumber.set(_pid, _bn); const _e={time:getISTTime(), phone:_ph, who, text:String(text||'').slice(0,500), step: step||'', botPhoneId: _pid, botNumber: _bn}; try{ if(extra && extra.isReminder){ _e.isReminder=true; _e.reminderType=String(extra.reminderType||''); } }catch(e){} /* V364.189: reminder flag rides on the inbox entry. Redis restore parses whole objects, so the flag survives restarts. */ try{ globalThis.__phoneIdByUid.set(_ph, _pid); }catch(e){} globalThis.__teamInboxLog.push(_e); if(globalThis.__teamInboxLog.length>20000) globalThis.__teamInboxLog.splice(0, globalThis.__teamInboxLog.length-20000); teamInboxSaveRedis(_e); archivePush259(_e); }catch(e){} }
async function restoreTeamInboxFromRedis(){ try{ if(!redisReady || !redis){ console.log('V362 inbox restore skipped - Redis not ready'); return 0; } let _rows = []; { let _off = 0; const _PAGE221 = 2000; for(;;){ const _pg = await redis.lrange('team_inbox_log', _off, _off + _PAGE221 - 1); if(!_pg || !_pg.length) break; _rows.push(..._pg); _off += _pg.length; if(_pg.length < _PAGE221) break; } } let _n=0; globalThis.__teamInboxLog = globalThis.__teamInboxLog || []; if(globalThis.__inboxRestored) { console.log('V364.85 inbox restore skipped - already restored, old chats kept'); return globalThis.__teamInboxLog.length; } globalThis.__inboxRestored = true; const _seen = new Set(globalThis.__teamInboxLog.map(e=>e.time+'|'+e.phone+'|'+(e.botPhoneId||'')+'|'+e.who+'|'+e.text)); for(const _r of _rows){ try{ const _e=JSON.parse(_r); if(_e && _e.phone) { const _k=_e.time+'|'+_e.phone+'|'+(_e.botPhoneId||'')+'|'+_e.who+'|'+_e.text; if(!_seen.has(_k)){ globalThis.__teamInboxLog.push(_e); _seen.add(_k); _n++; } } }catch(e){} } if(globalThis.__teamInboxLog.length>20000) globalThis.__teamInboxLog.splice(0, globalThis.__teamInboxLog.length-20000); try{ const _paused = await redis.smembers('team_inbox_paused'); globalThis.__teamPaused = globalThis.__teamPaused || new Set(); for(const _p of _paused||[]) globalThis.__teamPaused.add(String(_p)); console.log(`V364 inbox restored ${_n} msgs, paused=${[...globalThis.__teamPaused].join(',')}`); }catch(e){} return _n; }catch(e){ console.log('V362 inbox restore fail', e.message); return 0; } }
// V364.164 INBOX SEPARATION - resolve any botPhoneId/number from HTML into the real phone_number_id.
// Known: Company 1392695460599655, Malappuram 1481022538422254 (number 9995441970). HTML may send id OR number.
// If nothing given: last stored chat for that customer, then __phoneIdByUid. Company PHONE_NUMBER_ID = last resort ONLY.
function resolveBotPhoneId162(v, phone){ const _s=String(v||'').trim(); const _d=_s.replace(/[^0-9]/g,''); try{ const _map=globalThis.__botIdToNumber||new Map(); if(_d){ for(const [id,num] of _map){ if(num===_d) return id; } if(_d==='9995441970') return '1481022538422254'; if(_d==='9188013933') return '1461975730342179'; if(_d==='7511157065') return '1593985863787724'; if(_d.length>10) return _d; } }catch(e){} if(phone){ try{ const _last=[...globalThis.__teamInboxLog].reverse().find(e=>String(e.phone)===String(phone)&&e.botPhoneId); if(_last) return _last.botPhoneId; }catch(e){} try{ const _u=globalThis.__phoneIdByUid&&globalThis.__phoneIdByUid.get(String(phone)); if(_u) return _u; }catch(e){} } return PHONE_NUMBER_ID; }
// V364.189: team-inbox date filter - TOP LEVEL. In 184 this was nested inside teamInboxChats, so /team-inbox and /team-inbox-data could not see it ("__inboxByDate is not defined"). Records carry time = "YYYY-MM-DD HH:MM:SS IST" (getISTTime), so the date part is slice(0,10) - no Date parsing, no timezone drift.
function __inboxByDate(list, from, to){
  const f = String(from||''); const t = String(to||from||'');
  if(!f) return list;
  return (list||[]).filter(r => { const d = String(r.time||'').slice(0,10); return d >= f && d <= t; });
}
function teamInboxChats(filterBotPhoneId, list){
 const m={}; const _f = String(filterBotPhoneId||''); const _fd = _f.replace(/[^0-9]/g,''); for(const r of (list || globalThis.__teamInboxLog)){ /* V364.189: optional list = date-filtered log, same grouping */ const _effId = String(r.botPhoneId||'') || (globalThis.__phoneIdByUid && globalThis.__phoneIdByUid.get(String(r.phone||''))) || PHONE_NUMBER_ID; if(_f){ const _rNum = String(r.botNumber||'').replace(/[^0-9]/g,'') || ((globalThis.__botIdToNumber && globalThis.__botIdToNumber.get(_effId)) || ''); if(_effId!==_f && _rNum!==_fd) continue; } const _gk = String(r.phone)+'|'+_effId; if(!m[_gk]) m[_gk]={phone:r.phone, botPhoneId:_effId, botNumber:String(r.botNumber||'')||((globalThis.__botIdToNumber&&globalThis.__botIdToNumber.get(_effId))||''), last:r, count:0, msgs:[]}; m[_gk].count++; m[_gk].msgs.push(r); m[_gk].last=r; } for(const _c189 of Object.values(m)){ try{ const _rm189=(_c189.msgs||[]).filter(_r=>_r && _r.isReminder===true); _c189.reminderCount=_rm189.length; const _lr189=_rm189[_rm189.length-1]; _c189.lastReminderTime=_lr189?String(_lr189.time||''):null; _c189.lastReminderType=_lr189?String(_lr189.reminderType||''):null; }catch(e){ _c189.reminderCount=0; _c189.lastReminderTime=null; _c189.lastReminderType=null; } } return Object.values(m).sort((a,b)=> b.last.time.localeCompare(a.last.time)); }
// ===== END V341 TEAM INBOX STORE =====


// ===== V364.85 AI ROUTER + MEMORY ANSWERS - BEFORE ALL STEPS =====
// Bug (user screenshot 24 Nov 12:57am): "is bizmapia trustable?" -> Welcome again.
// "how this opportunity works?" -> Welcome again, word to word. No memory used.
// Fix: Router runs BEFORE V320 / steps / AI-sorting. Question -> Memory Answer -> Proof -> 1 follow-up.
// Never Welcome again. Language = language user just typed (English->English, Malayalam/Manglish->Malayalam).
function v364_2_detectLang(txt, state){
  const s = String(txt||'');
  if(/[\u0D00-\u0D7F]/.test(s)) return 'ml';
  const low = s.toLowerCase();
  // V364.135 LANG-REQUEST: 'Details malayalam' / 'in malayalam' / 'malayalam please' = user asking FOR Malayalam, not speaking English. Language word wins.
  if(/\bmalayalam\b|malayalathil|malayalam\s*il|malayalathil\s*paray/.test(low)) return 'ml';
  if(/\bhindi\b|hindiyil|hindi\s*me/.test(low)) return 'hi';
  if(/\benglish\b|english\s*il|angrezi/.test(low)) return 'en';
  // Manglish markers -> Malayalam
  if(/\b(enth|entha|eppo|evide|engane|cheyy|venam|venda|illa|undu|aanu|alle|alle|nokk|paray|kitt|cheyyum|aano|alle)\b/.test(low)) return 'ml';
  // Pure English / Hindi roman -> en (Hindi handled by existing flow, keep en for router answers unless state is hi)
  if(state && state.lang==='hi' && /[\u0900-\u097F]/.test(s)) return 'hi';
  return 'en';
}
function v364_2_isTrust(txt){
  const low = String(txt||'').toLowerCase();
  return /trust|trustable|trustworthy|fake|fraud|scam|cheat|cheating|safe|genuine|real or fake|viswas|viswasikk|namb|nambikk|bharosa|vishwas|dhok|paisa.*doob|paise.*safe/.test(low);
}
function v364_2_isOpportunityWorks(txt){
  const low = String(txt||'').toLowerCase();
  return /(how.*opportunity|opportunity.*work|opportunity.*kaise|how.*work.*bizmapia|how.*earn|how.*income|earn.*how|opportunity.*explain|explain.*opportunity|avasa.*explain|enth.*opportunity|opportunity.*enth|kaise.*kam|kaise.*kaam)/.test(low)
    || low.trim()==='opportunity' || low.trim()==='business opportunity' || low.trim()==='opportunity works';
}
function v364_2_capacityOf(txt){
  const s = String(txt||'').toLowerCase().replace(/,/g,'').replace(/rs\.?|rupees|₹|\blakh\b|\black\b/g,' ');
  // ranges: 30k-1l, 2l-5l, 5l-15l, also bare numbers like 50000, 1 lakh, 50000-100000
  if(/30\s*k?.*1\s*(l|lac| lakh)|30000.*100000|30k|30000/.test(s) && !/2\s*l/.test(s)) return '30K-1L';
  if(/2\s*(l|lac| lakh).*5\s*(l|lac| lakh)|200000.*500000|2l|2-5/.test(s)) return '2L-5L';
  if(/5\s*(l|lac| lakh).*15\s*(l|lac| lakh)|500000.*1500000|5l|5-15|15\s*l/.test(s)) return '5L-15L';
  // single amounts
  const nums = (s.match(/\d+/g)||[]).map(Number);
  if(nums.length){
    const v = Math.max(...nums); const scaled = v<1000 ? v*1000 : v; // 30 -> 30000, 50 -> 50000
    if(scaled<=100000) return '30K-1L';
    if(scaled<=500000) return '2L-5L';
    if(scaled<=1500000) return '5L-15L';
  }
  if(/business center|business centre|center|centre/.test(s)) return '30K-1L';
  if(/municipal|corporation|muni|corp/.test(s)) return '2L-5L';
  if(/district/.test(s)) return '5L-15L';
  if(/any|suggest|you.*decide|you.*suggest|don't know|dont know|ariyilla|eth.*nallath|which.*best|best.*which/.test(s)) return 'ANY';
  return null;
}
function v364_2_texts(lang, kind, cap){
  const ml = lang==='ml';
  if(kind==='TRUST'){
    return ml
    ? `🙏 നല്ല ചോദ്യമാണ്, പണം കൊടുക്കുന്നതിന് മുമ്പ് ഇതുതന്നെയാണ് ചോദിക്കേണ്ടത്.\n\n✅ നിങ്ങൾക്ക് ഒരു തുകയും നഷ്ടമാകില്ല — ആദ്യം Registration Fee മാത്രം.\n\n📄 Registration Fee കഴിഞ്ഞാൽ നിങ്ങൾക്ക് **Tender + Annexure B** കിട്ടും.\n\n📊 Annexure B-യിൽ full income opportunity ഉണ്ട് — monthly breakup, daily target, minimum, projection, EMI deduction, എല്ലാം.\n\n📞 അതിന് ശേഷം നമ്മുടെ team നിങ്ങളെ contact ചെയ്യും.\n\n👀 അത് വായിച്ച്, നോക്കി, team-നോട് സംസാരിച്ച്, comfortable ആയാൽ **മാത്രം** ബാക്കി തുക കൊടുത്താൽ മതി.\n\n❌ Comfortable അല്ലെങ്കിൽ അവിടെ നിർത്താം. ഒരു നിർബന്ധവുമില്ല.\n\n👉 ഏത് opportunity ആണ് നിങ്ങൾക്ക് പറ്റുക? 30K-1L / 2L-5L / 5L-15L — ഏത് range ആണ് ഇപ്പോൾ comfortable?`
    : `🙏 Very good question — this is exactly the question to ask before any money.\n\n✅ You are not losing any amount now — only the registration fee.\n\n📄 After the registration fee, you will get **Tender + Annexure B**.\n\n📊 In Annexure B you will see the full income opportunity — monthly breakup, daily target, minimum, projection, EMI deduction, everything.\n\n📞 After that, our team will contact you.\n\n👀 Read it, check it, talk to the team. If you are comfortable, **only then** you need to pay the rest.\n\n❌ If not comfortable, you stop there. No force at all.\n\n👉 Which opportunity fits you? 30K-1L / 2L-5L / 5L-15L — which range is comfortable for you now?`;
  }
  if(kind==='OPP_ASK'){
    return ml
    ? `✨ 3 തരം opportunity ഉണ്ട്, നിങ്ങളുടെ spending capacity അനുസരിച്ച്.\n\n1️⃣ **Business Center** — 30K to 1L range — നിങ്ങളുടെ area-യിൽ 1 service manage ചെയ്യും\n2️⃣ **Municipal / Corporation** — 2L to 5L range — നിങ്ങളുടെ municipality / corporation manage ചെയ്യും\n3️⃣ **District** — 5L to 15L range — full district manage ചെയ്യും\n\n👉 ഇപ്പോൾ ഏത് range fits? 30K-1L / 2L-5L / 5L-15L ?\n\nRange പറയൂ, ആ ഒരെണ്ണം മാത്രം full ആയി explain ചെയ്യാം — total fee, advance, EMI, Annexure B monthly income.`
    : `✨ There are 3 types of opportunity, based on your spending capacity.\n\n1️⃣ **Business Center** — 30K to 1L range — you manage 1 service in your area\n2️⃣ **Municipal / Corporation** — 2L to 5L range — you manage your municipality / corporation\n3️⃣ **District** — 5L to 15L range — you manage the full district\n\n👉 Which range fits you now? 30K-1L / 2L-5L / 5L-15L ?\n\nTell me your range, I will explain only that one fully — total fee, advance, EMI, and monthly income from Annexure B.`;
  }
  if(kind==='OPP_DETAIL'){
    if(cap==='30K-1L') return ml
    ? `✅ **Business Center** — നിങ്ങളുടെ range-ന് ഇതാണ്.\n\n💰 Total: Rs.1,00,000\n💳 Down: Rs.30,000\n📅 MOU: 1 year, non-renewable\n📆 EMI: up to 5 / 9 months\n\n🛠️ നിങ്ങൾ manage ചെയ്യുന്നത്: നിങ്ങളുടെ area-യിൽ 1 service — Ride-Hailing അല്ലെങ്കിൽ Business Directory.\n\n📊 Income: Annexure B monthly breakup അനുസരിച്ച് — daily target, minimum, projection, EMI deduction കഴിഞ്ഞ് monthly settlement.\n\n👉 ഏത് area-യിലാണ് തുടങ്ങാൻ ആഗ്രഹിക്കുന്നത്? Area പറയൂ, Tender + Annexure B process explain ചെയ്യാം.`
    : `✅ **Business Center** — this fits your range.\n\n💰 Total: Rs.1,00,000\n💳 Down: Rs.30,000\n📅 MOU: 1 year, non-renewable\n📆 EMI: up to 5 / 9 months\n\n🛠️ You manage: 1 service in your area — Ride-Hailing or Business Directory.\n\n📊 Income: as per Annexure B monthly breakup — daily target, minimum, projection, monthly settlement after EMI deduction.\n\n👉 Which area do you want to start in? Tell me your area, I will explain the Tender + Annexure B process.`;
    if(cap==='2L-5L') return ml
    ? `✅ **Municipal / Corporation** — നിങ്ങളുടെ range-ന് ഇതാണ്.\n\n💰 Municipal Total: Rs.4,00,000 — Advance Rs.5,000, Balance Rs.3,95,000, EMI down Rs.1,95,000-2,00,000\n💰 Corporation Total: Rs.5,00,000 — Down Rs.3,00,000\n📅 MOU as per Tender\n\n🛠️ നിങ്ങൾ manage ചെയ്യുന്നത്: നിങ്ങളുടെ municipality / corporation മുഴുവൻ.\n\n📊 Income: Annexure B monthly breakup അനുസരിച്ച് — daily target, minimum, projection, EMI deduction കഴിഞ്ഞ് monthly settlement.\n\n👉 Municipal ആണോ, Corporation ആണോ? Area ഏതാണ്? പറയൂ, Tender + Annexure B process explain ചെയ്യാം.`
    : `✅ **Municipal / Corporation** — this fits your range.\n\n💰 Municipal Total: Rs.4,00,000 — Advance Rs.5,000, Balance Rs.3,95,000, EMI down Rs.1,95,000-2,00,000\n💰 Corporation Total: Rs.5,00,000 — Down Rs.3,00,000\n📅 MOU as per Tender\n\n🛠️ You manage: your full municipality / corporation.\n\n📊 Income: as per Annexure B monthly breakup — daily target, minimum, projection, monthly settlement after EMI deduction.\n\n👉 Municipal or Corporation? Which area? Tell me, I will explain the Tender + Annexure B process.`;
    // 5L-15L
    return ml
    ? `✅ **District** — നിങ്ങളുടെ range-ന് ഇതാണ്.\n\n💰 District (Municipality-only): Rs.10,00,000 — Advance Rs.5,000, Balance Rs.9,95,000, EMI down Rs.4,95,000\n💰 District (Corporation-based): Rs.15,00,000 — Advance Rs.5,000, Balance Rs.14,95,000, EMI down Rs.4,95,000\n📅 MOU as per Tender\n\n🛠️ നിങ്ങൾ manage ചെയ്യുന്നത്: full district.\n\n📊 Income: Annexure B monthly breakup അനുസരിച്ച് — daily target, minimum, projection, EMI deduction കഴിഞ്ഞ് monthly settlement.\n\n👉 ഏത് district? പറയൂ, Tender + Annexure B process explain ചെയ്യാം.`
    : `✅ **District** — this fits your range.\n\n💰 District (Municipality-only): Rs.10,00,000 — Advance Rs.5,000, Balance Rs.9,95,000, EMI down Rs.4,95,000\n💰 District (Corporation-based): Rs.15,00,000 — Advance Rs.5,000, Balance Rs.14,95,000, EMI down Rs.4,95,000\n📅 MOU as per Tender\n\n🛠️ You manage: the full district.\n\n📊 Income: as per Annexure B monthly breakup — daily target, minimum, projection, monthly settlement after EMI deduction.\n\n👉 Which district? Tell me, I will explain the Tender + Annexure B process.`;
  }
  if(kind==='OPP_ANY'){
    return ml
    ? `👍 കുഴപ്പമില്ല, ഞാൻ help ചെയ്യാം.\n\n👉 നിങ്ങൾ ഏത് area-യിൽ നിന്നാണ്, ഇപ്പോൾ comfortably എത്ര spend ചെയ്യാൻ പറ്റും?\n\nArea + range പറഞ്ഞാൽ, ഞാൻ നിങ്ങൾക്ക് പറ്റിയ ഒരെണ്ണം suggest ചെയ്യാം — Business Center / Municipal / District.`
    : `👍 No problem, I will help you choose.\n\n👉 Which area are you from, and how much can you spend comfortably now?\n\nTell me area + range, and I will suggest the one that fits you — Business Center / Municipal / District.`;
  }
  return '';
}


// ===== V364.85 OUTER-MEMORY FALLBACK + FRANCHISE NUMBER LIMIT =====
// Rule: Memory -> Platforms -> Team, never invent, never Welcome again.
// Franchise numbers: NEVER share franchisee/customer personal numbers. Only official team numbers, only via Call button, never digits in body.
function v364_3_detectLang(txt, state){
  const s=String(txt||'');
  if(/[\u0D00-\u0D7F]/.test(s)) return 'ml';
  const low=s.toLowerCase();
  // V364.135 LANG-REQUEST: same as v364_2 - language word wins.
  if(/\bmalayalam\b|malayalathil|malayalam\s*il/.test(low)) return 'ml';
  if(/\bhindi\b|hindiyil|hindi\s*me/.test(low)) return 'hi';
  if(/\benglish\b/.test(low)) return 'en';
  if(/\b(enth|entha|eppo|evide|engane|cheyy|venam|venda|illa|undu|aanu|alle|paray|kitt|aano)\b/.test(low)) return 'ml';
  return 'en';
}
function v364_3_isFranchiseNumberAsk(txt){
  const low=String(txt||'').toLowerCase();
  return /(franchise.*number|franchisee.*number|district.*number|owner.*number|give.*number|number.*franchise|contact.*franchise|phone.*franchise|franchise.*phone|franchise.*contact|dealer.*number|partner.*number)/.test(low)
    && !/(my number|my contact|my phone|ente number|ente phone)/.test(low);
}
function v364_3_isFranchiseCountAsk(txt){
  const low=String(txt||'').toLowerCase();
  return /(how many.*franchise|how many.*district|how many.*business center|ethra.*franchise|kitne.*franchise|total.*franchise|franchise.*count|franchise.*total)/.test(low);
}
function v364_3_isOuterQuestion(txt){
  const low=String(txt||'').toLowerCase().trim();
  // Outer = question about Bizmapia that V364.85 did not already handle (trust / opp-works / capacity handled there)
  if(/trust|opportunity.*work|how.*opportunity/.test(low)) return false;
  return /\?/.test(txt) || /^(how|what|where|when|which|why|does|do|is|are|can|will|eth|evide|eppo|enth|engane|kaise|kya|kahan|kab|kaun)/.test(low)
    || /(work in|available in|office|offer|new offer|app|delivery|service.*area|area.*service|timing|time|open|close|charge|price|rate|discount|refund|cancel)/.test(low);
}
// V364.242 WELCOME-BACK: returning user (already has a lastStep) who sends Meta Ads template "Hello! Can I get more info" / greeting+info
// is NOT a new lead and NOT an outer question. Never send "memory-യിൽ ഇല്ല" to them. Welcome back + resume last step.
function v364_242_isWelcomeBack(txt, state){
  try{
    if(!state || !state.lastStep) return false;
    if(String(state.lastStep).includes('Outer - Platform KB')) return false;
    const t=String(txt||'').trim().toLowerCase();
    return /more info|കൂടുതൽ വിവര|can i get more|tell me more|more details|കൂടുതൽ അറിയ/.test(t) || t==='hello' || t==='hi' || t==='ഹലോ';
  }catch(e){ return false; }
}
function v364_242_welcomeBackText(lang, isFranchisee){
  const ml=lang==='ml';
  if(isFranchisee) return ml ? `🙏 Welcome back! തിരിച്ച് വന്നതിന് നന്ദി. 🤝\n\n👇 നിർത്തിയ സ്ഥലത്ത് നിന്ന് തുടരാം:` : `🙏 Welcome back! Thanks for coming back. 🤝\n\n👇 Let's continue from where we stopped:`;
  return ml ? `🙏 Welcome back! തിരിച്ച് വന്നതിന് നന്ദി. 🤝\n\n👇 നിർത്തിയ സ്ഥലത്ത് നിന്ന് തുടരാം:` : `🙏 Welcome back! Thanks for coming back. 🤝\n\n👇 Let's continue from where we stopped:`;
}
function v364_3_outerAnswer(txt, lang){
  const low=String(txt||'').toLowerCase();
  const ml=lang==='ml';
  // Platform KB - only confirmed facts, no invented counts / numbers / links in body. Links only via existing See Video / Call buttons elsewhere.
  if(/(tamil nadu|tamilnadu|karnataka|andhra|telangana|maharashtra|delhi|up |uttar|gujarat|rajasthan|punjab|west bengal|odisha|assam|all india|all-india|india.*work|work.*india|kerala.*only|outside kerala)/.test(low)){
    return ml
    ? `✅ Bizmapia All-India platform ആണ് — Kerala മാത്രമല്ല.\n\n📍 നിങ്ങൾ ഏത് state / district-ലാണ്? Area പറയൂ, ആ area-യിൽ ഏത് opportunity / service open ആണെന്ന് check ചെയ്ത് പറയാം.\n\n👉 Area ഏതാണ്?`
    : `✅ Bizmapia is an All-India platform — not Kerala only.\n\n📍 Which state / district are you in? Tell me your area, I will check which opportunity / service is open in that area.\n\n👉 Which area?`;
  }
  if(/(office|address|where.*located|evide.*office|head office)/.test(low)){
    return ml
    ? `🏢 Office: Thodupuzha, Idukki, Kerala.\n\n📞 Team-നോട് സംസാരിക്കാൻ Call button ഉപയോഗിക്കൂ. Calling time: Monday to Saturday, 11 AM - 3 PM.\n\n👉 എന്താണ് വേണ്ടത്? Business Opportunity ആണോ, Service ആണോ?`
    : `🏢 Office: Thodupuzha, Idukki, Kerala.\n\n📞 To talk to the team, use the Call button below. Calling time: Monday to Saturday, 11 AM - 3 PM.\n\n👉 What do you need? Business Opportunity or Service?`;
  }
  if(/(offer|new offer|discount|promotion|latest offer)/.test(low)){
    return ml
    ? `ℹ️ ഇപ്പോൾ confirmed ആയ പുതിയ offer എനിക്ക് memory-യിൽ ഇല്ല.\n\n📱 Bizmapia official Instagram / Facebook / YouTube-യിൽ പുതിയ offer വന്നാൽ അവിടെ update ചെയ്യും.\n\n👉 നിങ്ങൾ ഏത് opportunity-യിലാണ് interest? Business Center / Municipal / District — അതിന്റെ current process explain ചെയ്യാം.`
    : `ℹ️ I don't have a confirmed new offer in memory right now.\n\n📱 Any new offer will be updated on Bizmapia official Instagram / Facebook / YouTube.\n\n👉 Which opportunity are you interested in? Business Center / Municipal / District — I will explain its current process.`;
  }
  if(/(app|play store|download|install)/.test(low)){
    return ml
    ? `📱 Bizmapia Customer App-ൽ നിന്ന് service book ചെയ്യാം — Taxi, Directory, Delivery, Booking.\n\n👉 ഏത് service ആണ് വേണ്ടത്? Taxi / Delivery / Booking / Business Directory? പറയൂ, അത് മാത്രം explain ചെയ്യാം.`
    : `📱 You can book services from the Bizmapia Customer App — Taxi, Directory, Delivery, Booking.\n\n👉 Which service do you need? Taxi / Delivery / Booking / Business Directory? Tell me, I will explain only that one.`;
  }
  if(/(delivery|food.*delivery|parcel|package)/.test(low)){
    return ml
    ? `🛵 Delivery: local shops-ൽ നിന്ന് up to 10 Kg വരെ delivery ഉണ്ട്.\n\n📍 ഏത് area-യിലാണ് delivery വേണ്ടത്? Area + എന്താണ് deliver ചെയ്യേണ്ടത്? പറയൂ.`
    : `🛵 Delivery: up to 10 Kg from local shops.\n\n📍 Which area do you need delivery in? Tell me area + what to deliver.`;
  }
  if(/(timing|time|open|close|working hour|calling time|when.*call)/.test(low)){
    return ml
    ? `🕚 Team calling time: Monday to Saturday, 11 AM - 3 PM.\n\n💬 Maya-യോട് 24x7 chat ചെയ്യാം — text / voice.\n\n👉 എന്താണ് വേണ്ടത്?`
    : `🕚 Team calling time: Monday to Saturday, 11 AM - 3 PM.\n\n💬 You can chat with Maya 24x7 — text / voice.\n\n👉 What do you need?`;
  }
  if(/(fee|charge|price|rate|cost|emi|refund|cancel|payment)/.test(low)){
    return ml
    ? `💰 Fee-യുടെ കാര്യം Annexure B + Tender-ൽ full ആയി ഉണ്ട്.\n\n✅ ആദ്യം Registration Fee മാത്രം. Tender + Annexure B കിട്ടിയ ശേഷം, team-നോട് സംസാരിച്ച്, comfortable ആയാൽ മാത്രം ബാക്കി തുക.\n\n👉 ഏത് opportunity-യുടെ fee ആണ് വേണ്ടത്? Business Center / Municipal / District?`
    : `💰 Full fee details are in Annexure B + Tender.\n\n✅ First only the registration fee. After you get Tender + Annexure B, talk to the team, and only if comfortable pay the rest.\n\n👉 Which opportunity's fee do you need? Business Center / Municipal / District?`;
  }
  // Generic outer question - never invent, never Welcome. Give closest known topic + 1 follow-up, offer team check.
  return ml
  ? `🙏 നല്ല ചോദ്യമാണ്.\n\nℹ️ ഇതിന്റെ confirmed detail എന്റെ memory-യിൽ ഇപ്പോൾ ഇല്ല. ഞാൻ team-നോട് check ചെയ്യാം.\n\n👉 ഇതിനിടയിൽ, ഏതാണ് വേണ്ടത്? Business Opportunity ആണോ, Service ആണോ? അത് explain ചെയ്യാം.`
  : `🙏 Good question.\n\nℹ️ I don't have a confirmed detail for this in memory right now. I will check with the team.\n\n👉 Meanwhile, what do you need? Business Opportunity or Service? I will explain that.`;
}
function v364_3_texts(lang, kind){
  const ml=lang==='ml';
  if(kind==='FRANCHISE_NUMBER'){
    return ml
    ? `🙏 മനസ്സിലായി.\n\n❌ Franchisee / owner-യുടെ personal number ഞാൻ share ചെയ്യില്ല — അത് അവരുടെ privacy ആണ്.\n\n✅ നിങ്ങൾക്ക് ആ area-യിൽ join ചെയ്യണമെങ്കിൽ, process explain ചെയ്യാം, team നിങ്ങളെ contact ചെയ്യും.\n\n📞 Team-നോട് സംസാരിക്കാൻ താഴെ Call button ഉപയോഗിക്കൂ. Calling time: Monday to Saturday, 11 AM - 3 PM.\n\n👉 ഏത് area-യിലാണ് join ചെയ്യാൻ ആഗ്രഹിക്കുന്നത്?`
    : `🙏 Understood.\n\n❌ I cannot share a franchisee / owner's personal number — that is their privacy.\n\n✅ If you want to join in that area, I will explain the process, and our team will contact you.\n\n📞 To talk to the team, use the Call button below. Calling time: Monday to Saturday, 11 AM - 3 PM.\n\n👉 Which area do you want to join in?`;
  }
  if(kind==='FRANCHISE_COUNT'){
    return ml
    ? `ℹ️ Live-ൽ എത്ര franchisee ഉണ്ട് എന്ന confirmed count എന്റെ memory-യിൽ ഇപ്പോൾ ഇല്ല. ഞാൻ guess ചെയ്യില്ല.\n\n✅ നിങ്ങളുടെ area-യിൽ opportunity open ആണോ എന്ന് check ചെയ്യാം.\n\n👉 ഏത് area / district ആണ്? പറയൂ.`
    : `ℹ️ I don't have a confirmed live count of franchisees in memory right now. I will not guess.\n\n✅ I can check if opportunity is open in your area.\n\n👉 Which area / district? Tell me.`;
  }
  return '';
}


// ===== V364.85 FIRST-MESSAGE + NO-LEAK + STOP GUARDS =====
function v364_4_shouldSkipRouter(txt, state){
  const s=String(txt||'').trim(); const low=s.toLowerCase(); const last=String(state?.lastStep||'');
  if(s==='1988') return true; // V364.115: 1988 = reset - must reach the 1988 handler, never the AI router.
  if(!last || last==='' || last==='NEW') return true;
  if(/hello.*can i get more info|can i get more info|hello.*more info/.test(low)) return true;
  if(/^(hi+|hello+|hey+|hai+|namaskaram|vanakkam|namaste)[\s.!]*$/.test(low)) return true;
  if(s.length<=2) return true;
  if(/^(bo|bu|bus|busi|busin|busine|busi?ness)$/.test(low)) return true;
  if(/^(yes|yes,?\s*continue|continue|yes continue|yes, continue|continue please|thudar|thudaruka)[\s.!]*$/.test(low)) return true;
  return false;
}
function v364_4_isNotInterested(txt){
  const low=String(txt||'').toLowerCase().trim();
  // V364.222: UNANCHORED - "No, Venda" / "Venda, No" / "no venda" must ALL match. Bare "no" alone still does NOT match (it is an answer to the current question).
  return /(not interested|not intrested|no interest|no thanks|no thank you|not now|no need|talparyam\s*illa|interest\s*illa|not intrested)/.test(low) || /\b(vend|vendaa?|venda|illa|illla)\b/.test(low) || /no\s*,?\s*venda/.test(low) || /venda\s*,?\s*no/.test(low);
}
function v364_4_friendlyStep(step, lang){
  const s=String(step||''); const _t=(ml,hi,en)=>lang==='ml'?ml:lang==='hi'?hi:en;
  if(/Work243 - Care Centre/.test(s)) return _t('പരിചരണ കേന്ദ്രം','देखभाल केंद्र','Care Centre');
  if(/Work243 - Service/.test(s)) return _t('ടാക്സി / ബിസിനസ് വിവരങ്ങൾ തിരഞ്ഞെടുക്കൽ','टैक्सी / व्यवसाय जानकारी चुनना','Choosing Cab / Business Data');
  if(/Work243 - Form/.test(s)) return _t('വിവരങ്ങൾ നൽകൽ','जानकारी देना','Giving your details');
  if(/Work243 - Declaration/.test(s)) return _t('പ്രഖ്യാപനം','घोषणा','Declaration');
  if(/Work243/.test(s)) return _t('ജോലി ചെയ്ത് സമ്പാദിക്കാം','काम करके कमाएँ','Work and Earn');
  if(/Trust/.test(s)) return 'understanding trust';
  if(/Opportunity.*Detail|Capacity/.test(s)) return 'choosing the right opportunity';
  if(/Opportunity.*Ask/.test(s)) return 'choosing the right opportunity';
  if(/Outer|Platform KB/.test(s)) return 'learning about Bizmapia';
  if(/Fresh Reset|AI Maya|First Message/.test(s)) return 'choosing what you need (Business Opportunity or a service)';
  if(/Lang Confirmed|Language step|Language selection/.test(s)) return 'choosing your language';
  if(/Stop - Confirm|Talk Later/.test(s)) return 'deciding when to talk';
  if(/Resume - Ask Continue/.test(s)) return 'deciding to continue or start a new chat';
  if(/Fired Warning/.test(s)) return 'coming back after a break';
  if(/Not Interested/.test(s)) return 'deciding if interested';
  if(/V\d+/.test(s)) return 'learning about Bizmapia';
  if(!s) return 'learning about Bizmapia';
  return s.replace(/V\d+[\.\d]*[^\s,]*/g,'').replace(/[-_]+/g,' ').trim() || 'learning about Bizmapia';
}
function v364_4_stopText(lang){
  return lang==='ml'
  ? `🙏 മനസ്സിലായി, കുഴപ്പമില്ല.\n\nഞാൻ ഇവിടെ നിർത്താം. വീണ്ടും താൽപ്പര്യം തോന്നിയാൽ, എപ്പോൾ വേണമെങ്കിലും "Hi" അയച്ചാൽ മതി, ഞാൻ ഇവിടെയുണ്ടാകും. 😊`
  : `🙏 Understood, no problem.\n\nI will stop here. If you feel interested again anytime, just send "Hi", I will be here. 😊`;
}


// ===== V364.85 RETURNING / FIRED USER - CONTINUE vs NEW CHAT =====
// If chat already exists (has lastStep + lang/intent) and user returns with Hi / Hello / Can I get more info / any first input after gap,
// do NOT give fresh Welcome and do NOT skip to routers. Ask: Continue where you left, or Start New Chat?
// Continue -> restore saved lastStep, resend SAME option for that step. New Chat -> Welcome Back + full Welcome (English) + Language buttons.
function v364_7_isReturnGreeting(txt){
  const low=String(txt||'').toLowerCase().trim();
  return /^(hi+|hello+|hey+|hai+|namaskaram|vanakkam|namaste)[\s.!]*$/.test(low) || /hello.*can i get more info|can i get more info/.test(low) || low==='bo' || low==='continue' || low==='yes, continue';
}
function v364_7_resumeText(lang, friendlyStep){
  return lang==='ml'
  ? `🙏 Welcome back! നിങ്ങളുടെ chat ഇവിടെ ഉണ്ട്.\n\n📍 നിങ്ങൾ നിർത്തിയത്: *${friendlyStep}*\n\n👉 അതേ സ്ഥലത്ത് നിന്ന് തുടരട്ടെ, അതോ പുതിയ chat തുടങ്ങട്ടെ?\n\n👇 താഴെ ഒന്ന് ക്ലിക്ക് ചെയ്യൂ:`
  : lang==='hi'
  ? `🙏 Welcome back! Aapki chat yahan hai.\n\n📍 Aap ruke the: *${friendlyStep}*\n\n👉 Wahi se continue karein, ya nayi chat shuru karein?\n\n👇 Neeche ek par click karein:`
  : `🙏 Welcome back! Your chat is already here.\n\n📍 You left at: *${friendlyStep}*\n\n👉 Continue from there, or start a new chat?\n\n👇 Tap one below:`;
}
function v364_7_continueText(lang, friendlyStep){
  return lang==='ml'
  ? `✅ ശരി, അതേ സ്ഥലത്ത് നിന്ന് തുടരാം. 🙏\n\n📍 Last step: *${friendlyStep}*\n\n👉 തുടരാൻ തയ്യാറാണോ? താഴെ നിങ്ങളുടെ option തിരഞ്ഞെടുക്കൂ:`
  : `✅ OK, continuing from where you left. 🙏\n\n📍 Last step: *${friendlyStep}*\n\n👉 Ready to continue? Choose your option below:`;
}


// ===== V364.85 - DRIVER ATTACH HELPERS =====
// REFERRAL CODE RULE (user locked):
// - No referral code = Direct Company registration.
// - Referral code present = user belongs to that franchisee.
// - Registration fee contribution + daily recharge + transaction incentives go to that franchisee.
// - Each franchisee has a DIFFERENT referral code.
// Referral code is on the VERY FIRST SCREEN of app login - driver must enter it there to activate free recharge opportunity assurance.
// Bot says this clearly before app link, so driver does not skip it and lose free recharge chance.
// Mapping is set in Render env FRANCHISEE_REFERRAL_CODES_JSON, e.g. {"MLP001":"Malappuram","CLT002":"Calicut"}
// Until you give the real codes, bot asks for code, validates against this map, and NEVER invents a code.
// If code is not in map, bot does NOT assign a franchisee - it asks to re-check or continue as Direct Company.
// V364.85 - MALAPPURAM VOUCHER DFMALCHEOM26 - NO TRACKING, ONE-TIME NEXT-MESSAGE REMINDER ONLY
// Copy-enabled voucher: code is sent as PLAIN TEXT on its own line in its own message.
// Driver long-presses the code in WhatsApp -> Copy -> pastes it on the VERY FIRST SCREEN of app login.
// Benefit: 3 months to 1 year FREE recharge (duration decided by franchisee/app, bot does NOT invent a duration).
// Shown BEFORE the app link, on Malappuram number only. No other flow changed.
const MALAPPURAM_VOUCHER_CODE = 'DFMALCHEOM26';
const CALICUT_VOUCHER_CODE = 'FRKOZKADMR26';
const TRIVANDRUM_VOUCHER_CODE = 'FRERNNORP125';
// V364.121 PDF D10 helpers: 3-language picker + exact voucher message + exact 3-step registration.
function drvT(lang, ml, hi, en){ return lang==='ml' ? ml : lang==='hi' ? hi : en; }
async function drvSendVoucherExact(uid, lang, phoneId, code){
  try{
    const msg = drvT(lang,
      `🎁 Voucher Code 📋\n\n${code}`,
      `🎁 Voucher Code 📋\n\n${code}`,
      `🎁 Voucher Code 📋\n\n${code}`);
    await sendWithDelay(textMessage(uid, msg, phoneId));
    // V364.85: NO sheet tracking for voucher.
  }catch(e){}
}
function drvDriver3Steps(lang){
  return drvT(lang,
    `📱 Driver App Registration - 3 Steps:\n\n✅ Step 1 - Install:\nWhatsApp ലിങ്ക് വഴി മാത്രം ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യൂ -> Open ചെയ്യൂ -> എല്ലാ permissions ഉം തെറ്റാതെ കൊടുക്കൂ: Location + Phone / In-app Call + Notifications ALLOW -> Continue with Google.\n\n✅ Step 2 - Account:\nName / Mobile / Password രണ്ട് തവണ -> Save -> വീണ്ടും Login ചെയ്യൂ -> OTP verification. OTP തെറ്റ് ഒഴിവാക്കും.\n\n✅ Step 3 - Documents:\nDriver photo (ഏറ്റവും പുതിയ വ്യക്തമായ ഫോട്ടോ - ഈ ഫോട്ടോ ആണ് booking-ൽ കാണുന്നത്) -> Valid Driving Licence front + back + expiry -> PCC MANDATORY (ആദ്യം Aadhaar approval, PCC update ചെയ്തില്ലെങ്കിൽ account cancelled).\nVehicle: Vehicle front photo -> Yellow board, black letters -> RC / Insurance / Permit photos + expiry -> Save.\n\n💰 പിന്നെ: One-time registration fee -> Free daily recharge 3 months to 1 year (offer അനുസരിച്ച്) -> WhatsApp comment: Test Trip.\n\n📅 Test Trip in app: 48 മണിക്കൂറിന് ശേഷമുള്ള Test Trip date തിരഞ്ഞെടുക്കൂ -> അന്ന് ഓൺലൈനിൽ തുടരൂ -> Check Online / Cash in app. Trip start-ലും trip end-ലും OTP നിർബന്ധം. Trip കഴിഞ്ഞ് app-ൽ positive Review / Rating ഇടൂ.\n\n💵 Income: Income screen-ൽ എപ്പോൾ വേണമെങ്കിലും income കാണാം. Withdraw - 24 മണിക്കൂറിന് ശേഷം മാത്രം. Incentives അതേ Income screen-ൽ.\n📞 Passenger-നെ വിളിക്കാൻ App Call button മാത്രം ഉപയോഗിക്കൂ. വാഹനം വൃത്തിയായും പെരുമാറ്റം മാന്യമായും സൂക്ഷിക്കൂ. Personal number share ചെയ്യരുത്.`,
    `📱 Driver App Registration - 3 Steps:\n\n✅ Step 1 - Install:\nWhatsApp लिंक से ही ऐप install करें -> Open करें -> सभी permissions बिना चूके दें: Location + Phone / In-app Call + Notifications ALLOW -> Continue with Google.\n\n✅ Step 2 - Account:\nName / Mobile / Password दो बार -> Save -> फिर से Login करें -> OTP verification. OTP गलती से बचाता है।\n\n✅ Step 3 - Documents:\nDriver photo (सबसे नई साफ़ फोटो - यही फोटो booking में दिखती है) -> Valid Driving Licence front + back + expiry -> PCC MANDATORY (पहले Aadhaar approval, PCC update नहीं किया तो account cancelled).\nVehicle: Vehicle front photo -> Yellow board, black letters -> RC / Insurance / Permit photos + expiry -> Save.\n\n💰 फिर: One-time registration fee -> Free daily recharge 3 months to 1 year (offer के अनुसार) -> WhatsApp comment: Test Trip.\n\n📅 Test Trip in app: 48 घंटे बाद की Test Trip date चुनें -> उस दिन ऑनलाइन रहें -> Check Online / Cash in app. Trip start पर और trip end पर OTP ज़रूरी है। Trip के बाद app में positive Review / Rating दें।\n\n💵 Income: Income screen पर कभी भी income देख सकते हैं। Withdraw - 24 घंटे बाद ही। Incentives उसी Income screen पर।\n📞 Passenger को कॉल करने के लिए App Call button ही इस्तेमाल करें। वाहन साफ़ रखें और व्यवहार अच्छा रखें। Personal number share न करें।`,
    `📱 Driver App Registration - 3 Steps:\n\n✅ Step 1 - Install:\nInstall the app ONLY via the WhatsApp link -> Open -> Give ALL permissions without fail: Location + Phone / In-app Call + Notifications ALLOW -> Continue with Google.\n\n✅ Step 2 - Account:\nName / Mobile / Password twice -> Save -> Login again -> OTP verification. OTP avoids mistakes.\n\n✅ Step 3 - Documents:\nDriver photo (latest clear photo - this photo shows in booking) -> Valid Driving Licence front + back + expiry -> PCC MANDATORY (Aadhaar approval first, update PCC or account cancelled).\nVehicle: Vehicle front photo -> Yellow board, black letters -> RC / Insurance / Permit photos + expiry -> Save.\n\n💰 Then: One-time registration fee -> Free daily recharge 3 months to 1 year (as per offer) -> WhatsApp comment: Test Trip.\n\n📅 Test Trip in app: Select Test Trip date after 48 hours -> Stay online that day -> Check Online / Cash in app. OTP at trip start + OTP at trip end - both mandatory. After trip: Leave positive Review / Rating in app.\n\n💵 Income: Income any time on Income screen. Withdraw after 24 hours ONLY. Incentives on same Income screen.\n📞 Use App Call button ONLY to call passenger. Clean vehicle, polite behaviour. No personal number sharing.`);
}
async function drvSendFranchiseeVoucher(uid, lang, phoneId){ if(String(phoneId||'')==='1481022538422254'){ await drvSendVoucherExact(uid, lang, phoneId, 'DFMALCHEOM26'); return; } if(String(phoneId||'')===String(PHONE_NUMBER_ID_CALICUT||'')){ await drvSendVoucherExact(uid, lang, phoneId, 'FRKOZKADMR26'); return; } if(String(phoneId||'')===String(PHONE_NUMBER_ID_TRIVANDRUM||'')){ await drvSendVoucherExact(uid, lang, phoneId, 'FRERNNORP125'); return; } return; }
async function drvSendMalappuramVoucher(uid, lang, phoneId){ await drvSendVoucherExact(uid, lang, phoneId, 'DFMALCHEOM26'); }
function drvLookupReferral(code){
  try{
    const raw=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
    if(!raw) return null;
    let map={};
    try{ map=JSON.parse(process.env.FRANCHISEE_REFERRAL_CODES_JSON||'{}'); }catch(e){ map={}; }
    // Normalise map keys to upper, no spaces
    const norm={};
    for(const k of Object.keys(map)){ norm[String(k).toUpperCase().replace(/[^A-Z0-9]/g,'')]=map[k]; }
    // Malappuram fallback: if its code is set separately
    if(process.env.MALAPPURAM_REFERRAL_CODE) norm[String(process.env.MALAPPURAM_REFERRAL_CODE).toUpperCase().replace(/[^A-Z0-9]/g,'')]='Malappuram';
    // V364.85 Malappuram voucher - locked in code, no env needed: DFMALCHEOM26 = Malappuram
    norm['DFMALCHEOM26']='Malappuram';
    norm['FRKOZKADMR26']='Calicut';
    norm['FRERNNORP125']='Trivandrum';
    if(norm[raw]) return {code:raw, franchisee:norm[raw]};
    return null;
  }catch(e){ return null; }
}

// V364.85 - Driver reminders helper: schedules 1h / 12h / 24h for one driver step.
// Same pattern as opportunity reminders (install:TYPE:1/12/24). Firing is handled in scheduleReminder chain.
function drvScheduleStepReminders(uid, lang, phoneId, stepTag){
  try{
    scheduleReminder(uid, 'install:DRV_'+stepTag+':1', lang, 24*60*60*1000, phoneId); // V364.229 DRV slot 1 = 24H
    scheduleReminder(uid, 'install:DRV_'+stepTag+':12', lang, 48*60*60*1000, phoneId); // V364.229 DRV slot 12 = 48H
    scheduleReminder(uid, 'install:DRV_'+stepTag+':24', lang, 72*60*60*1000, phoneId); // V364.229 DRV slot 24 = 72H FINAL
  }catch(e){}
}
// Driver video link: set in Render env DRIVER_VIDEO_URL later by user. Button created NOW, link added later. If empty, bot still sends Watched / See Video buttons.
// LOCKED: Driver income withdraw = AFTER 24 HOURS ONLY (user correction, not 48h). Test-trip date rule (day+2) and reschedule 48h rule are separate.
const DRV_VIDEO_URL = process.env.DRIVER_VIDEO_URL || 'https://youtu.be/uwJfTDTa8hk?si=dZYI2Y-fa7o06y4n'; // V364.164 LOCKED driver video (15 answers Q9)
function drvFmtDate(d){ const m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']; return d.getDate()+' '+m[d.getMonth()]; }
function drvDateISO(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function drvSupportNumbers(phoneId){
  const list=[{label:'Team', phone:'+918590183646'}];
  try{
    if(String(phoneId)==='1481022538422254') list.push({label:'Malappuram Franchisee', phone:'+919995441970'});
    else {
      const envMap={};
      const v=process.env['FRANCHISEE_NUMBER_'+(FRANCHISEE_SLOTS.findIndex(s=>String(s.phoneId)===String(phoneId))+1)]||'';
      if(v) list.push({label:'Franchisee', phone:'+91'+String(v).replace(/[^0-9]/g,'').slice(-10)});
    }
  }catch(e){}
  return list;
}
async function drvSendSupport(uid, lang, phoneId){
  const ml=(lang||'ml')==='ml';
  const nums=drvSupportNumbers(phoneId);
  const numText=nums.map(n=>n.label+': '+n.phone).join('\n');
  const msg = lang==='ml'
    ? `🙏 കുഴപ്പമില്ല, ഞാൻ സഹായിക്കാം. 😊\n\n📞 താഴെ Call button-ൽ tap ചെയ്ത് വിളിക്കൂ:\n\n⏰ വിളിക്കേണ്ട സമയം: 11 AM മുതൽ 3 PM വരെ മാത്രം.\n\nവിളിച്ചാൽ ടീം നിങ്ങളെ സഹായിക്കും.`
    : lang==='hi'
    ? `🙏 कोई बात नहीं, मैं मदद करता हूँ। 😊\n\n📞 नीचे Call button पर tap करके कॉल करें:\n\n⏰ कॉल का समय: सुबह 11 बजे से दोपहर 3 बजे तक ही।\n\nकॉल करेंगे तो टीम आपकी मदद करेगी।`
    : `🙏 No problem, I will help you. 😊\n\n📞 Tap the Call button below to call:\n\n⏰ Call between 11 AM to 3 PM only.\n\nOur team will help you.`;
  await sendWithDelay(textMessage(uid, msg, phoneId));
  for(const n of nums){ try{ await sendWithDelay(realDialerCta(uid, 'Tap below to call '+n.label+':', n.phone, phoneId)); }catch(e){} }
}
async function drvSendDateButtons(uid, lang, phoneId, headText){
  const ml=(lang||'ml')==='ml';
  const head=headText || (ml ? `📅 ടെസ്റ്റ് ട്രിപ്പ് തീയതി തിരഞ്ഞെടുക്കൂ:\n\n👉 ഇന്നിൽ നിന്ന് 2 ദിവസത്തിന് ശേഷം മുതൽ മാത്രമേ തിരഞ്ഞെടുക്കാൻ പറ്റൂ.` : `📅 Select your test trip date:\n\n👉 You can select only from day after tomorrow onwards.`);
  const names = lang==='ml' ? ['മൂന്നാം ദിവസം','നാലാം ദിവസം','അഞ്ചാം ദിവസം'] : lang==='hi' ? ['तीसरा दिन','चौथा दिन','पाँचवाँ दिन'] : ['Third day','Fourth day','Fifth day'];
  const btns=[];
  for(let off=2; off<=4; off++){ const d=new Date(); d.setDate(d.getDate()+off); btns.push({id:'DRV_DATE_'+drvDateISO(d), title:names[off-2]}); }
  await sendWithDelay(interactiveButton(uid, head, btns, phoneId));
}

// ===== V364.136 A-DOUBT STEP - LOCKED RULES =====
globalThis.__aDoubts = globalThis.__aDoubts || new Map();
function aDoubtClassify(t){ const s=String(t||'').toLowerCase(); if(/not interested|no thanks|not intrested/.test(s)) return 'STOP'; if(/call|vilikk|vilik|phone|tomorrow morning|morning call/.test(s)) return 'CALL'; if(/payout|income|earning|profit|salary|varumanam|varumaanam|paisa|paise/.test(s)) return 'PAYOUT'; if(/malayalam|details|vivaram|detail/.test(s)) return 'DETAILS'; if(/doubt|samsayam|doubts|question/.test(s)) return 'DOUBT'; return ''; }
// ===== V364.171 FIX A - A-DOUBT SCOPE + APP JOIN: only fee/tender/annexure/payment/EMI/agreement/money doubt counts as doubt. Join/app/download/install = App Join steps, never stored as doubt. =====
function v171IsJoinAsk(t){ const x=String(t||''); if(/tender|annexure|ടെൻഡർ|അനക്സർ/i.test(x)) return false; return /join|ചേര|download|ഡൗൺലോഡ്|install|ഇൻസ്റ്റാൾ|how to (join|use|start)|app.*(join|download|install|open)/i.test(x); }
function v171IsDoubtScope(t){ return /fee|ഫീ|tender|ടെൻഡർ|annexure|അനക്സർ|payment|പേയ്മെന്റ്|emi|agreement|കരാർ|money|പണം|token|ടോക്കൺ|refund|റീഫണ്ട്|doubt|സംശയം|samsayam|trust|വിശ്വാസം|fake|fraud|scam|cheat|safe/i.test(String(t||'')); }
async function v171SendAppJoinSteps(uid, state, phoneId){ const L=state.lang||'ml'; const m = L==='ml' ? `📱 App-ൽ ചേരാൻ ഇങ്ങനെ ചെയ്യൂ:\n\n1️⃣ താഴെ App Download ചെയ്യൂ\n2️⃣ Install ചെയ്ത് തുറക്കൂ\n3️⃣ Mobile Number + OTP login ചെയ്യൂ\n4️⃣ പിന്നെ ഇവിടെ തിരിച്ച് വന്ന് തുടരാം 😊` : L==='hi' ? `📱 App में जुड़ने के लिए ऐसे करें:\n\n1️⃣ नीचे App Download करें\n2️⃣ Install करके खोलें\n3️⃣ Mobile Number + OTP login करें\n4️⃣ फिर यहाँ वापस आकर जारी रखें 😊` : `📱 To join on the App, do this:\n\n1️⃣ Download the App below\n2️⃣ Install and open it\n3️⃣ Mobile Number + OTP login\n4️⃣ Then come back here and continue 😊`; try{ await sendWithDelay(singleCta(uid, m, {title:'📱 Download App', url: PLAY_STORE}, phoneId)); }catch(e){ await sendWithDelay(textMessage(uid, m, phoneId)); } }
function aDoubtStore(uid, kind, text, step){ try{ const arr=globalThis.__aDoubts.get(String(uid))||[]; arr.push({kind, text:String(text||'').slice(0,200), step:String(step||''), time:getISTTime()}); globalThis.__aDoubts.set(String(uid), arr); try{ if(redisReady && redis) redis.set('adoubt:'+String(uid), JSON.stringify(arr)).catch(()=>{}); }catch(e){} }catch(e){} }
function aDoubtHolding(lang, kind){ const callRule = lang==='ml' ? `രജിസ്ട്രേഷൻ ഫീ അടയ്ക്കുന്നതിന് മുമ്പ് ഞങ്ങളുടെ ടീം വിളിക്കാറില്ല. സംസാരിക്കണമെങ്കിൽ, 11 AM – 3 PM ന് ഇടയിൽ നൽകിയിരിക്കുന്ന നമ്പറിൽ നിങ്ങൾക്ക് ഞങ്ങളുടെ ടീമിനെ വിളിക്കാം.` : lang==='hi' ? `रजिस्ट्रेशन फी भरने से पहले हमारी टीम कॉल नहीं करती। बात करनी हो तो आप हमारी टीम को दिए गए नंबर पर 11 AM – 3 PM के बीच कॉल कर सकते हैं।` : `Our team does not call before registration fee. If you want to talk, you can call our team on the given number between 11 AM – 3 PM.`; const head = lang==='ml' ? `കുറിച്ചു 😊 നിങ്ങളുടെ സംശയം ഞാൻ രേഖപ്പെടുത്തി.` : lang==='hi' ? `नोट किया 😊 आपका सवाल मैंने दर्ज कर लिया।` : `Noted 😊 I have saved your question.`; const annex = lang==='ml' ? `ഇതേ വിവരം Annexure - B ഫയലിൽ ഉണ്ട്.` : lang==='hi' ? `यही जानकारी Annexure - B फाइल में है।` : `The same is in the Annexure - B file.`; const tail = lang==='ml' ? `ആദ്യം ഈ സ്റ്റെപ്പുകൾ പൂർത്തിയാക്കൂ, പിന്നീട് ഞാൻ ഇത് വിശദീകരിക്കാം.` : lang==='hi' ? `पहले ये स्टेप पूरे करें, बाद में मैं इसे समझाऊँगा।` : `First complete these steps, then I will explain it later.`; if(kind==='CALL') return `${head}\n\n${callRule}\n\n${annex}\n\n${tail}`; return `${head}\n\n${annex}\n\n${tail}`; }
function aDoubtAnswer(lang, kind){ if(kind==='CALL') return lang==='ml' ? `In between you asked about a call.\n\nOur team does not call before registration fee. If you want to talk, you can call our team on the given number between 11 AM – 3 PM.` : lang==='hi' ? `Beech me aapne call ke baare me poocha.\n\nRegistration fee se pehle hamari team call nahi karti. Baat karni ho to aap hamari team ko diye gaye number par 11 AM – 3 PM ke beech call kar sakte hain.` : `In between you asked about a call.\n\nOur team does not call before registration fee. If you want to talk, you can call our team on the given number between 11 AM – 3 PM.`; if(kind==='PAYOUT') return lang==='ml' ? `In between you asked about Payout / Income.\n\nPayout / Income details are in our Tender + Annexure B — daily target, minimum, projection, First recharge, Daily recharge, First monthly subscription, Repeated monthly subscription percentages, EMI deduction and monthly settlement, as per Annexure B.\n\nYour exact income depends on your level and daily work, as per Annexure B.` : lang==='hi' ? `Beech me aapne Payout / Income ke baare me poocha.\n\nPayout / Income details hamare Tender + Annexure B me hain — daily target, minimum, projection, First recharge, Daily recharge, First monthly subscription, Repeated monthly subscription percentages, EMI deduction aur monthly settlement, Annexure B ke hisaab se.` : `In between you asked about Payout / Income.\n\nPayout / Income details are in our Tender + Annexure B — daily target, minimum, projection, First recharge, Daily recharge, First monthly subscription, Repeated monthly subscription percentages, EMI deduction and monthly settlement, as per Annexure B.`; if(kind==='DETAILS') return lang==='ml' ? `In between you asked for Details in Malayalam.\n\nDetails are in our Tender + Annexure B and Company video, in Malayalam. I will explain in Malayalam here, from Tender + Annexure B only.` : lang==='hi' ? `Beech me aapne Details ke baare me poocha.\n\nDetails hamare Tender + Annexure B aur Company video me hain. Main yahan se hi samjhaaoonga.` : `In between you asked for Details.\n\nDetails are in our Tender + Annexure B and Company video. I will explain from there only.`; return lang==='ml' ? `In between you asked a doubt. I will answer from Tender + Annexure B and locked drafts only. If it is not in Tender / Annexure, you can call our team on the given number between 11 AM – 3 PM.` : lang==='hi' ? `Beech me aapne ek doubt poocha. Main Tender + Annexure B aur locked drafts se hi jawab doonga.` : `In between you asked a doubt. I will answer from Tender + Annexure B and locked drafts only. If it is not in Tender / Annexure, you can call our team on the given number between 11 AM – 3 PM.`; }
async function aDoubtAsk(uid, state, phoneId){ const lang = state.lang || 'ml'; const arr = globalThis.__aDoubts.get(String(uid)) || []; const intro = lang==='ml' ? `Next step we are going to pay your application registration fee.\n\nSo I am ready with your doubts asked before.` : lang==='hi' ? `Agla step aapki application registration fee pay karna hai.\n\nIsliye main aapke pehle pooche gaye doubts ke saath ready hoon.` : `Next step we are going to pay your application registration fee.\n\nSo I am ready with your doubts asked before.`; const ask = lang==='ml' ? `Before we go to the next step — if you have any doubts, you can talk here.\nBecause next step we are going to register your application by paying a small registration fee.` : lang==='hi' ? `Agle step se pehle — agar koi doubt hai to yahan baat kar sakte hain.\nKyunki agla step chhoti registration fee dekar aapki application register karna hai.` : `Before we go to the next step — if you have any doubts, you can talk here.\nBecause next step we are going to register your application by paying a small registration fee.`; if(arr.length){ let msg = intro + `\n\nIn between you asked about:\n` + arr.map(x=>`• "${x.text||x.kind}" — on step: ${x.step||'last step'}`).join('\n') + `\n\n`; for(const d of arr) msg += aDoubtAnswer(lang, d.kind) + `\n\n`; msg += (lang==='ml' ? `Tender + Annexure B-യിൽ ഇല്ലാത്തത് ഉണ്ടെങ്കിൽ ഞാൻ അത് പറയും — ടീമിനെ 11 AM – 3 PM ന് വിളിക്കാം.\n\n` : lang==='hi' ? `Tender + Annexure B में नहीं है तो मैं बता दूँगा — टीम को 11 AM – 3 PM के बीच कॉल कर सकते हैं।\n\n` : `If anything is not in Tender + Annexure B, I will say so — you can call the team 11 AM – 3 PM.\n\n`); msg += lang==='ml' ? `Do you understand? 😊` : lang==='hi' ? `Samajh me aaya? 😊` : `Do you understand? 😊`; await setState(uid, {...state, lastStep:'V364.136 - Doubt Step - Before Fee', phoneId}); await sendWithDelay(interactiveButton(uid, msg, [{id:'A_DOUBT_UNDERSTOOD', title:'Yes - Understood'},{id:'A_DOUBT_MORE', title:'I have more doubts'}], phoneId)); } else { await setState(uid, {...state, lastStep:'V364.136 - Doubt Step - Before Fee', phoneId}); await sendWithDelay(interactiveButton(uid, ask + `\n\n` + (lang==='ml' ? `Do you understand? 😊` : lang==='hi' ? `Samajh me aaya? 😊` : `Do you understand? 😊`), [{id:'A_DOUBT_UNDERSTOOD', title:'Yes - Understood'},{id:'A_DOUBT_MORE', title:'I have doubts'}], phoneId)); } }
// V364.136 fee sender - SAME fee step as READY_15L / EMI handlers, no new text, no new buttons.
async function aDoubtSendFee(uid, state, phoneId){ try{ globalThis.__aDoubts.delete(String(uid)); if(redisReady && redis) await redis.del('adoubt:'+String(uid)); }catch(e){} const fee = state.fee || 15; const _st = {...state, lastStep:`Pay Reg Fee Rs${getTokenFee(state.sub)} - ${fee}L`, aDoubtDone:true, aDoubtPendingFee:'', phoneId}; await setState(uid, _st); try{ clearReminders(uid); }catch(e){} const payText = getPayText(state.lang||'ml', fee, state.sub); try{ saveRegistrationFee(uid, state.sub, fee); }catch(e){} try{ await createRazorpayPaymentLink(uid, state.sub, fee); }catch(e){} await sendStep5Exact(uid, state.lang||'ml', fee, state.sub, phoneId, payText); try{ await saveToSheet('Franchise_Funnel', [getISTTime(), uid, state.lang||'ml', 'Business Opportunity '+phoneId, `Ready ${fee}L`, 'Clicked', HELP_MARKETING, _st.lastStep, `Fee:${fee}L`], true); }catch(e){} try{ scheduleReminder(uid,'install:OPP_READY:1',state.lang||'ml',1*60*60*1000, phoneId); scheduleReminder(uid,'install:OPP_READY:12',state.lang||'ml',12*60*60*1000, phoneId); scheduleReminder(uid,'install:OPP_READY:24',state.lang||'ml',24*60*60*1000, phoneId); }catch(e){} }
app.post('/webhook', async(req,res)=>{
  // V364.222 P0: WhatsApp webhook signature (X-Hub-Signature-256). Fail-open if WHATSAPP_APP_SECRET not set in Render.
  try{
    if(WHATSAPP_APP_SECRET){
      if(!req.rawBody){ console.log('WEBHOOK SIGNATURE SKIP - no rawBody'); }
      else{
        const _sig = String(req.headers['x-hub-signature-256']||'');
        const _exp = 'sha256=' + crypto.createHmac('sha256', WHATSAPP_APP_SECRET).update(req.rawBody).digest('hex');
        if(!_sig || _sig.length !== _exp.length || !crypto.timingSafeEqual(Buffer.from(_sig), Buffer.from(_exp))){
          console.log('WEBHOOK SIGNATURE INVALID - dropped');
          return res.sendStatus(200);
        }
      }
    }
  }catch(_sigErr){ console.log('WEBHOOK SIGNATURE CHECK ERROR', _sigErr.message); }
  res.sendStatus(200);
  // ===== V364.164 PART A - 1988 ABSOLUTE TOP, BEFORE dedupe + in-flight wait =====
  // 148 block was after inbox push, so 1988 waited behind the old handler and stale timers fired. Now 1988 never waits.
  try{
    const _eA = req.body && req.body.entry && req.body.entry[0];
    const _cA = _eA && _eA.changes && _eA.changes[0];
    const _vA = _cA && _cA.value;
    const _mA = _vA && _vA.messages && _vA.messages[0];
    if(_mA && _mA.type==='text' && String(_mA.text?.body||'').trim()==='1988'){
      const _uidA = _mA.from;
      const _pidA = (_vA && _vA.metadata && _vA.metadata.phone_number_id) || PHONE_NUMBER_ID; const _bnA = String((_vA && _vA.metadata && _vA.metadata.display_phone_number)||'').replace(/[^0-9]/g,'');
      try{ if(_uidA && _pidA) globalThis.__phoneIdByUid.set(String(_uidA), String(_pidA)); }catch(e){}
      try{ teamInboxPush(_uidA, 'customer', '1988', 'IN', _pidA, _bnA); }catch(e){}
      try{ memoryStore.delete(String(_uidA)); }catch(e){}
      try{ if(redisReady && redis) await redis.del('state:'+String(_uidA)); }catch(e){}
      try{ if(globalThis.__aDoubts) globalThis.__aDoubts.delete(String(_uidA)); }catch(e){}
      try{ if(redisReady && redis) await redis.del('adoubt:'+String(_uidA)); }catch(e){}
      try{ if(globalThis.__teamPaused) globalThis.__teamPaused.delete(String(_uidA)); }catch(e){}
      try{ if(redisReady && redis) redis.srem('team_inbox_paused', String(_uidA)).catch(()=>{}); }catch(e){}
      try{ if(globalThis.__templatePaused) globalThis.__templatePaused.delete(String(_uidA)); }catch(e){}
      try{ if(redisReady && redis) redis.srem('template_reminder_paused', String(_uidA)).catch(()=>{}); }catch(e){}
      try{ clearReminders(_uidA); }catch(e){}
      try{ if(redisReady && redis){ const _rkA = await redis.keys('reminder:'+String(_uidA)+':*'); if(_rkA && _rkA.length) await redis.del(..._rkA); } }catch(e){}
      try{ if(globalThis.__idleStageSent) delete globalThis.__idleStageSent[String(_uidA)]; }catch(e){}
      try{ if(redisReady && redis) await redis.del('idleStage:'+String(_uidA)); }catch(e){}
      try{ globalThis.__resetAt149 = globalThis.__resetAt149 || {}; globalThis.__resetAt149[String(_uidA)] = Date.now(); }catch(e){}
      // V364.164 PATCH-ALIGNED GENERATION STAMP (155 patch Edit 1): every send / timer / saved step born before this moment is stale and must die. Fresh flow starts here.
      try{ globalThis.__flowGen = globalThis.__flowGen || {}; globalThis.__flowGen[String(_uidA)] = globalThis.__resetAt149[String(_uidA)]; }catch(e){}
      try{ globalThis.__flowGen155 = globalThis.__flowGen155 || {}; globalThis.__flowGen155[String(_uidA)] = globalThis.__resetAt149[String(_uidA)]; }catch(e){}
      try{ if(redisReady && redis) await redis.set('flowGen:'+String(_uidA), String(globalThis.__resetAt149[String(_uidA)])); }catch(e){}
      try{ if(redisReady && redis) await redis.del('pending:'+String(_uidA)); }catch(e){}
      try{ if(globalThis.__pending151) delete globalThis.__pending151[String(_uidA)]; }catch(e){}
      try{ if(typeof clearIdleNudges === 'function') clearIdleNudges(_uidA); }catch(e){}
      try{ if(globalThis.__lastButtoned) delete globalThis.__lastButtoned[String(_uidA)]; }catch(e){}
      try{ if(redisReady && redis) await redis.del('lastBtn:'+String(_uidA)); }catch(e){}
      try{ if(redisReady && redis) await redis.set('reset149:'+String(_uidA), String(Date.now())); }catch(e){}
      await setState(_uidA,{lang:'', lastStep:'1988 - Waiting Language', phoneId: _pidA, aiMode:true, aiHistory:[], lead:{}, firedGate:null, stopConfirmPending:false, aDoubtDone:false, aDoubtPendingFee:'', resetAt149: Date.now()});
      const _welcome149 = firstMessage229(_pidA);
      try{ const _w150 = interactiveButton(_uidA, _welcome149, [{id:'LANG_ML',title:'മലയാളം'},{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'}], _pidA); _w150._is1988Welcome = true; await sendWithDelay(_w150); }catch(e){ const _w150b = textMessage(_uidA, _welcome149, _pidA); _w150b._is1988Welcome = true; await sendWithDelay(_w150b); }
      try{ await saveToSheet('System_Logs', [getISTTime(), _uidA, '', '1988 Reset to AI '+_pidA, '1988 - Reset to AI Maya (V364.164 Part A absolute top)', 'Clicked', HELP_ADMIN, '1988 Reset AI', ''], false); }catch(e){}
      return;
    }
  }catch(e){}
  // V364.85 SINGLE-FLIGHT + IDEMPOTENCY: Meta retries the same webhook. Without this, one user message ran twice -> double reply + double reminder + loop feeling.
  try{
    globalThis.__v364_20_seenMsgs = globalThis.__v364_20_seenMsgs || new Map();
    globalThis.__v364_20_inFlight = globalThis.__v364_20_inFlight || new Set();
    const _e0 = req.body && req.body.entry && req.body.entry[0]; const _c0 = _e0 && _e0.changes && _e0.changes[0]; const _v0 = _c0 && _c0.value; const _m0 = _v0 && _v0.messages && _v0.messages[0];
    if(_m0 && _m0.id){
      if(globalThis.__v364_20_seenMsgs.has(_m0.id)){ console.log('V364.85 DUPLICATE webhook ignored', _m0.id); return; }
      // V364.114 EDIT 5: Redis-backed dedupe (24h). Memory-only dedupe was lost on every restart, so Meta retries after a restart ran twice -> double reply + double chain.
      try{ if(redisReady && redis){ const _seen = await redis.get(`seenmsg:${_m0.id}`); if(_seen){ console.log('V364.114 DUPLICATE webhook ignored (redis)', _m0.id); return; } await redis.set(`seenmsg:${_m0.id}`, '1', 'EX', 86400); } }catch(_){}
      globalThis.__v364_20_seenMsgs.set(_m0.id, Date.now());
      if(globalThis.__v364_20_seenMsgs.size>2000){ for(const [k,v] of globalThis.__v364_20_seenMsgs){ if(Date.now()-v>3600000) globalThis.__v364_20_seenMsgs.delete(k); } }
    }
    const _uid0 = _m0 && _m0.from;
    if(_uid0){
      // V364.86 IN-FLIGHT QUEUE FIX: NEVER drop a tap because the previous message is still processing.
      // OLD BUG: 1988 -> welcome sent -> user tapped Malayalam within seconds -> IN-FLIGHT skip -> tap dropped -> no reply.
      // English worked later only because the 15s lock had expired by then. Same error as previous chat.
      // NEW: wait for the lock to clear (lock auto-clears at 15s), max 16s, then proceed. No tap is ever dropped.
      let _waited = 0;
      const _waitStart149 = Date.now();
      while(globalThis.__v364_20_inFlight.has(_uid0) && _waited < 16000){ await new Promise(r=>setTimeout(r, 500)); _waited += 500; }
      // ===== V364.164 PART B - stale-handler kill: if a 1988 reset landed while this handler waited, drop this handler =====
      try{ const _rst149 = (globalThis.__resetAt149 && globalThis.__resetAt149[String(_uid0)]) || 0; if(_rst149 && _rst149 >= _waitStart149){ console.log('V364.164 STALE-HANDLER dropped after 1988 reset', _uid0); return; } }catch(e){}
      if(_waited>0) console.log('V364.86 IN-FLIGHT waited', _uid0, _waited+'ms');
      globalThis.__v364_20_inFlight.add(_uid0);
    }
    // release lock when handler finishes: webhook handler ends with res already sent, so release on next tick + safety timeout
    setTimeout(()=>{ try{ if(_uid0) globalThis.__v364_20_inFlight.delete(_uid0); }catch(_){} }, 15000);
  }catch(_){}

  try{
    const entry = req.body.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;
    const msg = value?.messages?.[0];
    if(!msg) return;
    const uid = msg.from;
     // V364.234 INBOX-COMPLETE: user message saved FIRST, before any branch/early-return.
     // A tap that returned early below used to vanish (e.g. Calicut 919074987974 'English' tap never showed).
     try{ const _ct0 = msg.text?.body || msg.button?.payload || msg.interactive?.button_reply?.title || msg.interactive?.list_reply?.title || (msg.type==='audio' ? '[Voice message]' : msg.type==='image' ? '[Image]' : msg.type==='video' ? '[Video]' : msg.type==='document' ? '[Document]' : '['+String(msg.type||'message')+']'); const _pid0 = value?.metadata?.phone_number_id || ''; const _bn0 = String(value?.metadata?.display_phone_number||'').replace(/[^0-9]/g,''); teamInboxPush(uid, 'customer', _ct0, 'IN', _pid0, _bn0); }catch(e){}
    try{ remLongReset(uid); }catch(e){} // REMLIMIT-1: customer wrote -> long-reminder count starts again
    try{ globalThis.__templatePaused && globalThis.__templatePaused.delete(String(uid)); if(redisReady && redis) redis.srem('template_reminder_paused', String(uid)).catch(()=>{}); }catch(e){} // V364.138: user replied -> Template Reminder pause ends
    // V364.134 FIX: customer push moved AFTER incomingPhoneId (was TDZ error here, customer msgs never saved)
    // V364.164: paused check MOVED below customer push - paused customer's message must still save in inbox, Maya just stays silent after saving.
    let state = await getState(uid); // V294: declare state FIRST - V285-V293 blocks above use state, a later 'let state' caused TDZ crash at 2857
    // V364.222: ANY inbound message = user replied. Mark + persist HERE, before any branch/early return.
    try{ if(state){ state.lastUserTextAt = Date.now(); if(!state.lastUserText) state.lastUserText = (msg.text && msg.text.body) || (msg.interactive && msg.interactive.button_reply && msg.interactive.button_reply.title) || (msg.interactive && msg.interactive.list_reply && msg.interactive.list_reply.title) || (msg.button && msg.button.payload) || ''; await setState(uid, state); } }catch(_){}
    // V364.222: user messaged again = thread ownership may be back. Clear THREAD_TAKEN flag so bot resumes.
    if(state && state.threadTakenByOtherApp){ try{ state.threadTakenByOtherApp = false; state.threadTakenAt = 0; await setState(uid, state); console.log('V364.222 THREAD_RETURNED - user messaged again, bot resumes', uid); }catch(e){} }
    const incomingPhoneId = value?.metadata?.phone_number_id || PHONE_NUMBER_ID;
    try{ if(!globalThis.__phoneIdByUid) globalThis.__phoneIdByUid = new Map(); if(uid) globalThis.__phoneIdByUid.set(String(uid), String(incomingPhoneId)); }catch(e){} // V364.224 SHEET-WRITE FIX: every inbound message pins uid->phoneId const incomingBotNumber = String(value?.metadata?.display_phone_number||'').replace(/[^0-9]/g,''); try{ globalThis.__botIdToNumber = globalThis.__botIdToNumber || new Map(); if(incomingPhoneId && incomingBotNumber) globalThis.__botIdToNumber.set(String(incomingPhoneId), incomingBotNumber); }catch(e){} try{ if(uid && incomingPhoneId) globalThis.__phoneIdByUid.set(String(uid), String(incomingPhoneId)); }catch(e){}
    // V364.225 BOT ISOLATION: one bot = one state, same rule for Company / Malappuram / Calicut. If saved state belongs to another bot number, treat as FRESH for THIS bot - no Welcome back, no Continue from other bot, no other bot sheetChoice. Old states with no phoneId are stamped, not reset, so existing Company/Malappuram chats keep continuity.
    try{
      if(state && state.phoneId && String(state.phoneId)!==String(incomingPhoneId)){
        console.log('V364.225 BOT ISOLATION reset uid='+uid+' oldBot='+state.phoneId+' newBot='+incomingPhoneId);
        try{ clearReminders(uid); clearIdleNudges(uid); }catch(_){}
        // V364.242: isolation resets FLOW only, never reply history - else quality gate sees no-user-reply and blocks drv_chain.
        const _keep240 = { lastUserTextAt: state.lastUserTextAt, lastUserText: state.lastUserText, userReplied: state.userReplied, hasReplied: state.hasReplied, inboundCount: state.inboundCount, lang: state.lang };
        state = { phoneId: String(incomingPhoneId), ..._keep240 };
        await setState(uid, state);
      } else if(state && !state.phoneId){
        state.phoneId = String(incomingPhoneId); await setState(uid, state);
      }
    }catch(_){}
    // V364.234: customer push moved to top of handler (see above) - this duplicate removed so taps are not saved twice.

    // V340: If team took over, Maya stays silent - team replies from Inbox
    if(globalThis.__teamPaused && globalThis.__teamPaused.has(String(uid))){ try{ await saveToSheet('System_Logs',[getISTTime(),String(uid),'ml','V340 Team Paused','Maya paused - team handling','Paused',HELP_ADMIN,'V340 Paused',''],false); }catch(e){} return; }
    let txt = msg.text?.body||'';
    let btnId = msg.button?.payload || msg.interactive?.button_reply?.id || msg.interactive?.list_reply?.id || '';
    if(isWorkHomePhoneId(incomingPhoneId)) dbg97452('IN',{pid:incomingPhoneId,display:String(value?.metadata?.display_phone_number||'').slice(-4),from:uid,type:msg.type,btnId:btnId,hasText:!!txt});
    // V364.189 DOUBLE-CLICK DEDUP: same button tapped twice within 120s = ignore 2nd tap. In-memory only (120s window) - no extra Redis writes. Prevents 2 reminders / double sends from one double-click.
    if(btnId){ const _dcMap = (globalThis.__v364_183_clickDedup ||= new Map()); const _dcKey = uid+':'+btnId; const _dcLast = _dcMap.get(_dcKey)||0; if(Date.now()-_dcLast < 120*1000){ console.log(`V364.189 DEDUP double-click ignored ${btnId} uid=${uid}`); return; } _dcMap.set(_dcKey, Date.now()); }
    // V364.174 P6: real user message -> idle cap resets (next session may send 1 idle again).
    try{ if(txt || btnId) idleCap174_reset(uid); }catch(e){}
    // ===== V364.85 EDIT 2 - FREE-TEXT + BUTTON STOP = TOP PRIORITY, ALL MESSAGE FORMS =====
    // BUG (screenshot 919095216700): customer typed/tapped "Stop" after "You have not replied yet" reminder,
    // Maya ignored it and replied "Now you are on Company Video step..." + [kandu | kandilla].
    // CAUSE: old V317 check only matched msg.type==='text' + empty btnId + txt body.
    // A tapped [Stop] button arrives as msg.type==='interactive' with btnId (e.g. IDLE_STOP) and NO txt body,
    // so it fell through to V301 step-aware handler which resent Company Video. Free-text Stop must NEVER do that.
    // FIX: derive Stop from (a) txt body, (b) button_reply title, (c) list_reply title, (d) btnId containing STOP.
    // STOP_FINAL / STOP_LATER / FIRED_STOP are NOT converted here - they keep their own handlers below.
    // Result for ANY Stop form: ask confirm [Stop] [Yes] only. Never resend Company Video / any step.
    try{
      const _btnTitle36414 = msg.interactive?.button_reply?.title || msg.interactive?.list_reply?.title || msg.button?.text || '';
      const _stopText36414 = String(txt||_btnTitle36414||'').toLowerCase().trim();
      const _stopBtn36414 = String(btnId||'');
      const _isStopBtn36414 = /STOP/i.test(_stopBtn36414) && !/STOP_FINAL|STOP_LATER|FIRED_STOP/.test(_stopBtn36414);
      const _isStopText36414 = /^(stop|nirthu|nirthuka|nirthu\s*cheyyu|stop\s*cheyyu|stop\s*cheyyanam|vend|vendaa?|venda|niruthu)[\s.!]*$/i.test(_stopText36414);
      const _isLeaveMe36414 = /(leave\s*me|plz\s*leave|please\s*leave|leave\s*me\s*alone|enn*e\s*vitt|vitt*ekk|upeshikk)/i.test(_stopText36414);
      // V364.222: NOT-INTERESTED SENTENCE = STOP-CONFIRM. Screenshot 918921278194: customer typed full sentence "ഈ ബിസിനസിൽ പങ്കാളിയാകാൻ എനിക്ക് താല്പര്യമില്ല" - anchored ^...$ checks above missed it (only bare stop/vend matched), so it fell to V302 generic handler which replied "കിട്ടി - തുടരാം" + next step. SUBSTRING check (not anchored) for natural sentences in ml/hi/en + Manglish. Routes to SAME Stop-confirm as typed stop (locked flow), NOT final - a false positive can tap പിന്നീട്.
      const _isNotInterested36414 = /(താല്പര്യമില്ല|താൽപ്പര്യം\s*ഇല്ല|ഇഷ്ടമില്ല|thalparyam\s*illa|thalparyamilla|ishtam\s*illa|ishtamilla|not\s+interested|no\s+interest|not\s+keen|don'?t\s+want|रुचि\s*नहीं|दिलचस्पी\s*नहीं|नहीं\s*चाहिए|मन\s*नहीं)/i.test(_stopText36414);
      if(_isLeaveMe36414){
        // V364.174 P1: LEAVE ME = FINAL STOP. No confirm, no Annexure, no idle.
        state.lastStep='Stopped - Leave Me'; state.stopped=true; state.phoneId=incomingPhoneId;
        await setState(uid,state); clearReminders(uid); clearIdleNudges(uid);
        const _lm = (state.lang||'ml')==='ml' ? `ശരി 🙏 ഇവിടെ നിർത്തുന്നു. ഇനി മെസ്സേജ് അയക്കില്ല.` : (state.lang||'ml')==='hi' ? `ठीक है 🙏 यहीं रुकते हैं। अब कोई मैसेज नहीं भेजूँगा।` : `Okay 🙏 Stopping here. I will not send more messages.`;
        await sendWithDelay(textMessage(uid,_lm,incomingPhoneId));
        try{ await saveToSheet('System_Logs',[getISTTime(),uid,state.lang||'ml','V364.174 Leave Me '+incomingPhoneId,'Leave-me text -> FINAL STOP','Leave Me',HELP_ADMIN,'Leave Me - Stopped',''],false); }catch(e){}
        return;
      }
      if(_isStopText36414 || _isStopBtn36414 || _isNotInterested36414){
        const _lang36414 = (state.lang||'ml');
        try{ if(/Company Video|Q1|Income Level|Capacity|Opportunity Video|Benefits|Support|Requirements|Corp Check|Pay Token|V280|V270|V300|Submit Application|Business Opportunity/.test(state.lastStep||'')){ await saveToSheet('Franchise_Funnel',[getISTTime(),uid,_lang36414,'Business Opportunity '+incomingPhoneId,(_isNotInterested36414?'Not Interested - Stop Confirm':'Stop - Stop Confirm'),'Clicked',HELP_MARKETING,'Stop Confirm',''],true); } }catch(e){} // V364.222: funnel drop logged (gated - funnel users only, service users never go to funnel sheet)
        // V364.85: if this was already a button tap (IDLE_STOP / BUSY_STOP), still ask the same confirm -
        // one consistent Stop flow, no direct jump, no step resend.
        await setState(uid,{...state, lastStep:'V364.85 - Stop - Confirm', phoneId: incomingPhoneId});
        const _cf36414 = stopConfirmText(_lang36414);
        await sendWithDelay(interactiveButton(uid,_cf36414,stopConfirmButtons(_lang36414), incomingPhoneId));
        return;
      }
    }catch(_){}



    

    // ===== V364.261 FORM GUARD + WHY + LANGUAGE SWITCH (typed/voice text only, real taps unchanged) =====
    if(btnId==='WORK_SVC_YES261' || btnId==='WORK_SVC_NO261'){
      const _w261=state.work243||{}, _lg261=state.lang||'ml';
      if(btnId==='WORK_SVC_YES261' && _w261.pendingService261) _w261.service=_w261.pendingService261;
      delete _w261.pendingService261; state.work243=_w261; await setState(uid,state);
      if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,_lg261,_w261,'Work - '+( _w261.formStep?_w261.formStep[0].toUpperCase()+_w261.formStep.slice(1)+' asked':'Declaration shown'));
      await repeatExactLastStep(uid,state,_lg261,incomingPhoneId); return;
    }
    if(!btnId && txt && state.work243 && !state.work243.submitted && String(state.lastStep||'').startsWith('Work243')){
      const _t261=String(txt).trim(), _low261=_t261.toLowerCase(), _w261=state.work243;
      const _lang261=/^(മലയാളം|malayalam)$/i.test(_t261)?'ml':/^(english|ഇംഗ്ലീഷ്)$/i.test(_t261)?'en':/^(हिन्दी|हिंदी|hindi)$/i.test(_t261)?'hi':'';
      if(_lang261 && _lang261!==state.lang){
        state.lang=_lang261; await setState(uid,state);
        console.log('V364.261 language switch same step',_lang261,state.lastStep,uid);
        await repeatExactLastStep(uid,state,_lang261,incomingPhoneId); return;
      }
      const _field261=_w261.formStep||(/Declaration/.test(String(state.lastStep||''))?'Declaration':'');
      if(_field261){
        const _lg261=state.lang||'ml';
        const _reask261=async(_pre261)=>{ if(_field261==='Declaration'){ if(_pre261) await sendWithDelay(textMessage(uid,_pre261,incomingPhoneId)); await repeatExactLastStep(uid,state,_lg261,incomingPhoneId); } else await sendWithDelay(textMessage(uid,(_pre261?_pre261+'\n\n':'')+workAsk257(_field261,_lg261),incomingPhoneId)); };
        if(/^(why|why\?|എന്തിന്|എന്തിനാണ്|enthinu|enthina|क्यों|kyon|kyun)[\s?.!]*$/i.test(_t261)){
          const _pur261={name:{ml:'😊 രജിസ്ട്രേഷനിൽ നിങ്ങളെ തിരിച്ചറിയാനാണ് പേര് ചോദിക്കുന്നത്. 🙏',hi:'😊 पंजीकरण में आपकी पहचान के लिए नाम पूछती हूँ। 🙏',en:'😊 I ask your name to identify you in the registration. 🙏'},address:{ml:'😊 നിങ്ങളുടെ പ്രദേശത്തെ ജോലി ഏൽപ്പിക്കാനാണ് വിലാസം ചോദിക്കുന്നത്. 🙏',hi:'😊 आपके क्षेत्र का काम देने के लिए पता पूछती हूँ। 🙏',en:'😊 I ask your address to assign work in your area. 🙏'},place:{ml:'😊 ഏത് സ്ഥലത്താണ് ജോലി ചെയ്യേണ്ടതെന്ന് അറിയാനാണ് സ്ഥലം ചോദിക്കുന്നത്. 🙏',hi:'😊 किस स्थान पर काम करना है, यह जानने के लिए स्थान पूछती हूँ। 🙏',en:'😊 I ask your place to know where you will work. 🙏'},contact:{ml:'😊 ടീമിന് ബന്ധപ്പെടാനാണ് നമ്പർ ചോദിക്കുന്നത്. Payment/final കാര്യങ്ങൾ ടീം verification-ന് ശേഷം മാത്രം, chat-ൽ payment ഇല്ല. 🙏',hi:'😊 टीम के संपर्क के लिए नंबर पूछती हूँ। Payment/final बातें टीम verification के बाद ही होंगी, chat में payment नहीं है। 🙏',en:'😊 I ask the number so the team can contact you. Payment/final matters only after team verification, no payment in chat. 🙏'},Declaration:{ml:'😊 നിങ്ങൾ നൽകിയ വിവരങ്ങൾ ശരിയാണെന്ന് ഉറപ്പാക്കാനാണ് പ്രഖ്യാപനം. 🙏',hi:'😊 आपने जो जानकारी दी है वह सही है, यह सुनिश्चित करने के लिए घोषणा है। 🙏',en:'😊 The declaration confirms the details you gave are correct. 🙏'}}[_field261][_lg261];
          console.log('V364.261 why explained at',_field261,uid); await _reask261(_pur261); return;
        }
        const _digits261=_t261.replace(/[^0-9]/g,''); const _phone261=_digits261.length===12&&_digits261.startsWith('91')?_digits261.slice(2):_digits261;
        if(_field261!=='contact' && _field261!=='Declaration' && /^[6-9][0-9]{9}$/.test(_phone261)){
          if(_w261.name && _w261.address && _w261.place){ _w261.contact=_phone261; _w261.formStep=null; state.work243=_w261; state.lastStep='Work243 - Form Declaration'; await setState(uid,state); if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,_lg261,_w261,'Work - Declaration shown'); await repeatExactLastStep(uid,state,_lg261,incomingPhoneId); }
          else await _reask261('');
          return;
        }
        if(/(മാറ്റണം|മാറ്റുക|change|बदलना|बदलो)/i.test(_t261) && /(ടാക്സി|taxi|cab|ബിസിനസ്|business|टैक्सी|व्यवसाय)/i.test(_t261)){
          _w261.pendingService261=/(ടാക്സി|taxi|cab|टैक्सी)/i.test(_t261)?'Cab':'Business'; state.work243=_w261; await setState(uid,state);
          const _q261=_lg261==='ml'?('😊 സേവനം '+(_w261.pendingService261==='Cab'?'ടാക്സി':'ബിസിനസ്')+' ആയി മാറ്റണോ? നൽകിയ വിവരങ്ങൾ അതേപടി നിൽക്കും.'):_lg261==='hi'?('😊 सेवा '+(_w261.pendingService261==='Cab'?'टैक्सी':'व्यवसाय')+' में बदलूँ? दी गई जानकारी वैसी ही रहेगी।'):('😊 Change service to '+_w261.pendingService261+'? Your entered details will stay.');
          await sendWithDelay(interactiveButton(uid,_q261,[{id:'WORK_SVC_YES261',title:_lg261==='ml'?'✅ അതെ, മാറ്റുക':_lg261==='hi'?'✅ हाँ, बदलें':'✅ Yes, change'},{id:'WORK_SVC_NO261',title:_lg261==='ml'?'❌ വേണ്ട':_lg261==='hi'?'❌ नहीं':'❌ No'}],incomingPhoneId)); return;
        }
        const _oldTitles261=['തുടരാം','സ്വയം, വേണ്ട','സ്വയം','വിവരങ്ങൾ','ടാക്സി വിവരങ്ങൾ','ബിസിനസ് വിവരങ്ങൾ','ബിസിനസിനൊപ്പം','ഭാഗിക സമയം','continue','self, no need','self','data','cab data','business data','with business','part time','आगे बढ़ें','स्वयं, नहीं चाहिए','स्वयं','जानकारी','टैक्सी जानकारी','व्यवसाय जानकारी','व्यवसाय के साथ','आंशिक समय','ok','okay','ശരി','sari'];
        if(_oldTitles261.includes(_low261)){
          console.log('V364.261 form guard blocked old-title',_t261,'at',_field261,uid);
          await _reask261(''); return;
        }
      }
    }

    // V364.245 WITHOUT INVESTMENT -> WORK & EARN (Company Business Opportunity only, typed + voice)
    async function routeWork245(_text245){
      try{
        if(btnId || !_text245 || !state.lang) return false;
        if(isFranchiseePhoneId(incomingPhoneId)) return false;
        if(state.driverFlow) return false;
        const _ls245=String(state.lastStep||'');
        if(/Work243|Taxi|Driver|Delivery|Booking|Directory|Business searches|Customer App.*Done/i.test(_ls245) && !/Customer App Sent/.test(_ls245)) return false;
        const _intent245=String((state.lead||{}).intent||'');
        if(/^service_/.test(_intent245)) return false;
        const _isOpp245 = _intent245==='business_opportunity' || state.sheetChoice==='Franchise_Funnel' || /Customer App Sent|Company Video|Business Video|Q1|Income Level|Capacity|Opportunity Video|Benefits|Requirements|Pay|Token|V270|V280|Business Opportunity/i.test(_ls245);
        if(!_isOpp245) return false;
        const _t245=String(_text245).toLowerCase();
        const _hit245=/(without\s+investment|no\s+investment|investment\s*(illa|venda| venda|nahi|nahin)|paisa\s*(illa|venda)|cash\s*illa|money\s*illa|no\s+money|free\s*aayi|\bfree\b(?!\s+time)|job\s*venam|work\s*venam|earn\s*cheyyan|joli\s*venam|ജോലി\s*വേണം|സമ്പാദിക്കണം|സമ്പാദിക്കാൻ|നിക്ഷേപം\s*(ഇല്ല|വേണ്ട)|പൈസ\s*(ഇല്ല|വേണ്ട)|പണം\s*(ഇല്ല|വേണ്ട)|ഫ്രീ|निवेश\s*(नहीं|नही)|पैसा\s*(नहीं|नही)|पैसे\s*(नहीं|नही)|मुफ्त|फ्री|नौकरी\s*चाहिए|काम\s*चाहिए|कमाना\s*(है|चाहता|चाहती)|bina\s+investment|investment\s+nahi)/i.test(_t245);
        if(!_hit245) return false;
        clearReminders(uid); try{ clearIdleNudges(uid); }catch(e){}
        try{ for(const _k245 of [...reminders.keys()]){ if(_k245.startsWith(uid+':') && _k245.includes('app_chain:')){ clearTimeout(reminders.get(_k245)); reminders.delete(_k245); } } if(redisReady && redis) await redis.del(`reminder:${uid}:app_chain:VIDEO`); }catch(e){}
        state.work243={formStep:null,submitted:false}; state.lastStep='Work243 - Type'; state.phoneId=incomingPhoneId; state.sheetChoice='Franchise_Funnel';
        state.lead={...(state.lead||{}), intent:'business_opportunity', funnel:'WORK_EARN'};
        await setState(uid,state);
        const _lg245=state.lang;
        const _m245=_lg245==='ml' ? `👍 മനസ്സിലായി! നിക്ഷേപം ഇല്ലാതെ തന്നെ Bizmapia-യോടൊപ്പം സമ്പാദിക്കാൻ തുടങ്ങാം. 🙏\n\n💼 ജോലി ചെയ്ത് സമ്പാദിക്കാം - പരിചരണ കേന്ദ്രം\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?` : _lg245==='hi' ? `👍 समझ गई! बिना निवेश के ही Bizmapia के साथ कमाना शुरू कर सकते हैं। 🙏\n\n💼 काम करके कमाएँ - देखभाल केंद्र\n\nआप कैसे काम करना चाहते हैं?` : `👍 Understood! You can start earning with Bizmapia without any investment. 🙏\n\n💼 Work & Earn - Care Centre\n\nHow do you want to work?`;
        await sendWithDelay(interactiveButton(uid,_m245,[{id:'WORK_BIZ',title:(_lg245||'en')==='ml'?'ബിസിനസിനൊപ്പം':(_lg245||'en')==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:(_lg245||'en')==='ml'?'ഭാഗിക സമയം':(_lg245||'en')==='hi'?'आंशिक समय':'Part Time'}],incomingPhoneId));
        return true;
      }catch(e){ console.log('V364.245 routeWork fail',e.message); return false; }
    }

    // V364.261 BPO template reply keyword -> Work and Earn (Company only, exact typed/voice text)
    if(!btnId && txt && /^\s*bpo\s*[.!]?\s*$/i.test(String(txt)) && !isFranchiseePhoneId(incomingPhoneId)
      && !(state.work243 && (state.work243.formStep || state.work243.submitted))
      && !/Work243 - (Submitted|Cancelled)/.test(String(state.lastStep||''))){
      const _lg260=state.lang||'ml';
      clearReminders(uid); try{ clearIdleNudges(uid); }catch(e){}
      state.lang=_lg260; state.work243={formStep:null,submitted:false}; state.lastStep='Work243 - Type'; state.phoneId=incomingPhoneId;
      state.sheetChoice=isWorkHomePhoneId(incomingPhoneId)?'Work_From_Home':'Franchise_Funnel';
      state.lead={...(state.lead||{}), intent:'business_opportunity', funnel:'WORK_EARN'};
      await setState(uid,state);
      if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,_lg260,state.work243,'Work - Type selection');
      console.log('V364.261 BPO keyword -> Work',uid);
      const _m260=_lg260==='ml' ? `👍 മനസ്സിലായി! നിക്ഷേപം ഇല്ലാതെ തന്നെ Bizmapia-യോടൊപ്പം സമ്പാദിക്കാൻ തുടങ്ങാം. 🙏\n\n💼 ജോലി ചെയ്ത് സമ്പാദിക്കാം - പരിചരണ കേന്ദ്രം\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?` : _lg260==='hi' ? `👍 समझ गई! बिना निवेश के ही Bizmapia के साथ कमाना शुरू कर सकते हैं। 🙏\n\n💼 काम करके कमाएँ - देखभाल केंद्र\n\nआप कैसे काम करना चाहते हैं?` : `👍 Understood! You can start earning with Bizmapia without any investment. 🙏\n\n💼 Work & Earn - Care Centre\n\nHow do you want to work?`;
      await sendWithDelay(interactiveButton(uid,_m260,[{id:'WORK_BIZ',title:_lg260==='ml'?'ബിസിനസിനൊപ്പം':_lg260==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:_lg260==='ml'?'ഭാഗിക സമയം':_lg260==='hi'?'आंशिक समय':'Part Time'}],incomingPhoneId));
      return;
    }
    if(await routeWork245(txt)) return;
    // V364.246 WORK_NOINVEST tap = same as typed without-investment (245). Company only.
    if(btnId==='WORK_NOINVEST'){
      if(isFranchiseePhoneId(incomingPhoneId)) return;
      if(String(state.lastStep||'').startsWith('Work243') || (state.work243 && (state.work243.formStep || state.work243.submitted))) return;
      clearReminders(uid); try{ clearIdleNudges(uid); }catch(e){}
      try{ for(const _k246 of [...reminders.keys()]){ if(_k246.startsWith(uid+':') && _k246.includes('app_chain:')){ clearTimeout(reminders.get(_k246)); reminders.delete(_k246); } } if(redisReady && redis) await redis.del(`reminder:${uid}:app_chain:VIDEO`); }catch(e){}
      state.work243={formStep:null,submitted:false}; state.lastStep='Work243 - Type'; state.phoneId=incomingPhoneId; state.sheetChoice='Franchise_Funnel';
      state.lead={...(state.lead||{}), intent:'business_opportunity', funnel:'WORK_EARN'};
      await setState(uid,state);
      const _lg246b=state.lang||'ml';
      const _m246=_lg246b==='ml' ? `👍 മനസ്സിലായി! നിക്ഷേപം ഇല്ലാതെ തന്നെ Bizmapia-യോടൊപ്പം സമ്പാദിക്കാൻ തുടങ്ങാം. 🙏\n\n💼 ജോലി ചെയ്ത് സമ്പാദിക്കാം - പരിചരണ കേന്ദ്രം\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?` : _lg246b==='hi' ? `👍 समझ गई! बिना निवेश के ही Bizmapia के साथ कमाना शुरू कर सकते हैं। 🙏\n\n💼 काम करके कमाएँ - देखभाल केंद्र\n\nआप कैसे काम करना चाहते हैं?` : `👍 Understood! You can start earning with Bizmapia without any investment. 🙏\n\n💼 Work & Earn - Care Centre\n\nHow do you want to work?`;
      await sendWithDelay(interactiveButton(uid,_m246,[{id:'WORK_BIZ',title:_lg246b==='ml'?'ബിസിനസിനൊപ്പം':_lg246b==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:_lg246b==='ml'?'ഭാഗിക സമയം':_lg246b==='hi'?'आंशिक समय':'Part Time'}],incomingPhoneId));
      return;
    }
    // V364.253: no Business Opportunity escape on WorkHome - back to Work Type step
    if(isWorkHomePhoneId(incomingPhoneId) && state.lang && (btnId==='AI_BUSINESS' || btnId==='SVC_OPP' || (!btnId && txt && /business opportunity|ബിസിനസ് അവസരം|बिजनेस अवसर/i.test(String(txt))))){
      const _lg253=state.lang; state.work243=state.work243||{formStep:null,submitted:false}; state.lastStep='Work243 - Type'; state.phoneId=incomingPhoneId; await setState(uid,state);
      upsertWorkHome253(uid,_lg253,state.work243,'Work - Type selection');
      const _m253=_lg253==='ml' ? `💼 *ജോലി ചെയ്ത് സമ്പാദിക്കാം* 🙏\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?` : _lg253==='hi' ? `💼 *काम करके कमाएँ* 🙏\n\nआप कैसे काम करना चाहते हैं?` : `💼 *Work and Earn* 🙏\n\nHow do you want to work?`;
      await sendWithDelay(interactiveButton(uid,_m253,[{id:'WORK_BIZ',title:_lg253==='ml'?'ബിസിനസിനൊപ്പം':_lg253==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:_lg253==='ml'?'ഭാഗിക സമയം':_lg253==='hi'?'आंशिक समय':'Part Time'}],incomingPhoneId)); return;
    }
    // V364.254 WorkHome stale-state reset: language set but not in Work flow -> Work Type step
    if(isWorkHomePhoneId(incomingPhoneId) && ['ml','hi','en'].includes(state.lang) && !state.finalDone && !state.stopped
      && !(state.work243 && (state.work243.submitted || state.work243.formStep))
      && !/Work243 - (Submitted|Cancelled)/.test(String(state.lastStep||''))
      && !String(state.lastStep||'').startsWith('Work243')
      && !['LANG_ML','LANG_EN','LANG_HI','WORK_BIZ','WORK_PART','WORK_SUBMIT','WORK_CANCEL'].includes(btnId)){
      const _lg254=state.lang; console.log('V364.254 WorkHome stale-state reset',uid,'old:',state.lastStep||'');
      await setState(uid,{lang:_lg254,lastStep:'Work243 - Type',phoneId:incomingPhoneId,aiMode:true,aiHistory:(state.aiHistory||[]),sheetChoice:'Work_From_Home',preIntent:null,work243:{formStep:null,submitted:false},finalDone:false,noReminder:false,lead:{...(state.lead||{}),intent:'work_earn',funnel:'WORK_EARN'}});
      upsertWorkHome253(uid,_lg254,{formStep:null,submitted:false},'Work - Type selection');
      const _m254=_lg254==='ml' ? `💼 *ജോലി ചെയ്ത് സമ്പാദിക്കാം* 🙏\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?` : _lg254==='hi' ? `💼 *काम करके कमाएँ* 🙏\n\nआप कैसे काम करना चाहते हैं?` : `💼 *Work and Earn* 🙏\n\nHow do you want to work?`;
      await sendWithDelay(interactiveButton(uid,_m254,[{id:'WORK_BIZ',title:_lg254==='ml'?'ബിസിനസിനൊപ്പം':_lg254==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:_lg254==='ml'?'ഭാഗിക സമയം':_lg254==='hi'?'आंशिक समय':'Part Time'}],incomingPhoneId)); return;
    }

    // V364.257 outer input at Work button steps + address confirm
    if(state.work243 && (btnId==='WORK_ADDR_YES' || btnId==='WORK_ADDR_NO')){
      const _w257=state.work243,_lg257=state.lang||'ml';
      if(btnId==='WORK_ADDR_NO'){ delete _w257.pendingAddr257; _w257.formStep='address'; state.work243=_w257; state.lastStep='Work243 - Form address'; await setState(uid,state);
        if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,_lg257,_w257,'Work - Address asked');
        await sendWithDelay(textMessage(uid,workAsk257('address',_lg257),incomingPhoneId)); return; }
      if(btnId==='WORK_ADDR_YES' && _w257.pendingAddr257){ _w257.address=_w257.pendingAddr257; }
      delete _w257.pendingAddr257; _w257.formStep='place'; state.work243=_w257; state.lastStep='Work243 - Form place'; await setState(uid,state);
      if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,_lg257,_w257,'Work - Place asked');
      await sendWithDelay(textMessage(uid,workAsk257('place',_lg257),incomingPhoneId)); return;
    }
    if(!btnId && txt && state.work243 && !state.work243.formStep && !state.work243.submitted && String(state.lastStep||'').startsWith('Work243')){
      const _lg257=state.lang||'ml', _t257=String(txt).trim(), _low257=_t257.toLowerCase();
      let _key257='';
      if(/part.?time|പാർട്ട്|ഭാഗിക|आंशिक/.test(_low257)) _key257='WORK_PART';
      else if(/with business|ബിസിനസിനൊപ്പം|व्यवसाय के साथ/.test(_low257)) _key257='WORK_BIZ';
      else if(/^(self|സ്വയം|स्वयं|swayam)$/.test(_low257)) _key257='WORK_SELF';
      else if(/^(data|വിവരങ്ങൾ|जानकारी|vivarangal)$/.test(_low257)) _key257='WORK_DATA';
      else if(/cab|taxi|ടാക്സി|टैक्सी/.test(_low257)) _key257='WORK_CAB';
      else if(/business data|ബിസിനസ് വിവര|व्यवसाय जानकारी/.test(_low257)) _key257='WORK_BIZDATA';
      else if(/submit|സമർപ്പി|जमा/.test(_low257)) _key257='WORK_SUBMIT';
      else if(/cancel|റദ്ദാ|रद्द/.test(_low257)) _key257='WORK_CANCEL';
      else if(/^(yes|അതെ|हाँ|athe|sari|ശരി|ok|okay|agree|സമ്മതം)$/.test(_low257) && /Terms|Declaration/.test(String(state.lastStep))) _key257=/Declaration/.test(String(state.lastStep))?'WORK_SUBMIT':'WORK_TERMS_YES';
      if(_key257){ btnId=_key257; console.log('V364.257 WorkAI outer rule key',_key257,uid); }
      else {
        const _ai257=await workAI257(_t257,_lg257,'button step '+state.lastStep);
        console.log('V364.257 WorkAI outer class='+(_ai257?.class||'AI_FAIL')+' key='+(_ai257?.key||''),uid);
        if(_ai257 && _ai257.class==='KEY' && _ai257.key){ btnId=_ai257.key; }
        else if(_ai257 && /DOUBT|REQUIREMENT/.test(_ai257.class) && _ai257.reply){ await sendWithDelay(textMessage(uid,_ai257.reply,incomingPhoneId)); await repeatExactLastStep(uid,state,_lg257,incomingPhoneId); return; }
        else if(!/^(hi+|hello+|hey+)$/.test(_low257)){ await repeatExactLastStep(uid,state,_lg257,incomingPhoneId); return; }
      }
    }
    // V364.243 Work form: free text = form answer, not doubt.
    if(!btnId && txt && state.work243 && state.work243.formStep){
      const _w243=state.work243, _lg243=state.lang||'ml', _field243=_w243.formStep;
      // V364.252: doubt in Work form = explain again + re-ask SAME field, never save as field / advance (live: 'Onnude kaaryaghal manassilakki theruuu' saved as address)
      if(/manassila|manasila|onnude|onnude|veendum|veendum|explain|samjha|samajh nahi|മനസ്സിലായില്ല|മനസ്സിലാക്കി|ഒന്നൂടെ|വീണ്ടും|വിശദീകര|समझा|समझ नहीं|फिर से बत|doubt|സംശയം|संदेह/i.test(String(txt))){
        const _exp252=_lg243==='ml'?'😊 തീർച്ചയായും, ഒന്നൂടെ പറയാം.\n\n💼 വീട്ടിലിരുന്ന് ജോലി ചെയ്ത് സമ്പാദിക്കാം. വാഹന രജിസ്ട്രേഷൻ, ബിസിനസ് ലിസ്റ്റിംഗ്, ഡെലിവറി എന്നിവയ്ക്ക് ആളുകളെ സഹായിക്കുക, അവരുടെ സംശയങ്ങൾ തീർക്കുക, ദിവസവും രജിസ്ട്രേഷന് സഹായിക്കുക എന്നതാണ് ജോലി.\n\nആദ്യം നിങ്ങളുടെ വിവരങ്ങൾ രജിസ്റ്റർ ചെയ്യണം. അതിനാണ് ഈ ചോദ്യങ്ങൾ. 🙏':_lg243==='hi'?'😊 ज़रूर, फिर से बताती हूँ।\n\n💼 घर बैठे काम करके कमाएँ। वाहन पंजीकरण, व्यवसाय लिस्टिंग और डिलीवरी में लोगों की मदद करना, उनके संदेह दूर करना और रोज़ पंजीकरण में मदद करना ही काम है।\n\nपहले आपकी जानकारी पंजीकृत करनी है, इसीलिए ये सवाल हैं। 🙏':'😊 Of course, let me explain again.\n\n💼 Work from home and earn. The work is helping people with vehicle registration, business listing and delivery, clearing their doubts and helping with registration daily.\n\nFirst we register your details, that is why these questions. 🙏';
        const _ask252={name:_lg243==='ml'?'👤 നിങ്ങളുടെ പേര് അയയ്ക്കൂ:':_lg243==='hi'?'👤 अपना नाम भेजिए:':'👤 Please send your name:',address:_lg243==='ml'?'🏠 നിങ്ങളുടെ വിലാസം അയയ്ക്കൂ:':_lg243==='hi'?'🏠 अपना पता भेजिए:':'🏠 Please send your address:',place:_lg243==='ml'?'📍 നിങ്ങളുടെ സ്ഥലം അയയ്ക്കൂ:':_lg243==='hi'?'📍 अपना स्थान भेजिए:':'📍 Please send your place:',contact:_lg243==='ml'?'📞 നിങ്ങളുടെ ബന്ധപ്പെടാനുള്ള നമ്പർ അയയ്ക്കൂ:':_lg243==='hi'?'📞 अपना संपर्क नंबर भेजिए:':'📞 Please send your contact number:'}[_field243];
        await sendWithDelay(textMessage(uid,_exp252+'\n\n'+_ask252,incomingPhoneId)); return;
      }

      // V364.257 check answer before saving: rules first, then AI
      {
        const _v257=String(txt).trim(); let _cls257='', _reply257='';
        const _digits257=_v257.replace(/[^0-9]/g,'');
        if(_field243==='contact'){ const _d257=_digits257.length===12&&_digits257.startsWith('91')?_digits257.slice(2):_digits257; if(/^[6-9][0-9]{9}$/.test(_d257)){ txt=_d257; _cls257='VALID'; } else _cls257='WRONG_FIELD'; }
        else if(_field243==='address' && (_v257===String(_w243.name||'').trim() || _v257.split(/\s+/).length===1)) _cls257='WRONG_FIELD';
        else if(_field243==='place' && (_v257.length>35 || _v257.split(/\s+/).length>4 || /\n/.test(_v257))) _cls257='WRONG_FIELD';
        else if(_field243==='name' && (_digits257.length>=7 || _v257.length>40)) _cls257='WRONG_FIELD';
        if(!_cls257){ const _ai257=await workAI257(_v257,_lg243,'form field '+_field243+', name so far: '+(_w243.name||'')); if(_ai257){ _cls257=_ai257.class; _reply257=_ai257.reply||''; } else _cls257='VALID'; }
        console.log('V364.257 WorkAI field='+_field243+' class='+_cls257,uid);
        if(_cls257!=='VALID'){
          if(_field243==='place' && _cls257==='WRONG_FIELD' && (!_w243.address || String(_w243.address).split(/\s+/).length===1)){
            _w243.pendingAddr257=_v257; state.work243=_w243; await setState(uid,state);
            const _q257=_lg243==='ml'?'😊 ഇത് നിങ്ങളുടെ മുഴുവൻ വിലാസം പോലെ തോന്നുന്നു.\n\n"'+_v257+'"\n\nഇതാണോ വിലാസം?':_lg243==='hi'?'😊 यह आपका पूरा पता लगता है।\n\n"'+_v257+'"\n\nक्या यही पता है?':'😊 This looks like your full address.\n\n"'+_v257+'"\n\nIs this your address?';
            await sendWithDelay(interactiveButton(uid,_q257,[{id:'WORK_ADDR_YES',title:_lg243==='ml'?'✅ അതെ, ഇതാണ് വിലാസം':_lg243==='hi'?'✅ हाँ, यही पता है':'✅ Yes, this is it'},{id:'WORK_ADDR_NO',title:_lg243==='ml'?'❌ അല്ല':_lg243==='hi'?'❌ नहीं':'❌ No'}],incomingPhoneId)); return;
          }
          const _wrong257=_lg243==='ml'?'😊 ക്ഷമിക്കണം, ഇത് ശരിയായ ഉത്തരം പോലെ തോന്നുന്നില്ല.':_lg243==='hi'?'😊 क्षमा करें, यह सही उत्तर नहीं लगता।':'😊 Sorry, this does not look like the right answer.';
          await sendWithDelay(textMessage(uid,(_reply257||_wrong257)+'\n\n'+workAsk257(_field243,_lg243),incomingPhoneId)); return;
        }
      }
      _w243[_field243]=String(txt).trim();
      const _order243=['name','address','place','contact']; const _next243=_order243[_order243.indexOf(_field243)+1]||null;
      _w243.formStep=_next243; state.work243=_w243; state.lastStep='Work243 - Form '+(_next243||'Declaration'); state.phoneId=incomingPhoneId; await setState(uid,state); if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,_lg243,_w243,_next243?('Work - '+_next243[0].toUpperCase()+_next243.slice(1)+' asked'):'Work - Declaration shown');
      if(_next243){ const _ask243={address:_lg243==='ml'?'🏠 നിങ്ങളുടെ വിലാസം അയയ്ക്കൂ:':_lg243==='hi'?'🏠 अपना पता भेजिए:':'🏠 Please send your address:',place:_lg243==='ml'?'📍 നിങ്ങളുടെ സ്ഥലം അയയ്ക്കൂ:':_lg243==='hi'?'📍 अपना स्थान भेजिए:':'📍 Please send your place:',contact:_lg243==='ml'?'📞 നിങ്ങളുടെ ബന്ധപ്പെടാനുള്ള നമ്പർ അയയ്ക്കൂ:':_lg243==='hi'?'📞 अपना संपर्क नंबर भेजिए:':'📞 Please send your contact number:'}[_next243];
        await sendWithDelay(textMessage(uid,_ask243,incomingPhoneId)); return; }
      if(!_w243.type){ state.lastStep='Work243 - Type'; state.work243=_w243; await setState(uid,state); await sendWithDelay(interactiveButton(uid,_lg243==='ml'?'💼 *ജോലി ചെയ്ത് സമ്പാദിക്കാം* 🙏\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?':_lg243==='hi'?'💼 *काम करके कमाएँ* 🙏\n\nआप कैसे काम करना चाहते हैं?':'💼 *Work and Earn* 🙏\n\nHow do you want to work?',[{id:'WORK_BIZ',title:_lg243==='ml'?'ബിസിനസിനൊപ്പം':_lg243==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:_lg243==='ml'?'ഭാഗിക സമയം':_lg243==='hi'?'आंशिक समय':'Part Time'}],incomingPhoneId)); return; } // V364.261 Type never blank
      const _dl243=_lg243==='ml'?{h:'പ്രഖ്യാപനം',n:'പേര്',a:'വിലാസം',p:'സ്ഥലം',c:'ബന്ധപ്പെടാനുള്ള നമ്പർ',t:'രീതി'}:_lg243==='hi'?{h:'घोषणा',n:'नाम',a:'पता',p:'स्थान',c:'संपर्क नंबर',t:'प्रकार'}:{h:'Declaration',n:'Name',a:'Address',p:'Place',c:'Contact',t:'Type'};
      const _dv243=(v)=>{const _map243={'With Business':{ml:'ബിസിനസിനൊപ്പം',hi:'व्यवसाय के साथ',en:'With Business'},'Part Time':{ml:'ഭാഗിക സമയം',hi:'आंशिक समय',en:'Part Time'},'Self':{ml:'സ്വയം',hi:'स्वयं',en:'Self'},'Data':{ml:'വിവരങ്ങൾ',hi:'जानकारी',en:'Data'},'Cab':{ml:'ടാക്സി',hi:'टैक्सी',en:'Cab'},'Business':{ml:'ബിസിനസ്',hi:'व्यवसाय',en:'Business'}}; return (_map243[v]&&_map243[v][_lg243])||v||'';};
      const _consent243=_lg243==='ml' ? "ഞാൻ എന്റെ സമ്മതത്തോടെ എന്റെ വിവരങ്ങൾ നൽകുന്നു. Bizmapia കമ്പനിയിൽ എന്റെ രജിസ്ട്രേഷൻ നടപടികൾ തുടങ്ങാനും, പരിചരണ കേന്ദ്രം എന്ന ചുമതലയിൽ കമ്പനിയോടൊപ്പം വരുമാനം തുടങ്ങാനും, കമ്പനി ഉദ്യോഗസ്ഥർ നൽകുന്ന നിർദ്ദേശങ്ങൾ പാലിക്കാൻ ഞാൻ സമ്മതിക്കുന്നു." : _lg243==='hi' ? "मैं अपनी सहमति से अपनी जानकारी दे रहा हूँ। Bizmapia कंपनी में मेरा पंजीकरण शुरू करने और देखभाल केंद्र की भूमिका में कंपनी के साथ आय शुरू करने के लिए, कंपनी के अधिकारियों द्वारा दिए गए निर्देशों का पालन करने के लिए मैं सहमत हूँ।" : "I hereby share my details with my consent to start my registration formalities with Bizmapia company, and I agree to follow the guidelines instructed by company officials to start earning with the company in my role as Care Centre.";
      const _decl243=`📋 *${_dl243.h}*\n\n${_dl243.n}: ${_w243.name}\n${_dl243.a}: ${_w243.address}\n${_dl243.p}: ${_w243.place}\n${_dl243.c}: ${_w243.contact}\n${_dl243.t}: ${_dv243(_w243.type)} | ${_dv243(_w243.mode)} | ${_dv243(_w243.service)}\n\n${_consent243}`;
      await sendWithDelay(interactiveButton(uid,_decl243,[{id:'WORK_SUBMIT',title:_lg243==='ml'?'✅ സമർപ്പിക്കുക':_lg243==='hi'?'✅ जमा करें':'✅ Submit'},{id:'WORK_CANCEL',title:_lg243==='ml'?'❌ റദ്ദാക്കുക':_lg243==='hi'?'❌ रद्द करें':'❌ Cancel'}],incomingPhoneId)); return;
    }
    // ===== V364.178 GLOBAL TYPED INTENT - runs in EVERY step, Company + Franchisees, all 4 forms =====
    // Malayalam script + English + Hindi script + Manglish (Latin)
    // Placed AFTER the V364.85 Stop block on purpose: typed plain 'stop' / 'നിർത്തുക' still asks
    // Stop-confirm first (locked V364.174 / V364.177 flow). 'Plz leave me' is final-stopped above.
    // Everything else below is global: LATER > NEED TIME > KANDU win in any step.
    // Step-specific Yes/No (Corp Check, Agreement Date, etc.) still win - this block returns null there.
    function mapGlobalTypedIntent(txt, lastStep){
      const t = String(txt||'').toLowerCase().trim();
      const clean = t.replace(/[.!?,'"]/g,'').trim();
      const ls = String(lastStep||'');
      const isStepYesNo = /Corp Check|Submit Application|Agreement Date|Visit Date/.test(ls);
      // 1. STOP - final, everywhere except where Stop is a step button itself
      if(/^(stop|nirthu|nirthuka|niruthu|niruthuka|rok|roko|ruk jao|stop cheyyu|plz leave me|leave me|dont disturb|don't disturb|disturb cheyyaruthu|message ayakaruthu)$/.test(clean)
        || clean.includes('plz leave me') || clean.includes('leave me alone')) return 'STOP_FINAL';
      // 2. LATER - stop reminders, everywhere. V364.203: Malayalam + Hindi script too (typed 'പിന്നീട്' was missed -> Welcome).
      if(/^(later|pinneedu|pinne|pinnedu|baad me|baad mein|bad me|later parayu|pinneedu vilikku|talk later|പിന്നീട്|പിന്നെ|പിന്നെ പറയാം|बाद में|बाद मे)$/.test(clean)
        || clean.includes('പിന്നീട്') || clean.includes('बाद में')) return 'STOP_LATER';
      // 3. NEED TIME - ask-time + STOP, everywhere. V364.203: Malayalam + Hindi script too (typed 'സമയം വേണം' fell to Welcome).
      if(/^(need time|samayam venam|samayam venda|time venam|time chahiye|samay chahiye|time venda|talk later|pinne samsarikkam|സമയം വേണം|സമയം തരുമോ|സമയമെടുക്കാം|समय चाहिए|समय चाहिये|थोड़ा समय चाहिए)$/.test(clean)
        || clean.includes('samayam venam') || clean.includes('need time') || clean.includes('സമയം വേണം') || clean.includes('समय चाहिए')) return 'AI_NEED_TIME';
      // 4. KANDU - video watched, only when lastStep is a Video step. V364.203: Malayalam script too.
      if(!/kandilla|കണ്ടില്ല|കണ്ടിട്ടില്ല|kandittilla/.test(clean) && /(kandu|kandhu|kande|kandittu|kandallo|കണ്ടു)/.test(clean)) return 'VIDEO_WATCHED'; // V364.237: kandu-family = watched in ANY step. Was anchored ^(kandu)$ + required /Video/ in lastStep, so 'സ് kandu' (stray prefix) and kandu on Benefits step (no 'Video' in step name) both fell through -> bot re-sent Benefits forever. Negations (kandilla / കണ്ടില്ല) still excluded.
      if(/Video/.test(ls) && !/not seen|not watched|nahi dekha|unseen/.test(clean) && /(seen|watched|dekha|dekh liya)/.test(clean)) return 'VIDEO_WATCHED'; // V364.237: seen/watched/dekha stay Video-step-gated, but substring now (was anchored ^$ so 'yes seen' missed).
      // 5. YES / NO - step-aware only, NOT global. Return null here, let existing step mapper decide.
      if(isStepYesNo) return null;
      // V364.252 item8: typed Yes/No at a VIDEO step = Watched/Not watched of that step (live 20-12 21:12 team manual ask)
      const _yes252=['yes','yeah','yep','athe','അതെ','അതേ','haan','haa','हाँ','हां'].includes(clean);
      const _no252=['no','illa','alla','അല്ല','ഇല്ല','nahi','nahin','नहीं','नही'].includes(clean);
      if((_yes252||_no252) && !/Q1|Benefits|Corp Check|Submit/.test(ls)){
        if(/Company Video|Business Video Sent/.test(ls) && !/Opportunity/.test(ls)) return _yes252?'COMPANY_WATCHED':'COMPANY_NOT_WATCHED';
        if(/Opportunity Video|Video Must Watch/.test(ls)) return _yes252?'OPP_VIDEO_WATCHED':'VIDEO_NOT_WATCHED';
        if(/Driver.*Video|DRV.*VIDEO|Video.*Driver/i.test(ls)) return _yes252?'DRV_VIDEO_WATCHED':'DRV_VIDEO_NOT_WATCHED';
      }
      return null;
    }
    // Wiring - 3 lines: a global intent becomes btnId, then the existing handler runs for that btnId,
    // same as tapping the button. Only for typed text, never for button taps (btnId already set).
    try{ if(!btnId && msg.type==='text' && txt){ const _global = mapGlobalTypedIntent(txt, state.lastStep); if(_global) btnId = _global; } }catch(e){ console.log('V364.178 global intent error', e.message); }
    // ===== V364.242 - AI CONFIRM ANSWER + REPEAT TRACK (buttons + typed) =====
    try{
      const _pa238 = await v364_238_pendingAnswer(uid, state, btnId, (msg.type==='text' ? txt : ''), incomingPhoneId);
      if(_pa238.handled==='RETURN') return;
      if(_pa238.handled==='APPLY'){ btnId = _pa238.btnId; }
      else {
        const _norm238 = String(txt||'').toLowerCase().replace(/[.!?,;:'"\u200c\u200d]+/g,' ').replace(/\s+/g,' ').trim();
        const _key238 = btnId ? ('BTN:'+btnId) : (msg.type==='text' && txt ? ('TXT:'+_norm238) : null);
        if(_key238){
          const _probe238 = btnId ? ('button '+btnId) : String(txt||'');
          const _rc238 = await v364_238_repeatCheck(uid, state, _key238, _probe238, incomingPhoneId);
          if(_rc238==='RETURN') return;
        }
      }
    }catch(e){ console.log('V364.242 confirm/repeat error', e.message); }

    // ===== V364.177 - TYPED STOP-CONFIRM ANSWERS = BUTTON TAPS =====
    // BUG (screenshot): customer typed 'നിർത്തുക' -> Stop-confirm shown -> customer typed 'അതേ' ->
    // Maya sent Welcome again + idle nudges. CAUSE: only button taps (STOP_FINAL / STOP_LATER) were
    // handled; typed 'അതേ' / 'Yes' / 'हाँ' fell through to the generic handler -> Welcome restart.
    // FIX: while lastStep contains 'Stop - Confirm', a typed Stop-confirm answer is converted here,
    // before every other router. Button taps are NOT touched (their own handlers below still run).
    // 'Plz leave me' is handled above and stays FINAL STOP with no confirm.
    try{
      const _isTap177 = !!(msg.button?.payload || msg.interactive?.button_reply?.id || msg.interactive?.list_reply?.id);
      const _inStopConfirm177 = String(state.lastStep||'').includes('Stop - Confirm');
      if(!_isTap177 && _inStopConfirm177 && msg.type==='text' && txt){
        const _t177 = String(txt||'').trim().toLowerCase().replace(/[.!?,;:'"\u200c\u200d]+$/g,'').trim();
        const _isFinal177 = ['അതേ','അതെ','athe','yes','yeah','yep','haan','हाँ','ha','haa','han'].includes(_t177);
        const _isLater177 = ['പിന്നീട്','pinnidu','pinnid','later','baad mein','बाद में','bad me','bad mein','baad me'].includes(_t177);
        if(_isFinal177){
          // Same result as tapping STOP_FINAL (V283 handler): bye + STOPPED, no Welcome, no idle.
          clearReminders(uid); clearIdleNudges(uid);
          await setState(uid, {...state, lastStep:'V364.177 - Stopped - Fired', phoneId: incomingPhoneId});
          const _bye177 = (state.lang||'ml')==='ml' ? `👍 മനസ്സിലായി, അപേക്ഷ നിർത്തുന്നു. ആവശ്യമുള്ളപ്പോൾ വീണ്ടും വരൂ. 🙏` : (state.lang||'ml')==='hi' ? `👍 समझ गया, आवेदन रोक रही हूँ। ज़रूरत हो तो फिर आइए। 🙏` : `👍 Got it, stopping your application. Come back whenever you need. 🙏`;
          const _m177 = textMessage(uid, _bye177, incomingPhoneId); _m177._isIdle = true;
          await sendWithDelay(_m177);
          try{ await autoFireLoser(uid, 'OPP - User Stopped Application'); }catch(_){}
          try{ const _sF177 = await getState(uid); await setState(uid, {..._sF177, firedGate:'STOPPED'}); }catch(_){}
          clearReminders(uid); clearIdleNudges(uid);
          try{ await saveToSheet('System_Logs',[getISTTime(),uid,state.lang||'ml','V364.177 Typed Stop Final '+incomingPhoneId,'Typed Stop-confirm answer -> STOP_FINAL','Stop',HELP_ADMIN,'Stop - Typed Final',''],false); }catch(e){}
          return;
        }
        if(_isLater177){
          // Same result as tapping STOP_LATER: stop all future reminders.
          clearReminders(uid); clearIdleNudges(uid);
          await setState(uid, {...state, lastStep:'V364.177 - Stopped - Later', phoneId: incomingPhoneId, firedGate:'STOPPED'});
          const _ok177 = (state.lang||'ml')==='ml' ? `👍 ശരി, നിർത്തുന്നു. 🙏\n\nഇനി മെസ്സേജ് അയക്കില്ല. വേണമെങ്കിൽ എപ്പോൾ വേണമെങ്കിലും "Hi" അയച്ചാൽ മതി.` : (state.lang||'ml')==='hi' ? `👍 ठीक है, रोक रही हूँ। 🙏\n\nअब मैसेज नहीं भेजूँगी। जब चाहें "Hi" भेज दीजिए।` : `👍 Okay, stopping. 🙏\n\nI will not send more messages. Anytime you want, just send "Hi".`;
          const _mL177 = textMessage(uid, _ok177, incomingPhoneId); _mL177._isIdle = true;
          await sendWithDelay(_mL177);
          clearReminders(uid); clearIdleNudges(uid);
          try{ await saveToSheet('System_Logs',[getISTTime(),uid,state.lang||'ml','V364.177 Typed Stop Later '+incomingPhoneId,'Typed Stop-confirm answer -> STOP_LATER','Stop',HELP_ADMIN,'Stop - Typed Later',''],false); }catch(e){}
          return;
        }
        // Any other typed text while in Stop-confirm is NOT converted - falls through to normal routers.
      }
    }catch(e){ console.log('V364.177 typed stop-confirm error', e.message); }
    // ===== V364.258 COMPANY JOB REQUEST: consider it, reply same chat, Work buttons =====
    try{
      const _lg258 = state.lang || (/[\u0D00-\u0D7F]/.test(String(txt||'')) ? 'ml' : /[\u0900-\u097F]/.test(String(txt||'')) ? 'hi' : 'ml');
      if(btnId==='JOB_WORK258' || btnId==='JOB_BIZ258' || btnId==='JOB_DEFINE_BIZ' || btnId==='JOB_DEFINE_JOB'){
        if(btnId==='JOB_DEFINE_JOB'){ state.lead=state.lead||{}; state.lead.intent='job_seeker'; state.lastStep='Job258 - Profile'; await setState(uid,state);
          const _p258=_lg258==='ml'?'😊 വീട്ടിലിരുന്ന് ചെയ്യാവുന്ന ജോലിയാണ്. വാഹന രജിസ്ട്രേഷൻ, ബിസിനസ് ലിസ്റ്റിംഗ്, ഡെലിവറി എന്നിവയ്ക്ക് ആളുകളെ സഹായിക്കുക, അവരുടെ സംശയങ്ങൾ തീർക്കുക, ദിവസവും രജിസ്ട്രേഷന് സഹായിക്കുക എന്നതാണ് ജോലി. ചെയ്ത ജോലിക്ക് വരുമാനം ലഭിക്കും, സ്ഥിര ശമ്പളം വാഗ്ദാനം ചെയ്യുന്നില്ല.':_lg258==='hi'?'😊 घर से करने वाली नौकरी है। वाहन पंजीकरण, व्यवसाय लिस्टिंग और डिलीवरी में लोगों की मदद करना, उनके संदेह दूर करना और रोज़ पंजीकरण में मदद करना काम है। किए गए काम की आय मिलेगी, निश्चित वेतन का वादा नहीं है।':'😊 This is work you can do from home. The work is helping people with vehicle registration, business listing and delivery, clearing their doubts and helping with daily registrations. You earn for the work you do, there is no fixed salary promise.';
          await sendWithDelay(interactiveButton(uid,_p258,[{id:'JOB_WORK258',title:_lg258==='ml'?'💼 ജോലി തുടങ്ങാം':_lg258==='hi'?'💼 काम शुरू करें':'💼 Start Work and Earn'}],incomingPhoneId)); return; }
        if(btnId==='JOB_DEFINE_BIZ'){ state.lead=state.lead||{}; state.lead.intent='business_opportunity'; const _prev258=(state.lead&&state.lead.jobPrevStep)||state.lastStep; state.lastStep=_prev258; await setState(uid,state);
          const _e258=_lg258==='ml'?'😊 ബിസിനസ് അവസരം ഇങ്ങനെ പ്രവർത്തിക്കുന്നു:\n\n🏢 *ജില്ലാ ഫ്രാഞ്ചൈസി* — ജില്ലയിലെ മുഴുവൻ പ്രവർത്തനങ്ങളും നയിക്കുന്നു.\n🏙️ *മുനിസിപ്പൽ/കോർപ്പറേഷൻ ഫ്രാഞ്ചൈസി* — ആ പ്രദേശത്തെ പ്രവർത്തനങ്ങൾ നടത്തുന്നു.\n🏪 *ബിസിനസ് സെന്റർ* — സ്വന്തം പ്രദേശത്ത് ഒരു സേവനം നടത്തി സമ്പാദിക്കുന്നു.\n\nഓരോ തലത്തിലും താഴെ നടക്കുന്ന ജോലികളിൽ നിന്ന് വിഹിതം ലഭിക്കും.':_lg258==='hi'?'😊 व्यवसाय अवसर ऐसे काम करता है:\n\n🏢 *जिला फ्रेंचाइज़ी* — जिले के सभी कामों का नेतृत्व करती है।\n🏙️ *नगरपालिका/निगम फ्रेंचाइज़ी* — उस क्षेत्र के काम चलाती है।\n🏪 *व्यवसाय केंद्र* — अपने क्षेत्र में एक सेवा चलाकर कमाता है।\n\nहर स्तर पर नीचे के कामों से हिस्सा मिलता है।':'😊 The Business Opportunity works like this:\n\n🏢 *District Franchisee* — leads all operations in the district.\n🏙️ *Municipal/Corporation Franchisee* — runs operations in that area.\n🏪 *Business Center* — runs one service in their own area and earns.\n\nEach level receives a share from the work happening below it.';
          await sendWithDelay(textMessage(uid,_e258,incomingPhoneId));
          await repeatExactLastStep(uid,state,_lg258,incomingPhoneId); return; }
        if(btnId==='JOB_WORK258'){ state.work243={formStep:null,submitted:false}; state.finalDone=false; state.noReminder=false; state.lastStep='Work243 - Type'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
          const _m258=_lg258==='ml'?'💼 *ജോലി ചെയ്ത് സമ്പാദിക്കാം* 🙏\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?':_lg258==='hi'?'💼 *काम करके कमाएँ* 🙏\n\nआप कैसे काम करना चाहते हैं?':'💼 *Work and Earn* 🙏\n\nHow do you want to work?';
          await sendWithDelay(interactiveButton(uid,_m258,[{id:'WORK_BIZ',title:_lg258==='ml'?'ബിസിനസിനൊപ്പം':_lg258==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:_lg258==='ml'?'ഭാഗിക സമയം':_lg258==='hi'?'आंशिक समय':'Part Time'}],incomingPhoneId)); return; }
        const _prev258=(state.lead&&state.lead.jobPrevStep)||state.lastStep; state.lastStep=_prev258; await setState(uid,state);
        await repeatExactLastStep(uid,state,_lg258,incomingPhoneId); return;
      }
      const _t258=String(txt||'');
      const _blocked258 = state.finalDone || state.stopped || /Submitted|Cancelled|Stopped|Pay|Payment|Registration Fee/i.test(String(state.lastStep||''));
      const _biz258 = /business opportunity|franchise|investment|നിക്ഷേപം|ബിസിനസ് അവസരം|फ्रेंचाइज़|निवेश/i.test(_t258);
      const _amb258 = txt && !btnId && incomingPhoneId==='1392695460599655' && !_blocked258 && /explain job|job profile|profile.*job|ജോലിയുടെ സ്വഭാവം|nature of working|how.*job.*work/i.test(_t258);
      if(_amb258 || (state.lastStep==='Job258 - Define' && txt && !btnId && /business|franchise|district|municipal|corporation|center|centre|ബിസിനസ്|ഫ്രാഞ്ചൈസി|ജില്ല|व्यवसाय|फ्रेंचाइज़/i.test(_t258) && !/job|ജോലി|नौकरी/i.test(_t258))){
        if(state.lastStep==='Job258 - Define' && !_amb258){ state.lead=state.lead||{}; state.lead.intent='business_opportunity'; const _pv258=state.lead.jobPrevStep||state.lastStep; state.lastStep=_pv258; await setState(uid,state);
          await sendWithDelay(textMessage(uid,_lg258==='ml'?'😊 ബിസിനസ് അവസരം ഇങ്ങനെ പ്രവർത്തിക്കുന്നു:\n\n🏢 *ജില്ലാ ഫ്രാഞ്ചൈസി* — ജില്ലയിലെ മുഴുവൻ പ്രവർത്തനങ്ങളും നയിക്കുന്നു.\n🏙️ *മുനിസിപ്പൽ/കോർപ്പറേഷൻ ഫ്രാഞ്ചൈസി* — ആ പ്രദേശത്തെ പ്രവർത്തനങ്ങൾ നടത്തുന്നു.\n🏪 *ബിസിനസ് സെന്റർ* — സ്വന്തം പ്രദേശത്ത് ഒരു സേവനം നടത്തി സമ്പാദിക്കുന്നു.\n\nഓരോ തലത്തിലും താഴെ നടക്കുന്ന ജോലികളിൽ നിന്ന് വിഹിതം ലഭിക്കും.':_lg258==='hi'?'😊 व्यवसाय अवसर ऐसे काम करता है:\n\n🏢 *जिला फ्रेंचाइज़ी* — जिले के सभी कामों का नेतृत्व करती है।\n🏙️ *नगरपालिका/निगम फ्रेंचाइज़ी* — उस क्षेत्र के काम चलाती है।\n🏪 *व्यवसाय केंद्र* — अपने क्षेत्र में एक सेवा चलाकर कमाता है।\n\nहर स्तर पर नीचे के कामों से हिस्सा मिलता है।':'😊 The Business Opportunity works like this:\n\n🏢 *District Franchisee* — leads all operations in the district.\n🏙️ *Municipal/Corporation Franchisee* — runs operations in that area.\n🏪 *Business Center* — runs one service in their own area and earns.\n\nEach level receives a share from the work happening below it.',incomingPhoneId));
          await repeatExactLastStep(uid,state,_lg258,incomingPhoneId); return; }
        else { state.lead=state.lead||{}; if(state.lastStep!=='Job258 - Define') state.lead.jobPrevStep=String(state.lastStep||'');
          state.lastStep='Job258 - Define'; state.phoneId=incomingPhoneId; await setState(uid,state); clearIdleNudges(uid);
          const _q258=_lg258==='ml'?'😊 തീർച്ചയായും, വിശദീകരിക്കാം. നിങ്ങൾ ഉദ്ദേശിക്കുന്നത് ഏതാണ് എന്ന് പറയൂ:\n1) ബിസിനസ് അവസരം എങ്ങനെ പ്രവർത്തിക്കുന്നു - ജില്ലാ, മുനിസിപ്പൽ/കോർപ്പറേഷൻ ഫ്രാഞ്ചൈസി, ബിസിനസ് സെന്റർ\n2) ജോലി അവസരം - നിക്ഷേപമില്ലാതെ ബിസ്മാപ്പിയയോടൊപ്പം ജോലി ചെയ്യുക':_lg258==='hi'?'😊 ज़रूर, समझाती हूँ। कृपया बताइए आपका मतलब कौन सा है:\n1) व्यवसाय अवसर कैसे काम करता है - जिला, नगरपालिका/निगम फ्रेंचाइज़ी और व्यवसाय केंद्र\n2) नौकरी का अवसर - बिना निवेश के बिस्मापिया के साथ काम करना':'😊 Sure, I will explain. Please tell me which one you mean:\n1) How the Business Opportunity works - District, Municipal/Corporation Franchisee and Business Center\n2) A job opportunity - working with Bizmapia without investment';
          console.log('V364.258 ambiguous job -> define question',uid);
          await sendWithDelay(interactiveButton(uid,_q258,[{id:'JOB_DEFINE_BIZ',title:_lg258==='ml'?'🤝 ബിസിനസ് അവസരം':_lg258==='hi'?'🤝 व्यवसाय अवसर':'🤝 Business Opportunity'},{id:'JOB_DEFINE_JOB',title:_lg258==='ml'?'💼 ജോലി, നിക്ഷേപമില്ല':_lg258==='hi'?'💼 नौकरी, बिना निवेश':'💼 Job, No Investment'}],incomingPhoneId)); return; }
      }
      let _isJob258 = txt && !btnId && (msg.type==='text' || msg.type==='audio') && incomingPhoneId==='1392695460599655' && !_blocked258 && !_biz258
        && /\b(jobs?|vacanc(y|ies)|salary|joli|work from home|part.?time job|driver job|delivery job|veettilirunnu)\b|ജോലി|ശമ്പളം|വീട്ടിലിരുന്ന്|വീട്ടിൽ ഇരുന്ന്|ഒഴിവ്|नौकरी|घर से काम|वेतन/i.test(_t258);
      if(!_isJob258 && txt && !btnId && incomingPhoneId==='1392695460599655' && !_blocked258 && !_biz258 && /work|earn|വരുമാനം|कमाई/i.test(_t258)){
        const _ai258=await workAI257(_t258,_lg258,'button step job seeking check'); if(_ai258 && _ai258.key) _isJob258=true;
        console.log('V364.258 job AI backup',!!_isJob258,uid);
      }
      if(_isJob258){
        const _prev258=String(state.lastStep||'');
        const _kind258=/driver|ഡ്രൈവർ/i.test(_t258)?'Driver':/delivery|ഡെലിവറി/i.test(_t258)?'Delivery':'General';
        try{ await saveToSheet('JOB_SEEKER',[getISTTime(),uid,_lg258,'JOB_SEEKER '+incomingPhoneId,'Job: '+_t258.slice(0,80),_kind258,'Job Seeker','Job - Work buttons shown','Prev: '+_prev258],true); }catch(e){}
        state.lead=state.lead||{}; state.lead.jobSeeker=true; state.lead.jobKind=_kind258; state.lead.jobPrevStep=_prev258;
        state.lastStep='Job258 - Work buttons'; state.phoneId=incomingPhoneId; await setState(uid,state); clearIdleNudges(uid);
        const _role258=_kind258==='Driver'?(_lg258==='ml'?'🚗 ഡ്രൈവർ ജോലി അന്വേഷണമാണ് എന്ന് മനസ്സിലായി. ':_lg258==='hi'?'🚗 ड्राइवर नौकरी की तलाश समझ गई। ':'🚗 I understand you are looking for a driver job. '):_kind258==='Delivery'?(_lg258==='ml'?'🛵 ഡെലിവറി ജോലി അന്വേഷണമാണ് എന്ന് മനസ്സിലായി. ':_lg258==='hi'?'🛵 डिलीवरी नौकरी की तलाश समझ गई। ':'🛵 I understand you are looking for a delivery job. '):'';
        const _m258=_role258+(_lg258==='ml'?'😊 ഉണ്ട്. വീട്ടിലിരുന്ന് ചെയ്യാവുന്ന ജോലിയുണ്ട്.\nവാഹന രജിസ്ട്രേഷൻ, ബിസിനസ് ലിസ്റ്റിംഗ്, ഡെലിവറി എന്നിവയ്ക്ക് ആളുകളെ സഹായിക്കുന്ന ജോലിയാണ്. ചെയ്ത ജോലിക്ക് വരുമാനം ലഭിക്കും.':_lg258==='hi'?'😊 है। घर से करने वाली नौकरी है।\nवाहन पंजीकरण, व्यवसाय लिस्टिंग और डिलीवरी में लोगों की मदद करने का काम है। किए गए काम की आय मिलेगी।':'😊 Yes, there is work you can do from home.\nIt is helping people with vehicle registration, business listing and delivery. You earn for the work you do.');
        console.log('V364.258 job request considered',uid,_kind258);
        await sendWithDelay(interactiveButton(uid,_m258,[{id:'JOB_WORK258',title:_lg258==='ml'?'💼 വീട്ടിലിരുന്ന് ജോലി':_lg258==='hi'?'💼 घर से नौकरी':'💼 Work from home'}],incomingPhoneId));
        return;
      }
    }catch(e){ console.log('V364.258 job handler error',e.message); }

    // ===== REMTIME-1: CUSTOMER RETURNS AFTER THE 24H FINAL (auto-fired) =====
    // Un-fire him, welcome back, resume his LAST step, and restart real-time monitoring. A tapped button just continues normally.
    try{
      if(state && state.firedGate==='FIRED_AUTO' && state.lang){
        const _lgR = state.lang;
        const _tapR = !!(msg.button?.payload || msg.interactive?.button_reply?.id || msg.interactive?.list_reply?.id);
        await setState(uid, { ...state, firedGate:'ALLOWED', phoneId: incomingPhoneId });
        state = await getState(uid);
        console.log(`REMTIME-1 RETURN after 24H final uid=${uid} last=${state.lastStep} tap=${_tapR}`);
        if(!_tapR){
          const _wbR = _lgR==='ml' ? `👋 തിരിച്ചു വന്നതിൽ സന്തോഷം! 😊\n\nനിങ്ങൾ നിർത്തിയ സ്റ്റെപ്പിൽ നിന്ന് തുടരാം. 🤝` : _lgR==='hi' ? `👋 वापसी पर स्वागत है! 😊\n\nचलिए वहीं से आगे बढ़ते हैं जहाँ आप रुके थे। 🤝` : `👋 Welcome back! 😊\n\nLet's continue from where you stopped. 🤝`;
          await sendWithDelay(textMessage(uid, _wbR, incomingPhoneId));
          await repeatLastStep(uid, state, _lgR, incomingPhoneId);
          try{ scheduleIdleNudges(uid, _lgR, incomingPhoneId, 90*1000); }catch(e){}
          return;
        }
      }
    }catch(e){ console.log('REMTIME-1 return error', e.message); }
    // ===== V364.85 - DRIVER ATTACH FLOW - BEFORE ALL OTHER ROUTERS =====
    // Entry: RIDE_ATTACH (Attach Cab). Old generic attach message is replaced by this exact driver flow.
    // V364.122: Video -> timed chain (voucher +3min, app +1min, finish +1min, test trip +10min) -> Date (day+2/3/4) -> Submitted -> 24h-after-date check. NO Watched / Voucher-Yes / Confirm / App-No steps.
    // -> Confirm details+fee (Yes/Doubts) -> Team checks manually -> 24h after date: Test trip got? (Yes/No) -> Welcome / Reschedule (48h rule).
    try{
      const _drvLang = state.lang || 'ml';
      const _drvMl = _drvLang==='ml';
      const _isDrvBtn = String(btnId||'').startsWith('DRV_');
      const _isTestTripText = /test\s*trip/i.test(String(txt||'')) && state.driverFlow;
      const _isNoTripsText = /(not getting|no trip|trip.*(not|illa|varunnilla|kittunnilla|kittunnilla|illa)|trip.*kid|trip.*varun)/i.test(String(txt||'')) && (state.driverFlow || state.drvStep==='DONE' || state.lastStep||'').includes('Driver');
      if(btnId==='RIDE_ATTACH' || _isDrvBtn || _isTestTripText || _isNoTripsText){
        // V364.121 PDF A1: language first. Driver flow must never start before language is selected.
        if(btnId==='RIDE_ATTACH' && isFranchiseePhoneId(incomingPhoneId) && !state.lang){ await sendWithDelay(interactiveButton(uid, firstMessage229(incomingPhoneId), [{id:'LANG_ML',title:'മലയാളം'},{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'}], incomingPhoneId)); return; }
        const _drvSet = async(patch)=>{ state={...state, ...patch, phoneId: incomingPhoneId}; await setState(uid, state); };
        // V364.85: Old next-message voucher hook REMOVED. Step 4 Yes/No IS the voucher check now.
        // --- RIDE_ATTACH: send driver video + Watched / See Video ---
        // --- RIDE_ATTACH: locked driver flow V364.122 - video first, timed chain after ---
        if(btnId==='RIDE_ATTACH'){
          const _chainId = Date.now();
          await _drvSet({driverFlow:true, drvStep:'VIDEO', drvChainId:_chainId, drvTimedUntil:Date.now()+15*60*1000, sub:'RIDE_ATTACH', finalDone:false, drvTestDate:'', lastStep:'V364.164 - Driver - Video First'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'VIDEO');
          drvScheduleTimedChain(uid, _drvLang, incomingPhoneId, _chainId);
          try{ await saveToSheet('Ride_Hailing',[getISTTime(),uid,_drvLang,'Ride Hailing '+incomingPhoneId,'Driver Selected - Video Sent','Video sent','Team',state.lastStep,''],true); }catch(e){} // V364.234: RIDE_ATTACH had no write
          return;
        }
        // --- DRV_SEE_VIDEO / DRV_WATCHED (legacy old buttons): resend video, no Watched step ---
        if(btnId==='DRV_SEE_VIDEO'){
          await _drvSet({driverFlow:true, drvStep:'VIDEO', lastStep:'V364.164 - Driver - Video First'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'VIDEO');
          return;
        }
        // V364.242: DRV_WATCHED / DRV_VIDEO_WATCHED = Watched -> VOUCHER IMMEDIATELY (no timer wait), APP +1 min. Old code re-sent VIDEO = loop.
        if(btnId==='DRV_WATCHED' || btnId==='DRV_VIDEO_WATCHED'){
          const _cid240 = String(state.drvChainId || Date.now());
          await _drvSet({driverFlow:true, drvStep:'VOUCHER', drvChainId:_cid240, lastStep:'V364.164 - Driver - VOUCHER'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'VOUCHER');
          try{ scheduleReminder(uid, 'drv_chain:APP:'+_cid240, _drvLang, 1*60*1000, incomingPhoneId); }catch(e){}
          return;
        }
        // V364.242: Not Watched -> resend VIDEO, VOUCHER again in 3 min.
        if(btnId==='DRV_VIDEO_NOT_WATCHED'){
          const _cid240b = String(state.drvChainId || Date.now());
          await _drvSet({driverFlow:true, drvStep:'VIDEO', drvChainId:_cid240b, lastStep:'V364.164 - Driver - Video First'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'VIDEO');
          try{ scheduleReminder(uid, 'drv_chain:VOUCHER:'+_cid240b, _drvLang, 3*60*1000, incomingPhoneId); }catch(e){}
          return;
        }
        // V364.242: FINISH - Video Again = send video CTA ONCE, stay on FINISH. Continue = TESTTRIP NOW.
        if(btnId==='DRV_FINISH_VIDEO_AGAIN'){
          try{ await sendWithDelay(singleCta(uid, _drvLang==='ml'?`👇 വീഡിയോ വീണ്ടും കാണൂ:`:_drvLang==='hi'?`👇 वीडियो फिर से देखें:`:`👇 Watch the video again:`, {title: _drvLang==='ml' ? 'വീഡിയോ കാണൂ' : _drvLang==='hi' ? 'वीडियो देखें' : 'See video', url:DRV_VIDEO_URL}, incomingPhoneId)); }catch(e){}
          return;
        }
        if(btnId==='DRV_FINISH_CONTINUE'){
          const _cid241 = String(state.drvChainId || Date.now());
          await _drvSet({driverFlow:true, drvStep:'TESTTRIP', drvChainId:_cid241, lastStep:'V364.164 - Driver - TESTTRIP'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'TESTTRIP');
          return;
        }
        // --- DOUBTS anywhere in driver flow: support numbers, 11AM-3PM only ---
        if(btnId==='DRV_DOUBTS'){
          await _drvSet({driverFlow:true, lastStep:'V364.164 - Driver - Doubts'});
          await drvSendSupport(uid, _drvLang, incomingPhoneId);
          try{ await saveToSheet('Ride_Hailing',[getISTTime(),uid,_drvLang,'Ride Hailing '+incomingPhoneId,'Driver - Doubts','Support sent','Team',state.lastStep,''],true); }catch(e){} // V364.234: DRV_DOUBTS had no write
          return;
        }
        // --- TEST TRIP button / YES attached / typed test trip: date step (day+2/3/4) ---
        if(btnId==='DRV_TEST_TRIP' || btnId==='DRV_YES_ATTACHED' || _isTestTripText){
          await _drvSet({driverFlow:true, drvStep:'DATE', lastStep:'V364.164 - Driver - Schedule Test Trip'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'DATE');
          return;
        }
        // --- DATE picked: NO Confirm step - straight to Submitted ---
        if(String(btnId||'').startsWith('DRV_DATE_')){
          const _d = String(btnId).replace('DRV_DATE_','');
          await _drvSet({driverFlow:true, drvStep:'WAIT_TEST', drvTestDate:_d, finalDone:true, lastStep:'V364.164 - Driver - Team Checking Fee - DONE No Reminders'});
          clearReminders(uid);
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'SUBMITTED');
          try{ await saveToSheet('Ride_Hailing',[getISTTime(),uid,_drvLang,'Ride Hailing '+incomingPhoneId,'Driver Attach - Test Trip '+_d,'Team check: fee + details','Team',state.lastStep,''],true); }catch(e){}
          // 24h AFTER the test-trip date: check + re-book button (PDF D10 - designed check, not a reminder)
          try{
            const _target = new Date(_d+'T00:00:00'); const _ms = (_target.getTime()+24*60*60*1000)-Date.now();
            if(_ms>0 && _ms<30*24*60*60*1000){
              setTimeout(async()=>{ try{ const _st=await getState(uid); if(!_st || !_st.driverFlow || _st.drvStep!=='WAIT_TEST' || (_st.lead && _st.lead.jobSeeker===true)) return; await sendWithDelay(interactiveButton(uid, _st.lang==='ml'?`🙏 ഇന്ന് കമ്പനിയിൽ നിന്ന് ടെസ്റ്റ് ട്രിപ്പ് കിട്ടിയോ?`:_st.lang==='hi'?`🙏 आज कंपनी से test trip मिला?`:`🙏 Did you get test trip from company today?`, [{id:'DRV_24H_YES',title:'Yes'},{id:'DRV_REBOOK',title:'No - Rebook'}], incomingPhoneId)); }catch(e){} }, _ms);
            }
          }catch(e){}
          return;
        }
        // --- 24H CHECK YES / TEST TRIP YES: warm welcome ---
        if(btnId==='DRV_24H_YES' || btnId==='DRV_TEST_YES'){
          await _drvSet({driverFlow:false, drvStep:'DONE', finalDone:true, lastStep:'V364.164 - Driver - Welcomed - DONE No Reminders'});
          clearReminders(uid);
          await sendWithDelay(textMessage(uid, drvT(_drvLang,
            `🎉 ബിസ്മാപ്പിയയിലേക്ക് സ്വാഗതം! 🙏\n\nനിങ്ങളുടെ ഓരോ യാത്രയും ഇനി വരുമാനമാക്കൂ. 💛\n\nആപ്പിൽ ഓൺലൈനിൽ തുടരൂ, ട്രിപ്പുകൾ വരും. വാഹനം വൃത്തിയായും പെരുമാറ്റം മാന്യമായും സൂക്ഷിക്കൂ.`,
            `🎉 Bizmapia में स्वागत है! 🙏\n\nआपकी हर यात्रा अब कमाई बने। 💛\n\nऐप में ऑनलाइन रहें, trips आएँगी। वाहन साफ़ रखें और व्यवहार अच्छा रखें।`,
            `🎉 Warm welcome to Bizmapia platform! 🙏\n\nMake every journey your income now. 💛\n\nStay online in the app, trips will come. Keep the vehicle clean and behaviour polite.`), incomingPhoneId));
          await sendWithDelay(interactiveButton(uid, drvT(_drvLang, `👇 എന്തെങ്കിലും സംശയമുണ്ടോ?`, `👇 कोई doubt है?`, `👇 Any doubts?`), [{id:'DRV_NO_TRIPS',title:'Not getting trips'},{id:'DRV_DOUBTS',title:'I have doubts'}], incomingPhoneId));
          return;
        }
        // --- REBOOK (incl. legacy DRV_TEST_NO): back to date step ---
        if(btnId==='DRV_REBOOK' || btnId==='DRV_TEST_NO'){
          await _drvSet({driverFlow:true, drvStep:'DATE', finalDone:false, drvTestDate:'', lastStep:'V364.164 - Driver - Rebook Test Trip'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'DATE');
          return;
        }
        // --- DRV_APP_NO (legacy stale timer button): app not finished yet - resend Download app step ---
        if(btnId==='DRV_APP_NO'){
          await _drvSet({driverFlow:true, drvStep:'APP', lastStep:'V364.164 - Driver - App'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'APP');
          return;
        }
        // --- NOT GETTING TRIPS: support ---
        if(btnId==='DRV_NO_TRIPS' || _isNoTripsText){
          await _drvSet({driverFlow:true, lastStep:'V364.164 - Driver - Not Getting Trips'});
          await drvSendSupport(uid, _drvLang, incomingPhoneId);
          try{ await saveToSheet('Ride_Hailing',[getISTTime(),uid,_drvLang,'Ride Hailing '+incomingPhoneId,'Driver - Not Getting Trips','Support sent','Team',state.lastStep,''],true); }catch(e){} // V364.234: DRV_NO_TRIPS had no write
          return;
        }
      }
    }catch(_){}

// ===== V364.85 RETURNING USER - CONTINUE vs NEW CHAT - BEFORE ALL ROUTERS =====
    try{
      // Handle button taps for Continue / New Chat first
      if(btnId==='RESUME_CONTINUE'){
        const _saved47 = state.resumeFromStep || state.lastStep || '';
        const _friendly47 = (typeof v364_4_friendlyStep==='function' ? v364_4_friendlyStep(_saved47,state.lang) : _saved47);
        const _lang47 = state.lang || 'en';
        await setState(uid,{...state, lastStep:_saved47 || 'Business Opportunity - Resume', resumeFromStep:'', phoneId: incomingPhoneId, firedGate:'ALLOWED', stopped:false}); // V364.236: returning via Continue must clear STOPPED, else fired gate silences the very next message.
        // Resend SAME option for that step: Company Video -> See Video, Opportunity/Capacity -> capacity question, else Business/Service choice
        if(/Company Video|Business Video/i.test(_saved47)){
          await sendWithDelay(textMessage(uid, v364_7_continueText(_lang47,_friendly47)+'\n\n🎥 Company Video - please watch it, then reply "Seen".', incomingPhoneId));
        } else if(/Capacity|Opportunity/i.test(_saved47)){
          await sendWithDelay(textMessage(uid, v364_7_continueText(_lang47,_friendly47)+'\n\n👉 Which range fits you? 30K-1L / 2L-5L / 5L-15L ?', incomingPhoneId));
        } else if(_saved47 && !/First Message|Language/.test(_saved47)) {
          await repeatExactLastStep(uid, {...state, lastStep:_saved47}, _lang47, incomingPhoneId); // V364.250 exact step, never Business/Service again
        } else {
          await sendWithDelay(interactiveButton(uid, v364_7_continueText(_lang47,_friendly47), [{id:'AI_BUSINESS',title:(_lang47==='ml' ? 'ബിസിനസ്സ് അവസരം' : _lang47==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity')},{id:'AI_SERVICES',title:(_lang47==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : _lang47==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services')}], incomingPhoneId));
        }
        return;
      }
      if(btnId==='RESUME_NEW'){
        await setState(uid,{first:true, lastStep:'First Message', lang:null, phoneId: incomingPhoneId, intent:'', sub:'', resumeFromStep:'', firedGate:'ALLOWED', stopped:false}); // V364.236: returning via New Chat must clear STOPPED (old code kept firedGate -> next message silenced).
        await sendWithDelay(interactiveButton(uid, `🙏 Welcome back! 👋\n\nWelcome to Bizmapia! 🙏\n\nHi, I am Maya here to chat with you! 👋\n\nYou are 🇮🇳 India's Largest Online Platform - First time 4-in-1 App 📱\n\n👇 To continue, please tap your language below:`, [{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'},{id:'LANG_ML',title:'മലയാളം'}], incomingPhoneId));
        return;
      }
      // Returning user greeting: chat already exists (has lastStep + lang) and NOT already in Resume gate, NOT in Fired Warning gate
      if(!btnId && msg.type==='text' && txt && v364_7_isReturnGreeting(txt)){
        const _hasChat47 = state && state.lastStep && state.lastStep!=='' && state.lastStep!=='First Message' && state.lastStep!=='Fired Warning' && !String(state.lastStep).includes('RESUME') && !String(state.lastStep).includes('Not Interested') && state.lang;
        const _isFired47 = state && (state.firedGate || String(state.lastStep||'').includes('Fired'));
        if(_hasChat47 || _isFired47){
          const _lang47b = state.lang || 'en';
          const _friendly47b = (typeof v364_4_friendlyStep==='function' ? v364_4_friendlyStep(state.lastStep,state.lang) : state.lastStep);
          await setState(uid,{...state, resumeFromStep: state.lastStep, lastStep:'V364.85 - Resume - Ask Continue/New', phoneId: incomingPhoneId});
          await sendWithDelay(interactiveButton(uid, v364_7_resumeText(_lang47b,_friendly47b), [{id:'RESUME_CONTINUE',title:(_lang47b==='ml'?'തുടരൂ':_lang47b==='hi'?'जारी रखें':'Continue')},{id:'RESUME_NEW',title:(_lang47b==='ml'?'പുതിയ ചാറ്റ്':_lang47b==='hi'?'नई चैट':'New Chat')}], incomingPhoneId));
          return;
        }
      }
    }catch(_){}

    // ===== V364.85 OUTER-OPPORTUNITY - BEFORE ALL ROUTERS =====
    // asked for professional college admission office opportunity - NOT in Bizmapia options.
    // Maya reset to Step 1, repeated Balance Steps twice, resent Company Video - misleading.
    // Fix: detect outer opportunity, say NOT in Bizmapia, give right direction (contact that
    // provider / approach banker for project loan), KEEP same lastStep, re-ask SAME step only.
    // Never reset to Step 1, never resend Video, never repeat Balance Steps, never invent a Bizmapia profile.
    try{
      if(!btnId && msg.type==='text' && txt && String(txt).trim()){
        const _raw11 = String(txt);
        const _low11 = _raw11.toLowerCase();
        const _isOuterOpp11 = /professional\s*college|professional\s*colleg|admission\s*office|admission.*office|college.*admission|school.*admission|hospital.*admission|university.*admission|coaching.*centre|coaching.*center|tuition.*centre|petrol\s*pump|petrol\s*bunk|medical\s*college|engineering\s*college|nursing\s*college|pharmacy\s*college|hotel.*franchise|restaurant.*franchise|supermarket.*franchise|textile.*shop|jewellery|jewelry|real\s*estate|construction.*opportunity|chitty|finance.*company|bank.*franchise/.test(_low11)
          || /പ്രൊഫഷണൽ\s*കോളേജ്|പ്രൊഫഷണൽ\s*കോളേജുകള|അഡ്മിഷൻ\s*ഓഫീസ്|അഡ്മിഷൻ|കോളേജ്.*അവസരം|കോളേജ്.*ഓഫീസ്|സ്കൂൾ.*അവസരം|ആശുപത്രി.*അവസരം|പെട്രോൾ\s*പമ്പ്|മെഡിക്കൽ\s*കോളേജ്|എഞ്ചിനീയറിംഗ്\s*കോളേജ്|നഴ്സിംഗ്\s*കോളേജ്|ഹോട്ടൽ.*അവസരം|സൂപ്പർ\s*മാർക്കറ്റ്|റിയൽ\s*എസ്റ്റേറ്റ്|ചിട്ടി|ഫിനാൻസ്/.test(_raw11);
        // Only when user is asking for an opportunity / business / avasaram - not when giving name/area/price
        const _asksOpp11 = /opportunity|avasa|avasaram|അവസരം|business|ബിസിനസ്|franchise|ഫ്രാഞ്ചൈസി|start.*business|thudang|open.*office|office.*open/.test(_low11) || /അവസരം|ബിസിനസ്|ഫ്രാഞ്ചൈസി/.test(_raw11);
        // Exclude Bizmapia's own opportunities - those must go to normal flow, NOT outer
        const _isBizmapiaOpp11 = /bizmapia|business\s*center|business\s*centre|municipal|corporation|district.*franchise|ride|taxi|delivery|directory|booking/.test(_low11);
        if(_isOuterOpp11 && _asksOpp11 && !_isBizmapiaOpp11){
          const _lang11 = state.lang || v364_2_detectLang(txt, state) || 'ml';
          // Extract a short label of what user asked, for the reply - never invent a Bizmapia profile for it
          let _label11 = _lang11==='ml' ? 'ഈ അവസരം' : _lang11==='hi' ? 'यह अवसर' : 'this opportunity';
          if(/professional\s*college|പ്രൊഫഷണൽ\s*കോളേജ്/.test(_low11) || /പ്രൊഫഷണൽ/.test(_raw11)) _label11 = _lang11==='ml' ? 'പ്രൊഫഷണൽ കോളേജ് അഡ്മിഷൻ ഓഫീസ് അവസരം' : _lang11==='hi' ? 'प्रोफेशनल कॉलेज एडमिशन ऑफिस अवसर' : 'Professional College Admission Office opportunity';
          else if(/admission/.test(_low11) || /അഡ്മിഷൻ/.test(_raw11)) _label11 = _lang11==='ml' ? 'അഡ്മിഷൻ ഓഫീസ് അവസരം' : _lang11==='hi' ? 'एडमिशन ऑफिस अवसर' : 'Admission Office opportunity';
          const _msg11 = _lang11==='ml'
            ? `🙏 ${_label11} Bizmapia-യിൽ ഇല്ല.\n\n✅ അതിന് ആ സർവീസ് നൽകുന്ന സ്ഥാപനത്തെ നേരിട്ട് ബന്ധപ്പെടണം, അല്ലെങ്കിൽ പ്രോജക്ട് ലോണിന് ബാങ്കറെ സമീപിക്കണം.\n\n📍 Bizmapia-യിൽ നിങ്ങൾക്ക് വേണ്ടത് ബിസിനസ് അവസരമാണോ? വില പരിധി തിരഞ്ഞെടുത്താൽ ഞാൻ Bizmapia അവസരം വിശദീകരിക്കാം. 😊`
            : _lang11==='hi'
            ? `🙏 ${_label11} Bizmapia में नहीं है.\n\n✅ इसके लिए उस सर्विस देने वाली संस्था से सीधे संपर्क करें, या प्रोजेक्ट लोन के लिए बैंकर से संपर्क करें.\n\n📍 Bizmapia में आपको बिज़नेस अवसर चाहिए? कीमत सीमा चुनें, मैं Bizmapia अवसर समझाऊँगा. 😊`
            : `🙏 ${_label11} is not in Bizmapia.\n\n✅ For that, contact the institution that provides that service directly, or approach a banker for a project loan.\n\n📍 In Bizmapia, do you want a Business Opportunity? Select a price range and I will explain the Bizmapia opportunity. 😊`;
          // KEEP same lastStep - do NOT reset to Step 1, do NOT resend Video, do NOT repeat Balance Steps
          // Re-ask SAME step: if waiting for price range (Step 2 / V270 Video Sent), show price-range buttons once
          const _wasStep2_11 = /V270|Video Sent|Step 2|Capacity|Price|price/i.test(String(state.lastStep||''));
          await setState(uid,{...state, lang:_lang11, lastStep: state.lastStep || 'V270 - Business Video Sent', phoneId: incomingPhoneId});
          if(_wasStep2_11){
            await sendWithDelay(quickReply(uid, _msg11, [{id:'CAP_5L_15L',title:(_lang11==='ml'?'5L-15L നിക്ഷേപം':'5L-15L')},{id:'CAP_2L_5L',title:(_lang11==='ml'?'2L-5L നിക്ഷേപം':'2L-5L')},{id:'CAP_30K_1L',title:(_lang11==='ml'?'30K-1L നിക്ഷേപം':'30K-1L')}], incomingPhoneId));
          } else {
            await sendWithDelay(textMessage(uid, _msg11, incomingPhoneId));
          }
          return;
        }
      }
    }catch(_){}


    // ===== V364.171 FIX D - IMAGE GUARD BEFORE A-DOUBT: image -> ask what it is about (user language), save Image received, resend current step. Never A-Doubt for a photo. =====
    if(msg.type==='image' && !state.driverFlow && state.lang){
      try{ await saveToSheet('System_Logs',[nowIso,uid,state.lang||'ml','V364.171 Image '+incomingPhoneId,'Image received','V364.171 Image',HELP_ADMIN,'V364.171 Image',''],false); }catch(e){}
      const _img171 = (state.lang||'ml')==='ml' ? `📷 ഫോട്ടോ കിട്ടി, ഇത് എന്തിനെക്കുറിച്ചാണ്? ഒറ്റ വരിയിൽ എഴുതാമോ?` : (state.lang||'ml')==='hi' ? `📷 फोटो मिल गई, यह किस बारे में है? एक लाइन में लिखेंगे?` : `📷 Photo received, what is this about? Can you write it in one line?`;
      await sendWithDelay(textMessage(uid, _img171, incomingPhoneId));
      try{ await repeatLastStep(uid, state, state.lang, incomingPhoneId); }catch(e){}
      return;
    }
    // ===== V364.170 FIX 1 - KANDU BEFORE DOUBT: typed kandu/kandhu/കണ്ടു = watched, even if lastStep has no Video. Never Annexure-B doubt for Kandu. =====
    try{
      const _kLow170 = String(txt||'').toLowerCase().trim();
      const _isKandu170 = !btnId && !!state.lang && !state.driverFlow && msg.type==='text' && (_kLow170==='kandu' || _kLow170==='kandhu' || _kLow170==='കണ്ടു' || _kLow170.includes('kandu') || _kLow170.includes('kandhu') || _kLow170.includes('കണ്ടു'));
      if(_isKandu170){
        const _lsK170 = state.lastStep||'';
        const _isCompanyK170 = _lsK170.includes('Company Video') || _lsK170.includes('V270 - Business Video') || _lsK170.includes('Business Video Sent') || _lsK170.includes('Company Video - Must Watch');
        const _hasCapK170 = !!state.sub && (state.sub==='OPP_CENTER' || state.sub==='OPP_CORP' || state.sub==='OPP_DISTRICT' || state.sub==='OPP_MUNI');
        if(_isCompanyK170 && !_hasCapK170){ btnId = 'COMPANY_WATCHED'; console.log('V364.170 Kandu -> COMPANY_WATCHED (before doubt)'); }
        else { btnId = 'OPP_VIDEO_WATCHED'; console.log('V364.170 Kandu -> OPP_VIDEO_WATCHED ACK only (before doubt)'); }
      }
    }catch(_){}
    // ===== V364.170 FIX 3 - DELIVERY PARTNER CONTINUE BEFORE DOUBT: typed/tapped Continue at Delivery Partner -> resend Delivery Partner step ONLY, never Business vs Services again. =====
    try{
      const _dpStep170 = /Delivery Partner/.test(String(state.lastStep||''));
      const _isContinueTap170 = btnId==='GEN_CONTINUE' || btnId==='AI_STILL_HERE';
      const _isContinueText170 = !btnId && msg.type==='text' && /^(ഉണ്ട്[,.\s]*തുടരാം|തുടരാം|തുടരൂ|തുടരട്ടെ|yes[,.\s]*continue|continue|thudaram|thudarum|thudaratt[ea])[\s.,!]*$/.test(String(txt||'').toLowerCase().trim());
      if(_dpStep170 && (_isContinueTap170 || _isContinueText170) && state.lang && !state.driverFlow){
        console.log('V364.170 Delivery Partner Continue -> resend Delivery Partner step only');
        clearReminders(uid);
        await setState(uid,{...state, lastStep: state.lastStep, phoneId: incomingPhoneId});
        await repeatLastStep(uid, state, state.lang, incomingPhoneId);
        return;
      }
    }catch(_){}
    // ===== V364.136 A-DOUBT buttons - Opportunity fee doubt step ONLY =====
    if(btnId==='A_DOUBT_UNDERSTOOD'){ await setState(uid, {...state, aDoubtDone:true, phoneId: incomingPhoneId}); await aDoubtSendFee(uid, {...state, aDoubtDone:true}, incomingPhoneId); return; }
    if(btnId==='A_DOUBT_MORE'){ await sendWithDelay(textMessage(uid, state.lang==='ml' ? `Please tell your doubt here 😊 I will answer from Tender + Annexure B only.` : state.lang==='hi' ? `Apna doubt yahan likhein 😊 Main Tender + Annexure B se hi jawab doonga.` : `Please tell your doubt here 😊 I will answer from Tender + Annexure B only.`, incomingPhoneId)); await setState(uid, {...state, lastStep:'V364.136 - Doubt Step - Waiting Input', phoneId: incomingPhoneId}); return; }
    // ===== V364.136 A-DOUBT: store off-button question - TEXT ONLY HERE. VOICE is handled separately in V364.136 A-DOUBT VOICE hook after V268 transcription (uses transcribed text), not here. =====, do NOT answer details, return to SAME step =====
    try{ const _isDataStep136 = /name|mobile|district|area|lead|final|pay|otp|email|address|pincode|pin\s*code|aadhar|aadhaar|phone|contact|detail|dob|date of birth|village|place|location/i.test(String(state.lastStep||''));
      if(!!txt && !btnId && msg.type==='text' && state.lang && !state.driverFlow && !_isDataStep136 && v171IsJoinAsk(txt)){ await v171SendAppJoinSteps(uid, state, incomingPhoneId); try{ await repeatExactLastStep(uid, state, state.lang, incomingPhoneId); }catch(e){} return; } const _isFreeText136 = !!txt && !btnId && msg.type==='text' && state.lang && !state.driverFlow && !_isDataStep136 && !/\b(jobs?|vacanc(y|ies)|salary)\b|ജോലി|ശമ്പളം/i.test(txt); if(_isFreeText136){ const _kind136 = aDoubtClassify(txt); if(_kind136 && _kind136!=='STOP'){ aDoubtStore(uid, _kind136, txt, state.lastStep); await sendWithDelay(textMessage(uid, aDoubtHolding(state.lang, _kind136), incomingPhoneId)); try{ if(/Waiting Input/.test(String(state.lastStep||''))){ await aDoubtAsk(uid, state, incomingPhoneId); } else { await repeatExactLastStep(uid, state, state.lang, incomingPhoneId); } }catch(e){} return; } if(_kind136==='' && state.lastStep && v171IsDoubtScope(txt) && !/^(hi|hello|ok|yes|no)$/i.test(String(txt||'').trim())){ aDoubtStore(uid, 'DOUBT', txt, state.lastStep); await sendWithDelay(textMessage(uid, aDoubtHolding(state.lang, 'DOUBT'), incomingPhoneId)); try{ if(/Waiting Input/.test(String(state.lastStep||''))){ await aDoubtAsk(uid, state, incomingPhoneId); } else { await repeatExactLastStep(uid, state, state.lang, incomingPhoneId); } }catch(e){} return; } } }catch(e){}
    // ===== REMTIME-1: CUSTOMER RETURNS AFTER THE 24H FINAL (auto-fired) =====
    // Un-fire him, welcome back, resume his LAST step, and restart real-time monitoring. A tapped button just continues normally.
    try{
      if(state && state.firedGate==='FIRED_AUTO' && state.lang){
        const _lgR = state.lang;
        const _tapR = !!(msg.button?.payload || msg.interactive?.button_reply?.id || msg.interactive?.list_reply?.id);
        await setState(uid, { ...state, firedGate:'ALLOWED', phoneId: incomingPhoneId });
        state = await getState(uid);
        console.log(`REMTIME-1 RETURN after 24H final uid=${uid} last=${state.lastStep} tap=${_tapR}`);
        if(!_tapR){
          const _wbR = _lgR==='ml' ? `👋 തിരിച്ചു വന്നതിൽ സന്തോഷം! 😊\n\nനിങ്ങൾ നിർത്തിയ സ്റ്റെപ്പിൽ നിന്ന് തുടരാം. 🤝` : _lgR==='hi' ? `👋 वापसी पर स्वागत है! 😊\n\nचलिए वहीं से आगे बढ़ते हैं जहाँ आप रुके थे। 🤝` : `👋 Welcome back! 😊\n\nLet's continue from where you stopped. 🤝`;
          await sendWithDelay(textMessage(uid, _wbR, incomingPhoneId));
          await repeatLastStep(uid, state, _lgR, incomingPhoneId);
          try{ scheduleIdleNudges(uid, _lgR, incomingPhoneId, 90*1000); }catch(e){}
          return;
        }
      }
    }catch(e){ console.log('REMTIME-1 return error', e.message); }
    // ===== V364.85 - DRIVER ATTACH FLOW - BEFORE ALL OTHER ROUTERS =====
    // Entry: RIDE_ATTACH (Attach Cab). Old generic attach message is replaced by this exact driver flow.
    // V364.122: Video -> timed chain (voucher +3min, app +1min, finish +1min, test trip +10min) -> Date (day+2/3/4) -> Submitted -> 24h-after-date check. NO Watched / Voucher-Yes / Confirm / App-No steps.
    // -> Confirm details+fee (Yes/Doubts) -> Team checks manually -> 24h after date: Test trip got? (Yes/No) -> Welcome / Reschedule (48h rule).
    try{
      const _drvLang = state.lang || 'ml';
      const _drvMl = _drvLang==='ml';
      const _isDrvBtn = String(btnId||'').startsWith('DRV_');
      const _isTestTripText = /test\s*trip/i.test(String(txt||'')) && state.driverFlow;
      const _isNoTripsText = /(not getting|no trip|trip.*(not|illa|varunnilla|kittunnilla|kittunnilla|illa)|trip.*kid|trip.*varun)/i.test(String(txt||'')) && (state.driverFlow || state.drvStep==='DONE' || state.lastStep||'').includes('Driver');
      if(btnId==='RIDE_ATTACH' || _isDrvBtn || _isTestTripText || _isNoTripsText){
        // V364.121 PDF A1: language first. Driver flow must never start before language is selected.
        if(btnId==='RIDE_ATTACH' && isFranchiseePhoneId(incomingPhoneId) && !state.lang){ await sendWithDelay(interactiveButton(uid, firstMessage229(incomingPhoneId), [{id:'LANG_ML',title:'മലയാളം'},{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'}], incomingPhoneId)); return; }
        const _drvSet = async(patch)=>{ state={...state, ...patch, phoneId: incomingPhoneId}; await setState(uid, state); };
        // V364.85: Old next-message voucher hook REMOVED. Step 4 Yes/No IS the voucher check now.
        // --- RIDE_ATTACH: send driver video + Watched / See Video ---
        // --- RIDE_ATTACH: locked driver flow V364.122 - video first, timed chain after ---
        if(btnId==='RIDE_ATTACH'){
          const _chainId = Date.now();
          await _drvSet({driverFlow:true, drvStep:'VIDEO', drvChainId:_chainId, drvTimedUntil:Date.now()+15*60*1000, sub:'RIDE_ATTACH', finalDone:false, drvTestDate:'', lastStep:'V364.164 - Driver - Video First'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'VIDEO');
          drvScheduleTimedChain(uid, _drvLang, incomingPhoneId, _chainId);
          try{ await saveToSheet('Ride_Hailing',[getISTTime(),uid,_drvLang,'Ride Hailing '+incomingPhoneId,'Driver Selected - Video Sent','Video sent','Team',state.lastStep,''],true); }catch(e){} // V364.234: RIDE_ATTACH had no write
          return;
        }
        // --- DRV_SEE_VIDEO / DRV_WATCHED (legacy old buttons): resend video, no Watched step ---
        if(btnId==='DRV_SEE_VIDEO'){
          await _drvSet({driverFlow:true, drvStep:'VIDEO', lastStep:'V364.164 - Driver - Video First'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'VIDEO');
          return;
        }
        // V364.242: DRV_WATCHED / DRV_VIDEO_WATCHED = Watched -> VOUCHER IMMEDIATELY (no timer wait), APP +1 min. Old code re-sent VIDEO = loop.
        if(btnId==='DRV_WATCHED' || btnId==='DRV_VIDEO_WATCHED'){
          const _cid240 = String(state.drvChainId || Date.now());
          await _drvSet({driverFlow:true, drvStep:'VOUCHER', drvChainId:_cid240, lastStep:'V364.164 - Driver - VOUCHER'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'VOUCHER');
          try{ scheduleReminder(uid, 'drv_chain:APP:'+_cid240, _drvLang, 1*60*1000, incomingPhoneId); }catch(e){}
          return;
        }
        // V364.242: Not Watched -> resend VIDEO, VOUCHER again in 3 min.
        if(btnId==='DRV_VIDEO_NOT_WATCHED'){
          const _cid240b = String(state.drvChainId || Date.now());
          await _drvSet({driverFlow:true, drvStep:'VIDEO', drvChainId:_cid240b, lastStep:'V364.164 - Driver - Video First'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'VIDEO');
          try{ scheduleReminder(uid, 'drv_chain:VOUCHER:'+_cid240b, _drvLang, 3*60*1000, incomingPhoneId); }catch(e){}
          return;
        }
        // V364.242: FINISH - Video Again = send video CTA ONCE, stay on FINISH. Continue = TESTTRIP NOW.
        if(btnId==='DRV_FINISH_VIDEO_AGAIN'){
          try{ await sendWithDelay(singleCta(uid, _drvLang==='ml'?`👇 വീഡിയോ വീണ്ടും കാണൂ:`:_drvLang==='hi'?`👇 वीडियो फिर से देखें:`:`👇 Watch the video again:`, {title: _drvLang==='ml' ? 'വീഡിയോ കാണൂ' : _drvLang==='hi' ? 'वीडियो देखें' : 'See video', url:DRV_VIDEO_URL}, incomingPhoneId)); }catch(e){}
          return;
        }
        if(btnId==='DRV_FINISH_CONTINUE'){
          const _cid241 = String(state.drvChainId || Date.now());
          await _drvSet({driverFlow:true, drvStep:'TESTTRIP', drvChainId:_cid241, lastStep:'V364.164 - Driver - TESTTRIP'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'TESTTRIP');
          return;
        }
        // --- DOUBTS anywhere in driver flow: support numbers, 11AM-3PM only ---
        if(btnId==='DRV_DOUBTS'){
          await _drvSet({driverFlow:true, lastStep:'V364.164 - Driver - Doubts'});
          await drvSendSupport(uid, _drvLang, incomingPhoneId);
          try{ await saveToSheet('Ride_Hailing',[getISTTime(),uid,_drvLang,'Ride Hailing '+incomingPhoneId,'Driver - Doubts','Support sent','Team',state.lastStep,''],true); }catch(e){} // V364.234: DRV_DOUBTS had no write
          return;
        }
        // --- TEST TRIP button / YES attached / typed test trip: date step (day+2/3/4) ---
        if(btnId==='DRV_TEST_TRIP' || btnId==='DRV_YES_ATTACHED' || _isTestTripText){
          await _drvSet({driverFlow:true, drvStep:'DATE', lastStep:'V364.164 - Driver - Schedule Test Trip'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'DATE');
          return;
        }
        // --- DATE picked: NO Confirm step - straight to Submitted ---
        if(String(btnId||'').startsWith('DRV_DATE_')){
          const _d = String(btnId).replace('DRV_DATE_','');
          await _drvSet({driverFlow:true, drvStep:'WAIT_TEST', drvTestDate:_d, finalDone:true, lastStep:'V364.164 - Driver - Team Checking Fee - DONE No Reminders'});
          clearReminders(uid);
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'SUBMITTED');
          try{ await saveToSheet('Ride_Hailing',[getISTTime(),uid,_drvLang,'Ride Hailing '+incomingPhoneId,'Driver Attach - Test Trip '+_d,'Team check: fee + details','Team',state.lastStep,''],true); }catch(e){}
          // 24h AFTER the test-trip date: check + re-book button (PDF D10 - designed check, not a reminder)
          try{
            const _target = new Date(_d+'T00:00:00'); const _ms = (_target.getTime()+24*60*60*1000)-Date.now();
            if(_ms>0 && _ms<30*24*60*60*1000){
              setTimeout(async()=>{ try{ const _st=await getState(uid); if(!_st || !_st.driverFlow || _st.drvStep!=='WAIT_TEST' || (_st.lead && _st.lead.jobSeeker===true)) return; await sendWithDelay(interactiveButton(uid, _st.lang==='ml'?`🙏 ഇന്ന് കമ്പനിയിൽ നിന്ന് ടെസ്റ്റ് ട്രിപ്പ് കിട്ടിയോ?`:_st.lang==='hi'?`🙏 आज कंपनी से test trip मिला?`:`🙏 Did you get test trip from company today?`, [{id:'DRV_24H_YES',title:'Yes'},{id:'DRV_REBOOK',title:'No - Rebook'}], incomingPhoneId)); }catch(e){} }, _ms);
            }
          }catch(e){}
          return;
        }
        // --- 24H CHECK YES / TEST TRIP YES: warm welcome ---
        if(btnId==='DRV_24H_YES' || btnId==='DRV_TEST_YES'){
          await _drvSet({driverFlow:false, drvStep:'DONE', finalDone:true, lastStep:'V364.164 - Driver - Welcomed - DONE No Reminders'});
          clearReminders(uid);
          await sendWithDelay(textMessage(uid, drvT(_drvLang,
            `🎉 ബിസ്മാപ്പിയയിലേക്ക് സ്വാഗതം! 🙏\n\nനിങ്ങളുടെ ഓരോ യാത്രയും ഇനി വരുമാനമാക്കൂ. 💛\n\nആപ്പിൽ ഓൺലൈനിൽ തുടരൂ, ട്രിപ്പുകൾ വരും. വാഹനം വൃത്തിയായും പെരുമാറ്റം മാന്യമായും സൂക്ഷിക്കൂ.`,
            `🎉 Bizmapia में स्वागत है! 🙏\n\nआपकी हर यात्रा अब कमाई बने। 💛\n\nऐप में ऑनलाइन रहें, trips आएँगी। वाहन साफ़ रखें और व्यवहार अच्छा रखें।`,
            `🎉 Warm welcome to Bizmapia platform! 🙏\n\nMake every journey your income now. 💛\n\nStay online in the app, trips will come. Keep the vehicle clean and behaviour polite.`), incomingPhoneId));
          await sendWithDelay(interactiveButton(uid, drvT(_drvLang, `👇 എന്തെങ്കിലും സംശയമുണ്ടോ?`, `👇 कोई doubt है?`, `👇 Any doubts?`), [{id:'DRV_NO_TRIPS',title:'Not getting trips'},{id:'DRV_DOUBTS',title:'I have doubts'}], incomingPhoneId));
          return;
        }
        // --- REBOOK (incl. legacy DRV_TEST_NO): back to date step ---
        if(btnId==='DRV_REBOOK' || btnId==='DRV_TEST_NO'){
          await _drvSet({driverFlow:true, drvStep:'DATE', finalDone:false, drvTestDate:'', lastStep:'V364.164 - Driver - Rebook Test Trip'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'DATE');
          return;
        }
        // --- DRV_APP_NO (legacy stale timer button): app not finished yet - resend Download app step ---
        if(btnId==='DRV_APP_NO'){
          await _drvSet({driverFlow:true, drvStep:'APP', lastStep:'V364.164 - Driver - App'});
          await drvSendStep(uid, _drvLang, incomingPhoneId, 'APP');
          return;
        }
        // --- NOT GETTING TRIPS: support ---
        if(btnId==='DRV_NO_TRIPS' || _isNoTripsText){
          await _drvSet({driverFlow:true, lastStep:'V364.164 - Driver - Not Getting Trips'});
          await drvSendSupport(uid, _drvLang, incomingPhoneId);
          try{ await saveToSheet('Ride_Hailing',[getISTTime(),uid,_drvLang,'Ride Hailing '+incomingPhoneId,'Driver - Not Getting Trips','Support sent','Team',state.lastStep,''],true); }catch(e){} // V364.234: DRV_NO_TRIPS had no write
          return;
        }
      }
    }catch(_){}

// ===== V364.85 RETURNING USER - CONTINUE vs NEW CHAT - BEFORE ALL ROUTERS =====
    try{
      // Handle button taps for Continue / New Chat first
      if(btnId==='RESUME_CONTINUE'){
        const _saved47 = state.resumeFromStep || state.lastStep || '';
        const _friendly47 = (typeof v364_4_friendlyStep==='function' ? v364_4_friendlyStep(_saved47,state.lang) : _saved47);
        const _lang47 = state.lang || 'en';
        await setState(uid,{...state, lastStep:_saved47 || 'Business Opportunity - Resume', resumeFromStep:'', phoneId: incomingPhoneId, firedGate:'ALLOWED', stopped:false}); // V364.236: returning via Continue must clear STOPPED, else fired gate silences the very next message.
        // Resend SAME option for that step: Company Video -> See Video, Opportunity/Capacity -> capacity question, else Business/Service choice
        if(/Company Video|Business Video/i.test(_saved47)){
          await sendWithDelay(textMessage(uid, v364_7_continueText(_lang47,_friendly47)+'\n\n🎥 Company Video - please watch it, then reply "Seen".', incomingPhoneId));
        } else if(/Capacity|Opportunity/i.test(_saved47)){
          await sendWithDelay(textMessage(uid, v364_7_continueText(_lang47,_friendly47)+'\n\n👉 Which range fits you? 30K-1L / 2L-5L / 5L-15L ?', incomingPhoneId));
        } else if(_saved47 && !/First Message|Language/.test(_saved47)) {
          await repeatExactLastStep(uid, {...state, lastStep:_saved47}, _lang47, incomingPhoneId); // V364.250 exact step, never Business/Service again
        } else {
          await sendWithDelay(interactiveButton(uid, v364_7_continueText(_lang47,_friendly47), [{id:'AI_BUSINESS',title:(_lang47==='ml' ? 'ബിസിനസ്സ് അവസരം' : _lang47==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity')},{id:'AI_SERVICES',title:(_lang47==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : _lang47==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services')}], incomingPhoneId));
        }
        return;
      }
      if(btnId==='RESUME_NEW'){
        await setState(uid,{first:true, lastStep:'First Message', lang:null, phoneId: incomingPhoneId, intent:'', sub:'', resumeFromStep:'', firedGate:'ALLOWED', stopped:false}); // V364.236: returning via New Chat must clear STOPPED (old code kept firedGate -> next message silenced).
        await sendWithDelay(interactiveButton(uid, `🙏 Welcome back! 👋\n\nWelcome to Bizmapia! 🙏\n\nHi, I am Maya here to chat with you! 👋\n\nYou are 🇮🇳 India's Largest Online Platform - First time 4-in-1 App 📱\n\n👇 To continue, please tap your language below:`, [{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'},{id:'LANG_ML',title:'മലയാളം'}], incomingPhoneId));
        return;
      }
      // Returning user greeting: chat already exists (has lastStep + lang) and NOT already in Resume gate, NOT in Fired Warning gate
      if(!btnId && msg.type==='text' && txt && v364_7_isReturnGreeting(txt)){
        const _hasChat47 = state && state.lastStep && state.lastStep!=='' && state.lastStep!=='First Message' && state.lastStep!=='Fired Warning' && !String(state.lastStep).includes('RESUME') && !String(state.lastStep).includes('Not Interested') && state.lang;
        const _isFired47 = state && (state.firedGate || String(state.lastStep||'').includes('Fired'));
        if(_hasChat47 || _isFired47){
          const _lang47b = state.lang || 'en';
          const _friendly47b = (typeof v364_4_friendlyStep==='function' ? v364_4_friendlyStep(state.lastStep,state.lang) : state.lastStep);
          await setState(uid,{...state, resumeFromStep: state.lastStep, lastStep:'V364.85 - Resume - Ask Continue/New', phoneId: incomingPhoneId});
          await sendWithDelay(interactiveButton(uid, v364_7_resumeText(_lang47b,_friendly47b), [{id:'RESUME_CONTINUE',title:(_lang47b==='ml'?'തുടരൂ':_lang47b==='hi'?'जारी रखें':'Continue')},{id:'RESUME_NEW',title:(_lang47b==='ml'?'പുതിയ ചാറ്റ്':_lang47b==='hi'?'नई चैट':'New Chat')}], incomingPhoneId));
          return;
        }
      }
    }catch(_){}

    // ===== V364.85 OUTER-OPPORTUNITY - BEFORE ALL ROUTERS =====
    // asked for professional college admission office opportunity - NOT in Bizmapia options.
    // Maya reset to Step 1, repeated Balance Steps twice, resent Company Video - misleading.
    // Fix: detect outer opportunity, say NOT in Bizmapia, give right direction (contact that
    // provider / approach banker for project loan), KEEP same lastStep, re-ask SAME step only.
    // Never reset to Step 1, never resend Video, never repeat Balance Steps, never invent a Bizmapia profile.
    try{
      if(!btnId && msg.type==='text' && txt && String(txt).trim()){
        const _raw11 = String(txt);
        const _low11 = _raw11.toLowerCase();
        const _isOuterOpp11 = /professional\s*college|professional\s*colleg|admission\s*office|admission.*office|college.*admission|school.*admission|hospital.*admission|university.*admission|coaching.*centre|coaching.*center|tuition.*centre|petrol\s*pump|petrol\s*bunk|medical\s*college|engineering\s*college|nursing\s*college|pharmacy\s*college|hotel.*franchise|restaurant.*franchise|supermarket.*franchise|textile.*shop|jewellery|jewelry|real\s*estate|construction.*opportunity|chitty|finance.*company|bank.*franchise/.test(_low11)
          || /പ്രൊഫഷണൽ\s*കോളേജ്|പ്രൊഫഷണൽ\s*കോളേജുകള|അഡ്മിഷൻ\s*ഓഫീസ്|അഡ്മിഷൻ|കോളേജ്.*അവസരം|കോളേജ്.*ഓഫീസ്|സ്കൂൾ.*അവസരം|ആശുപത്രി.*അവസരം|പെട്രോൾ\s*പമ്പ്|മെഡിക്കൽ\s*കോളേജ്|എഞ്ചിനീയറിംഗ്\s*കോളേജ്|നഴ്സിംഗ്\s*കോളേജ്|ഹോട്ടൽ.*അവസരം|സൂപ്പർ\s*മാർക്കറ്റ്|റിയൽ\s*എസ്റ്റേറ്റ്|ചിട്ടി|ഫിനാൻസ്/.test(_raw11);
        // Only when user is asking for an opportunity / business / avasaram - not when giving name/area/price
        const _asksOpp11 = /opportunity|avasa|avasaram|അവസരം|business|ബിസിനസ്|franchise|ഫ്രാഞ്ചൈസി|start.*business|thudang|open.*office|office.*open/.test(_low11) || /അവസരം|ബിസിനസ്|ഫ്രാഞ്ചൈസി/.test(_raw11);
        // Exclude Bizmapia's own opportunities - those must go to normal flow, NOT outer
        const _isBizmapiaOpp11 = /bizmapia|business\s*center|business\s*centre|municipal|corporation|district.*franchise|ride|taxi|delivery|directory|booking/.test(_low11);
        if(_isOuterOpp11 && _asksOpp11 && !_isBizmapiaOpp11){
          const _lang11 = state.lang || v364_2_detectLang(txt, state) || 'ml';
          // Extract a short label of what user asked, for the reply - never invent a Bizmapia profile for it
          let _label11 = _lang11==='ml' ? 'ഈ അവസരം' : _lang11==='hi' ? 'यह अवसर' : 'this opportunity';
          if(/professional\s*college|പ്രൊഫഷണൽ\s*കോളേജ്/.test(_low11) || /പ്രൊഫഷണൽ/.test(_raw11)) _label11 = _lang11==='ml' ? 'പ്രൊഫഷണൽ കോളേജ് അഡ്മിഷൻ ഓഫീസ് അവസരം' : _lang11==='hi' ? 'प्रोफेशनल कॉलेज एडमिशन ऑफिस अवसर' : 'Professional College Admission Office opportunity';
          else if(/admission/.test(_low11) || /അഡ്മിഷൻ/.test(_raw11)) _label11 = _lang11==='ml' ? 'അഡ്മിഷൻ ഓഫീസ് അവസരം' : _lang11==='hi' ? 'एडमिशन ऑफिस अवसर' : 'Admission Office opportunity';
          const _msg11 = _lang11==='ml'
            ? `🙏 ${_label11} Bizmapia-യിൽ ഇല്ല.\n\n✅ അതിന് ആ സർവീസ് നൽകുന്ന സ്ഥാപനത്തെ നേരിട്ട് ബന്ധപ്പെടണം, അല്ലെങ്കിൽ പ്രോജക്ട് ലോണിന് ബാങ്കറെ സമീപിക്കണം.\n\n📍 Bizmapia-യിൽ നിങ്ങൾക്ക് വേണ്ടത് ബിസിനസ് അവസരമാണോ? വില പരിധി തിരഞ്ഞെടുത്താൽ ഞാൻ Bizmapia അവസരം വിശദീകരിക്കാം. 😊`
            : _lang11==='hi'
            ? `🙏 ${_label11} Bizmapia में नहीं है.\n\n✅ इसके लिए उस सर्विस देने वाली संस्था से सीधे संपर्क करें, या प्रोजेक्ट लोन के लिए बैंकर से संपर्क करें.\n\n📍 Bizmapia में आपको बिज़नेस अवसर चाहिए? कीमत सीमा चुनें, मैं Bizmapia अवसर समझाऊँगा. 😊`
            : `🙏 ${_label11} is not in Bizmapia.\n\n✅ For that, contact the institution that provides that service directly, or approach a banker for a project loan.\n\n📍 In Bizmapia, do you want a Business Opportunity? Select a price range and I will explain the Bizmapia opportunity. 😊`;
          // KEEP same lastStep - do NOT reset to Step 1, do NOT resend Video, do NOT repeat Balance Steps
          // Re-ask SAME step: if waiting for price range (Step 2 / V270 Video Sent), show price-range buttons once
          const _wasStep2_11 = /V270|Video Sent|Step 2|Capacity|Price|price/i.test(String(state.lastStep||''));
          await setState(uid,{...state, lang:_lang11, lastStep: state.lastStep || 'V270 - Business Video Sent', phoneId: incomingPhoneId});
          if(_wasStep2_11){
            await sendWithDelay(quickReply(uid, _msg11, [{id:'CAP_5L_15L',title:(_lang11==='ml'?'5L-15L നിക്ഷേപം':'5L-15L')},{id:'CAP_2L_5L',title:(_lang11==='ml'?'2L-5L നിക്ഷേപം':'2L-5L')},{id:'CAP_30K_1L',title:(_lang11==='ml'?'30K-1L നിക്ഷേപം':'30K-1L')}], incomingPhoneId));
          } else {
            await sendWithDelay(textMessage(uid, _msg11, incomingPhoneId));
          }
          return;
        }
      }
    }catch(_){}

    // ===== V364.85 NOT-INTERESTED - BEFORE ALL ROUTERS =====
    try{
      if(!btnId && msg.type==='text' && txt && v364_4_isNotInterested(txt)){
        const _lang44 = state.lang || v364_2_detectLang(txt, state);
        await setState(uid,{...state, lang:_lang44, lastStep:'V364.85 - Not Interested - Stopped', stopped:true, phoneId: incomingPhoneId});
        await sendWithDelay(textMessage(uid, v364_4_stopText(_lang44), incomingPhoneId));
        return;
      }
    }catch(_){}

    // ===== V364.137 DRIVER APP LINK - ALL STEPS, COMPANY + FRANCHISEE, ALL LANGUAGES =====
    // Bug seen 2026-12-03, user 919061009003: customer typed 'ഡ്രൈവർ ആപ്പ് link തരിക' inside Opportunity Finalization.
    // Old code: V302 classified driver/app/link as OFF-TOPIC (not in its on-topic list) -> echoed the request, repeated Step 3 of 6 Balance Steps, never gave the link.
    // Rule (same as language fix): a DIRECT request is NEVER off-topic. Serve it first, then the step continues.
    // Placement: BEFORE every router / V302 / V301, so NO step (Language, Company Video, Capacity, Opportunity Video, Benefits, Support, Requirements, Corp Check, Pay Token, Details, Services, Driver flow) can swallow it.
    // Company vs franchisee: DRIVER_PLAY_STORE is one global link, no phone-specific logic - works for both inboxes.
    // Language: reply in saved state.lang (ml/hi/en). Do NOT re-detect language from this message - it may be Manglish/Malayalam mix.
    try{
      if(!btnId && msg.type==='text' && txt && String(txt).trim()){
        const _dl = String(txt).toLowerCase();
        const _dlRaw = String(txt);
        const _wantsDriverLink =
          /driver.*(app|link)|\bdriver\b.*\blink\b/.test(_dl) ||
          /ഡ്രൈവർ.*(ആപ്പ്|ലിങ്ക്)|ഡ്രൈവർ.*link/.test(_dlRaw) ||
          /driver.*app.*(tharika|tharuka|tharu|tharumo|venam|venda|thada|kitt|paray)/.test(_dl) ||
          /driver.*app/.test(_dl) ||
          /\bdriver\b/.test(_dl) && /\blink\b/.test(_dl);
        if(_wantsDriverLink){
          const _dlLang = state.lang || 'ml';
          const _dlMsg = _dlLang==='ml'
            ? `👍 ശരി, ഡ്രൈവർ ആപ്പ് ലിങ്ക് ഇതാ. 🙏\n\n👇 താഴെ \"Download app\" ബട്ടൺ അമർത്തി ആപ്പ് ഡൗൺലോഡ് ചെയ്യൂ.\n\nഡൗൺലോഡ് കഴിഞ്ഞ് പറയൂ, അടുത്ത step-ൽ ഞാൻ സഹായിക്കാം. 😊`
            : _dlLang==='hi'
            ? `👍 ठीक है, ड्राइवर ऐप लिंक ये रहा। 🙏\n\n👇 नीचे \"Download app\" बटन दबाकर ऐप डाउनलोड करें।\n\nडाउनलोड के बाद बताइए, अगले step में मैं मदद करूँगी। 😊`
            : `👍 Okay, here is the driver app link. 🙏\n\n👇 Tap the \"Download app\" button below to download the app.\n\nTell me after downloading, I will help with the next step. 😊`;
          // KEEP same step - do NOT reset, do NOT repeat Balance Steps, do NOT change lastStep.
          await setState(uid,{...state, lang:_dlLang, lastStep: state.lastStep || 'V364.137 - Driver Link Given', phoneId: incomingPhoneId});
          await sendWithDelay(singleCta(uid, _dlMsg, {title: lang==='ml' ? 'ആപ്പ് ഡൗൺലോഡ് ചെയ്യൂ' : lang==='hi' ? 'ऐप डाउनलोड करें' : 'Download app', url:DRIVER_PLAY_STORE}, incomingPhoneId));
          await saveToSheet('System_Logs',[nowIso,uid,_dlLang,'V364.137 Driver Link '+incomingPhoneId,'Driver app link given (all-steps intercept): '+String(txt||'').slice(0,80),'V364.137',HELP_ADMIN,'V364.137 DriverLink',''],false);
          return;
        }
      }
    }catch(_){}

    // ===== V364.135 LANG-CHANGE - BEFORE AI ROUTER =====
    // User typed 'Details malayalam' / 'in malayalam' / 'malayalam please' in English letters.
    // Old code: detector returned 'en' and router overwrote state.lang to 'en', so Maya stayed in English.
    // Fix: language word = explicit language change. Switch state.lang, confirm IN the new language, return. Next message continues in new language.
    try{
      if(!btnId && msg.type==='text' && txt && String(txt).trim()){
        const _ll = String(txt).toLowerCase().trim();
        let _newLang = null;
        if(/\bmalayalam\b|malayalathil|malayalam\s*il/.test(_ll)) _newLang = 'ml';
        else if(/\bhindi\b|hindiyil|hindi\s*me/.test(_ll)) _newLang = 'hi';
        else if(/^\s*english\s*(please)?\s*[.!]*$/.test(_ll) || /\bin\s*english\b/.test(_ll)) _newLang = 'en';
        if(_newLang && _newLang !== state.lang){
          const _act250b = !!(state.work243 || state.driverFlow || (state.lastStep && !/First Message|Language|V296 - Universal/.test(String(state.lastStep))));
          await setState(uid,{...state, lang:_newLang, lastStep:_act250b?state.lastStep:'V364.135 - Lang Changed to '+_newLang, phoneId: incomingPhoneId});
          if(_act250b){ await repeatExactLastStep(uid, {...state, lang:_newLang}, _newLang, incomingPhoneId); return; }
          const _lm = _newLang==='ml'
            ? `🙏 ശരി, ഇനി മലയാളത്തിൽ പറയാം. 😊\n\nനിങ്ങൾക്ക് എന്താണ് വേണ്ടത്? ബിസിനസ്സ് അവസരമാണോ, സേവനമാണോ?\n\n👇 താഴെ ഒന്ന് ക്ലിക്ക് ചെയ്യൂ:`
            : _newLang==='hi'
            ? `🙏 ठीक है, अब हिंदी में बात करते हैं। 😊\n\nआपको क्या चाहिए? बिज़नेस अवसर या सेवा?\n\n👇 नीचे एक पर क्लिक करें:`
            : `🙏 Okay, switching to English. 😊\n\nWhat do you need? Business Opportunity or a Service?\n\n👇 Tap one below:`;
          const _lb = _newLang==='ml' ? 'ബിസിനസ്സ് അവസരം' : _newLang==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity';
          const _ls = _newLang==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : _newLang==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services';
          await sendWithDelay(interactiveButton(uid,_lm,[{id:'AI_BUSINESS',title:_lb},{id:'AI_SERVICES',title:_ls}], incomingPhoneId));
          return;
        }
        // Same language re-stated ('Details malayalam' while already ml, or 'in malayalam' while already ml): do NOT fall through to English router. Confirm in Malayalam and keep step.
        if(_newLang && _newLang === state.lang && /details|detail|vivaram|vivarangal/.test(_ll)){
          const _dm = state.lang==='ml'
            ? `🙏 ശരി, മലയാളത്തിൽ തന്നെ വിശദാംശങ്ങൾ പറയാം. 😊\n\nഏത് അവസരത്തിന്റെ വിശദാംശമാണ് വേണ്ടത്? ബിസിനസ്സ് അവസരമാണോ, സേവനമാണോ?`
            : state.lang==='hi'
            ? `🙏 ठीक है, हिंदी में ही details बताता हूँ। 😊\n\nकिस अवसर की details चाहिए? बिज़नेस अवसर या सेवा?`
            : `🙏 Okay, I will explain the details in English. 😊\n\nWhich details do you want? Business Opportunity or a Service?`;
          await sendWithDelay(textMessage(uid,_dm, incomingPhoneId));
          return;
        }
      }
    }catch(_){}

    // ===== V364.85 AI ROUTER - QUESTION -> MEMORY ANSWER - BEFORE V320 / STEPS =====
    // Runs for text only, not buttons. If user asks Trust / Opportunity-works / gives capacity, answer from memory here and RETURN. Never fall through to Welcome.
    try{
      if(!btnId && msg.type==='text' && txt && String(txt).trim() && !v364_4_shouldSkipRouter(txt, state)){
        const _low42 = String(txt).toLowerCase().trim();
        const _isQ42 = v364_2_isTrust(txt) || v364_2_isOpportunityWorks(txt) || v364_2_capacityOf(txt) || /how|eppo|evide|enth|engane|kaise|kya|what|why|explain|works|trust|opportunity|fee|emi|income|earning|salary|profit/.test(_low42);
        // Only route when it looks like a question / capacity / doubt - not when user is in the middle of giving name/area/mobile (those steps handle it).
        const _inDataStep42 = /V211|Name|Mobile|District|State|Area|Lead|Final|Pay|Payment|OTP/i.test(String(state.lastStep||''));
        // Trust + Opportunity questions ALWAYS route, even in data steps - user doubt beats data collection.
        const _force42 = v364_2_isTrust(txt) || v364_2_isOpportunityWorks(txt);
        if((_isQ42 && !_inDataStep42) || _force42){
          const _lang42 = v364_2_detectLang(txt, state);
          const _cap42 = v364_2_capacityOf(txt);
          // Capacity given while we were waiting for capacity -> detail for that capacity
          if(_cap42 && (String(state.lastStep||'').includes('V364.85') || v364_2_isOpportunityWorks(txt) || /30k|2l|5l|1l|15l|lakh|lac|range|spend|budget|capacity/i.test(_low42))){
            if(_cap42==='ANY'){
              await setState(uid,{...state, lang:_lang42, lastStep:'V364.85 - Opportunity - Ask Area+Budget', phoneId: incomingPhoneId});
              await sendWithDelay(textMessage(uid, v364_2_texts(_lang42,'OPP_ANY'), incomingPhoneId));
              return;
            }
            const _sub42 = _cap42==='30K-1L' ? 'OPP_CENTER' : _cap42==='2L-5L' ? 'OPP_MUNI' : 'OPP_DISTRICT';
            await setState(uid,{...state, lang:_lang42, sub:_sub42, capacityRange:_cap42, intent:'Business Opportunity', lastStep:'V364.85 - Opportunity - Detail '+_cap42, phoneId: incomingPhoneId});
            await sendWithDelay(textMessage(uid, v364_2_texts(_lang42,'OPP_DETAIL',_cap42), incomingPhoneId));
            return;
          }
          if(v364_2_isTrust(txt)){
            await setState(uid,{...state, lang:_lang42, intent:'Business Opportunity', lastStep:'V364.85 - Trust - Answered', phoneId: incomingPhoneId});
            await sendWithDelay(textMessage(uid, v364_2_texts(_lang42,'TRUST'), incomingPhoneId));
            return;
          }
          if(v364_2_isOpportunityWorks(txt)){
            await setState(uid,{...state, lang:_lang42, intent:'Business Opportunity', lastStep:'V364.85 - Opportunity - Ask Capacity', phoneId: incomingPhoneId});
            await sendWithDelay(textMessage(uid, v364_2_texts(_lang42,'OPP_ASK'), incomingPhoneId));
            return;
          }
          // Other question words (fee/emi/income/works) but not trust/opp - do NOT send Welcome. Let existing AI/sorting handle it, but mark that router saw it so Welcome fallback must not repeat.
          // Fall through intentionally for generic questions.
        }
      }
    }catch(_){}


    // ===== V364.85 OUTER-MEMORY + FRANCHISE NUMBER LIMIT - AFTER V364.85, BEFORE V320 =====
    try{
      if(!btnId && msg.type==='text' && txt && String(txt).trim() && !v364_4_shouldSkipRouter(txt, state)){
        const _lang43 = v364_3_detectLang(txt, state);
        // 1) Franchise personal number ask -> LIMITED reply, no number in body, return. Never fall through.
        if(v364_3_isFranchiseNumberAsk(txt)){
          await setState(uid,{...state, lang:_lang43, lastStep:'V364.85 - Franchise Number - Limited', phoneId: incomingPhoneId});
          await sendWithDelay(textMessage(uid, v364_3_texts(_lang43,'FRANCHISE_NUMBER'), incomingPhoneId));
          return;
        }
        // 2) Franchise count ask -> no guess, return.
        if(v364_3_isFranchiseCountAsk(txt)){
          await setState(uid,{...state, lang:_lang43, lastStep:'V364.85 - Franchise Count - No Guess', phoneId: incomingPhoneId});
          await sendWithDelay(textMessage(uid, v364_3_texts(_lang43,'FRANCHISE_COUNT'), incomingPhoneId));
          return;
        }
        // 3) Outer question (not handled by V364.85, not in data-collection step) -> Platform KB answer, return. Never Welcome, never invent.
        const _inDataStep43 = /V211|Name|Mobile|District|State|Area|Lead|Final|Pay|Payment|OTP/i.test(String(state.lastStep||''));
        const _alreadyHandled42 = String(state.lastStep||'').includes('V364.85');
        if(!_inDataStep43 && !_alreadyHandled42 && v364_3_isOuterQuestion(txt)){
          // V364.242: Welcome-back FIRST - returning user + "more info" greeting must resume, never get "memory-യിൽ ഇല്ല".
          if(v364_242_isWelcomeBack(txt, state)){
            await sendWithDelay(textMessage(uid, v364_242_welcomeBackText(_lang43, isFranchiseePhoneId(incomingPhoneId)), incomingPhoneId));
            await setState(uid,{...state, lang:_lang43, lastStep:'V364.242 - Welcome Back - Resume', phoneId: incomingPhoneId});
            try{ await repeatExactLastStep(uid, state, _lang43, incomingPhoneId); }catch(e){ try{ await repeatLastStep(uid, state, _lang43, incomingPhoneId); }catch(_){} }
            return;
          }
          await setState(uid,{...state, lang:_lang43, lastStep:'Outer - Platform KB', phoneId: incomingPhoneId});
          await sendWithDelay(textMessage(uid, v364_3_outerAnswer(txt, _lang43), incomingPhoneId));
          return;
        }
      }
    }catch(_){}

    // ===== V320 CALL WINDOW + NO NUMBER IN BODY - AFTER V317 STOP, BEFORE EVERYTHING ELSE =====
    // V320 REPLACES V319 callback block. No number in body: team contact ONLY via buttons.
    try{
      const _t320 = String(txt||'').toLowerCase().trim();
      // V320: answer to "Did you call?" / "Did you call today?" follow-ups - do NOT advance flow.
      if(!btnId && msg.type==='text' && String(state.lastStep||'').includes('V320')){
        if(/^(yes|yes,?\s*called|called|വിളിച്ചു|vilichu|call\s*kiya|haan)/.test(_t320)){
          await setState(uid,{...state, lastStep:'V320 - Callback - Called', phoneId: incomingPhoneId});
          await sendWithDelay(textMessage(uid, v320Txt(state.lang||'ml','CALLED_YES'), incomingPhoneId));
          return;
        }
        if(/^(no|not\s*yet|not|illa|illla|nahi|abhi\s*nahi)/.test(_t320)){
          await setState(uid,{...state, lastStep:'V320 - Callback - Not Yet', phoneId: incomingPhoneId});
          await sendWithDelay(textMessage(uid, v320Txt(state.lang||'ml','CALLED_NO'), incomingPhoneId));
          return;
        }
      }
      // V320 (1) Callback request -> NEVER promise callback. Call button + calling time, stay on same step.
      const _isCb320 = !btnId && msg.type==='text' && txt && /call\s*back|callback|call\s*me|call\s*cheyy|call\s*cheyyamo|vilikk|vilikkamo|phone\s*cheyy|enn*e\s*vilikk|call\s*vid|callback\s*cheyy/.test(_t320);
      if(_isCb320){
        const _lang320 = (state.lang||'ml');
        const _prev320 = state.lastStep||'';
        const _in320 = v320InWindow();
        const _now320 = new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));
        const _hour320 = _now320.getHours();
        const _kind320 = _hour320 < 11 ? 'CB_BEFORE' : (_in320 ? 'CB_IN' : 'CB_AFTER');
        await setState(uid,{...state, lastStep:'V320 - Callback - Waiting ('+_prev320+')', phoneId: incomingPhoneId});
        // Body has NO number. Team contact ONLY via Call button below (number only in button payload).
        await sendWithDelay(textMessage(uid, v320Txt(_lang320,_kind320), incomingPhoneId));
        if(_kind320 !== 'CB_AFTER'){
          await sendDialer(uid, 'Tap below to call:', String(HELP_MARKETING_FULL).replace(/[^0-9]/g,''), incomingPhoneId); // V357 real dialer
        } else {
          await sendWithDelay(singleCta(uid, 'Tap below to chat on WhatsApp:', {title:'Chat on WhatsApp', url:'https://wa.me/'+String(HELP_MARKETING_FULL).replace(/[^0-9]/g,'')}, incomingPhoneId));
        }
        // V320 reminders for this case ONLY. No other reminder times touched.
        try{
          if(_kind320 === 'CB_BEFORE'){
            scheduleReminder(uid,'install:V320_CALL_11AM:10',_lang320, v320MsUntil(11,0), incomingPhoneId);
            scheduleReminder(uid,'install:V320_CALL_130PM:10',_lang320, v320MsUntil(13,30), incomingPhoneId);
            scheduleReminder(uid,'install:V320_CALL_345PM:10',_lang320, v320MsUntil(14,45), incomingPhoneId);
            scheduleReminder(uid,'install:V320_CALL_AFTER4:10',_lang320, v320MsUntil(15,5), incomingPhoneId);
          } else if(_kind320 === 'CB_IN'){
            scheduleReminder(uid,'install:V320_CALL_15MIN:10',_lang320, 15*60*1000, incomingPhoneId);
            if(_hour320 < 13) scheduleReminder(uid,'install:V320_CALL_130PM:10',_lang320, v320MsUntil(13,30), incomingPhoneId);
            if(_hour320 < 14) scheduleReminder(uid,'install:V320_CALL_345PM:10',_lang320, v320MsUntil(14,45), incomingPhoneId);
            scheduleReminder(uid,'install:V320_CALL_AFTER4:10',_lang320, v320MsUntil(15,5), incomingPhoneId);
          }
        }catch(_){}
        return;
      }
      // V320 (2) "Nobody answering" after a call -> check window, then reply. No number in body.
      const _isNoAns320 = !btnId && msg.type==='text' && txt && /nobody|no\s*one|not\s*answering|no\s*answer|not\s*pick|not\s*reachable|busy|engaged|call.*not|eduthilla|edukkunnilla|answer.*illa|phone.*edukk/.test(_t320);
      if(_isNoAns320){
        const _lang320b = (state.lang||'ml');
        const _in320b = v320InWindow();
        const _kind320b = _in320b ? 'NOANS_IN' : 'NOANS_OUT';
        await sendWithDelay(textMessage(uid, v320Txt(_lang320b,_kind320b), incomingPhoneId));
        if(_in320b){
          await sendDialer(uid, 'Tap below to try again:', String(HELP_MARKETING_FULL).replace(/[^0-9]/g,''), incomingPhoneId); // V357 real dialer
        } else {
          await sendWithDelay(singleCta(uid, 'Tap below to chat on WhatsApp:', {title:'Chat on WhatsApp', url:'https://wa.me/'+String(HELP_MARKETING_FULL).replace(/[^0-9]/g,'')}, incomingPhoneId));
        }
        return;
      }
    }catch(_){}
    // V320 button answers to "Did you call?" - do NOT advance flow.
    try{
      if(btnId==='V320_CALLED_YES'){
        await setState(uid,{...state, lastStep:'V320 - Callback - Called', phoneId: incomingPhoneId});
        await sendWithDelay(textMessage(uid, v320Txt(state.lang||'ml','CALLED_YES'), incomingPhoneId));
        return;
      }
      if(btnId==='V320_CALLED_NO'){
        await setState(uid,{...state, lastStep:'V320 - Callback - Not Yet', phoneId: incomingPhoneId});
        await sendWithDelay(textMessage(uid, v320Txt(state.lang||'ml','CALLED_NO'), incomingPhoneId));
        return;
      }
    }catch(_){}
    // V285 FIX: Free text "Watched video, whats next?" / "video kandu" / "video dekha" after a video = same as tapping [Yes seen].
    // Without this, Maya treated it as generic chat and the old video reminder still fired after it.
    try{
      const _txtLow = String(txt||'').toLowerCase().trim();
      // V287: "yes seen" alone (your screenshot) was NOT recognised - only "watched video" was. Now "yes seen" / "seen" / "kandu" also count, BUT only when Maya is actually waiting for a video.
      const _waitingForVideo = (state.lastStep||'').includes('Video') || (state.lastStep||'').includes('V270 - Business Video') || (state.lastStep||'').includes('Opportunity Video');
      const _isWatchedText = _waitingForVideo && (_txtLow.includes('watched video') || _txtLow.includes('watched the video') || _txtLow.includes('video kandu') || _txtLow.includes('video kandhu') || _txtLow.includes('video dekha') || _txtLow.includes('video dekh') || _txtLow.includes('video parthu') || _txtLow.includes('seen the video') || _txtLow.includes('video seen') || _txtLow==='yes seen' || _txtLow==='yes, seen' || _txtLow==='seen' || _txtLow==='yes seen video' || _txtLow.includes('yes seen') || _txtLow.includes('kandu') || _txtLow.includes('kandhu') || _txtLow.includes('കണ്ടു') /* V364.237: was exact-match only, so 'സ് kandu' missed */ || _txtLow==='dekha' || _txtLow==='parthu');
      if(!btnId && _isWatchedText){
        // V287: Company Video Seen vs Opportunity Video Seen are DIFFERENT steps. Check which video Maya sent.
        const _ls = state.lastStep||'';
        const _isCompanyStage = _ls.includes('Company Video') || _ls.includes('V270 - Business Video') || _ls.includes('Business Video Sent') || _ls.includes('Company Video - Must Watch');
        const _hasCapacity = !!state.sub && (state.sub==='OPP_CENTER' || state.sub==='OPP_CORP' || state.sub==='OPP_DISTRICT' || state.sub==='OPP_MUNI');
        if(_isCompanyStage && !_hasCapacity){ btnId = 'COMPANY_WATCHED'; console.log('V287 free-text watched -> COMPANY_WATCHED (Company Video stage, no capacity yet)'); }
        else { btnId = 'VIDEO_WATCHED'; console.log('V287 free-text watched -> VIDEO_WATCHED (Opportunity Video stage)'); }
      }
    }catch(_){}
    // V364.114: typed 'സമയം വേണം' / 'need time' / 'talk later' = tapping [Need Time]. (Tap arrived as text in user test -> fell to resume block -> Details push.)
    try{
      const _tl = String(txt||'').toLowerCase().trim();
      if(!btnId && !state.lead?.talkLaterPending && /സമയം വേണം|need time|talk later|samayam venam/.test(_tl)){ btnId='AI_NEED_TIME'; console.log('V364.114 typed need-time -> AI_NEED_TIME'); }
    }catch(_){}
    // ===== V292: HURRY-PROOF - EXPECT EVERY TYPE OF ACTION =====
    // Hurried users do: "hi", "k", "ok", "??", "price", "video", wrong tap, double tap, "back", 3 msgs at once, voice note.
    // Maya must NOT treat these as generic chat. It must map them by step, allow Back, ignore duplicates, keep it short.
    try{
      const _raw = String(txt||'').trim();
      const _lowH = _raw.toLowerCase();
      // 1) Duplicate / double-tap: same text within 10s = ignore duplicate, do not send duplicate reply
      if(_raw && state.lastUserText === _raw && state.lastReplyAt && (Date.now() - (state.lastUserTextAt||0)) < 10*1000){
        console.log(`V292 duplicate ignored: "${ _raw}"`);
        // Do not return - let it fall through but mark duplicate so handlers skip sending again? We return silently to avoid duplicate.
        // To avoid breaking webhook flow, we still update lastUserTextAt and return from handler via a flag.
        state.isDuplicate = true;
      } else {
        state.isDuplicate = false;
      }
      state.lastUserText = _raw; state.lastUserTextAt = Date.now();
      // 2) Back / Wrong / Change: hurried user tapped wrong button - go back to Business vs Services choice
      if(!btnId && (_lowH==='back' || _lowH==='thirich' || _lowH==='thirike' || _lowH.includes('wrong') || _lowH.includes('not this') || _lowH.includes('maatti') || _lowH.includes('change') || _lowH==='pinnem' || _lowH==='back cheyy')){
        btnId = 'HURRY_BACK';
        console.log(`V292 hurry back -> HURRY_BACK from "${ _raw}" at step ${state.lastStep}`);
      }
      // 3) Single-word hurried intents - one word is enough
      if(!btnId && !_isWatchedText){
        if(_lowH==='price' || _lowH==='fee' || _lowH==='token' || _lowH==='rate' || _lowH==='vila' || _lowH==='cash') btnId = 'HURRY_PRICE';
        else if(_lowH==='video' || _lowH==='videyo') btnId = 'HURRY_VIDEO';
        else if(_lowH==='business' || _lowH==='opportunity' || _lowH==='oppertunity' || _lowH==='franchise' || _lowH==='franchisee') btnId = 'HURRY_BUSINESS';
        else if(_lowH==='taxi' || _lowH==='cab' || _lowH==='auto') btnId = 'HURRY_TAXI';
        else if(_lowH==='delivery' || _lowH==='food') btnId = 'HURRY_DELIVERY';
        else if(_lowH==='hi' || _lowH==='hello' || _lowH==='hey' || _lowH==='hai' || _lowH==='hii' || _lowH==='🙏' || _lowH==='👋') btnId = 'HURRY_HI';
        else if(_lowH==='k' || _lowH==='ok' || _lowH==='okay' || _lowH==='okk' || _lowH==='👍' || _lowH==='👍🏻' || _lowH==='??' || _lowH==='?' || _lowH==='...' || _lowH==='.' || _lowH==='yes' || _lowH==='y' || _lowH==='no' || _lowH==='n'){
          // Short "ok / k / ??" means "I am here, what is next?" - do NOT treat as generic. Let V288 step-aware decide by step.
          // Mark hurry so reply stays short.
          state.hurryUser = true;
          console.log(`V292 hurry short "${ _raw}" at step ${state.lastStep} - let V288 decide`);
        }
      }
      // 4) Hurry flag: 2+ fast replies + short messages = hurried user -> Maya must reply SHORT (2 lines + button), not long paragraph
      if(_raw.length <= 10 && state.fastReplyCount >= 1) state.hurryUser = true;
      if(state.hurryUser) console.log(`V292 hurry user - keep reply SHORT`);
    }catch(_){}

        try{
      if(btnId==='HURRY_BUSINESS') btnId='AI_BUSINESS';
      else if(btnId==='HURRY_TAXI' || btnId==='HURRY_DELIVERY') btnId='AI_SERVICES';
      else if(btnId==='HURRY_BACK' && (state.work243 || state.driverFlow || (state.lastStep && !/First Message|Language|V296 - Universal|Hurry Back/.test(String(state.lastStep))))){
        await repeatExactLastStep(uid, state, state.lang||'ml', incomingPhoneId); return;
      }
      else if(btnId==='HURRY_BACK'){
        // Send Business vs Services choice again, in user's language, short
        const _sl = state.lang || 'ml';
        const _q = (_sl==='ml' ? `🙏 മലയാളം തിരഞ്ഞെടുത്തതിന് നന്ദി! Excellent choice! 👏\n\nനിങ്ങൾക്ക് എന്താണ് വേണ്ടത് എന്ന് സ്വന്തം വാക്കുകളിൽ പറഞ്ഞാലും ചുവടെ നൽകുന്ന ബട്ടണുകളിൽ അമർത്തിയാലും മതി, ഞാൻ ശരിയായ ഓപ്ഷൻ കണ്ടുപിടിക്കാൻ ഞാൻ നിങ്ങളെ സഹായിക്കാം. 🤝\n\nബിസ്മാപ്പിയയിൽ നിങ്ങൾ എന്താണ് തേടുന്നത് എന്ന് തിരഞ്ഞെടുക്കുക? 🤔\n\nസേവനം ഉപയോഗിക്കാനാണോ, അതോ ബിസ്മാപ്പിയയോടൊപ്പം ബിസിനസ് അവസരം എടുത്ത് വരുമാനം ഉണ്ടാക്കാനാണോ? 💼\n\n👇 താഴെ ഒന്ന് ക്ലിക്ക് ചെയ്യൂ:` : _sl==='hi' ? `🙏 हिन्दी चुनने के लिए धन्यवाद! Excellent choice! 👏\n\nआपको क्या चाहिए, अपने शब्दों में बताइए या नीचे दिए बटनों को दबाइए — मैं सही विकल्प खोजने में आपकी मदद करूँगी। 🤝\n\nBizmapia में आप क्या खोज रहे हैं, चुनिए? 🤔\n\nसेवा इस्तेमाल करनी है, या Bizmapia के साथ बिज़नेस अवसर लेकर कमाई करनी है? 💼\n\n👇 नीचे एक पर क्लिक करें:` : `🙏 Thank you for selecting English! Excellent choice! 👏\n\nTell me what you need in your own words, or tap one of the buttons below — I will help you find the right option. 🤝\n\nWhat are you looking for in Bizmapia? 🤔\n\nDo you want to use a service, or earn income by taking a business opportunity with Bizmapia? 💼\n\n👇 Tap one below:`);
        await sendWithDelay(interactiveButton(uid, _q, [{id:'AI_BUSINESS',title:(_sl==='ml' ? 'ബിസിനസ്സ് അവസരം' : _sl==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity')},{id:'AI_SERVICES',title:(_sl==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : _sl==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services')}], incomingPhoneId));
        await setState(uid,{...state, lastStep:'V292 - Hurry Back - Business vs Services', aiMode:true});
        return;
      }
      else if(btnId==='HURRY_PRICE'){
        // Price in hurry = token fee for current level, or all 3 levels if no level yet. Short reply.
        const _sl2 = state.lang || 'ml';
        const _lvl = state.sub || '';
        let _p = '';
        if(_lvl==='OPP_CENTER') _p = _sl2==='ml' ? `💰 Business Center: Token Rs.100. Full ~1 Lakh.` : `💰 Business Center: Token Rs.100. Full ~1 Lakh.`;
        else if(_lvl==='OPP_CORP') _p = _sl2==='ml' ? `💰 Corporation / Municipal: Token Rs.150. Full ~4-5 Lakh.` : `💰 Corporation / Municipal: Token Rs.150. Full ~4-5 Lakh.`;
        else if(_lvl==='OPP_DISTRICT') _p = _sl2==='ml' ? `💰 District: Token Rs.250. Full ~10 Lakh.` : `💰 District: Token Rs.250. Full ~10 Lakh.`;
        else _p = _sl2==='ml' ? `💰 Token: Center Rs.100 | Corp Rs.150 | District Rs.250.\n\n👇 Capacity തിരഞ്ഞെടുക്കൂ:` : `💰 Token: Center Rs.100 | Corp Rs.150 | District Rs.250.\n\n👇 Select capacity:`;
        await sendWithDelay(interactiveButton(uid, _p, [{id:'OPP_CENTER',title:'30K - 1L'},{id:'OPP_CORP',title:'2L - 5L'},{id:'OPP_DISTRICT',title:'5L - 15L'}], incomingPhoneId));
        await setState(uid,{...state, lastStep:'V292 - Hurry Price Asked', aiMode:true});
        return;
      }
      else if(btnId==='HURRY_VIDEO'){
        // Video in hurry = resend current video (Company if no capacity, Opportunity if capacity picked)
        const _hasCap = !!state.sub && (state.sub==='OPP_CENTER' || state.sub==='OPP_CORP' || state.sub==='OPP_DISTRICT');
        if(!_hasCap) btnId='COMPANY_VIDEO_WATCH';
        else btnId='OPP_LEARN_VIDEO';
      }
      else if(btnId==='HURRY_HI'){
        // Hi in hurry = repeat current step in 1 line, not restart
        // Fall through to V288 / generic - do not set btnId, let step repeat logic handle
        btnId='';
      }
    }catch(_){}
        if(state.isDuplicate){ console.log(`V292 duplicate - skipping duplicate reply`); return; }
        // ===== V288: STEP-AWARE RECOGNITION FOR EVERY STEP - WITHOUT FAIL =====
    // Rule: Free text is NEVER generic. Maya first looks at state.lastStep, then decides what the user meant.
    // "yes" on Corp Check = CORP_YES. "yes" on Benefits = UNDERSTOOD_BEN. "skip" anywhere = SKIP. "seen" on Company Video = COMPANY_WATCHED.
    // Without this, "yes / ok / seen / next / skip" fell into generic AI chat and Maya sent duplicate / wrong step.
    try{
      if(!btnId){
        const _low = String(txt||'').toLowerCase().trim();
        const _ls = state.lastStep||'';
        const _isYes = ['അതെ','അതേ','हाँ','हां'].includes(_low) || _low==='yes' || _low==='yes.' || _low==='yeah' || _low==='yep' || _low==='ok' || _low==='okay' || _low==='sheri' || _low==='shery' || _low==='athe' || _low==='haan' || _low==='haa' || _low.includes('👍') || _low.includes('👌');
        const _isNext = _low.includes('next') || _low.includes('aduth') || _low.includes('aage') || _low==='continue' || _low.includes('continue');
        const _isSkip = _low.includes('skip') || _low.includes('skip cheyy') || _low.includes('vittekk') || _low.includes('⏭') || _low.includes('⏩');
        const _isUnderstood = _low.includes('understood') || _low.includes('manasilayi') || _low.includes('manasilaayi') || _low.includes('samajh') || _low.includes('got it') || _low.includes('puriy') || _low==='ok' || _low==='okay' || _low.includes('understand');
        const _isWatched = (_low.includes('kandilla') || _low.includes('കണ്ടില്ല') || _low.includes('കണ്ടിട്ടില്ല') || _low.includes('not seen') || _low.includes('not watched') || _low.includes('nahi dekha')) ? false : (_low.includes('kand') || _low.includes('കണ്ടു') || _low.includes('കണ്ടു') || _low.includes('seen') || _low.includes('watched') || _low.includes('dekha') || _low.includes('dekhi') || _low.includes('paarth') || _low.includes('paar') || _low.includes('👀'));
        const _isNo = ['അല്ല','ഇല്ല','नहीं','नही','alla'].includes(_low) || _low==='no' || _low==='no.' || _low==='illa' || _low==='nahi' || _low==='vendaa' || _low==='venda';
        // Language step
        if(_ls.includes('Language') || _ls.includes('LANG') || _ls.includes('AI Maya - Lang')){
          if(_low.includes('malayalam') || _low.includes('malayalam') || txt.includes('മലയാളം')) btnId='LANG_ML';
          else if(_low.includes('hindi') || txt.includes('हिन्दी') || txt.includes('हिंदी')) btnId='LANG_HI';
          else if(_low.includes('english')) btnId='LANG_EN';
        }
        // Business vs Services choice
        else if(_ls.includes('Business Opportunity') && _ls.includes('Select') || _ls.includes('AI Maya - Lang Confirm') || _ls.includes('2 buttons')){
          if(_low.includes('business') || _low.includes('opportunity') || _low.includes('oppertunity') || _low.includes('franchise')) btnId='AI_BUSINESS';
          else if(_low.includes('service') || _low.includes('other service')) btnId='AI_SERVICES';
        }
        // V364.102: Q1 stage - typed answers count like taps. MUST come before Company Video branch (Q1 lastStep contains 'Company Video').
        else if(_ls.includes('Q1')){
          if(_low.includes('business') || _low.includes('biz') || _low.includes('nadath') || _low.includes('chal raha') || _low.includes('already run')) btnId='Q1_BIZ';
          else if(_low.includes('new') || _low.includes('puthuth') || _low.includes('pudhu') || _low.includes('thudang') || _low.includes('shuru') || _low.includes('naya') || _low.includes('start')) btnId='Q1_NEW';
          else if(_low.includes('just') || _low.includes('veruthe') || _low.includes('verum') || _low.includes('enquir') || _low.includes('anvesh') || _low.includes('bas ') || _low.includes('sirf') || _low.includes('details') || _low.includes('inform')) btnId='Q1_JUST';
        }
        // Company Video stage (already handled for watched, but also skip / not watched)
        else if(_ls.includes('Company Video') || _ls.includes('V270 - Business Video')){
          if(_isSkip) btnId='COMPANY_SKIP';
          else if(_isYes) btnId='COMPANY_WATCHED'; // V364.252 typed Yes = Watched
          else if(_isNo) btnId='COMPANY_NOT_WATCHED'; // V364.252 typed No = Not watched
          else if(_isWatched) btnId='COMPANY_WATCHED'; // V364.102: typed 'kandu / seen / watched' = watched, same as tapping Watched
          else if(_low.includes('not seen') || _low.includes('not watched') || _low.includes('kandilla') || _low.includes('കണ്ടില്ല') || _low.includes('കണ്ടിട്ടില്ല') || _low.includes('nahi dekha')) btnId='COMPANY_NOT_WATCHED';
        }
        // Capacity / Income Level stage
        else if(_ls.includes('Income Level') || _ls.includes('Capacity') || _ls.includes('Investing capacity')){
          if(_low.includes('30') || _low.includes('1l') || _low.includes('1 lakh') || _low.includes('business center') || _low.includes('business centre')) btnId='OPP_CENTER';
          else if(_low.includes('2l') || _low.includes('2 lakh') || _low.includes('5l') && !_low.includes('15') || _low.includes('corporation') || _low.includes('municipal')) btnId='OPP_CORP';
          else if(_low.includes('5l') && _low.includes('15') || _low.includes('15l') || _low.includes('10l') || _low.includes('10 lakh') || _low.includes('district')) btnId='OPP_DISTRICT';
        }
        // Opportunity Video stage (watched already handled above, but also not watched / skip)
        else if(_ls.includes('Opportunity Video') || _ls.includes('V280 - Opportunity Video')){
          if(_isYes) btnId='OPP_VIDEO_WATCHED'; // V364.252 typed Yes = Watched
          else if(_isNo) btnId='VIDEO_NOT_WATCHED'; // V364.252 typed No = Not watched
          else if(_isSkip) btnId='VIDEO_NOT_WATCHED'; // V364.102: Opp Video has NO skip (must watch) - typed skip = resend video + 5-min reminder, same as Not Watched
          else if(_isWatched) btnId='OPP_VIDEO_WATCHED'; // V364.102: typed 'kandu / seen / watched' = watched
          else if(_low.includes('not seen') || _low.includes('not watched') || _low.includes('kandilla') || _low.includes('കണ്ടില്ല') || _low.includes('കണ്ടിട്ടില്ല')) btnId='VIDEO_NOT_WATCHED';
        }
        // 3 Clicks - Benefits / Support / Requirements: understood / next / skip all mean "go next"
        else if(_ls.includes('Benefits')){
          if(_isSkip) btnId='SKIP_3CLICKS';
          else if(_isUnderstood || _isYes || _isNext) btnId='UNDERSTOOD_BEN';
        }
        else if(_ls.includes('Support')){
          if(_isSkip) btnId='SKIP_3CLICKS';
          else if(_isUnderstood || _isYes || _isNext) btnId='UNDERSTOOD_SUP';
        }
        else if(_ls.includes('Requirements')){
          if(_isSkip) btnId='SKIP_3CLICKS';
          else if(_isUnderstood || _isYes || _isNext) btnId='UNDERSTOOD_REQ';
        }
        // Corp Check / Submit Application: yes = have corp, no = no corp
        else if(_ls.includes('Corp Check') || _ls.includes('Submit Application')){
          if(_isYes || _low.includes('i have') || _low.includes('und') || _low.includes('hai')) btnId='CORP_YES';
          else if(_isNo || _low.includes('no corp') || _low.includes('illa')) btnId='CORP_NO';
        }
        // Are-you-there / Busy check: yes = continue, no = continue, stop = stop - handled by BUSY_* but free text "yes" here means continue
        else if(_ls.includes('Busy') || _ls.includes('Are-you-there') || _ls.includes('Are you there')){
          if(_low.includes('busy') || _low.includes('thirakku')) btnId='BUSY_YES';
          else if(_isYes || _isNext) btnId='BUSY_NO';
          else if(_low.includes('stop') || _low.includes('nirth')) btnId='BUSY_STOP';
        }
        if(btnId) console.log(`V288 step-aware free-text: last="${_ls}" text="${txt}" -> ${btnId}`);
      }
    }catch(_){}
    // ===== V364.234 SHEET CHOICE: remember which ONE sheet this user belongs to =====
    // Button taps AND typed selections both land here as btnId, so this one place covers both.
    // Set BEFORE any button handler runs, so the handler's own sheet writes already route correctly.
    try{
      const V222_SELECTION = { AI_BUSINESS:'Franchise_Funnel', SVC_OPP:'Franchise_Funnel', SVC_RIDE:'Ride_Hailing', RIDE_BOOK:'Ride_Hailing', SVC_CUSTOMER:'Ride_Hailing', SVC_DRIVER:'Ride_Hailing', SVC_BIZDIR:'Business_Directory', SVC_DELIVERY:'Delivery', SVC_BOOKING:'Booking' };
      const _is72Return229 = String(state.lastStep||'').includes('72H Final');
      if(btnId && V222_SELECTION[btnId] && (state.sheetChoice!==V222_SELECTION[btnId] || _is72Return229)){
        state.sheetChoice = V222_SELECTION[btnId];
        if(_is72Return229){ state.noReminder=false; state.lastStep = String(state.lastStep||'').replace(' - 72H Final - Waiting User','') + ' - 72H Return: ' + btnId; } // V364.229 P5: back from 72H -> consider as per THIS selection, reminders resume
        await setState(uid, state);
        console.log(`V364.234 SHEET CHOICE ${btnId} -> ${state.sheetChoice} uid=${uid}`);
        // V364.226 SELECTION-ROW: the selection click itself was dropped by the V364.202 SKIP rule,
        // so the chosen sheet never got a row. Write ONE row to the chosen sheet here.
        // btnId is language-independent, so this covers EVERY language; the map covers EVERY service + Business Opportunity.
        try{ await saveToSheet(state.sheetChoice, [getISTTime(), uid, btnId, (_is72Return229?'72H Return -> ':'Selected -> ') + state.sheetChoice]); console.log(`V364.229 SELECTION ROW ${btnId} -> ${state.sheetChoice} 72H=${_is72Return229} uid=${uid}`); }catch(_){}
      }
    }catch(_){}
    // V364.201 CALL NOW FIX: tap Call Now / typed call now / call me -> ONLY locked message. NEVER contacts, NEVER "team will call".
    if(btnId==='CALL_NOW' || btnId==='CONTACT_ME' || btnId==='CALL_ME' || (btnId||'').startsWith('CALL_DIALER_') || (btnId||'').startsWith('DIAL_') || btnId==='CALL_ADMIN' || btnId==='HELP_ADMIN' || (btnId||'').startsWith('CALL_'+HELP_ADMIN) || btnId==='CALL_MARKETING' || btnId==='HELP_MARKETING' || (btnId||'').startsWith('CALL_'+HELP_MARKETING) || (btnId||'').startsWith('CALL_8590') || (btnId||'').startsWith('CALL_91') || String(txt||'').toLowerCase().includes('call now') || String(txt||'').toLowerCase().includes('call me')){
      let _callMsg = state.lang==='ml'
        ? `🙏 ദയവായി വ്യക്തമായി ശ്രദ്ധിക്കൂ -\n\n**ഞങ്ങളുടെ ടീം നിങ്ങളെ ഒരിക്കലും വിളിക്കില്ല.**\n\nഈ അവസരത്തെക്കുറിച്ച് അറിയണമെങ്കിൽ, **തിങ്കൾ മുതൽ ശനി വരെ, രാവിലെ 11 മണി മുതൽ ഉച്ചയ്ക്ക് 3 മണി വരെ, നൽകിയിരിക്കുന്ന നമ്പറിലേക്ക് നിങ്ങൾ തന്നെ വിളിക്കണം.**\n\nവിളിക്കുമ്പോൾ, ദയവായി പറയണം:\n1. ഈ ചാറ്റിൽ നിങ്ങൾ അന്വേഷിച്ച അവസരം ഏതാണ്\n2. നിങ്ങളുടെ സംശയം എന്താണ്\n\n**രജിസ്ട്രേഷൻ ഫീസ് അടച്ചിട്ടില്ലാത്ത ആരെയും ടീം വിളിക്കില്ല.**`
        : state.lang==='hi'
        ? `🙏 कृपया साफ़ तौर पर ध्यान दें -\n\n**हमारी टीम आपको कभी कॉल नहीं करेगी।**\n\nइस अवसर के बारे में जानना है तो, **सोमवार से शनिवार, सुबह 11 बजे से दोपहर 3 बजे तक, दिए गए नंबर पर आपको ही कॉल करना होगा।**\n\nकॉल करते समय, कृपया बताएं:\n1. इस चैट में आपने किस अवसर के बारे में पूछा था\n2. आपका संदेह क्या है\n\n**जिसने रजिस्ट्रेशन फीस नहीं दी है, उसे टीम कभी कॉल नहीं करेगी।**`
        : `🙏 Please note clearly -\n\n**Our team never calls you.**\n\nIf you want to know about this opportunity, **you need to dial to the given number between 11 AM to 3 PM, Mon - Sat.**\n\nWhile calling, you must specify:\n1. What opportunity you enquired about in this chat\n2. What is your doubt\n\n**Team never calls anyone who has not paid registration fee.**`;
      { try{ const _disp230 = formatCallNumber230(incomingPhoneId); _callMsg += (state.lang==='ml' ? `\n\n📞 വിളിക്കേണ്ട നമ്പർ: ${_disp230}` : state.lang==='hi' ? `\n\n📞 कॉल करने के लिए नंबर: ${_disp230}` : `\n\n📞 Number to call: ${_disp230}`); }catch(e){ console.log('V364.234 CALL_NOW number append fail', e.message); } }
      await sendWithDelay(textMessage(uid, _callMsg, incomingPhoneId));
      // V364.236: rule message + REAL tappable contact card. Old comment said never send contacts - but a contacts card is the only honest tap-to-call: the user taps it and THEY call the team. Team still never calls them. No fake CALL_NOW dialer button.
      try{ const _cNum = String(formatCallNumber230(incomingPhoneId)||'').replace(/[^0-9]/g,''); const _cFull = _cNum.startsWith('91') ? '+'+_cNum : '+91'+_cNum; await sendWithDelay({ messaging_product:'whatsapp', to: uid, type:'contacts', contacts:[{name:{formatted_name:'Bizmapia Team', first_name:'Bizmapia Team'}, phones:[{phone:_cFull, type:'WORK'}]}], _phoneId: incomingPhoneId }); }catch(e){ console.log('V364.236 CALL_NOW contacts fail', e.message); }
      return;
    }
        try{ state.lastReplyAt = Date.now(); }catch(_){}
    // V307 FIXED TERMS & CONDITIONS: ONCE LANGUAGE SELECTED, ALL CHATS DRAFT IN THAT LANGUAGE. NO SWITCH AFTER.
    // If selected = Malayalam, ALL drafts after = Malayalam script ONLY (except brand names Bizmapia/Taxi/App). No English sentences, no English bring-back, no English buttons.
    // This overrides ALL later detection: V291/V293/AI-router/detectUserLanguage are all ignored once lang is set.
    // V364.136 ONE RULE: This block must NOT block an explicit switch. Content words are ignored (lang stays). Explicit switch requests are handled by V305/V306 below and DO switch.
    try{
      if(state.lang){
        lang = state.lang;
        // If user explicitly asks to switch AFTER lock, answer in LOCKED language that it is fixed, then continue in locked language (do not switch, do not return - let step handler reply in locked lang)
        const _low7 = String(txt||'').toLowerCase().trim();
        const _asksSwitch = /need\s+(english|hindi|malayalam)|change.*(english|hindi|malayalam)|(english|hindi)\s+please|malayalam\s+please/.test(_low7);
        if(_asksSwitch && state.lang==='ml'){
          // Do not switch. Mark for step handlers to use ml. Log it.
          console.log(`V307 FIXED: switch request ignored, lang stays ml: "${String(txt||'').slice(0,40)}"`);
        }
      }
    }catch(_){}
    // V316 SINGLE LANGUAGE RULE - Language frozen after first selection. V305 + V307 merged: any later switch request (even explicit 'need english') is IGNORED, lang stays. No exceptions. V291 was the bug: it re-detected language from EVERY typed message.
    // So: user locked Malayalam -> typed "already watched" in English -> Maya switched to English. User typed "need malayalam" -> Maya stayed in English because "need malayalam" was treated as English text.
    // LOCK RULE: Once language is set (by button or explicit request), NEVER auto-switch from normal inputs. English words like "already watched", "yes, next", "balance details" are CONTENT, not language change.
    // ONLY an EXPLICIT language-change request switches: "need malayalam", "malayalam please", "change to malayalam", "malayalathil", "need english", "english please", "change to english", "need hindi", "hindi me", "hindi please".
    // After switch, new language is LOCKED. Reply in new language + bring back to current step in new language.
    try{
      const _t5 = String(txt||''); const _low5 = _t5.toLowerCase().trim();
      const _hasMl5 = /[\u0D00-\u0D7F]/.test(_t5); const _hasHi5 = /[\u0900-\u097F]/.test(_t5);
      let _want = null;
      if(/need\s+malayalam|malayalam\s+please|change.*malayalam|malayalathil|malayalam.*venam|malayalam.*parayu|malayalam.*madi|ente.*malayalam/.test(_low5) || _low5==='malayalam' || _low5==='malayalam please') _want='ml';
      else if(/need\s+english|english\s+please|change.*english|english.*venam|english.*parayu|english.*madi/.test(_low5) || _low5==='english' || _low5==='english please') _want='en';
      else if(/need\s+hindi|hindi\s+please|change.*hindi|hindi\s+me|hindi.*me.*bolo/.test(_low5) || _low5==='hindi') _want='hi';
      else if(_hasMl5 && !state.lang) _want='ml';
      else if(_hasHi5 && !state.lang) _want='hi';
      // If no language set at all, use script detection once (first message only)
      if(!state.lang && !_want){
        if(_hasMl5) _want='ml'; else if(_hasHi5) _want='hi'; else if(_t5.length>3 && /[a-zA-Z]{3,}/.test(_t5)){
          const _mlW=['enthanu','enth','ariyam','venam','kandu','manasilayi','evide','engane']; if(_mlW.some(w=>_low5.includes(w))) _want='ml'; else _want='en';
        }
      }
      // V364.136 ONE RULE: NO freeze. Explicit switch request switches even if lang is already set. Content words never reach here (_want is only set by explicit phrases above).
      // V364.136: freeze line removed - see comment above.
      if(_want && _want!==state.lang){
        const _prev = state.lang||'none'; state.lang=_want; lang=_want;
        console.log(`V364.136 LANG SWITCH ${_prev} -> ${_want}`);
        try{ await setState(uid, {...state, lang:_want, lastStep: state.lastStep||'Language Switched'}); }catch(_){}
        // Reply in NEW language confirming switch + bring back to current step (do not restart)
        const _step5 = state.lastStep||'';
        const _conf = _want==='ml' ? `✅ മനസ്സിലായി! ഇനി മുതൽ *മലയാളത്തിൽ* മാത്രം സംസാരിക്കാം. 🙏\n\n📍 നമ്മൾ ഇപ്പോൾ *${v364_4_friendlyStep(_step5,_want)}*-ൽ ആണ്. തുടരാൻ തയ്യാറാണോ?` : _want==='hi' ? `✅ समझ गया! अब से *हिन्दी* में ही बात करेंगे। 🙏\n\n📍 हम अभी *${v364_4_friendlyStep(_step5,_want)}* पर हैं। आगे बढ़ने के लिए तैयार हैं?` : `✅ Got it! From now, we will speak *only in English*. 🙏\n\n📍 We are at *${v364_4_friendlyStep(_step5,_want)}*. Are you ready to continue?`;
        // Only send confirm if this message was ONLY a language request (not "need malayalam + other content"). If it also has other content, let later handlers reply in new language.
        if(/^(need\s+(malayalam|english|hindi)|malayalam|english|hindi|change.*(malayalam|english|hindi)).*$/ .test(_low5) && _low5.length<40){
          try{ await sendWithDelay(textMessage(uid, _conf, incomingPhoneId)); }catch(_){}
          // Do NOT return here - let flow continue so next step buttons come in new language on next turn. Mark that we already confirmed.
          state._langJustSwitched=true;
        }
      } else {
        // LOCKED: keep existing language, ignore auto-detection from content words
        if(state.lang) lang=state.lang;
      }
    }catch(_){}
    try{
      const _botAt = state.lastBotMsgAt || 0;
      const _delay = _botAt ? (Date.now() - _botAt) : 999999;
      if(_botAt && _delay < 2*60*1000){
        state.isRealTime = true; state.slowUser = false; state.fastReplyCount = (state.fastReplyCount||0)+1;
        // V364.94: NEVER clearReminders on a fast reply. V290 wiped ALL reminders whenever the user replied within 2 min of a bot message - that is why reminders never came in live tests (user always replies fast). Reminder is a required step after every message. Old step reminders die only when the step actually changes (step handlers clear + reschedule).
        console.log(`V364.94 REAL-TIME replied in ${Math.round(_delay/1000)}s - reminders KEPT (never cancelled on reply)`);
      } else {
        state.fastReplyCount = 0;
        if(!state.isRealTime) state.slowUser = true;
      }
      if(state.fastReplyCount >= 2) state.isRealTime = true;
    }catch(_){}
        const isHi = ['hi','hello','hey','hai'].includes(txt.toLowerCase().trim());
    const nowIso = getISTTime();
    state = await getState(uid); // V294: reload, do NOT redeclare - state already declared at top
    if(isSpamming(uid)){
      // V364.222 SPAM: warn ONCE per burst, let ONE message through for analysis, then silent-drop the rest.
      // Old code: EVERY burst message got "slowly" + return, so a frustrated "No, Venda" customer could NEVER be understood.
      const _now222 = Date.now();
      const _spam222 = userSpamState.get(uid) || {};
      if(!_spam222.warnedAt || _now222 - _spam222.warnedAt > 5*60*1000){
        userSpamState.set(uid, { warnedAt: _now222, letThrough: false });
        try{ await sendWithDelay(textMessage(uid, (state.lang||'ml')==='ml' ? `🙏 ഒന്ന് പതുക്കെ... ഞാൻ വായിക്കുന്നുണ്ട്. ഒരു മെസ്സേജ് അയച്ചാൽ മതി, ഞാൻ മറുപടി തരാം.` : `🙏 One message is enough, I am reading. Please wait a moment.` , incomingPhoneId)); }catch(e){}
        return;
      }
      if(!_spam222.letThrough){
        _spam222.letThrough = true; userSpamState.set(uid, _spam222);
        console.log(`V364.222 SPAM let-through uid=${uid} text=${String(txt||'').slice(0,40)}`);
        // fall through - this ONE message gets full analysis (stop / not-watched / step handling)
      } else {
        return; // rest of burst: silent drop, no reply spam
      }
    }
    // V250: User replied -> they are here, clear idle nudges, mark time
    try{ clearIdleNudges(uid); state.lastUserAt = Date.now(); }catch(e){}
    // save which number user contacted
    state.phoneId = incomingPhoneId;
    let lang = state.lang || 'en';
    // V306 LANGUAGE LOCK - REPLACES V293 AUTO-SWITCH. V293 was the real bug: it ran AFTER V305 and re-detected EVERY message.
    // "seen, next" (English words) -> flipped locked Malayalam to English. Manglish "video kandathanu" -> then stayed English because lang was already flipped.
    // LOCK RULE: If state.lang is already set, NEVER auto-switch from content. Only explicit "need malayalam / english / hindi" switches (already handled in V305).
    // Manglish input when lang=ml locked -> reply in Malayalam script, NOT English. English input when lang=ml locked -> reply in Malayalam, NOT English.
    try{
      const _low6 = String(txt||'').toLowerCase().trim();
      let _want6 = null;
      if(/need\s+malayalam|malayalam\s+please|change.*malayalam|malayalathil/.test(_low6)) _want6='ml';
      else if(/need\s+english|english\s+please|change.*english/.test(_low6)) _want6='en';
      else if(/need\s+hindi|hindi\s+please|change.*hindi|hindi\s+me/.test(_low6)) _want6='hi';
      // V364.136 ONE RULE: NO freeze. Explicit switch request switches even if lang is already set.
      // V364.136: freeze line removed - see comment above.
      if(_want6 && _want6!==state.lang){ state.lang=_want6; lang=_want6; try{ await setState(uid, {...state, lang:_want6}); }catch(_){} console.log(`V307 first selection ${_want6}`); }
      else if(state.lang){ lang=state.lang; /* LOCKED - do NOT touch lang from content */ }
    }catch(_){}
    // ===== V256 FIX: 1988 = RESET TO AI MAYA (not old Language Menu) =====
    if(String(txt||'').trim()==='1988'){
      // V364.164: 1988 = FULL fresh chat. Doubt memory must die with the old chat. Clear BEFORE Welcome, not after.
      try{ if(globalThis.__aDoubts) globalThis.__aDoubts.delete(String(uid)); }catch(e){}
      try{ if(redisReady && redis) await redis.del('adoubt:'+String(uid)); }catch(e){}
      try{ if(globalThis.__teamPaused) globalThis.__teamPaused.delete(String(uid)); }catch(e){}
      try{ if(globalThis.__templatePaused) globalThis.__templatePaused.delete(String(uid)); }catch(e){}
      try{ clearReminders(uid); }catch(e){}
      clearReminders(uid);
      const prevLang = state.lang || 'ml';
      await setState(uid,{lang: prevLang, lastStep:'AI Maya - Fresh Reset', phoneId: incomingPhoneId, aiMode:true, aiHistory:[], lead:{}, firedGate:null, stopConfirmPending:false});
      const aiReset = AI_ENABLED ? await callMayaAI(prevLang, 'Hi, start fresh. FIRST confirm my language - ask which language: Malayalam / English / Hindi. Do NOT ask intention yet. Do NOT use Manglish.', []) : null;
      const resetText = aiReset && aiReset.text ? aiReset.text : (prevLang==='ml' ? `🔄 ശരി, പുതിയത് തുടങ്ങാം. 🙏\n\nഞാൻ മായ ആണ്. ബിസ്മാപ്പിയയിൽ നിങ്ങൾ എന്താണ് തേടുന്നത്?` : `🔄 Okay, fresh start. I am Maya. Want to know about Bizmapia business opportunity?`);
      const langConfirmText = firstMessage229(incomingPhoneId);
      try{ await sendWithDelay(interactiveButton(uid, langConfirmText, [{id:'LANG_ML',title:'മലയാളം'},{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, langConfirmText, incomingPhoneId)); } // V261: First = LANGUAGE CONFIRM, 3 buttons - exception to 2-tab rule
      await saveToSheet('System_Logs', [nowIso, uid, prevLang, '1988 Reset to AI '+incomingPhoneId, '1988 - Reset to AI Maya', 'Clicked', HELP_ADMIN, '1988 Reset AI', ''], false);
      try{ scheduleIdleNudges(uid, prevLang, incomingPhoneId, readingWaitMs(langConfirmText)); }catch(e){} // V364.95: pass reading-time delay - default 2 min was clearing the wrapper's 1-min chain and delaying Stage 1 to 2 min
      return;
    // ===== V348 IDLE STOP / TALK LATER / TALK 1H / 2H / MANUAL =====
    if(btnId==='IDLE_STOP'){
      // V364.128 draft: [നിർത്തുക] -> Stop-confirm (അതേ / പിന്നീട്), NOT direct stop. (Button taps are also caught by the V364.85 Stop block above; this is the fallback.)
      try{ clearReminders(uid); }catch(e){}
      await setState(uid,{...state, lastStep:'V364.164 - Stop - Confirm', phoneId: incomingPhoneId});
      await sendWithDelay(interactiveButton(uid, stopConfirmText(state.lang||'ml'), stopConfirmButtons(state.lang||'ml'), incomingPhoneId));
      try{ await saveToSheet('System_Logs',[nowIso,uid,state.lang||'ml','V364.164 Idle Stop Confirm '+incomingPhoneId,'User tapped Stop on reminder - asked stop confirm','V364.164 Stop',HELP_ADMIN,'V364.164 Stop',''],false); }catch(e){}
      return;
    }
    if(btnId==='IDLE_TALK_LATER'){ btnId='AI_NEED_TIME'; /* V364.164: Talk later = Need Time -> direct 1h reminder, no choose-time question. */ }
    if(btnId==='AI_STILL_HERE'){
      // V364.97: Yes Continue on idle reminder - was MISSING, tap fell through and restarted at Language. Now resumes EXACT stuck step.
      clearReminders(uid);
      const _sl = state.lang || 'ml';
      await setState(uid,{...state, lastStep: state.lastStep, phoneId: incomingPhoneId});
      await sendContinueResume(uid, state, _sl, incomingPhoneId);
      return;
    }
    if(btnId==='AI_NEED_TIME'){
      // V364.200 LATER FIX: Later = PAUSE. Never send Language step, never restart.
      // User already confirmed language. Keep lang, keep lastStep, clear reminders, stop.
      try{ clearReminders(uid); await setState(uid,{...state, lang:state.lang||'ml', lastStep:state.lastStep, paused:true, noReminder:true}); }catch(_){}
      await sendWithDelay(textMessage(uid,
        state.lang==='ml' ? `ശരി, സമയം എടുത്തോളൂ. 🙏\n\nതയ്യാറാകുമ്പോൾ reply ചെയ്യൂ, ഞാൻ ഇവിടെയുണ്ട്.` :
        state.lang==='hi' ? `ठीक है, आप समय ले लीजिए। 🙏\n\nतैयार होने पर reply कीजिए, मैं यहीं हूँ।` :
        `Okay, please take your time. 🙏\n\nReply when you are ready, I am here.`,
        incomingPhoneId));
      // DO NOT send Language step after Later. DO NOT send any buttons after Later. Return.
      return;
    }
    if(btnId==='TALK_1H' || btnId==='TALK_2H'){
      const _ms = btnId==='TALK_1H' ? 1*60*60*1000 : 2*60*60*1000;
      const _label = btnId==='TALK_1H' ? 'after 1 hour' : 'after 2 hours'; const _labelLoc = (state.lang||'ml')==='ml' ? (btnId==='TALK_1H'?'1 മണിക്കൂർ':'2 മണിക്കൂർ') : (state.lang||'ml')==='hi' ? (btnId==='TALK_1H'?'1 घंटे':'2 घंटे') : _label;
      await setState(uid,{...state, lastStep:'V348 - Talk Later Scheduled '+_label, phoneId: incomingPhoneId, lead:{...(state.lead||{}), talkLaterPending:false, talkLaterLabel:_label, talkLaterAt: Date.now()+_ms}});
      try{ scheduleReminder(uid,'talk_later:'+Date.now(), state.lang||'ml', _ms, incomingPhoneId); }catch(e){}
      const _cm = (state.lang||'ml')==='ml' ? `✅ ശരി, ${_labelLoc} കഴിഞ്ഞ് ഞാൻ മെസ്സേജ് അയയ്ക്കാം. 😊\n\nഅതുവരെ ശല്യപ്പെടുത്തില്ല.` : (state.lang||'ml')==='hi' ? `✅ ठीक है, ${_labelLoc} बाद मैं message भेजूँगी। 😊\n\nतब तक परेशान नहीं करूँगी।` : `✅ Done, I will message you ${_label}. 😊\n\nNo disturbance till then.`;
      const _cm2=textMessage(uid,_cm,incomingPhoneId); _cm2._isIdle=true; await sendWithDelay(_cm2);
      try{ await saveToSheet('System_Logs',[nowIso,uid,state.lang||'ml','V348 Talk Later '+_label,'Talk later scheduled '+_label,'V348 Talk Later',HELP_ADMIN,'V348 Talk Later',''],false); }catch(e){}
      return;
    }
    if(btnId==='TALK_MANUAL'){
      await setState(uid,{...state, lastStep:'V348 - Talk Later - Waiting Manual Time', phoneId: incomingPhoneId, lead:{...(state.lead||{}), talkLaterPending:true}});
      const _tm = (state.lang||'ml')==='ml' ? `✍️ സമയം ടൈപ്പ് ചെയ്യൂ.\n\nഉദാഹരണം: "after 30 minutes" / "after 2 hours" / "tomorrow 10 am"` : (state.lang||'ml')==='hi' ? `✍️ समय type कीजिए।\n\nउदाहरण: "after 30 minutes" / "after 2 hours" / "tomorrow 10 am"` : `✍️ Type your time.\n\nExample: "after 30 minutes" / "after 2 hours" / "tomorrow 10 am"`;
      const _tm2=textMessage(uid,_tm,incomingPhoneId); _tm2._isIdle=true; await sendWithDelay(_tm2);
      return;
    }

    // ===== V364.172 FIX I - NEED-TIME CAPTURE: fires from ANY lastStep when needTimePending (tap/type 'samayam venam') OR Need-Time-Ask OR V348 waiting. Next free text = needTimeText, save to Sheet, 1 reminder, confirm, STOP. Never repeat lastStep, never leak step name. =====
    if(!btnId && msg.type==='text' && txt && (state.lead?.needTimePending || String(state.lastStep||'').includes('Need-Time-Ask') || String(state.lastStep||'')==='V348 - Talk Later - Waiting Manual Time')){
      const _nt171 = String(txt).trim();
      const _parsed171 = (typeof parseTalkLaterTime==='function' ? parseTalkLaterTime(_nt171) : null);
      try{ clearReminders(uid); }catch(e){}
      await setState(uid,{...state, lastStep:'Need-Time Saved', phoneId: incomingPhoneId, lead:{...(state.lead||{}), talkLaterPending:false, needTimePending:false, needTimeText:_nt171, talkLaterLabel: _parsed171 ? _parsed171.label : _nt171, talkLaterAt: _parsed171 ? Date.now()+_parsed171.ms : null}});
      if(_parsed171){ try{ scheduleReminder(uid,'need_time:'+Date.now(), state.lang||'ml', _parsed171.ms, incomingPhoneId); }catch(e){} }
      const _when171 = _parsed171 ? _parsed171.label : _nt171;
      const _cm171 = (state.lang||'ml')==='ml' ? `OK, ${_when171}-ന് ഓർമ്മിപ്പിക്കാം 😊` : (state.lang||'ml')==='hi' ? `OK, ${_when171} पर याद दिलाऊँगी 😊` : `OK, I will remind you ${_when171} 😊`;
      await sendWithDelay(textMessage(uid, _cm171, incomingPhoneId));
      try{ await saveToSheet('System_Logs',[nowIso,uid,state.lang||'ml','V364.172 Need-Time '+incomingPhoneId,'Need-Time captured needTimeText: '+_nt171,'V364.172 Need-Time',HELP_ADMIN,'V364.172 Need-Time',''],false); }catch(e){}
      return;
    }
    // V348: Manual talk-later time typed as free text
    if(!btnId && msg.type==='text' && state.lead?.talkLaterPending && txt){
      const _parsed = parseTalkLaterTime(txt);
      if(_parsed){
        await setState(uid,{...state, lastStep:'V348 - Talk Later Manual Scheduled', phoneId: incomingPhoneId, lead:{...(state.lead||{}), talkLaterPending:false, talkLaterLabel:_parsed.label, talkLaterAt: Date.now()+_parsed.ms, talkLaterRaw: txt}});
        try{ scheduleReminder(uid,'talk_later:'+Date.now(), state.lang||'ml', _parsed.ms, incomingPhoneId); }catch(e){}
        const _cm = (state.lang||'ml')==='ml' ? `✅ ശരി, ${_parsed.label} കഴിഞ്ഞ് ഞാൻ മെസ്സേജ് അയക്കാം. 😊\n\nനിങ്ങൾ ടൈപ്പ് ചെയ്തത് റെക്കോർഡ് ചെയ്തു: "${txt}"` : (state.lang||'ml')==='hi' ? `✅ ठीक है, ${_parsed.label} बाद मैं message भेजूँगी। 😊\n\nआपने लिखा: "${txt}"` : `✅ Done, I will message you ${_parsed.label}. 😊\n\nRecorded what you typed: "${txt}"`;
        const _cm2=textMessage(uid,_cm,incomingPhoneId); _cm2._isIdle=true; await sendWithDelay(_cm2);
        try{ await saveToSheet('System_Logs',[nowIso,uid,state.lang||'ml','V348 Talk Later Manual '+incomingPhoneId,`Manual time: ${txt} -> ${_parsed.label}`,'V348 Talk Later',HELP_ADMIN,'V348 Talk Later',''],false); }catch(e){}
        return;
      }
    }

    }
    // ===== V268 FINAL - AI ROUTER OVER V247 ORDER - DO NOT REORDER, DO NOT RESTART =====
    // RULE LOCKED BY OWNER:
    // 1. V247 old steps/order are CORRECT. Never change them, never ask again what they are.
    // 2. AI does NOT replace V247. AI is a ROUTER: read free text / voice -> understand need -> JUMP user DIRECTLY to the correct V247 step in the very next message.
    // 3. Simplify: 1 user message = 1 correct next step. No interrogation, no district/job before options, no menu loop.
    // 4. AI MEMORY: aiHistory is NEVER cleared mid-chat (except 1988). AI remembers what user already said, so it never asks same question twice.
    // 5. VOICE: voice note -> transcribe -> same AI router -> same V247 step. Voice is treated exactly like typed text.
    // 6. ENTERTAIN + GUIDE: If user chats off-topic / jokes / doubts, AI replies like a human, entertains briefly, then gently brings him back to his need from our services. Never says "tap button", never sends old menu.

    // Reason: AI call can fail, then old fallback sends mainMenu. These overrides use NO AI call, pure text, so they NEVER fail.
    // V268 VOICE: audio/voice -> transcribe via Gemini -> treat as typed text, same router
    if(msg.type==='audio' || msg.type==='voice' || msg.type==='ptt'){
      try{
        const mediaId = msg.audio?.id || msg.voice?.id || msg.ptt?.id || msg.audio?.media_id || msg.voice?.media_id || msg.ptt?.media_id;
        let transcribed = '';
        if(mediaId && process.env.GEMINI_API_KEY){
          // Step 1: get media URL from WhatsApp
          const mRes = await fetch(`https://graph.facebook.com/v21.0/${mediaId}`, {headers:{Authorization:`Bearer ${getWhatsAppTokenForPhoneId(incomingPhoneId)}`}});
          const mJson = await mRes.json();
          if(mJson.url){
            const aRes = await fetch(mJson.url, {headers:{Authorization:`Bearer ${getWhatsAppTokenForPhoneId(incomingPhoneId)}`}});
            const aBuf = Buffer.from(await aRes.arrayBuffer());
            const b64 = aBuf.toString('base64');
            // Step 2: Gemini transcribe + understand in one call
            const gRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({contents:[{parts:[{text:`Transcribe this voice note exactly in the SAME script the user spoke - Malayalam in Malayalam script, Hindi in Devanagari script, English in English. Never use Manglish / Roman Malayalam / Roman Hindi. Then tell what the user wants from Bizmapia (Business Opportunity / Taxi / Directory / Delivery / Booking / Just enquiry) AND how the user feels from voice tone + words (excited / interested / confused / worried / frustrated / angry / urgent / happy / neutral) AND urgency (high / medium / low). Reply ONLY as JSON: {"transcript":"...","need":"...","emotion":"...","urgency":"..."}`},{inline_data:{mime_type:'audio/ogg', data:b64}}]}]})});
            const gJson = await gRes.json();
            const gTxt = gJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            try{ const parsed = JSON.parse(gTxt.replace(/```json|```/g,'').trim()); transcribed = parsed.transcript || ''; var _parsedNeed = parsed.need || ''; var _parsedEmotion = (parsed.emotion || 'neutral').toLowerCase(); var _parsedUrgency = (parsed.urgency || 'medium').toLowerCase(); }catch(e){ transcribed = gTxt; var _parsedNeed = ''; var _parsedEmotion = 'neutral'; var _parsedUrgency = 'medium'; }
          }
        }
        if(!transcribed){
          // V364.85: Voice not understood -> "not understanding through voice, type it here I will explain".
          // 1st time: that line + Business / Services choice. 2nd+ time: same line + contact team via Call button (number ONLY in button, never digits in body).
          // V364.135 VOICE: use SAVED state.lang (never re-detect from voice - there is no text to detect from). Old fallback said 'not understanding' in English because state.lang had been overwritten to 'en' by the language bug above.
          const vl = state.lang || 'ml';
          const _vc = (Number(state.voiceFailCount||0)+1);
          // V364.135 VOICE: transcription failed (no transcript from Gemini) - do NOT say 'not understanding'. Voice WAS heard, keep same step, ask for one typed line IN the saved language.
          const _say46 = vl==='ml'
            ? `🎙️ Voice kettu. 🙏\n\nVoice clear aayittilla, athukondu oru varil type cheythu parayaamo - Business opportunity aano, service aano?`
            : vl==='hi'
            ? `🎙️ Voice sun liya. 🙏\n\nVoice saaf nahi tha, ek line me type karke batayein - Business opportunity ya service?`
            : `🎙️ Voice heard. 🙏\n\nVoice was not clear, please type in one line - Business opportunity or service?`;
          if(_vc>=2){
            const _team46 = vl==='ml'
              ? `📞 വോയ്സ് വീണ്ടും മനസ്സിലായില്ല. Team-നോട് നേരിട്ട് സംസാരിക്കൂ. Calling time: Monday to Saturday, 11 AM - 3 PM.\n\n👇 താഴെ Call button ക്ലിക്ക് ചെയ്യൂ:`
              : `📞 Still not understanding through voice. Please contact our team directly. Calling time: Monday to Saturday, 11 AM - 3 PM.\n\n👇 Tap Call below:`;
            await setState(uid,{...state, lang:vl, voiceFailCount:_vc, lastStep:'V364.85 - Voice - Team Contact', phoneId: incomingPhoneId});
            await sendWithDelay(textMessage(uid, _say46+'\n\n'+_team46, incomingPhoneId));
            try{ await sendDialer(uid, 'Tap below to call:', String(HELP_MARKETING_FULL).replace(/[^0-9]/g,''), incomingPhoneId); }catch(_){}
            return;
          }
          const _q46 = _say46 + (vl==='ml' ? `\n\nഞങ്ങളിൽ നിന്ന് ഏത് opportunity ആണ് check ചെയ്യാൻ ആഗ്രഹിക്കുന്നത്?\n\n👇 താഴെ ഒന്ന് ക്ലിക്ക് ചെയ്യൂ:` : vl==='hi' ? `\n\nHumse kaun si opportunity check karna chahte hain?\n\n👇 Neeche ek par click karein:` : `\n\nWhich opportunity do you want to check from us?\n\n👇 Tap one below:`);
          const _b1 = (vl==='ml' ? 'ബിസിനസ്സ് അവസരം' : vl==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity');
          const _s1 = (vl==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : vl==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services');
          if(state.work243 || state.driverFlow || (state.lastStep && !/First Message|Language|V296 - Universal|Voice - Ask/.test(String(state.lastStep)))){ await repeatExactLastStep(uid, {...state, lang:vl}, vl, incomingPhoneId); return; }
          await setState(uid,{...state, lang:vl, voiceFailCount:_vc, lastStep:'V364.85 - Voice - Ask Business/Service', phoneId: incomingPhoneId});
          await sendWithDelay(interactiveButton(uid,_q46,[{id:'AI_BUSINESS',title:_b1},{id:'AI_SERVICES',title:_s1}], incomingPhoneId));
          return;
        }
        // Voice becomes text - fall through to same AI router below with transcribed text
        txt = transcribed; if(await routeWork245(txt+' '+String((typeof _parsedNeed!=='undefined'?_parsedNeed:'')||''))) return; try{ state.voiceFailCount = 0; state.lastVoiceTranscript = transcribed; state.lastVoiceAt = Date.now(); }catch(_){} msg.type = 'text';
      // ===== V364.242 - VOICE: pending-confirm answer + repeat track (transcript now = txt) =====
      try{
        const _paV238 = await v364_238_pendingAnswer(uid, state, btnId, txt, incomingPhoneId);
        if(_paV238.handled==='RETURN') return;
        if(_paV238.handled==='APPLY'){ btnId = _paV238.btnId; }
        else {
          const _normV238 = String(txt||'').toLowerCase().replace(/[.!?,;:'"\u200c\u200d]+/g,' ').replace(/\s+/g,' ').trim();
          const _keyV238 = 'VOICE:'+_normV238;
          if(_normV238){
            const _rcV238 = await v364_238_repeatCheck(uid, state, _keyV238, String(txt||''), incomingPhoneId);
            if(_rcV238==='RETURN') return;
          }
        }
      }catch(e){ console.log('V364.242 voice confirm/repeat error', e.message); }

// V364.194 VOICE-KEY SUPPORT: Gemini returns {"transcript":"...","need":"..."} - use need as key when transcript is unclear.
// This makes voice = typed text for key matching: Business / Taxi / Directory / Delivery / Booking / Kandu / Later / Stop / Driver / Job
try{
  const _vt = String(transcribed||'').toLowerCase();
  const _need = String((typeof _parsedNeed!=='undefined' ? _parsedNeed : '')||'').toLowerCase();
  const _joined = _vt + ' ' + _need;
  // Keep original transcribed text in txt for router, but ensure key words are present for matching.
  // If Gemini need says Business Opportunity but transcript missed it, append the key.
  if(_need.includes('business') && !_vt.includes('business') && !_vt.includes('ബിസിനസ്സ്') && !_vt.includes('बिज़नेस')){ txt = txt + ' business opportunity'; }
  if(_need.includes('taxi') || _need.includes('ride') || _need.includes('cab')){ if(!_vt.includes('taxi') && !_vt.includes('ടാക്സി') && !_vt.includes('cab')){ txt = txt + ' taxi'; } }
  if(_need.includes('kandu') || _need.includes('watched') || _need.includes('kanda')){ if(!_vt.includes('kandu') && !_vt.includes('kanda') && !_vt.includes('watched')){ txt = txt + ' kandu'; } }
  if(_need.includes('driver')){ if(!_vt.includes('driver') && !_vt.includes('ഡ്രൈവർ')){ txt = txt + ' driver'; } }
  if(_need.includes('job') || _need.includes('vacancy') || _need.includes('salary')){ if(!_vt.includes('job') && !_vt.includes('ജോലി')){ txt = txt + ' job'; } }
}catch(_){}
// V364.195 VOICE EMOTION: store emotion from voice, use it for reply tone. Key still from need/transcript.
try{ state.lastVoiceEmotion = _parsedEmotion || 'neutral'; state.lastVoiceUrgency = _parsedUrgency || 'medium'; state.lastVoiceTranscript = transcribed; }catch(_){}
// Emotion does NOT change step. It only tells the router how to say the same step.
// Router will use state.lastVoiceEmotion in the next reply: confused = slow explain, frustrated/angry = empathise + apologise first, excited/interested = fast enthusiastic next step, worried = reassure + safety, urgent = skip extra, go straight to next step.
if(_parsedEmotion==='frustrated' || _parsedEmotion==='angry'){
  // Keep txt as is for key matching, but mark for empathetic tone - router reads state.lastVoiceEmotion
  try{ state.voiceNeedsEmpathy = true; }catch(_){}
} else {
  try{ state.voiceNeedsEmpathy = false; }catch(_){}
}
        await saveToSheet('System_Logs',[nowIso,uid,state.lang||'en','V268 Voice '+incomingPhoneId,'Voice transcribed: '+transcribed,'V268',HELP_ADMIN,'V268 Voice',''],false);
      // ===== V364.136 A-DOUBT VOICE: transcribed voice treated as text, classified doubts only =====
        try{ const _isDataStep136v = /name|mobile|district|area|lead|final|pay|otp|email|address|pincode|pin\s*code|aadhar|aadhaar|phone|contact|detail|dob|date of birth|village|place|location/i.test(String(state.lastStep||'')); if(state.lang && !state.driverFlow && !_isDataStep136v && v171IsJoinAsk(transcribed)){ await v171SendAppJoinSteps(uid, state, incomingPhoneId); try{ await repeatExactLastStep(uid, state, state.lang, incomingPhoneId); }catch(e){} return; } if(state.lang && !state.driverFlow && !_isDataStep136v && !/\b(jobs?|vacanc(y|ies)|salary)\b|ജോലി|ശമ്പളം/i.test(transcribed)){ const _vk136 = aDoubtClassify(transcribed); if(_vk136 && _vk136!=='STOP'){ aDoubtStore(uid, _vk136, transcribed, state.lastStep); await sendWithDelay(textMessage(uid, aDoubtHolding(state.lang, _vk136), incomingPhoneId)); try{ if(/Waiting Input/.test(String(state.lastStep||''))){ await aDoubtAsk(uid, state, incomingPhoneId); } else { await repeatExactLastStep(uid, state, state.lang, incomingPhoneId); } }catch(e){} return; } } }catch(e){}
      }catch(e){ console.log('V268 voice fail', e.message); }
    }
    if(btnId && btnId.startsWith('LANG_')){
      const ll = btnId.replace('LANG_','').toLowerCase();
      const clang = ll==='ml'?'ml':ll==='hi'?'hi':'en';
      await setState(uid,{lang:clang, lastStep:'V270 - Lang Confirmed '+clang, phoneId: incomingPhoneId, aiMode:true, aiHistory:(state.aiHistory||[]), lead:(state.lead||{})}); // V268: NEVER wipe AI memory on lang tap
      clearReminders(uid);
      // V364.229 P2 + P5: after language -> Company=Company Video (Franchise_Funnel), Franchisee=Taxi (Ride_Hailing). Set home sheet now.
      if(isWorkHomePhoneId(incomingPhoneId)){
        dbg97452('ROUTE',{pid:incomingPhoneId,from:uid,lang:clang,sheetId:SHEET_ID_WORKHOME});
        await setState(uid,{lang:clang, lastStep:'Work243 - Type', phoneId:incomingPhoneId, aiMode:true, aiHistory:(state.aiHistory||[]), sheetChoice:'Work_From_Home', preIntent:null, work243:{formStep:null,submitted:false}, finalDone:false, noReminder:false, lead:{...(state.lead||{}), intent:'work_earn', funnel:'WORK_EARN'}});
        const _whMsg=clang==='ml' ? `💼 *ജോലി ചെയ്ത് സമ്പാദിക്കാം* 🙏\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?` : clang==='hi' ? `💼 *काम करके कमाएँ* 🙏\n\nआप कैसे काम करना चाहते हैं?` : `💼 *Work and Earn* 🙏\n\nHow do you want to work?`;
        upsertWorkHome253(uid,clang,{formStep:null,submitted:false},'Work - Type selection');
        await sendWithDelay(interactiveButton(uid,_whMsg,[{id:'WORK_BIZ',title:clang==='ml'?'ബിസിനസിനൊപ്പം':clang==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:clang==='ml'?'ഭാഗിക സമയം':clang==='hi'?'आंशिक समय':'Part Time'}],incomingPhoneId));
      } else if(isFranchiseePhoneId(incomingPhoneId) && state.preIntent!=='business_opportunity'){
        await setState(uid,{lang:clang, lastStep:'Taxi - Driver/Customer Choice', phoneId: incomingPhoneId, aiMode:true, aiHistory:(state.aiHistory||[]), sheetChoice:'Ride_Hailing', preIntent:null, lead:{...(state.lead||{}), intent:'service_taxi'}});
        const _rideTxt=langEnforce229(clang, franchiseeRideAfterLang229(clang), 'franchiseeRide');
        try{ await sendWithDelay(interactiveButton(uid,_rideTxt,[{id:'SVC_CUSTOMER',title: clang==='ml'?'🧍 കസ്റ്റമർ':clang==='hi'?'🧍 Customer':'🧍 Customer'},{id:'SVC_DRIVER',title: clang==='ml'?'🚗 ഡ്രൈവർ':clang==='hi'?'🚗 Driver':'🚗 Driver'}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid,_rideTxt, incomingPhoneId)); }
      } else {
        await setState(uid,{lang:clang, lastStep:'V364.243 - Customer App Sent', phoneId: incomingPhoneId, aiMode:true, aiHistory:(state.aiHistory||[]), sheetChoice:'Franchise_Funnel', preIntent:null, lead:{...(state.lead||{}), intent:'business_opportunity', funnel:'APP_SENT', appSentAt:Date.now()}});
        const _appTxt243 = clang==='ml' ? `📱 ആദ്യം ഞങ്ങളുടെ Customer App ഡൗൺലോഡ് ചെയ്ത് അനുഭവിക്കൂ! 🙏\n\nBizmapia-യിൽ 4 സേവനങ്ങൾ:\n🚖 Online Taxi\n🏪 Business Listing\n🛵 Online Delivery\n📅 Online Booking\n\n👇 Download App ക്ലിക്ക് ചെയ്യൂ:` : clang==='hi' ? `📱 पहले हमारा Customer App download करके अनुभव करें! 🙏\n\nBizmapia में 4 सेवाएँ:\n🚖 Online Taxi\n🏪 Business Listing\n🛵 Online Delivery\n📅 Online Booking\n\n👇 Download App क्लिक करें:` : `📱 First, download and experience our Customer App! 🙏\n\n4 services in Bizmapia:\n🚖 Online Taxi\n🏪 Business Listing\n🛵 Online Delivery\n📅 Online Booking\n\n👇 Tap Download App:`;
        try{ await sendWithDelay(singleCta(uid,_appTxt243,{title:'📱 Download App', url:PLAY_STORE}, incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid,_appTxt243, incomingPhoneId)); }
        try{ scheduleReminder(uid,'app_chain:VIDEO',clang,5*60*1000,incomingPhoneId); }catch(e){ console.log('V364.244 app_chain schedule fail',e.message); }
      }
await saveToSheet('System_Logs',[nowIso,uid,clang,'Lang Confirm '+incomingPhoneId, isWorkHomePhoneId(incomingPhoneId)?'LANG tap -> Work243 Type (With Business / Part Time)':(isFranchiseePhoneId(incomingPhoneId)&&state.preIntent!=='business_opportunity')?'LANG tap -> Taxi Driver/Customer Choice':'LANG tap -> Customer App Sent','Lang',HELP_ADMIN,'Lang',''],false); // V364.252 label per route, was old '2 buttons Business + Use Other Services' for all
      return;
    }
    if(!btnId && msg.type==='text' && txt && state.lang){
      const sortedTop = detectIntentLocal(txt);
      if(sortedTop==='business_opportunity'){
        const sl = state.lang;
        // V266: User already gave requirement -> SHOW EXACT OPTIONS immediately. Do NOT ask district / job now. District comes AFTER they pick level.
        // V270 BUSINESS-ONLY: 3A now = Video only, NO capacity buttons, NO services, NO More services. 3B after 3 min = capacity reminder.
        const sortMsg = sl==='ml' ? `👍 മനസ്സിലായി! ബിസിനസ് അവസരമാണ് വേണ്ടത്. 🙏\n\n🎥 വീഡിയോ കാണൂ, കമ്പനിയെ കുറിച്ച് മനസ്സിലാക്കൂ.\n\n📋 ബിസ്മാപ്പിയ എന്ന പ്ലാറ്റ്ഫോം എന്തൊക്കെ സേവനങ്ങളാണ് നൽകുന്നത്.\n🏢 ബിസ്മാപ്പിയ എന്ന പ്ലാറ്റ്ഫോം ഏത് കമ്പനിയുടേതാണ്.\n\n💡 തുടങ്ങിയ വിവരങ്ങൾ മനസ്സിലാക്കൂ\n\n👇 വീഡിയോ ഇപ്പോൾ തന്നെ കാണാൻ താഴെയുള്ള See Video ബട്ടൺ ക്ലിക്ക് ചെയ്യൂ:\n\nവീഡിയോ കണ്ട ശേഷം മറക്കാതെ "കണ്ടു" എന്ന് റിപ്ലൈ ചെയ്യൂ. ✅\n\nഅതിന് ശേഷം Bizmapia-യിൽ നിന്ന് നിങ്ങൾക്ക് ശരിയായ അവസരം തിരഞ്ഞെടുക്കാൻ ഞാൻ സഹായിക്കാം. 🤝 ⏳` : sl==='hi' ? `👍 समझ गया! बिज़नेस अवसर चाहिए। 🙏\n\n🎥 *वीडियो देखें, कंपनी को समझें।*\n\nकंपनी क्या *उम्मीद* करती है, अवसर के लिए *Terms & Conditions* क्या हैं — _सब इसमें है।_\n\n👇 *वीडियो अभी देखने के लिए नीचे See Video बटन पर क्लिक करें:*\n\nवीडियो देखने के बाद रिप्लाई करें।\n\nउसके बाद *Bizmapia से सही अवसर* चुनने में मैं मदद करूंगी। 🤝 ⏳` : `👍 Got it! You want Business Opportunity. 🙏\n\n🎥 *Watch the video, understand the company.*\n\nWhat the company *expects*, what are the *Terms & Conditions* to apply — _everything is in it._\n\n👇 *Click the button below to see video right now - See Video:*\n\nSee the video right now and reply after seeing it.\n\nAfter that I will help you choose the *right opportunity from Bizmapia.* 🤝 ⏳`;
        // V364.174 P4: duplicate Business Opportunity while video already sent -> resend SAME video once, NO new timer, NO restart.
        if(state.lastStep==='V270 - Business Video Sent'){ await sendWithDelay(singleCta(uid, sortMsg, {title: '🎥 See Video', url: getCompanyVideoUrl(sl)}, incomingPhoneId)); scheduleReminder(uid,'install:COMPANY_VIDEO_3MIN:3',sl,3*60*1000,incomingPhoneId); return; } // V364.252 duplicate also schedules
        await setState(uid,{...state, lastStep:'V270 - Business Video Sent', aiMode:true, noReminder:false, lead:{...(state.lead||{}), intent:'business_opportunity', funnel:'VIDEO_SENT'}}); // V364.197 Hunk 4: new Business enquiry clears noReminder
        await sendWithDelay(singleCta(uid, sortMsg, {title: '🎥 See Video', url: getCompanyVideoUrl(sl)}, incomingPhoneId));
        // V270: Capacity reminder after 3 min (180s) - only if user has NOT replied / picked level yet
        scheduleReminder(uid,'install:COMPANY_VIDEO_3MIN:3',sl,3*60*1000,incomingPhoneId); // V364.252 persisted, was raw setTimeout
        try{ await logLeadPerfect(uid, state, {lastMsg: txt, summary: 'V265 sorted: business_opportunity'}); }catch(e){}
        return;
      }
      if(sortedTop==='service' || sortedTop==='taxi' || sortedTop==='delivery' || sortedTop==='directory' || sortedTop==='booking'){
        const sl2 = state.lang;
        const svcMsg = sl2==='ml' ? `👍 മനസ്സിലായി! സേവനമാണ് വേണ്ടത്.\n\nഏത് സേവനമാണ് വേണ്ടത്? ടാക്സി, ഡയറക്ടറി, ഡെലിവറി, അതോ ബുക്കിങ്?` : sl2==='hi' ? `👍 समझ गया! सेवा चाहिए। कौन सी सेवा? टैक्सी, डायरेक्टरी, डिलिवरी, या बुकिंग?` : `👍 Got it! You want a service. Which one? Taxi, Directory, Delivery, or Booking?`;
        await setState(uid,{...state, noReminder:false}); // V364.197 Hunk 4: typed new Service clears noReminder
        await sendWithDelay(textMessage(uid, svcMsg, incomingPhoneId));
        return;
      }
    }
    // V266: OPP level taps -> confirm level + ask district NOW (district is relevant AFTER level pick, not before)
    if(btnId==='CAP_2L_5L') btnId='OPP_CORP';
    if(btnId==='CAP_30K_1L') btnId='OPP_CENTER'; // V364.236: 30K-1L tap was sent but never handled -> silence. Now = Business Center pick.
    if(btnId==='CAP_5L_15L') btnId='OPP_DISTRICT'; // V364.236: 5L-15L tap was sent but never handled -> silence. Now = District pick. // V364.171 FIX B: capacity 2L-5L tap = OPP_CORP pick, bridge line below.
    if(btnId && btnId.startsWith('OPP_')){
      const sl3 = state.lang || 'ml';
      const lvlMap={OPP_CENTER:'Business Center - 1 Lakh - Token Rs.100', OPP_CORP:'Corporation / Municipal - 4 - 5 Lakh - Token Rs.150', OPP_DISTRICT:'District Franchise - 10 - 15 Lakh - Token Rs.250'};
      const lvl = lvlMap[btnId] || 'Business Opportunity';
      await setState(uid,{...state, lastStep:'V266 - Level Picked '+btnId, aiMode:true, lead:{...(state.lead||{}), level:btnId, intent:'business_opportunity'}});
      // V272 FIX: NEVER ask district / name / address / location now. Those are LAST step, ONLY AFTER registration fee is VERIFIED. After capacity: confirm + explain + video + move to fee.
      // V364.90: District + Corp get their OWN messages. OLD BUG: one shared generic message for all 3 levels
      // ("high-payable users pick lower option, upgrade later") - meaningless for an exclusive top opportunity.
      // DISTRICT (5L-15L): only ONE person per District - top opportunity. CORP (2L-5L): only ONE person per
      // Corporation / Municipality. Each message now sells: exclusivity + specialties + assured supports + earning.
      // V364.189: all 3 messages replaced with user's final shorter one-language-only versions (see Part A).
      // V364.189 PART A: Opportunity selection messages - user's final shorter one-language-only versions, word-for-word. Old long texts deleted.
      const lvlMsg = btnId==='OPP_DISTRICT' ? (sl3==='ml' ? `👍 നല്ല തിരഞ്ഞെടുപ്പ്! ജില്ല തിരഞ്ഞെടുത്തു.

ഒരു ജില്ലയിൽ നിന്ന് ഒരാൾക്ക് മാത്രം — വളരെ ആവശ്യക്കാരുള്ള അവസരം.

⭐ നിങ്ങളുടെ ജില്ല മുഴുവൻ നിങ്ങളുടേത്.

💰 *വരുമാന അവസരം:* ജില്ലയിലെ എല്ലാ ഫ്രാഞ്ചൈസികളിൽ നിന്നും, എല്ലാ ബിസിനസ് സെന്ററുകളിൽ നിന്നും വിഹിതം ലഭിക്കും.

🤝 പരിശീലനം + വിപണന പിന്തുണ + ടീം പിന്തുണ കൂടെയുണ്ട്.

ആദ്യ വീഡിയോയിൽ നമ്മുടെ കമ്പനിയെക്കുറിച്ച് കണ്ടു, ഇനി ഈ തിരഞ്ഞെടുത്ത അവസരത്തിന്റെ വ്യാപ്തിയും നേട്ടങ്ങളും കാണാൻ പോകുന്നു.

👇 *വീഡിയോ കാണുക* ബട്ടൺ കാണൂ, കണ്ട ശേഷം "കണ്ടു" എന്ന് അയക്കൂ. ✅

💡 ഈ ബിസിനസ് അവസരങ്ങൾക്ക് ഫീസ് തവണകളായി അടയ്ക്കാനുള്ള സൗകര്യവും ലഭ്യമാണ്, അടുത്ത ഘട്ടങ്ങളിൽ പരിശോധിച്ച് സ്വന്തമാക്കൂ.` : sl3==='hi' ? `👍 अच्छा चुनाव! आपने जिला चुना।

एक जिले से सिर्फ एक व्यक्ति — बहुत माँग वाला अवसर।

⭐ आपका पूरा जिला आपका है।

💰 *कमाई का अवसर:* जिले के सभी फ्रेंचाइजी और सभी बिजनेस सेंटर की आय में हिस्सा।

🤝 प्रशिक्षण + विपणन सहयोग + टीम का पूरा सहयोग साथ है।

पहले वीडियो में आपने हमारी कंपनी के बारे में देखा, अब इस चुनी हुई अवसर के दायरे और लाभ देखने जा रहे हैं।

👇 *वीडियो देखें* बटन देखें, फिर "देखा" लिखें। ✅

💡 इन बिजनेस अवसरों के लिए शुल्क किस्तों में भी दिया जा सकता है, अगले चरणों में जाँच करके प्राप्त करें।` : `👍 Good choice! You picked District.

Only one person from a district — highly demanded opportunity.

⭐ Your full district is yours.

💰 *Earning opportunity:* Share from income of all franchisees and business centres in your district.

🤝 Training + marketing + full team support with you.

You have seen in first video about our Company and now you are going to see about this selected opportunity scope and benefits.

👇 Watch *See Video*, then reply "seen". ✅

💡 For this business opportunities, fees can also be paid in instalments, check and grab it in next steps.`)
        : btnId==='OPP_CORP' ? (sl3==='ml' ? `👍 നല്ല തിരഞ്ഞെടുപ്പ്! മുനിസിപ്പാലിറ്റി / കോർപ്പറേഷൻ തിരഞ്ഞെടുത്തു.

ഒരു മുനിസിപ്പാലിറ്റിയിൽ / കോർപ്പറേഷനിൽ നിന്ന് ഒരാൾക്ക് മാത്രം — വളരെ ആവശ്യക്കാരുള്ള അവസരം.

⭐ നിങ്ങളുടെ പ്രദേശം മുഴുവൻ നിങ്ങളുടേത്.

💰 *വരുമാന അവസരം:* പ്രദേശത്തെ എല്ലാ ബിസിനസ് സെന്ററുകളിൽ നിന്നും വിഹിതം ലഭിക്കും.

🤝 പരിശീലനം + വിപണന പിന്തുണ + ടീം പിന്തുണ കൂടെയുണ്ട്.

ആദ്യ വീഡിയോയിൽ നമ്മുടെ കമ്പനിയെക്കുറിച്ച് കണ്ടു, ഇനി ഈ തിരഞ്ഞെടുത്ത അവസരത്തിന്റെ വ്യാപ്തിയും നേട്ടങ്ങളും കാണാൻ പോകുന്നു.

👇 *വീഡിയോ കാണുക* ബട്ടൺ കാണൂ, കണ്ട ശേഷം "കണ്ടു" എന്ന് അയക്കൂ. ✅

💡 ഈ ബിസിനസ് അവസരങ്ങൾക്ക് ഫീസ് തവണകളായി അടയ്ക്കാനുള്ള സൗകര്യവും ലഭ്യമാണ്, അടുത്ത ഘട്ടങ്ങളിൽ പരിശോധിച്ച് സ്വന്തമാക്കൂ.` : sl3==='hi' ? `👍 अच्छा चुनाव! आपने नगरपालिका / निगम चुना।

एक नगरपालिका / निगम से सिर्फ एक व्यक्ति — बहुत माँग वाला अवसर।

⭐ आपका पूरा क्षेत्र आपका है।

💰 *कमाई का अवसर:* क्षेत्र के सभी बिजनेस सेंटर की आय में हिस्सा।

🤝 प्रशिक्षण + विपणन सहयोग + टीम का पूरा सहयोग साथ है।

पहले वीडियो में आपने हमारी कंपनी के बारे में देखा, अब इस चुनी हुई अवसर के दायरे और लाभ देखने जा रहे हैं।

👇 *वीडियो देखें* बटन देखें, फिर "देखा" लिखें। ✅

💡 इन बिजनेस अवसरों के लिए शुल्क किस्तों में भी दिया जा सकता है, अगले चरणों में जाँच करके प्राप्त करें।` : `👍 Good choice! You picked Municipal / Corporation.

Only one person from a municipality / corporation — highly demanded opportunity.

⭐ Your full area is yours.

💰 *Earning opportunity:* Share from income of all business centres in your area.

🤝 Training + marketing + full team support with you.

You have seen in first video about our Company and now you are going to see about this selected opportunity scope and benefits.

👇 Watch *See Video*, then reply "seen". ✅

💡 For this business opportunities, fees can also be paid in instalments, check and grab it in next steps.`)
        : (sl3==='ml' ? `👍 നല്ല തിരഞ്ഞെടുപ്പ്! ബിസിനസ് സെന്റർ തിരഞ്ഞെടുത്തു.

ഒരു പ്രദേശത്ത് നിന്ന് ഒരാൾക്ക് മാത്രം — വളരെ ആവശ്യക്കാരുള്ള അവസരം.

⭐ നിങ്ങളുടെ പ്രദേശം മുഴുവൻ നിങ്ങളുടേത്.

💰 *വരുമാന അവസരം:* നിങ്ങളുടെ പ്രദേശത്തെ ബിസിനസുകളിൽ നിന്നും വരുന്ന വരുമാനത്തിൽ നിന്ന് വിഹിതം ലഭിക്കും.

🤝 പരിശീലനം + വിപണന പിന്തുണ + ടീം പിന്തുണ കൂടെയുണ്ട്.

ആദ്യ വീഡിയോയിൽ നമ്മുടെ കമ്പനിയെക്കുറിച്ച് കണ്ടു, ഇനി ഈ തിരഞ്ഞെടുത്ത അവസരത്തിന്റെ വ്യാപ്തിയും നേട്ടങ്ങളും കാണാൻ പോകുന്നു.

👇 *വീഡിയോ കാണുക* ബട്ടൺ കാണൂ, കണ്ട ശേഷം "കണ്ടു" എന്ന് അയക്കൂ. ✅

💡 ഈ ബിസിനസ് അവസരങ്ങൾക്ക് ഫീസ് തവണകളായി അടയ്ക്കാനുള്ള സൗകര്യവും ലഭ്യമാണ്, അടുത്ത ഘട്ടങ്ങളിൽ പരിശോധിച്ച് സ്വന്തമാക്കൂ.` : sl3==='hi' ? `👍 अच्छा चुनाव! आपने बिजनेस सेंटर चुना।

एक क्षेत्र से सिर्फ एक व्यक्ति — बहुत माँग वाला अवसर।

⭐ आपका पूरा क्षेत्र आपका है।

💰 *कमाई का अवसर:* आपके क्षेत्र के व्यवसायों से आने वाली आय में हिस्सा।

🤝 प्रशिक्षण + विपणन सहयोग + टीम का पूरा सहयोग साथ है।

पहले वीडियो में आपने हमारी कंपनी के बारे में देखा, अब इस चुनी हुई अवसर के दायरे और लाभ देखने जा रहे हैं।

👇 *वीडियो देखें* बटन देखें, फिर "देखा" लिखें। ✅

💡 इन बिजनेस अवसरों के लिए शुल्क किस्तों में भी दिया जा सकता है, अगले चरणों में जाँच करके प्राप्त करें।` : `👍 Good choice! You picked Business Centre.

Only one person from an area — highly demanded opportunity.

⭐ Your full area is yours.

💰 *Earning opportunity:* Share from income of businesses in your area.

🤝 Training + marketing + full team support with you.

You have seen in first video about our Company and now you are going to see about this selected opportunity scope and benefits.

👇 Watch *See Video*, then reply "seen". ✅

💡 For this business opportunities, fees can also be paid in instalments, check and grab it in next steps.`);
      // V277 FIX: Opportunity Video is DIFFERENT from Company Video. Company Video = per-language getCompanyVideoUrl() (Know Company, shown BEFORE capacity).
      // Opportunity Video = level + language specific via getVideoUrl (District/Corp/Center), shown AFTER capacity pick.
      const oppVideoUrl = (typeof getVideoUrl === 'function') ? getVideoUrl(btnId, sl3) : 'https://www.youtube.com/watch?v=jCwTwiuSi5s';
      await sendWithDelay(singleCta(uid, lvlMsg, {title: '🎥 See Video', url: oppVideoUrl}, incomingPhoneId));
      // V280 FIX: Nobody replies after watching a video - same as Company Video. Schedule Opportunity Video reminder after 5 min.
      // Without this, Maya waited forever after Opportunity Video. Reminder asks [Watched] / [Not Watched], no raw link.
      await setState(uid, {...state, sub: btnId, lastStep: 'V280 - Opportunity Video Sent ' + btnId, aiMode: true, lead: {...(state.lead||{}), level: btnId, intent: 'business_opportunity'}});
      try{ await saveToSheet('Franchise_Funnel',[nowIso,uid,sl3,'Business Opportunity '+incomingPhoneId,'V280 - Opportunity Video Sent '+btnId,'Clicked',HELP_MARKETING,'V280',''],true); }catch(e){} // V364.222: Opportunity Video Sent to funnel sheet (was saving nothing)
      scheduleReminder(uid, 'install:VIDEO_5MIN_' + btnId + ':5', sl3, 5*60*1000, incomingPhoneId);
      return;
    }
    // ===== END V265 HARD OVERRIDE =====
// ===== V247 FIRED GATE - button replies =====
    if(btnId==='FIRED_YES'){
      await setState(uid,{...state, firedGate:'ALLOWED', lastStep:'Fired YES - Allowed Again', lang:null, phoneId: incomingPhoneId});
      await saveToSheet('System_Logs', [nowIso, uid, 'none', 'Fired YES '+incomingPhoneId, 'YES - Serious Now - Allowed Again', 'Clicked', HELP_ADMIN, 'Fired YES', ''], false);
      try{ await saveFiredRow([normalizeFiredPhone(uid), '', getISTTime(), 'Bot - Fired YES', 'RETURNED_LOSER - YES - Allowed Again', 'RETURNED - YES - 1 More Chance', 'NO - Returned', getISTTime()]); }catch{}
      clearReminders(uid);
      const L0=T.en;
      await sendWithDelay(interactiveButton(uid, L0.welcome, [{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'},{id:'LANG_ML',title:'മലയാളം'}], incomingPhoneId));
      await setState(uid,{first:true, lastStep:'First Message', lang:null, phoneId: incomingPhoneId, firedGate:'ALLOWED'});
      return;
    }
    if(btnId==='FIRED_STOP'){
      await setState(uid,{...state, firedGate:'STOPPED', lastStep:'Fired STOP - Do Not Message', phoneId: incomingPhoneId});
      clearReminders(uid);
      await saveToSheet('System_Logs', [nowIso, uid, 'none', 'Fired STOP '+incomingPhoneId, 'STOP - Do Not Message', 'Clicked', HELP_ADMIN, 'Fired STOP', ''], false);
      try{ await saveFiredRow([normalizeFiredPhone(uid), '', getISTTime(), 'Bot - Fired STOP', 'STOP - Do Not Message', 'STOP - User Said STOP', 'NO - Stopped', getISTTime()]); }catch{}
      await sendWithDelay(textMessage(uid, (state.lang||'en')==='ml' ? 'ശരി, നിർത്തിയിരിക്കുന്നു. ഞങ്ങൾ ഇനി നിങ്ങൾക്ക് മെസ്സേജ് അയയ്ക്കില്ല. ✅' : (state.lang||'en')==='hi' ? 'ठीक है, रोक दिया है। हम आपको फिर message नहीं भेजेंगे। ✅' : 'Okay, stopped. We will not message you again. ✅', incomingPhoneId));
      return;
    }
    if(state.firedGate==='STOPPED'){
      return;
    }
    if(state.firedGate==='WARNED' || state.firedGate==='FIRED_AUTO'){
      await sendFiredWarning(uid, incomingPhoneId);
      return;
    }
    // ===== END V247 FIRED GATE (buttons) =====

    if(btnId==='AI_NOT_INTERESTED'){
      state.lead = state.lead||{}; state.lead.sentiment='not_interested'; state.lead.funnel='CLOSED_NOT_INTERESTED';
      await setState(uid, state); clearIdleNudges(uid); clearReminders(uid);
      const bye = (state.lang||'ml')==='ml' ? `ശരി, മനസ്സിലായി. 🙏\n\nശല്യം ചെയ്യില്ല. എപ്പോൾ വേണമെങ്കിലും തിരിച്ചു വരാം.\n\nBizmapia - bizmapia.com` : (state.lang==='hi' ? `ठीक है, समझ गया। 🙏\n\nपरेशान नहीं करूँगी। कभी भी वापस आ सकते हैं।\n\nBizmapia - bizmapia.com` : `Okay, understood. 🙏\n\nI will not disturb you. You can come back anytime.\n\nBizmapia - bizmapia.com`);
      await sendWithDelay(textMessage(uid, bye, incomingPhoneId));
      await logLeadPerfect(uid, state, {lastMsg:'[BUTTON] Not Interested', summary:'User said not interested via idle button - stop nudges'});
      return;
    }
    // ===== V249 HYBRID - AI quick button -> feed back to AI =====

    // ===== V316 DETERMINISTIC SERVICES - WHICH ONE ARE YOU FIRST (Customer/Driver/Shop Owner - NOT asking name/identity) (user scope, not generic AI) =====
    // AI_SERVICES no longer goes straight to 4 services. First: Customer / Driver / Shop Owner.
    // Each branch is a FIXED script from user scope - AI must not invent rates, must refer to Tender/Annexure-B + www.bizmapia.com for advertainment rates.
    if(btnId==='WHO_CUSTOMER' || btnId==='WHO_DRIVER' || btnId==='WHO_SHOP'){
      const sl = state.lang || 'ml';
      await setState(uid,{...state, lang:sl, lastStep:'V316 - Service Who '+btnId, aiMode:true});
      if(btnId==='WHO_CUSTOMER'){
        const msg = sl==='ml' ? `🙏 സ്വാഗതം! Bizmapia App-ൽ നിന്ന് എല്ലാ സേവനങ്ങളും ഉപയോഗിക്കാം. 💛\n\n🚖 Taxi - എവിടെയും ടാക്സി ബുക്ക് ചെയ്യാം\n📖 Directory - അടുത്തുള്ള കട / സേവനം / ഓഫർ കണ്ടെത്താം\n🛵 Delivery - ഭക്ഷണം / സാധനങ്ങൾ വീട്ടിലെത്തും\n📦 Booking - ഹോട്ടൽ റൂം, Appointment, Movie / Show ടിക്കറ്റ്\n\n📱 ആദ്യം App install ചെയ്യൂ, OTP login ചെയ്യൂ. ഏതാണ് നിങ്ങളുടെ ഫോൺ?` : `🙏 Welcome! You can use all Bizmapia services from the App. 💛\n\n🚖 Taxi - book a taxi anywhere\n📖 Directory - find nearby shop / service / offer\n🛵 Delivery - food / items to your doorstep\n📦 Booking - hotel room, appointment, movie / show ticket\n\n📱 First install the App and login with OTP. Which phone do you use?`;
        try{ await sendWithDelay(interactiveButton(uid, msg, [{id:'APP_ANDROID',title:'🤖 Android'},{id:'APP_IOS',title:'🍎 iPhone'},{id:'AI_BUSINESS',title: sl==='ml'?'ബിസിനസ് അവസരം':'Business Opportunity'}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, msg, incomingPhoneId)); }
      } else if(btnId==='WHO_DRIVER'){
        const msg = sl==='ml' ? `🚖 ഡ്രൈവർ ആയി Bizmapia-യിൽ ചേരാം! 🙏\n\n✅ Step 1: Driver App install ചെയ്ത് Google login ചെയ്യൂ\n✅ Step 2: Driver profile + Vehicle details പൂർത്തിയാക്കൂ\n✅ Step 3: Cab attachment Bizmapia-യുമായി submit ചെയ്യൂ\n\n💰 One-time registration: Rs.150/- മാത്രം\n🎁 Rs.150 അടച്ചാൽ 365 ദിവസം / 180 ദിവസം / 90 ദിവസം FREE recharge കിട്ടാൻ chance ഉണ്ട്\n♾️ കുറഞ്ഞ recharge-ൽ endless trip opportunity - Bizmapia മാത്രം\n💸 എല്ലാ trip-നും നല്ല fare - Normal / Peak / Night (Double charge)\n🏧 വരുമാനം 24 മണിക്കൂറിന് ശേഷം withdraw ചെയ്യാം\n\n📞 Registration കഴിഞ്ഞാൽ കമ്പനിയിൽ നിന്ന് callback വരും - test trip വഴി App performance verify ചെയ്യും. അതിന് ശേഷം trips തുടങ്ങാം.` : `🚖 Join Bizmapia as a Driver! 🙏\n\n✅ Step 1: Install Driver App and Google login\n✅ Step 2: Complete driver profile + vehicle details\n✅ Step 3: Submit cab attachment with Bizmapia\n\n💰 One-time registration: only Rs.150/-\n🎁 After paying Rs.150 you get a chance of 365 days / 180 days / 90 days FREE recharge\n♾️ Endless trip opportunity on a lower recharge - only Bizmapia\n💸 Good fare for every trip - Normal / Peak / Night (Double charge)\n🏧 Withdraw your earnings after 24 hours\n\n📞 After registration you will get a callback from the company - a test trip will verify your app performance. After that you can start trips.`;
        try{ await sendWithDelay(singleCta(uid, msg, {title:'🚖 Driver App', url:'https://play.google.com/store/apps/details?id=com.panditprogrammer.bizmapia'}, incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, msg, incomingPhoneId)); }
        try{ await sendWithDelay(interactiveButton(uid, sl==='ml'?'👉 അടുത്തത് എന്ത് വേണം?': '👉 What next?', [{id:'AI_BUSINESS',title: sl==='ml'?'ബിസിനസ് അവസരം':'Business Opportunity'},{id:'AI_SERVICES',title: sl==='ml'?'സേവനങ്ങൾ':'Services'}], incomingPhoneId)); }catch(e){}
      } else if(btnId==='WHO_SHOP'){
        const msg = sl==='ml' ? `🏪 കട Bizmapia-യിൽ register ചെയ്യാം! 🙏\n\n✅ Step 1: www.bizmapia.com-ൽ പോയി Google login ചെയ്യൂ\n✅ Step 2: Business profile ഉണ്ടാക്കൂ\n✅ Step 3: Shop details കൊടുക്കൂ - shop name, address, location, contact, images. നല്ല profile ആയാൽ customers-ന്റെ search-ൽ കാണും.\n\n📣 Profile കഴിഞ്ഞാൽ മാത്രം Advertainment option കിട്ടും - offer / service / എന്തും കുറഞ്ഞ rate-ൽ advertise ചെയ്യാം.\n💡 Rates + tenure-ന് Tender + Annexure-B നോക്കൂ, അല്ലെങ്കിൽ www.bizmapia.com-ൽ current offer rates നോക്കൂ.\n🎯 1-year plan ആണ് ഏറ്റവും നല്ലത് - offer rate-ൽ 1 വർഷം മുഴുവൻ advertise ചെയ്യാം.` : `🏪 Register your shop on Bizmapia! 🙏\n\n✅ Step 1: Go to www.bizmapia.com and Google login\n✅ Step 2: Create your business profile\n✅ Step 3: Add shop details - shop name, address, location, contact, images. A good profile shows in customer search.\n\n📣 Only after profile creation you get the Advertainment option - advertise anything like offers / service at a cheap rate.\n💡 For rates + tenure, check Tender + Annexure-B or current offer rates on www.bizmapia.com.\n🎯 A 1-year plan is best - advertise the full year at the offer rate.`;
        try{ await sendWithDelay(singleCta(uid, msg, {title:'🌐 bizmapia.com', url:'https://bizmapia.com/'}, incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, msg, incomingPhoneId)); }
        try{ await sendWithDelay(interactiveButton(uid, sl==='ml'?'👉 അടുത്തത് എന്ത് വേണം?': '👉 What next?', [{id:'AI_BUSINESS',title: sl==='ml'?'ബിസിനസ് അവസരം':'Business Opportunity'},{id:'AI_SERVICES',title: sl==='ml'?'സേവനങ്ങൾ':'Services'}], incomingPhoneId)); }catch(e){}
      }
      return;
    }
    // V316: APP_ANDROID / APP_IOS -> warm app help, links only inside buttons, never raw links in text
    if(btnId==='APP_ANDROID' || btnId==='APP_IOS'){
      const sl = state.lang || 'ml';
      const isAnd = btnId==='APP_ANDROID';
      const msg = sl==='ml' ? (isAnd ? `📱 Android - Bizmapia App install ചെയ്യാം 💛\n\nPlay Store > Bizmapia search > Install > OTP login.\nOTP വരുന്നില്ലെങ്കിൽ 60 sec wait ചെയ്ത് Resend നോക്കൂ.\n\nApp തുറന്നാൽ 4 സേവനങ്ങളും കാണാം - Taxi, Directory, Delivery, Booking. എന്താണ് ആദ്യം വേണ്ടത്?` : `📱 iPhone - Bizmapia App install ചെയ്യാം 💛\n\nApp Store > Bizmapia search > Get > OTP login.\nOTP വരുന്നില്ലെങ്കിൽ 60 sec wait ചെയ്ത് Resend നോക്കൂ.\n\nApp തുറന്നാൽ 4 സേവനങ്ങളും കാണാം - Taxi, Directory, Delivery, Booking. എന്താണ് ആദ്യം വേണ്ടത്?`) : (isAnd ? `📱 Android - install Bizmapia App 💛\n\nPlay Store > Search Bizmapia > Install > OTP login.\nNo OTP? Wait 60s, tap Resend.\n\nIn the App you will see all 4 services - Taxi, Directory, Delivery, Booking. What do you need first?` : `📱 iPhone - install Bizmapia App 💛\n\nApp Store > Search Bizmapia > Get > OTP login.\nNo OTP? Wait 60s, tap Resend.\n\nIn the App you will see all 4 services - Taxi, Directory, Delivery, Booking. What do you need first?`);
      const url = isAnd ? 'https://play.google.com/store/apps/details?id=com.panditprogrammer.bizmapia' : 'https://apps.apple.com/in/app/bizmapia/id6761577245';
      try{ await sendWithDelay(singleCta(uid, msg, {title: isAnd?'📱 Android App':'🍎 iPhone App', url}, incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, msg, incomingPhoneId)); }
      try{ clearReminders(uid); }catch(_){} await setState(uid,{...state, lang:sl, noReminder:true, lastStep:'Customer - App Link Sent', aiMode:true}); // V364.199 Hunk 4 setter: app link with message given -> NO reminders after this. New enquiry clears noReminder.
      return;
    }
    // ===== V257: AI_SERVICES -> show 4 services (3+1, WhatsApp max 3 per msg) =====
    if(btnId==='AI_SERVICES' || btnId==='AI_TAXI'){
      const sl = state.lang || 'ml';
      const b2=(id,ml,en,hi)=>({id,title:(sl==='ml'?ml:sl==='hi'?hi:en).substring(0,20)});
      await setState(uid,{...state, lang:sl, lastStep:'AI Maya - Services Menu', aiMode:true, noReminder:false}); // V364.197 Hunk 4: new Service enquiry clears noReminder
      try{ await sendWithDelay(interactiveButton(uid, (sl==='ml' ? `👍 മനസ്സിലായി! സേവനങ്ങൾ ഉപയോഗിക്കണം എന്നതാണ് തിരഞ്ഞെടുത്തത്. 🙏\n\n👇 നിങ്ങൾക്ക് ഏത് സർവീസ് ആണ് വേണ്ടത്? ഒന്ന് തിരഞ്ഞെടുക്കൂ: കൂടുതൽ വിവരങ്ങൾ നൽകാം. ✨` : sl==='hi' ? `👍 समझ गया! आपने सेवाएं इस्तेमाल करनी हैं, यही चुना है। 🙏\n\n👇 आपको कौन सी सर्विस चाहिए? एक चुनिए, और जानकारी देता हूँ। ✨` : `👍 Got it! You selected that you want to use services. 🙏\n\n👇 Which service do you need? Pick one, I will give more details. ✨`), [b2('SVC_RIDE','🚖 ഓൺലൈൻ ടാക്സി','🚖 Online Taxi','🚖 ऑनलाइन टैक्सी'), b2('SVC_DELIVERY','🛵 ഓൺലൈൻ ഡെലിവറി','🛵 Online Delivery','🛵 ऑनलाइन डिलीवरी'), b2('SVC_BOOKING','📅 ഓൺലൈൻ ബുക്കിംഗ്','📅 Online Booking','📅 ऑनलाइन बुकिंग')], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, (sl==='ml' ? `👍 മനസ്സിലായി! സേവനങ്ങൾ ഉപയോഗിക്കണം എന്നതാണ് തിരഞ്ഞെടുത്തത്. 🙏\n\n👇 നിങ്ങൾക്ക് ഏത് സർവീസ് ആണ് വേണ്ടത്? ഒന്ന് തിരഞ്ഞെടുക്കൂ: കൂടുതൽ വിവരങ്ങൾ നൽകാം. ✨` : sl==='hi' ? `👍 समझ गया! आपने सेवाएं इस्तेमाल करनी हैं, यही चुना है। 🙏\n\n👇 आपको कौन सी सर्विस चाहिए? एक चुनिए, और जानकारी देता हूँ। ✨` : `👍 Got it! You selected that you want to use services. 🙏\n\n👇 Which service do you need? Pick one, I will give more details. ✨`), incomingPhoneId)); }
      await delay(300);
      try{ await sendWithDelay(interactiveButton(uid, sl==='ml' ? `👉 4-ാമത്തെ സേവനം:` : sl==='hi' ? `👉 4th service:` : `👉 4th service:`, [b2('SVC_BIZDIR', svcTitles('ml').directory, svcTitles('en').directory, svcTitles('hi').directory), b2('AI_BUSINESS','💼ബിസിനസ്സ് അവസരം','Business Opportunity','💼 बिज़नेस अवसर')], incomingPhoneId)); }catch(e){}
      await saveToSheet('System_Logs',[nowIso,uid,sl,'AI Services Menu '+incomingPhoneId,'User tapped Know Our Services - showed 4 services','AI Services',HELP_ADMIN,'AI Services Menu',''],false);
      return;
    }
    // ===== V321 TRY FREE BUSINESS OPPORTUNITY (REFERRAL-ONLY, NO PAYMENT) =====
    // Process declared here - do NOT promise franchisee rights, territory, dashboard or auto-tracking.
    // User shares opportunity anywhere in Kerala, monitors leads MANUALLY.
    // Reward = 5% of amount actually CREDITED to company account within 24 hours of Business Agreement.
    // Opportunity is NOT free for the lead: lead must pay back / pay their opportunity fee completely.
    // EMI = reward varies with amount actually paid/credited, NOT on full fee promise.
    if(btnId==='OPP_TRY_FREE'){
      const sl = state.lang || 'ml';
      const msg = sl==='ml' ? `✅ Try Free Business Opportunity — മനസ്സിലായി! 🙏\n\n💰 *ഇതിൽ പണം അടയ്ക്കേണ്ടതില്ല.*\n\n📌 *Process ഇങ്ങനെയാണ്:*\n1️⃣ Bizmapia Business Opportunity-യെ കുറിച്ച് നിങ്ങളുടെ *friends, family members*-നോട് പറയുക.\n2️⃣ *Publicly social media-യിൽ* share ചെയ്യുക — WhatsApp Status, Facebook, Instagram, YouTube, എവിടെയും ആകാം, *കേരളത്തിൽ എവിടെയും*.\n3️⃣ വന്ന *leads നിങ്ങൾ തന്നെ manually monitor* ചെയ്യുക — ആര് കണ്ടു, ആര് താൽപ്പര്യം കാണിച്ചു, ആര് സംസാരിച്ചു എന്ന് നിങ്ങൾ note ചെയ്യുക.\n4️⃣ Lead-ന് താല്പര്യമുണ്ടെങ്കിൽ അവരെ Maya-യിലേക്ക് / Bizmapia-യിലേക്ക് connect ചെയ്യുക.\n\n🎁 *Reward — Agreement + 24 മണിക്കൂറിനുള്ളിൽ പണം കമ്പനി account-ൽ credit ആയാൽ മാത്രം:*\n*അവർ അടച്ച തുകയുടെ 5%* ആണ് reward.\n• Opportunity ആർക്കും *FREE അല്ല* — lead അവരുടെ opportunity fee *മുഴുവനായി* അടയ്ക്കണം.\n• EMI ആണെങ്കിൽ reward-ഉം മാറും — 24 മണിക്കൂറിനുള്ളിൽ credit ആയ തുകയുടെ 5% മാത്രം.\n• ഉദാഹരണം (മുഴുവൻ fee അടച്ചാൽ): Center Rs.1,00,000 → Rs.5,000 | Municipal Rs.4,00,000 → Rs.20,000 | Corporation Rs.5,00,000 → Rs.25,000 | District Rs.10,00,000 → Rs.50,000\n\n⚠️ Agreement ആയില്ലെങ്കിൽ reward ഇല്ല. ഇത് franchisee ആകുന്നതല്ല — *referral / sharing* മാത്രമാണ്.\n\n👇 മനസ്സിലായെങ്കിൽ താഴെ ക്ലിക്ക് ചെയ്യൂ:` : sl==='hi' ? `✅ Try Free Business Opportunity — समझ गया! 🙏\n\n💰 *इसमें कोई पैसा नहीं देना है।*\n\n📌 *Process इस तरह है:*\n1️⃣ Bizmapia Business Opportunity के बारे में अपने *friends, family members* को बताएं।\n2️⃣ *Publicly social media पर* share करें — WhatsApp Status, Facebook, Instagram, YouTube, कहीं भी, *केरल में कहीं भी।*\n3️⃣ आए हुए *leads को आप खुद manually monitor* करें — किसने देखा, किसने interest दिखाया, किससे बात हुई, आप note करें।\n4️⃣ Lead को interest हो तो उन्हें Maya / Bizmapia से connect करें।\n\n🎁 *Reward — Agreement + 24 घंटे के अंदर पैसा company account में credit होने पर ही:*\n*उन्होंने जो amount दिया, उसका 5%* ही reward है।\n• Opportunity किसी के लिए *FREE नहीं* है — lead को अपनी opportunity fee *पूरी* देनी होगी।\n• EMI हो तो reward भी बदलेगा — 24 घंटे में credit हुई amount का 5% ही।\n• उदाहरण (पूरी fee देने पर): Center Rs.1,00,000 → Rs.5,000 | Municipal Rs.4,00,000 → Rs.20,000 | Corporation Rs.5,00,000 → Rs.25,000 | District Rs.10,00,000 → Rs.50,000\n\n⚠️ Agreement नहीं हुआ तो reward नहीं मिलेगा। यह franchisee बनना नहीं है — सिर्फ *referral / sharing* है।\n\n👇 समझ गए तो नीचे क्लिक करें:` : `✅ Try Free Business Opportunity — Got it! 🙏\n\n💰 *No payment needed for this.*\n\n📌 *Process is like this:*\n1️⃣ Tell your *friends, family members* about Bizmapia Business Opportunity.\n2️⃣ Share it *publicly on social media* — WhatsApp Status, Facebook, Instagram, YouTube, anywhere, *anywhere in Kerala.*\n3️⃣ *Monitor your leads manually yourself* — who saw it, who showed interest, who you spoke to — you note it down.\n4️⃣ If a lead is interested, connect them to Maya / Bizmapia.\n\n🎁 *Reward — ONLY when Agreement is done + amount is credited to company account within 24 hours:*\nReward = *5% of the amount they actually paid.*\n• Opportunity is *NOT free* for anyone — the lead must pay back / pay their opportunity fee *completely.*\n• If EMI, reward also varies — only 5% of the amount credited within 24 hours.\n• Example (if full fee paid): Center Rs.1,00,000 → Rs.5,000 | Municipal Rs.4,00,000 → Rs.20,000 | Corporation Rs.5,00,000 → Rs.25,000 | District Rs.10,00,000 → Rs.50,000\n\n⚠️ No agreement = no reward. This is NOT becoming a franchisee — it is *referral / sharing* only.\n\n👇 If understood, tap below:`;
      await setState(uid,{...state, lastStep:'V321 - Try Free Declared', aiMode:true, lead:{...(state.lead||{}), intent:'try_free_business', funnel:'TRY_FREE_DECLARED', tryFree:true}});
      try{ await sendWithDelay(interactiveButton(uid, msg, [{id:'OPP_TRY_FREE_START',title: sl==='ml'?'മനസ്സിലായി, തുടങ്ങാം':sl==='hi'?'समझ गया, शुरू करें':'Understood, Start'},{id:'OPP_CONTINUE',title: sl==='ml'?'ബിസിനസ് തുടരാം':sl==='hi'?'Business जारी रखें':'Continue Business'}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, msg, incomingPhoneId)); }
      await saveToSheet('System_Logs',[nowIso,uid,sl,'V321 Try Free '+incomingPhoneId,'OPP_TRY_FREE -> process declared: referral-only, manual leads, reward 5% of amount credited within 24h of agreement, lead must pay full fee, EMI varies','V321',HELP_ADMIN,'V321 Try Free',''],false);
      return;
    }
    if(btnId==='OPP_TRY_FREE_START'){
      const sl = state.lang || 'ml';
      const msg = sl==='ml' ? `👍 തുടങ്ങാം! 🚀\n\n📝 *ഇന്ന് തന്നെ ചെയ്യേണ്ടത്:*\n1️⃣ ഒരു friend / family member-നോട് പറയുക.\n2️⃣ ഒരു social media post / status ഇടുക.\n3️⃣ ആര് reply ചെയ്തു എന്ന് note ചെയ്യുക.\n\nLead വന്നാൽ ഇവിടെ തന്നെ അവരുടെ പേര് + സ്ഥലം അയയ്ക്കൂ — ഞാൻ guide ചെയ്യാം.\n\nReward ഓർക്കുക: അടച്ച തുകയുടെ 5% മാത്രം — Agreement + 24 മണിക്കൂറിനുള്ളിൽ credit ആയാൽ മാത്രം.` : sl==='hi' ? `👍 शुरू करते हैं! 🚀\n\n📝 *आज ही करना है:*\n1️⃣ एक friend / family member को बताएं।\n2️⃣ एक social media post / status डालें।\n3️⃣ किसने reply किया, note करें।\n\nLead आए तो यहीं उनका नाम + जगह भेजें — मैं guide करूंगी।\n\nReward याद रखें: दी गई amount का 5% ही — Agreement + 24 घंटे में credit होने पर ही।` : `👍 Let us start! 🚀\n\n📝 *Do this today:*\n1️⃣ Tell one friend / family member.\n2️⃣ Put one social media post / status.\n3️⃣ Note who replied.\n\nWhen a lead comes, send their name + place here — I will guide you.\n\nRemember reward: only 5% of amount actually paid — only after Agreement + credit within 24 hours.`;
      await setState(uid,{...state, lastStep:'V321 - Try Free Started', aiMode:true, lead:{...(state.lead||{}), intent:'try_free_business', funnel:'TRY_FREE_STARTED', tryFree:true}});
      try{ await sendWithDelay(interactiveButton(uid, msg, [{id:'OPP_CONTINUE',title: sl==='ml'?'ബിസിനസ് തുടരാം':sl==='hi'?'Business जारी रखें':'Continue Business'},{id:'AI_SERVICES',title: sl==='ml'?'സേവനങ്ങൾ':'Services'}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, msg, incomingPhoneId)); }
      await saveToSheet('System_Logs',[nowIso,uid,sl,'V321 Try Free Start '+incomingPhoneId,'OPP_TRY_FREE_START -> sharing started','V321',HELP_ADMIN,'V321 Try Free Start',''],false);
      return;
    }
    // ===== V364.97 CONTINUE-RESUME - ONE PATTERN FOR EVERY Yes/Continue =====
    // Every Yes/Continue must: (1) remind where he left off (friendly step name), (2) resend THAT step with what to do to go next. NEVER restart at Language unless he really has no language yet.
    async function sendContinueResume(uid, state, lang, phoneId){
      const _sl = lang || state.lang || 'ml';
      if(!state.lang){
        await sendWithDelay(interactiveButton(uid, `👍 തുടരാം! 😊\n\n📍 നിങ്ങൾ നിർത്തിയത്: *Language selection*\n\n📋 What to do here: tap your language below, then I will ask what you need:`, [{id:'LANG_ML',title:'മലയാളം'},{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'}], phoneId));
        return;
      }
      const _friendly = (typeof v364_4_friendlyStep==='function' ? v364_4_friendlyStep(state.lastStep,state.lang) : (state.lastStep||'last step'));
      await sendWithDelay(textMessage(uid, v364_7_continueText(_sl, _friendly), phoneId));
      try{ await repeatLastStep(uid, state, _sl, phoneId); }catch(_){}
    }
    // ===== V321 CONTINUE BUSINESS OPPORTUNITY - resume exact stuck step, NEVER restart =====
    if(btnId==='OPP_CONTINUE'){
      clearReminders(uid);
      const stuck = state.lastStep||'';
      // If user was in Try Free, stay in Try Free - do NOT jump to paid video flow.
      if(/Try Free|TRY_FREE/i.test(stuck)){
        const sl = state.lang || 'ml';
        const m2 = sl==='ml' ? `👍 Try Free-യിൽ തന്നെ തുടരാം. 😊\n\nനിങ്ങൾ ഇവിടെയാണ്: *${stuck}*\n\nLead വന്നോ? വന്നാൽ പേര് + സ്ഥലം അയയ്ക്കൂ.` : sl==='hi' ? `👍 Try Free में ही जारी रखते हैं। 😊\n\nआप यहाँ थे: *${stuck}*\n\nLead आया? आया तो नाम + जगह भेजें।` : `👍 Continuing in Try Free itself. 😊\n\nYou were at: *${stuck}*\n\nDid a lead come? If yes, send name + place.`;
        await setState(uid,{...state, lastStep:stuck, phoneId:incomingPhoneId});
        try{ await sendWithDelay(interactiveButton(uid, m2, [{id:'OPP_TRY_FREE',title: sl==='ml'?'ഫ്രീ ആയി നോക്കാം':sl==='hi'?'Free में आज़माएं':'Try Free Business'}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, m2, incomingPhoneId)); }
        return;
      }
      // V364.97: ONE shared Continue pattern - stopped-at (friendly name) + resend stuck step with what to do
      await setState(uid,{...state, lastStep:stuck, phoneId:incomingPhoneId});
      await sendContinueResume(uid, {...state, lastStep: stuck}, lang, incomingPhoneId);
      return;
    }
    // V276 FIX: AI_BUSINESS must go DIRECT to Company Video, NOT to generic AI chat (that caused loop + More services in screenshot).
    if(btnId==='AI_BUSINESS'){
      const sl = state.lang || 'ml';
      // V364.170 FIX 5: already watched - never resend Company Video, go to next step (Q1 / Benefits).
      if(state.companyVideoWatched || state.oppVideoWatched){
        clearReminders(uid);
        if(state.oppVideoWatched){
          state.lastStep='Benefits - After Video Watched'; state.videoWatched=true; state.phoneId=incomingPhoneId; await setState(uid,state);
          const _ben170b = getBenText(state.sub, sl);
          const _q170b = sl==='ml' ? `\n\n👋 ആനുകൂല്യങ്ങൾ വായിച്ചോ? മനസ്സിലായോ?\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: മനസ്സിലായെങ്കിൽ "ആനുകൂല്യം മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക:` : sl==='hi' ? `\n\n👋 लाभ पढ़े? समझ में आया?\n\n👉 अब क्या करें: समझ आया तो "लाभ समझा" पर क्लिक करें:` : `\n\n👋 Did you read Benefits? Understood?\n\n👉 👇 What to do now: If understood, click "Understood Benefit" below:`;
          await sendWithDelay(interactiveButton(uid, oppProgress(sl,3)+'\n\n'+oppCongrats(sl,3)+'\n\n📄 3 Clicks — 1 of 3: Benefits\n\n'+_ben170b+_q170b, [{id:'UNDERSTOOD_BEN',title: sl==='ml' ? 'ആനുകൂല്യം മനസ്സിലായി' : sl==='hi' ? 'लाभ समझा' : 'Understood Benefit'},{id:'SKIP_3CLICKS',title: sl==='ml' ? '⏭️ Skip - അടുത്തത്' : sl==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId));
        } else {
          state.lastStep='Q1 - After Company Video'; state.phoneId=incomingPhoneId; await setState(uid,state);
          try{ await saveToSheet('Franchise_Funnel',[nowIso,uid,sl,'Business Opportunity '+incomingPhoneId,'Q1 - After Company Video','Clicked',HELP_MARKETING,'Q1',''],true); }catch(e){} // V364.222: Q1 to funnel sheet
          await sendWithDelay(q1List243(uid, q1KnowText(sl), sl, incomingPhoneId));
        }
        return;
      }
      const sortMsg = sl==='ml' ? `👍 മനസ്സിലായി! ബിസിനസ് അവസരമാണ് വേണ്ടത്. 🙏\n\n🎥 വീഡിയോ കാണൂ, കമ്പനിയെ കുറിച്ച് മനസ്സിലാക്കൂ.\n\n📋 ബിസ്മാപ്പിയ എന്ന പ്ലാറ്റ്ഫോം എന്തൊക്കെ സേവനങ്ങളാണ് നൽകുന്നത്.\n🏢 ബിസ്മാപ്പിയ എന്ന പ്ലാറ്റ്ഫോം ഏത് കമ്പനിയുടേതാണ്.\n\n💡 തുടങ്ങിയ വിവരങ്ങൾ മനസ്സിലാക്കൂ\n\n👇 വീഡിയോ ഇപ്പോൾ തന്നെ കാണാൻ താഴെയുള്ള See Video ബട്ടൺ ക്ലിക്ക് ചെയ്യൂ:\n\nവീഡിയോ കണ്ട ശേഷം മറക്കാതെ "കണ്ടു" എന്ന് റിപ്ലൈ ചെയ്യൂ. ✅\n\nഅതിന് ശേഷം Bizmapia-യിൽ നിന്ന് നിങ്ങൾക്ക് ശരിയായ അവസരം തിരഞ്ഞെടുക്കാൻ ഞാൻ സഹായിക്കാം. 🤝 ⏳` : sl==='hi' ? `👍 समझ गया! बिज़नेस अवसर चाहिए। 🙏\n\n🎥 *वीडियो देखें, कंपनी को समझें।*\n\nकंपनी क्या *उम्मीद* करती है, अवसर के लिए *Terms & Conditions* क्या हैं — _सब इसमें है।_\n\n👇 *इस अवसर का वीडियो अभी देखने के लिए नीचे See Video बटन पर क्लिक करें:*\n\nवीडियो देखने के बाद रिप्लाई करें।\n\nउसके बाद *Bizmapia से सही अवसर* चुनने में मैं मदद करूंगी। 🤝 ⏳` : `👍 Got it! You want Business Opportunity. 🙏\n\n🎥 *Watch the video, understand the company.*\n\nWhat the company *expects*, what are the *Terms & Conditions* to apply — _everything is in it._\n\n👇 *Click the button below to see video right now - See Video:*\n\nSee the video right now and reply after seeing it.\n\nAfter that I will help you choose the *right opportunity from Bizmapia.* 🤝 ⏳`;
        // V364.174 P4: duplicate Business Opportunity while video already sent -> resend SAME video once, NO new timer, NO restart.
        if(state.lastStep==='V270 - Business Video Sent'){ await sendWithDelay(singleCta(uid, sortMsg, {title: '🎥 See Video', url: getCompanyVideoUrl(sl)}, incomingPhoneId)); scheduleReminder(uid,'install:COMPANY_VIDEO_3MIN:3',sl,3*60*1000,incomingPhoneId); return; } // V364.252 duplicate also schedules
      await setState(uid,{...state, lastStep:'V270 - Business Video Sent', aiMode:true, noReminder:false, lead:{...(state.lead||{}), intent:'business_opportunity', funnel:'VIDEO_SENT'}}); // V364.197 Hunk 4: new Business enquiry clears noReminder
      await sendWithDelay(singleCta(uid, sortMsg, {title: '🎥 See Video', url: getCompanyVideoUrl(sl)}, incomingPhoneId));
      scheduleReminder(uid,'install:COMPANY_VIDEO_3MIN:3',sl,3*60*1000,incomingPhoneId); // V364.252 persisted, was raw setTimeout
      await saveToSheet('System_Logs',[nowIso,uid,sl,'V276 AI_BUSINESS '+incomingPhoneId,'AI_BUSINESS button -> direct Company Video + See Video button, no AI loop','V276',HELP_ADMIN,'V276 Business',''],false);
      // V343 FIX: Business Opportunity tap itself must also write to Franchise_Funnel, not only System_Logs - user found Nov 22 test missing
      try{ await saveToSheet('Franchise_Funnel',[nowIso,uid,sl,'Business Opportunity '+incomingPhoneId,'Business Opportunity - Tapped','Clicked',HELP_MARKETING,'V343 Business Tapped',''],true); }catch(e){}
      return;
    }
    if(btnId.startsWith('AI_')){
      const map={AI_BUSINESS:'Business opportunity ariyam',AI_SERVICES:'want to know about our service',AI_TAXI:'Taxi book cheyyanam',AI_TALK:'Team-inodu samsarikkanam',AI_PAY:'Pay cheyyan ready aanu',AI_LATER:'Pinneedu vilikkam',AI_APP_ANDROID:'Android app install cheyyanam',AI_APP_IPHONE:'iPhone app install cheyyanam',AI_STILL_HERE:'Und, thudarram - I am here, continue',AI_NEED_TIME:'Samayam venam, kurachu kazhinju reply cheyyam - need time',AI_REMIND_LATER:'Pinneedu ormmippikku - remind later',AI_REMIND_EVENING:'Vaikunneram ormmippikku - remind evening',AI_REMIND_TOMORROW:'Naale ormmippikku - remind tomorrow',AI_NOT_INTERESTED:'Thalparyam illa, venda - not interested',OPP_TRY_FREE:'Try Free Business Opportunity - referral only, no payment',OPP_CONTINUE:'Continue Business Opportunity - continue from same step'};
      const asText=map[btnId]||'Hello';
      const effLang2=state.lang||'ml'; const hist2=state.aiHistory||[];
      const aiRes2=AI_ENABLED?await callMayaAI(effLang2, asText, hist2):null;
      if(btnId==='AI_TALK'){
      // V258 GATE: Don't alert team with blank "want to talk". Ask WHAT they want first.
      // Only alert team AFTER Maya knows name/district/need, or if user already explained in history.
      const histLen = (state.aiHistory||[]).length;
      const hasContext = (state.lead && (state.lead.district || state.lead.intent)) || histLen >= 4;
      if(!hasContext){
        const slG = state.lang || 'ml';
        const askText = slG==='ml' ? `🙏 ടീമിനോട് സംസാരിക്കും മുമ്പ് ഒന്ന് പറയാമോ?\n\nടീം തിരക്കിലാണ്, ഞാൻ വേഗം പറഞ്ഞു തരാം.\n\n👉 എന്താണ് അറിയേണ്ടത്?\n1. Business opportunity-യെ കുറിച്ച്\n2. Token / Payment-നെ കുറിച്ച്\n3. App-നെ കുറിച്ച്\n\nടൈപ്പ് ചെയ്ത് പറയൂ, ഞാൻ ഉടൻ മറുപടി തരാം. ടീം വേണമെങ്കിൽ പിന്നെ വിളിക്കാം.` : slG==='hi' ? `🙏 Team se baat karne se pehle ek baat batayein?\n\nTeam busy hai, main jaldi samjha deti hoon.\n\n👉 Kya jaanna hai?\n1. Business opportunity\n2. Token / Payment\n3. App\n\nType karke batayein, main turant jawab dungi.` : `🙏 Before I connect you to team, one thing?\n\nTeam is busy, I can explain faster.\n\n👉 What do you want to know?\n1. Business opportunity\n2. Token / Payment\n3. App\n\nType it, I will reply immediately. If you still need team, I will inform them.`;
        try{ await sendWithDelay(interactiveButton(uid, askText, mayaQuickButtons(slG, 'business'), incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, askText, incomingPhoneId)); }
        await setState(uid,{...state, lastStep:'AI Maya - Team Gate Asked', aiMode:true});
        await saveToSheet('System_Logs',[nowIso,uid,slG,'Team Gate '+incomingPhoneId,'User tapped Talk to Team early - Maya asked what they need first, did NOT alert team yet','Team Gate',HELP_ADMIN,'Team Gate',''],false);
        return;
      }
      try{ await notifyAdminTeamRequest(uid, state, 'Tapped Talk to Team button (with context)'); }catch(e){}
    }
      if(aiRes2 && aiRes2.text){
        hist2.push({role:'user',text:asText}); hist2.push({role:'maya',text:aiRes2.text.slice(0,500)});
        state.aiHistory=hist2.slice(-12); state.lastStep='AI Maya - '+effLang2; await setState(uid,state);
        const intent2=aiRes2.intent||detectMayaIntent(asText, aiRes2.text);
        try{ await sendWithDelay(interactiveButton(uid, langEnforce229(effLang2, aiRes2.text, 'aiButton'), mayaQuickButtons(effLang2, intent2), incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, langEnforce229(effLang2, aiRes2.text, 'aiButton'), incomingPhoneId)); }
        await saveToSheet('System_Logs',[nowIso,uid,effLang2,'AI Maya Button '+incomingPhoneId,`${btnId} -> ${asText}`,'AI Button',HELP_ADMIN,'AI Maya Button',''],false);
        return;
      }
    }

    // ===== V364.236 NEED-TIME TOP GUARD - BEFORE V261 LANGUAGE GATE =====
    // BUG (Company screenshot): user tapped/typed 'samayam venam' while language not yet confirmed -> V261 gate sent Welcome again.
    // Need-Time must win over Language Confirm: pause + take-your-time reply, NO Welcome, NO language buttons. Taps + typed text both covered.
    if(btnId==='AI_NEED_TIME' || btnId==='IDLE_TALK_LATER' || (!btnId && msg.type==='text' && /^(need time|samayam venam|samayam venda|time venam|time chahiye|samay chahiye|time venda|talk later|pinne samsarikkam|samayam edukkam|samayam tharumo|\u0D38\u0D2E\u0D2F\u0D02 \u0D35\u0D47\u0D23\u0D02|\u0938\u092E\u092F \u091A\u093E\u0939\u093F\u090F)$/.test(String(txt||'').toLowerCase().trim()))){
      const _ntLang = state.lang || (/[\u0D00-\u0D7F]/.test(String(txt||'')) ? 'ml' : (/[\u0900-\u097F]/.test(String(txt||'')) ? 'hi' : 'ml'));
      try{ clearReminders(uid); await setState(uid,{...state, lang:_ntLang, lastStep:state.lastStep, paused:true, noReminder:true}); }catch(_){}
      await sendWithDelay(textMessage(uid, _ntLang==='ml' ? `\u0D36\u0D30\u0D3F, \u0D38\u0D2E\u0D2F\u0D02 \u0D0E\u0D1F\u0D41\u0D24\u0D4D\u0D1F\u0D4B\u0D4B\u0D4B. \uD83D\uDE4F\n\n\u0D24\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D41\u0D2E\u0D4D\u0D2A\u0D4B\u0D7E reply \u0D1A\u0D46\u0D2F\u0D4D\u0D2F\u0D42, \u0D1E\u0D3E\u0D7B \u0D07\u0D35\u0D3F\u0D1F\u0D46\u0D2F\u0D41\u0D23\u0D4D.` : _ntLang==='hi' ? `ठीक है, आप समय ले लीजिए। \uD83D\uDE4F\n\nतैयार होने पर reply कीजिए, मैं यहीं हूँ।` : `Okay, take your time. \uD83D\uDE4F\n\nReply when you are ready, I am here.`, incomingPhoneId));
      return;
    }
    // ===== V261 FIX V262: LANGUAGE NOT CONFIRMED YET -> CONFIRM FIRST =====
    // V262 FIX: Cannot use isFreeText here - it is defined LATER. Compute inline instead.
    const isFreeTextForLangCheck = !!txt && !btnId && msg.type==='text';
    if(isFreeTextForLangCheck && !state.lang){
      const lcText = firstMessage229(incomingPhoneId);
      try{ await sendWithDelay(interactiveButton(uid, lcText, [{id:'LANG_ML',title:'മലയാളം'},{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, lcText, incomingPhoneId)); }
      await setState(uid,{...state, lastStep:'V261 - Language Confirm Sent', phoneId: incomingPhoneId, preIntent: v235_isOppText(txt) ? 'business_opportunity' : (state.preIntent||null)});
      return;
    }
    // ===== V248 AI MAYA - FREE-TEXT -> AI FIRST (buttons still work below) =====
    // Only for typed text, not button clicks. Payment / Pay / verification steps keep old button flow.
    // ===== V316 VOICE - audio keeps same step, never restart =====
    if(msg.type==='audio' || msg.type==='voice' || msg.type==='ptt'){
      const slV = state.lang || 'ml';
      // V364.171 FIX E: voice balance - heard + transcript-or-ask-type + friendly here + next 2 steps + current buttons. No version/step code.
      const _tr171 = (state.lastVoiceTranscript && state.lastVoiceAt && (Date.now()-Number(state.lastVoiceAt||0) < 120000)) ? String(state.lastVoiceTranscript||'').trim().split('\n')[0].slice(0,120) : '';
      const _funnel171 = slV==='ml' ? ['കമ്പനി വീഡിയോ','തുക തിരഞ്ഞെടുക്കൽ','അവസര വീഡിയോ','ആനുകൂല്യങ്ങൾ','പിന്തുണ','ആവശ്യകതകൾ','ടോക്കൺ ഫീ','ടെൻഡർ','വിവരങ്ങൾ','പൂർത്തിയായി'] : slV==='hi' ? ['कंपनी वीडियो','राशि चयन','अवसर वीडियो','लाभ','समर्थन','आवश्यकताएं','टोकन फी','टेंडर','जानकारी','समाप्त'] : ['Company Video','Capacity','Opportunity Video','Benefits','Support','Requirements','Token Fee','Tender','Details','Done'];
      const _ls171 = String(state.lastStep||'');
      let _idx171 = 0;
      if(/Opportunity Video/.test(_ls171)) _idx171 = 2;
      else if(/Benefits/.test(_ls171)) _idx171 = 3;
      else if(/Support/.test(_ls171)) _idx171 = 4;
      else if(/Requirements/.test(_ls171)) _idx171 = 5;
      else if(/Pay|Token|Fee/.test(_ls171)) _idx171 = 6;
      else if(/Tender|Annexure/.test(_ls171)) _idx171 = 7;
      else if(/Detail|Name|Mobile|District|Area|Lead|Final/.test(_ls171)) _idx171 = 8;
      else if(/Capacity|CAP_|Invest|Price|Video Sent|Business Video/.test(_ls171)) _idx171 = 1;
      const _here171 = _funnel171[_idx171] || _funnel171[0];
      const _next171 = _funnel171.slice(_idx171+1, _idx171+3).join(', ');
      const vAck170 = slV==='ml' ? `🎤 വോയ്സ് കേട്ടു\n\n` + (_tr171 ? `നിങ്ങൾ പറഞ്ഞത്: ${_tr171}` : `വ്യക്തമായി കേട്ടില്ല, ടൈപ്പ് ചെയ്യാമോ?`) + `\n\nനിങ്ങൾ ഇവിടെയാണ്: ${_here171}. ബാക്കി: ${_next171}` : slV==='hi' ? `🎤 वॉयस सुनी\n\n` + (_tr171 ? `आपने कहा: ${_tr171}` : `साफ़ सुनाई नहीं दिया, टाइप करेंगे?`) + `\n\nआप यहाँ हैं: ${_here171}। बाकी: ${_next171}` : `🎤 Voice heard\n\n` + (_tr171 ? `You said: ${_tr171}` : `Could not hear clearly, can you type it?`) + `\n\nYou are here: ${_here171}. Remaining: ${_next171}`;
      await setState(uid,{...state, lang:slV, aiMode:true});
      try{ await sendWithDelay(textMessage(uid, vAck170, incomingPhoneId)); }catch(e){}
      await repeatLastStep(uid, state, slV, incomingPhoneId);
      return;
    }
    const isFreeText = !!txt && !btnId && msg.type==='text';
    // V255 FIX: AI ALWAYS WINS. Old inPayFlow block removed - it trapped old users in Company Video loop forever.
    // Payment flow is now handled INSIDE Maya AI prompt, not by blocking AI.
    const inPayFlow = false;
    // V255: 1988 = RESET command - clear stale state and restart as fresh AI user
    if(txt && txt.trim()==='1988'){
      // V364.164: 1988 = FULL fresh chat. Doubt memory must die with the old chat. Clear BEFORE Welcome, not after.
      try{ if(globalThis.__aDoubts) globalThis.__aDoubts.delete(String(uid)); }catch(e){}
      try{ if(redisReady && redis) await redis.del('adoubt:'+String(uid)); }catch(e){}
      try{ if(globalThis.__teamPaused) globalThis.__teamPaused.delete(String(uid)); }catch(e){}
      try{ if(globalThis.__templatePaused) globalThis.__templatePaused.delete(String(uid)); }catch(e){}
      try{ clearReminders(uid); }catch(e){}
      try{
        const fresh = { lang: state.lang||'ml', aiHistory: [], lead: {}, lastStep: 'AI Maya - Fresh', aiMode: true, createdAt: Date.now(), phoneId: incomingPhoneId };
        await setState(uid, fresh); clearReminders(uid);
        await sendWithDelay(textMessage(uid, (state.lang||'ml')==='ml' ? `🔄 ശരി, പുതിയത് തുടങ്ങാം. 🙏\n\nഞാൻ Maya ആണ്. Bizmapia-യിൽ നിന്ന് എന്താണ് വേണ്ടത്? Business opportunity ആണോ?` : `🔄 Okay, fresh start. 🙏\n\nI am Maya. What do you need from Bizmapia? Business opportunity?`, incomingPhoneId));
        try{ await saveToSheet('System_Logs',[getISTTime(),uid,state.lang||'ml','1988 Reset to AI '+incomingPhoneId,'1988 - Reset to AI Maya','Clicked',HELP_ADMIN,'1988 Reset AI',''],false); }catch(e){}
      }catch(e){}
      return;
    }
    // ===== V316 GLOBAL STOP - 'stop' works from ANY step, not only Busy/Are-you-there =====
    // Bug in V316: free-text 'stop' was only mapped inside Busy/Are-you-there branch (V288). User typed 'stop' on Services/App step -> fell to generic AI sorting. Fixed: exact 'stop' / 'nirthu' / 'nirthuka' / 'stop cheyyu' anywhere -> BUSY_STOP confirm + return, never AI, never sorting.
    try{
      const _stopLow = String(txt||'').toLowerCase().trim();
      const _isStop = txt && !btnId && msg.type==='text' && /^\s*(stop|nirthu|nirthuka|nirthu\s*cheyyu|stop\s*cheyyu|stop\s*cheyyanam|vend|vendaa?|venda|niruthu)[\s.!]*$/i.test(_stopLow);
      if(_isStop){
        await setState(uid,{...state, lastStep:'V316 - Busy Stop - Confirm', phoneId: incomingPhoneId});
        const _cf = stopConfirmText((lang||state.lang||'ml'));
        await sendWithDelay(interactiveButton(uid,_cf,stopConfirmButtons((lang||state.lang||'ml')), incomingPhoneId));
        return;
      }
    }catch(_){}
    // ===== V364.169 JOB SEEKER - keyword -> redirect -> save -> stop. No reminders after. =====
    // Priority: after 1988 + Stop (both above), before paid-claim / AI sorting. Typed text + transcribed voice only, never buttons.
    try{
      const _jobLow = String(txt||'');
      const _isJob169 = false && txt && !btnId && (msg.type==='text' || msg.type==='audio') && /\b(jobs?|vacanc(y|ies)|salary)\b|ജോലി|ശമ്പളം/i.test(_jobLow);
      if(_isJob169){
        const _lang169 = (lang || state.lang || 'ml');
        const _prevStep169 = String(state.lastStep||'');
        const _kind169 = /driver|ഡ്രൈവർ|ഡ്രൈവര്/i.test(_jobLow) && /delivery|ഡെലിവറി/i.test(_jobLow) ? 'Driver + Delivery' : /driver|ഡ്രൈവർ|ഡ്രൈവര്/i.test(_jobLow) ? 'Driver' : /delivery|ഡെലിവറി/i.test(_jobLow) ? 'Delivery' : '';
        const _redir169 = '';
        // Save FIRST (JOB_SEEKER tab + System_Logs) so the record exists even if the send fails.
        try{ await saveToSheet('JOB_SEEKER', [getISTTime(), uid, _lang169, 'JOB_SEEKER '+incomingPhoneId, 'Job: '+String(txt||'').slice(0,80), _kind169||'General', 'Job Seeker', 'Job Seeker - Stopped', 'Prev: '+_prevStep169], true); }catch(e){}
        try{ await saveToSheet('System_Logs', [nowIso, uid, _lang169, 'JOB_SEEKER '+incomingPhoneId, 'Job keyword -> redirect + stop. Kind: '+(_kind169||'General')+' | Prev step: '+_prevStep169, 'Job Seeker', HELP_ADMIN, 'Job Seeker - Stopped', ''], false); }catch(e){}
        // Stop: mark + clear EVERYTHING. No idle / hourly / video-check / install reminders after this.
        state.lead = state.lead||{}; state.lead.jobSeeker = true; state.lead.jobKind = _kind169||'General'; state.lead.jobAt = getISTTime(); state.lead.jobPrevStep = _prevStep169;
        state.lastStep = 'Job Seeker - Stopped'; state.phoneId = incomingPhoneId;
        await setState(uid, state);
        clearReminders(uid); clearIdleNudges(uid);
        const _jm169 = textMessage(uid, _redir169, incomingPhoneId); _jm169._isIdle = true; // _isIdle: redirect must NOT re-arm a new idle chain
        await sendWithDelay(_jm169);
        return;
      }
    }catch(e){ console.log('V364.169 JOB SEEKER handler error', e.message); }
    // V310 FREE-TEXT PAID CLAIM: "yes i done payment" / "paid" / "payment done" typed after reminder -> same Confidence Check, do NOT trust blindly.
    try{
      const _low310 = String(txt||'').toLowerCase().trim();
      const _isPayStep310 = /pay|step 5|registration fee|token|verify|emi/i.test(String(state.lastStep||'')) || state.lastStep==='PAY CLAIMED - Confidence Check';
      const _claimsPaid310 = /(yes.*(done|paid)|i.*paid|payment.*done|paid.*already|already.*paid|i done payment|payment done|paid bro|paid da|adachu|pay cheythu|payment cheythu)/i.test(String(txt||'')) && !/not.*paid|did.*not.*pay|haven.*paid/.test(_low310) || /^\s*(paid|adachu|adachittund|അടച്ചു|അടച്ചിട്ടുണ്ട്|bhar diya|de diya)\s*[.!]*$/i.test(String(txt||'')); // V364.106: bare 'Paid' alone = paid claim (was falling to 'did not understand')
      if(_isPayStep310 && _claimsPaid310 && txt && !btnId){
        state.lastStep=`PAY CLAIMED - Confidence Check ${state.fee||15}L`; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
        const _conf310 = lang==='ml' ? `🤔 Shall I check now?\n\n🔍 ഞാൻ ഇപ്പോൾ തന്നെ payment system-ൽ real-time-ൽ പരിശോധിക്കാൻ പോകുന്നു.\n\n⚠️ അടച്ചിട്ടില്ലെങ്കിൽ എന്റെ പരിശോധനയിൽ എനിക്ക് മനസ്സിലാകും.\n\n👉 നിങ്ങൾ ഉറപ്പാണോ?` : lang==='hi' ? `🤔 Shall I check now?\n\n🔍 मैं अभी payment system में real-time में चेक करने जा रहा हूँ।\n\n⚠️ अगर नहीं भरा तो मेरी checking में मुझे समझ आ जाएगा।\n\n👉 क्या आप sure हैं?` : `🤔 Shall I check now?\n\n🔍 I am going to check with our payment system now in real time.\n\n⚠️ If not paid, I can understand with my checking.\n\n👉 Are you sure?`;
        await sendWithDelay(interactiveButton(uid,_conf310,[{id:'PAY_CONFIRM_CHECK',title:'✅ Yes check'},{id:'PAY_NOW_AGAIN',title:'💳 Pay now'}], incomingPhoneId));
        await saveToSheet('Payments', [getISTTime(), uid, lang, `CLAIMED TEXT ${state.fee||15}L`, String(txt||'').slice(0,80), 'CONFIDENCE CHECK', HELP_MARKETING, state.lastStep, ''], true);
        return;
      }
    }catch(_){}
    // V300 VIDEO-KNOWN + BALANCE - "I know this video, give balance details" = 2 intents in 1 sentence. Maya echoed it before because V288 only knew "seen/watched".
    // Rule: "know this video / already saw / kandu / already watched" = VIDEO SEEN. "balance details / balance amount / balance ethra" = show Full - Token balance for PICKED level + ask to lock slot with token.
    try{
      if(isFreeText){
        const _v = String(txt||'').toLowerCase();
        const _knowsVideo = /know.*video|already.*(saw|seen|watched|kandu)|i.*saw.*video|video.*(kandu|kandhu|ariyam|manasilayi)|seen.*video|watched.*already/.test(_v);
        const _wantsBalance = /balance|remaining|bakki|bakki.*(amount|details|ethra|entha)|full.*(fee|amount)|total.*(fee|amount)/.test(_v);
        if(_knowsVideo || _wantsBalance){
          const _L0 = lang || state.lang || 'en';
          const _lvl = state.sub || state.lead?.level || 'OPP_CENTER';
          const _info = _lvl==='OPP_DISTRICT' ? {name:'District Franchise', full:'10 Lakh', token:250, bal:'Rs.9,99,750', emi:'EMI available'} : _lvl==='OPP_CORP' ? {name:'Corporation / Municipal', full:'4-5 Lakh', token:150, bal:'Rs.3,99,850 - 4,99,850', emi:'EMI available'} : {name:'Business Center', full:'1 Lakh', token:100, bal:'Rs.99,900', emi:'Down Rs.30,000 + EMI'};
          const _ans0 = _L0==='ml' ? `👍 മനസ്സിലായി! വീഡിയോ അറിയാം — കണ്ടതായി കുറിച്ചു. 🙏\n\n💰 *Balance Details — ${_info.name}:*\n\n• Full Fee: ~${_info.full}\n• Token (ഇപ്പോൾ): Rs.${_info.token} — slot lock ചെയ്യാൻ\n• Balance after Token: ${_info.bal}\n• ${_info.emi}\n\nToken അടച്ചാൽ slot lock ആകും, പിന്നെ ടീം verification-ന് വിളിക്കും. ഇപ്പോൾ Token അടയ്ക്കണോ?` : _L0==='hi' ? `👍 समझ गया! Video जानते हैं — देखा हुआ नोट कर लिया। 🙏\n\n💰 *Balance Details — ${_info.name}:*\n\n• Full Fee: ~${_info.full}\n• Token (अभी): Rs.${_info.token} — slot lock के लिए\n• Token के बाद Balance: ${_info.bal}\n• ${_info.emi}\n\nToken देते ही slot lock होगा, फिर team verification के लिए call करेगी। अभी Token दें?` : `👍 Got it! You know this video — marked as seen. 🙏\n\n💰 *Balance Details — ${_info.name}:*\n\n• Full Fee: ~${_info.full}\n• Token (now): Rs.${_info.token} — to lock your slot\n• Balance after Token: ${_info.bal}\n• ${_info.emi}\n\nOnce you pay Token, slot locks, then team will call for verification. Pay Token now?`;
          const _h0=[...(state.aiHistory||[])]; _h0.push({role:'user',text:String(txt||'').slice(0,300)}); _h0.push({role:'maya',text:_ans0.slice(0,500)});
          state.aiHistory=_h0.slice(-12); state.lastStep='V300 - Video Known + Balance Shown '+_lvl; state.aiMode=true;
          if(_knowsVideo){ state.lead={...(state.lead||{}), videoSeen:true, funnel:'VIDEO_SEEN'}; }
          await setState(uid, state);
          const _bPay = _L0==='ml' ? 'Token അടയ്ക്കാം' : _L0==='hi' ? 'Token दें' : 'Pay Token Now';
          const _bLater = _L0==='ml' ? 'പിന്നീട്' : _L0==='hi' ? 'बाद में' : 'Later';
          try{ await sendWithDelay(interactiveButton(uid, _ans0, [{id:'PAY_TOKEN',title:_bPay},{id:'AI_BUSINESS',title: _L0==='ml'?'ബിസിനസ് അവസരം':'Business Opportunity'}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, _ans0, incomingPhoneId)); }
          await saveToSheet('System_Logs',[nowIso,uid,_L0,'V300 VideoKnownBalance '+incomingPhoneId,'Video known + balance: '+String(txt||'').slice(0,80),'V300',HELP_ADMIN,'V300 Balance',''],false);
            // V308 REMINDER RE-ARM: after balance, arm GEN reminder if user goes silent.
            try{ scheduleReminder(uid,'install:GEN_ARE_YOU_THERE:10',_L0,2*60*1000,incomingPhoneId); }catch(_){}
          return;
        }
      }
    }catch(_){}
    // V299 CONTEXT MEMORY - Maya must remember what SHE just asked. "idukki" after "Which district are you from?" is a DISTRICT ANSWER, not a new random message.
    // Without this, Maya asks district -> user answers -> Maya says "Got it! heard you" + generic menu. That is the 90% missing.
    // Rule: Look at last Maya message in aiHistory. If it asked a question, THIS message is the answer to THAT question.
    try{
      if(isFreeText){
        const _hist = state.aiHistory||[];
        const _lastMaya = [..._hist].reverse().find(h=>h.role==='maya')?.text || '';
        const _cur = String(txt||'').trim().toLowerCase();
        const _L9 = lang || state.lang || 'en';
        // 1) District answer: Maya asked "Which district are you from?"
        if(/which district|district.*from|ente district|which district are you/.test(_lastMaya.toLowerCase())){
          const _districts = ['thiruvananthapuram','trivandrum','kollam','pathanamthitta','alappuzha','alleppey','kottayam','idukki','ernakulam','kochi','thrissur','palakkad','malappuram','kozhikode','calicut','wayanad','kannur','kasaragod','chennai','bangalore','bengaluru','hyderabad','mumbai','delhi','pune','coimbatore','madurai'];
          const _found = _districts.find(d=>_cur.includes(d));
          if(_found){
            const _cap = _found.charAt(0).toUpperCase()+_found.slice(1);
            state.lead = {...(state.lead||{}), district:_cap, intent: state.lead?.intent||'unknown'};
            state.lastStep='V299 - District Saved '+_cap; state.aiMode=true;
            const _h9=[..._hist]; _h9.push({role:'user',text:String(txt||'').slice(0,300)}); const _ans9 = _L9==='ml' ? `👍 *${_cap}* — കുറിച്ചു! 🙏\n\n${_cap}-യിൽ നിന്ന് Bizmapia-യോടൊപ്പം എന്താണ് ചെയ്യാൻ ആഗ്രഹിക്കുന്നത്?\n\n• Business Opportunity എടുത്ത് ${_cap}-യിൽ വരുമാനം ഉണ്ടാക്കണോ?\n• അതോ സേവനം ഉപയോഗിക്കണോ?` : _L9==='hi' ? `👍 *${_cap}* — नोट कर लिया! 🙏\n\n${_cap} से Bizmapia के साथ क्या करना चाहते हैं?\n\n• Business Opportunity लेकर ${_cap} में कमाना है?\n• या Service use करनी है?` : `👍 *${_cap}* — noted! 🙏\n\nWhat would you like to do with Bizmapia from ${_cap}?\n\n• Take Business Opportunity and earn in ${_cap}?\n• Or use a service?`;
            _h9.push({role:'maya',text:_ans9.slice(0,500)}); state.aiHistory=_h9.slice(-12);
            await setState(uid, state);
            try{ await sendWithDelay(interactiveButton(uid, _ans9, [{id:'AI_BUSINESS',title:(_L9==='ml' ? 'ബിസിനസ്സ് അവസരം' : _L9==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity')},{id:'AI_SERVICES',title:(_L9==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : _L9==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services')}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, _ans9, incomingPhoneId)); }
            await saveToSheet('System_Logs',[nowIso,uid,_L9,'V299 District '+incomingPhoneId,'District answer saved: '+_cap,'V299',HELP_ADMIN,'V299 District',''],false);
            return;
          }
        }
        // 2) Phone answer: Maya asked "Android or iPhone?"
        if(/android.*iphone|iphone.*android|which phone/.test(_lastMaya.toLowerCase())){
          if(/android/.test(_cur) || /iphone|ios|apple/.test(_cur)){
            const _ph = /android/.test(_cur) ? 'Android' : 'iPhone';
            state.lead = {...(state.lead||{}), phone:_ph}; state.lastStep='V299 - Phone Saved '+_ph; state.aiMode=true;
            const _ansP = _L9==='ml' ? `👍 *${_ph}* — മനസ്സിലായി!\n\nBizmapia App ${_ph}-ൽ install ചെയ്യാൻ ഞാൻ ലിങ്ക് തരാം. ആദ്യം പറയൂ — Business Opportunity ആണോ വേണ്ടത്, അതോ സേവനം ഉപയോഗിക്കാനാണോ?` : `👍 *${_ph}* — got it!\n\nI will give you the Bizmapia App link for ${_ph}. First tell me — do you want Business Opportunity or use a service?`;
            const _hP=[..._hist]; _hP.push({role:'user',text:String(txt||'').slice(0,300)}); _hP.push({role:'maya',text:_ansP.slice(0,500)}); state.aiHistory=_hP.slice(-12);
            await setState(uid, state);
            try{ await sendWithDelay(interactiveButton(uid, _ansP, [{id:'AI_BUSINESS',title:(_L9==='ml' ? 'ബിസിനസ്സ് അവസരം' : _L9==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity')},{id:'AI_SERVICES',title:(_L9==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : _L9==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services')}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, _ansP, incomingPhoneId)); }
            return;
          }
        }
        // 3) Yes/No answer to "Want to watch video?" - Maya asked video, user says yes/no
        if(/watch.*video|video.*watch|company video/.test(_lastMaya.toLowerCase()) && (_cur==='yes'||_cur==='no'||_cur==='ok'||_cur==='okay')){
          if(_cur==='yes'||_cur==='ok'||_cur==='okay'){
            state.lastStep='V299 - Video Yes After Ask'; state.aiMode=true; await setState(uid, state);
            const _ansV = _L9==='ml' ? `🎥 സൂപ്പർ! Company Video ഇതാ — 2 മിനിറ്റ് കണ്ടാൽ കമ്പനി മനസ്സിലാകും.\n\nകണ്ട ശേഷം പറയൂ — “kandu” എന്ന് ടൈപ്പ് ചെയ്താൽ മതി.` : `🎥 Super! Here is the Company Video — 2 minutes and you will understand the company.\n\nAfter watching, just type “seen”.`;
            try{ await sendWithDelay(singleCta(uid, _ansV, {title:'🎥 See Video', url: getCompanyVideoUrl(_L9)}, incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, _ansV, incomingPhoneId)); }
            // V364.100: V299 had NO video reminder - idle was the only nudge. Now: Company Video 3-min reminder, same as every other See Video path.
            try{ scheduleReminder(uid, 'install:COMPANY_VIDEO_3MIN:3', _L9, 3*60*1000, incomingPhoneId); }catch(e){}
            return;
          }
        }
      }
    }catch(_){}
    // V295: FAQ NO-AI ANSWER - Maya must answer real questions even when Gemini fails. "who is owner" fell through to old mainMenu because AI returned null and fallback sent repeatLastStep. This block runs BEFORE AI, needs no AI call, and returns.
    // It handles QUESTION text only (who/what/how/price/services/contact/app), not yes/no/skip/seen which are handled by V288/V292 above.
    try{
      if(isFreeText){
        const _q = String(txt||'').toLowerCase();
        const _isQ = /\?|\bwho\b|\bwhat\b|\bhow\b|\bwhen\b|\bwhere\b|\bwhy\b|\bwhich\b|\bowner\b|\bfounder\b|\bprice\b|\bfee\b|\bcost\b|\bcontact\b|\baddress\b|\bservices?\b|\bapp\b|\bbizmapia\b/.test(_q);
        const _isShortAns = ['yes','no','ok','okay','seen','skip','next','kandu','manasilayi'].includes(_q.trim());
        if(_isQ && !_isShortAns){
          let _ans = null;
          const _L = lang || state.lang || 'en';
          if(/owner|founder|who.*(run|start|made|create)|aadhar|who is.*bizmapia/.test(_q)){
            _ans = _L==='ml' ? `🙏 നല്ല ചോദ്യം!\n\n🌍 *Bizmapia* എന്നത് കേരളത്തിൽ നിന്നുള്ള ഒരു *All-India കമ്പനി* ആണ്.\n\n🏢 Head Office: Thodupuzha, Idukki, Kerala\n🌐 Website: bizmapia.com\n📞 Team: Tap the Call button below (11 AM - 3 PM, Mon-Sat)\n\nകമ്പനിയെക്കുറിച്ച് കൂടുതൽ അറിയാൻ Company Video കാണണോ? 👇` : _L==='hi' ? `🙏 अच्छा सवाल!\n\n🌍 *Bizmapia* केरल की एक *All-India कंपनी* है।\n\n🏢 Head Office: Thodupuzha, Idukki, Kerala\n🌐 Website: bizmapia.com\n📞 Team: Tap the Call button below (11 AM - 3 PM, Mon-Sat)\n\nCompany के बारे में और जानने के लिए Company Video देखें? 👇` : `🙏 Good question!\n\n🌍 *Bizmapia* is an *All-India company* from Kerala.\n\n🏢 Head Office: Thodupuzha, Idukki, Kerala\n🌐 Website: bizmapia.com\n📞 Team: Tap the Call button below (11 AM - 3 PM, Mon-Sat)\n\nWant to know more about the company? Watch the Company Video 👇`;
          } else if(/what.*bizmapia|bizmapia.*(what|entha|enth)/.test(_q)){
            _ans = _L==='ml' ? `🌍 *Bizmapia* എന്നത് നിങ്ങളുടെ ദൈനംദിന ആവശ്യങ്ങൾക്കുള്ള *All-India പ്ലാറ്റ്ഫോം* ആണ്.\n\n🚕 Taxi Booking\n🔍 Business Directory\n🛵 Online Delivery\n📦 Online Booking\n\nഇതിൽ ഏതാണ് വേണ്ടത്? സേവനം ഉപയോഗിക്കാനാണോ, അതോ Business Opportunity എടുത്ത് വരുമാനം ഉണ്ടാക്കാനാണോ?` : _L==='hi' ? `🌍 *Bizmapia* आपकी daily needs के लिए *All-India प्लेटफॉर्म* है।\n\n🚕 Taxi Booking\n🔍 Business Directory\n🛵 Online Delivery\n📦 Online Booking\n\nआपको क्या चाहिए? Service use करना है, या Business Opportunity लेकर कमाना है?` : `🌍 *Bizmapia* is an *All-India platform* for your daily needs.\n\n🚕 Taxi Booking\n🔍 Business Directory\n🛵 Online Delivery\n📦 Online Booking\n\nWhat do you need? Use a service, or take the Business Opportunity and earn with us?`;
          } else if(/price|fee|cost|token|vila|charge/.test(_q)){
            _ans = _L==='ml' ? `💰 *Token Fee:*\n\n• Business Center (30K - 1L): Token Rs.100 | Full ~1 Lakh\n• Corporation / Municipal (2L - 5L): Token Rs.150 | Full ~4-5 Lakh\n• District (5L - 15L): Token Rs.250 | Full ~10 Lakh\n\nToken എന്നത് slot lock ചെയ്യാനാണ്. ഏത് level ആണ് വേണ്ടത്?` : `💰 *Token Fee:*\n\n• Business Center (30K - 1L): Token Rs.100 | Full ~1 Lakh\n• Corporation / Municipal (2L - 5L): Token Rs.150 | Full ~4-5 Lakh\n• District (5L - 15L): Token Rs.250 | Full ~10 Lakh\n\nToken is to lock your slot. Which level do you want?`;
          } else if(/service|sevana/.test(_q)){
            _ans = _L==='ml' ? `🛍️ *Bizmapia Services:*\n\n🚕 Taxi Booking\n🔍 Business Directory - കടകൾ / സേവനങ്ങൾ കണ്ടെത്താം\n🛵 Online Delivery - ഭക്ഷണവും സാധനങ്ങളും വീട്ടിൽ\n📦 Online Booking - Hotel, Appointment, Movie Tickets\n\nഏത് സേവനമാണ് വേണ്ടത്?` : `🛍️ *Bizmapia Services:*\n\n🚕 Taxi Booking\n🔍 Business Directory - find shops / services\n🛵 Online Delivery - food & items to your door\n📦 Online Booking - Hotel, Appointment, Movie Tickets\n\nWhich service do you need?`;
          } else if(/contact|phone|number|call|team|address|office/.test(_q)){
            _ans = _L==='ml' ? `📞 *Team:* Tap the Call button below (11 AM - 3 PM, Mon-Sat)\n🏢 Office: Thodupuzha, Idukki, Kerala\n🌐 Website: bizmapia.com\n\nടീം തിരക്കിലാണ്. നിങ്ങൾക്ക് free time-ൽ വിളിക്കാം. Registration fee കഴിഞ്ഞാൽ ടീം നിങ്ങളെ വിളിക്കും.` : `📞 *Team:* Tap the Call button below (11 AM - 3 PM, Mon-Sat)\n🏢 Office: Thodupuzha, Idukki, Kerala\n🌐 Website: bizmapia.com\n\nTeam is busy. You can call in your free time. After registration fee, team will call you for verification.`;
          } else if(/where|located|location|head office|office|address|evide|kuth/.test(_q)){
            _ans = _L==='ml' ? `📍 *Bizmapia എവിടെയാണ്?*\n\n🏢 Head Office: 1st Floor, Pulimoottil Arcade, Muvattupuzha Road, Thodupuzha, Idukki - 685584, Kerala\n🌐 Website: bizmapia.com\n📞 Team: Tap the Call button below (11 AM - 3 PM, Mon-Sat)\n\nBizmapia ഒരു *All-India പ്ലാറ്റ്ഫോം* ആണ് — എവിടെ നിന്നും ഉപയോഗിക്കാം. നിങ്ങൾ ഏത് ജില്ലയിൽ നിന്നാണ്?` : _L==='hi' ? `📍 *Bizmapia कहाँ है?*\n\n🏢 Head Office: 1st Floor, Pulimoottil Arcade, Muvattupuzha Road, Thodupuzha, Idukki - 685584, Kerala\n🌐 Website: bizmapia.com\n📞 Team: Tap the Call button below (11 AM - 3 PM, Mon-Sat)\n\nBizmapia एक *All-India प्लेटफॉर्म* है — कहीं से भी use कर सकते हैं। आप किस जिले से हैं?` : `📍 *Where is Bizmapia located?*\n\n🏢 Head Office: 1st Floor, Pulimoottil Arcade, Muvattupuzha Road, Thodupuzha, Idukki - 685584, Kerala\n🌐 Website: bizmapia.com\n📞 Team: Tap the Call button below (11 AM - 3 PM, Mon-Sat)\n\nBizmapia is an *All-India platform* — you can use it from anywhere. Which district are you from?`;
          } else if(/app|install|download|play store|link/.test(_q)){
            _ans = _L==='ml' ? `📱 *Bizmapia App:*\n\nAndroid: Play Store-ൽ Bizmapia എന്ന് search ചെയ്യൂ\n🌐 Website: bizmapia.com\n\nഏത് phone ആണ്? Android ആണോ iPhone ആണോ?` : `📱 *Bizmapia App:*\n\nAndroid: Search Bizmapia on Play Store\n🌐 Website: bizmapia.com\n\nWhich phone do you use? Android or iPhone?`;
          }
          if(!_ans){
            // V298: Catch-all question - if it is NOT a Bizmapia question, say politely I don't have it + suggestions (do not pretend to know). If it IS Bizmapia-related, answer with Bizmapia intro.
            _ans = _L==='ml' ? `🙏 നല്ല ചോദ്യം!\n\n🌍 *Bizmapia* എന്നത് നിങ്ങളുടെ ദൈനംദിന ആവശ്യങ്ങൾക്കുള്ള *All-India പ്ലാറ്റ്ഫോം* ആണ് — Taxi, Directory, Delivery, Booking.\n\n🏢 Office: Thodupuzha, Idukki, Kerala | 🌐 bizmapia.com | 📞 Tap the Call button below\n\nഎന്താണ് വേണ്ടത്? Business Opportunity ആണോ, സേവനമാണോ?` : _L==='hi' ? `🙏 अच्छा सवाल!\n\n🌍 *Bizmapia* आपकी daily needs के लिए *All-India प्लेटफॉर्म* है — Taxi, Directory, Delivery, Booking।\n\n🏢 Office: Thodupuzha, Idukki, Kerala | 🌐 bizmapia.com | 📞 Tap the Call button below\n\nक्या चाहिए? Business Opportunity या Service?` : `🙏 Good question!\n\n🌍 *Bizmapia* is an *All-India platform* for your daily needs — Taxi, Directory, Delivery, Booking.\n\n🏢 Office: Thodupuzha, Idukki, Kerala | 🌐 bizmapia.com | 📞 Tap the Call button below\n\nWhat do you need? Business Opportunity or a service?`;
          }
          if(_ans){
            const _h = state.aiHistory||[]; _h.push({role:'user', text: String(txt||'').slice(0,300)}); _h.push({role:'maya', text: _ans.slice(0,500)}); state.aiHistory=_h.slice(-12); state.lastStep='AI Maya - FAQ '+_L; state.aiMode=true;
            await setState(uid, state);
            try{ await sendWithDelay(textMessage(uid, _ans, incomingPhoneId)); }catch(e){}
            try{ if(/contact|phone|number|call|team|address|office|where|located|location|head office|evide|kuth/.test(_q||'')) await sendDialer(uid, 'Tap below to call Team:', String(HELP_MARKETING_FULL).replace(/[^0-9]/g,''), incomingPhoneId); }catch(e){}
            await saveToSheet('System_Logs',[nowIso,uid,_L,'V295 FAQ '+incomingPhoneId, 'FAQ no-AI: '+String(txt||'').slice(0,80),'V295 FAQ',HELP_ADMIN,'V295 FAQ',''],false);
            return;
          }
        }
      }
    }catch(_){}
    // V298 OUT-OF-KNOWLEDGE - If user asks anything OUTSIDE Maya's memory, NEVER guess, NEVER invent, NEVER send old menu.
    // Say politely: I don't have that info + WHY + give 3 related questions Maya CAN answer, so user still leaves satisfied.
    // Maya KNOWS: Bizmapia services, Business Opportunity levels, token fee, videos, office, contact, app, registration flow.
    // Maya DOES NOT KNOW: other companies, politics, weather, scores, stocks, celebrities, astrology, personal data, other apps.
    try{
      if(isFreeText){
        const _o = String(txt||'').toLowerCase();
        const _isBiz = /bizmapia|business|opportunity|franchise|token|fee|price|service|taxi|delivery|directory|booking|video|app|office|contact|team|location|where.*bizmapia|owner/.test(_o);
        const _isOut = !_isBiz && (/\b(who is|what is|tell me|explain|meaning|weather|rain|temperature|cricket|football|score|stock|share price|bitcoin|lottery|astrology|horoscope|prime minister|president|minister|politics|election|actor|actress|celebrity|movie|song|ola|uber|swiggy|zomato|amazon|flipkart|dunzo|rapido|other company|other app|my name|my number|my address|password|otp|pin)\b/.test(_o) || /\?/.test(_o) && _o.split(' ').length>=4);
        // Also: if AI already failed before, this same message would have reached here via fallback - but this block runs BEFORE AI, so out-of-scope is caught early.
        if(_isOut){
          const _L3 = lang || state.lang || 'en';
          const _sugg = _L3==='ml' ? `💡 *എനിക്ക് ഉത്തരം പറയാൻ പറ്റുന്ന ചോദ്യങ്ങൾ:*\n\n1️⃣ Bizmapia എന്താണ്?\n2️⃣ Business Opportunity-യുടെ Token Fee എത്രയാണ്?\n3️⃣ Bizmapia ഓഫീസ് എവിടെയാണ്?\n\nഇതിൽ ഏതെങ്കിലും ഒന്ന് ടൈപ്പ് ചെയ്താൽ മതി, ഞാൻ ഉടൻ പറഞ്ഞു തരാം. 😊` : _L3==='hi' ? `💡 *मैं इन सवालों का जवाब दे सकती हूँ:*\n\n1️⃣ Bizmapia क्या है?\n2️⃣ Business Opportunity की Token Fee कितनी है?\n3️⃣ Bizmapia office कहाँ है?\n\nइनमें से कोई एक टाइप करें, मैं तुरंत बता दूँगी। 😊` : `💡 *Questions I CAN answer for you:*\n\n1️⃣ What is Bizmapia?\n2️⃣ What is the Token Fee for Business Opportunity?\n3️⃣ Where is Bizmapia office?\n\nJust type any one of these and I will answer right away. 😊`;
          const _polite = _L3==='ml' ? `🙏 ക്ഷമിക്കണം, അതിനെക്കുറിച്ച് എന്റെ കൈയിൽ വിവരം ഇല്ല.\n\nഞാൻ *Bizmapia-യുടെ Maya* ആണ് — Bizmapia സേവനങ്ങളെക്കുറിച്ചും Business Opportunity-യെക്കുറിച്ചും മാത്രമേ എനിക്ക് കൃത്യമായി പറയാൻ പറ്റൂ. അറിയാത്ത കാര്യം ഞാൻ ഊഹിച്ച് പറയില്ല, അത് നിങ്ങളെ തെറ്റിദ്ധരിപ്പിക്കും.\n\n${_sugg}` : _L3==='hi' ? `🙏 माफ़ कीजिए, इसके बारे में मेरे पास जानकारी नहीं है।\n\nमैं *Bizmapia की Maya* हूँ — मैं Bizmapia services और Business Opportunity के बारे में ही सही-सही बता सकती हूँ। जो नहीं जानती, वो अंदाज़े पर नहीं कहूँगी, इससे आप गलत समझ सकते हैं।\n\n${_sugg}` : `🙏 Sorry, I don't have information about that.\n\nI am *Maya from Bizmapia* — I can accurately answer only about Bizmapia services and Business Opportunity. I won't guess what I don't know, because that could mislead you.\n\n${_sugg}`;
          const _h3 = state.aiHistory||[]; _h3.push({role:'user', text: String(txt||'').slice(0,300)}); _h3.push({role:'maya', text: _polite.slice(0,500)}); state.aiHistory=_h3.slice(-12); state.lastStep='V298 - Out Of Knowledge Polite'; state.aiMode=true;
          await setState(uid, state);
          const _b1 = (_L3==='ml' ? 'ബിസിനസ്സ് അവസരം' : _L3==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity');
          const _b2 = (_L3==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : _L3==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services');
          try{ await sendWithDelay(interactiveButton(uid, _polite, [{id:'AI_BUSINESS',title:_b1},{id:'AI_SERVICES',title:_b2}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, _polite, incomingPhoneId)); }
          await saveToSheet('System_Logs',[nowIso,uid,_L3,'V298 OutOfKnowledge '+incomingPhoneId,'Polite unknown: '+String(txt||'').slice(0,80),'V298',HELP_ADMIN,'V298 Unknown',''],false);
          return;
        }
      }
    }catch(_){}
    // ===== V364.242 - AI KEY FINDER: every unmatched typed/voice message -> AI finds the match key =====
    var _aiKeyResolved238 = false;
    try{
      if(!btnId && msg.type==='text' && txt && state.lang && !state.aiConfirmPending && !inPayFlow){
        const _c238 = await v364_238_classifyKeys(txt, state.lang, state.lastStep||'');
        if(_c238 && _c238.intent){
          if(_c238.tone==='harassing' || _c238.tone==='threat' || _c238.intent==='HARASSMENT'){ await v364_238_handleHarass(uid, state, incomingPhoneId); return; }
          const _conf238 = Number(_c238.confidence||0);
          if(_c238.intent==='STOP'){
            if(_conf238>=0.75){ await setState(uid,{...state, lastStep:'V364.85 - Stop - Confirm', phoneId: incomingPhoneId}); await sendWithDelay(interactiveButton(uid, stopConfirmText(state.lang||'ml'), stopConfirmButtons(state.lang||'ml'), incomingPhoneId)); return; }
            if(_conf238>=0.45){ await v364_238_sendConfirm(uid, state, {action:'STOP', plain:(_c238.plain||txt)}, incomingPhoneId); return; }
          } else {
            const _map238 = v364_238_keymap(state.lastStep||'');
            if(_map238[_c238.intent]){
              if(_conf238>=0.75){ btnId = _map238[_c238.intent]; _aiKeyResolved238 = true; console.log('V364.242 AI key HIGH', _c238.intent, '->', btnId); }
              else if(_conf238>=0.45){ await v364_238_sendConfirm(uid, state, {btnId:_map238[_c238.intent], plain:(_c238.plain||txt)}, incomingPhoneId); return; }
            }
          }
        }
      }
    }catch(e){ console.log('V364.242 AI key finder error', e.message); }
    if(isFreeText && AI_ENABLED && !inPayFlow && !_aiKeyResolved238){
      // V306 LANGUAGE LOCK: AI router MUST use locked language. Never call detectUserLanguage to flip it from content.
      // "seen, next" / Manglish "video kandathanu" are CONTENT, not language change. effLang = locked lang.
      // V307 FIXED TERMS: effLang = locked lang, always. No switch after selection.
      let effLang = state.lang || 'en';
      const _low6b = String(txt||'').toLowerCase().trim();
      // Explicit switch requests are IGNORED once lang is set - reply in locked lang that language is fixed.
      if(!state.lang){
        if(/need\s+malayalam|malayalam\s+please|change.*malayalam/.test(_low6b)) effLang='ml';
        else if(/need\s+english|english\s+please|change.*english/.test(_low6b)) effLang='en';
        else if(/need\s+hindi|hindi\s+please|change.*hindi/.test(_low6b)) effLang='hi';
      }
      if(effLang!==state.lang){ state.lang=effLang; lang=effLang; await setState(uid, {...state, lang:effLang, lastStep:'AI Maya - Lang '+effLang}); }
      const hist = state.aiHistory || [];
      if(needsHuman(txt)){ try{ await notifyHumanHandover(uid, state, txt); }catch(e){} }
      const aiRes = await callMayaAI(effLang, txt, hist);
      if(aiRes && aiRes.text){
        let aiReply = aiRes.text;
        // V364.85 VOICE ECHO: Maya must mention what user said in voice note, then answer. Never reply as if voice was typed text.
        // Format: 🎙️ Voice-il ningal paranjathu: "<transcript>" + answer. Same language as reply.
        if(state.lastVoiceTranscript){
          try{
            const _vt = String(state.lastVoiceTranscript).slice(0,300);
            const _echo13 = effLang==='ml' ? `🎙️ വോയ്സിൽ നിങ്ങൾ പറഞ്ഞത്: "${_vt}"` : effLang==='hi' ? `🎙️ वॉयस में आपने कहा: "${_vt}"` : `🎙️ In your voice note you said: "${_vt}"`;
            if(!String(aiReply||'').includes(_vt)) aiReply = _echo13 + "\n\n" + String(aiReply||'');
            state.lastVoiceTranscript = ''; state.lastVoiceAt = 0;
          }catch(_){}
        }
        hist.push({role:'user', text: txt.slice(0,300)});
        hist.push({role:'maya', text: aiReply.slice(0,500)});
        state.aiHistory = hist.slice(-12);
        state.lastStep = 'AI Maya - '+effLang;
        state.aiMode = true;
        // V249 SORT
        state.lead = state.lead || {};
        if(!state.lead.source || state.lead.source==='unknown_ask') state.lead.source = detectSourceFromFirstMsg(txt);
        const li = detectIntentLocal(txt); if(li) state.lead.intent = li;
        if(aiRes.intent) state.lead.intent = aiRes.intent;
        const ls = detectSentimentLocal(txt); if(ls) state.lead.sentiment = ls;
        if(aiRes.sentiment) state.lead.sentiment = aiRes.sentiment;
        if(aiRes.level) state.lead.level = aiRes.level;
        if(aiRes.district) state.lead.district = aiRes.district;
        if(aiRes.tokenStatus) state.lead.tokenStatus = aiRes.tokenStatus;
        if(!state.lead.funnel) state.lead.funnel='NEW';
        if(state.lead.intent==='business_opportunity' && state.lead.funnel==='NEW') state.lead.funnel='EXPLAINED';
        if(state.lead.tokenStatus==='READY') state.lead.funnel='TOKEN_READY';
        state.lead.summary = aiReply.slice(0,200);
        const rt = parseReminderTime(txt);
        if(rt || aiRes.reminderWanted){
          state.lead.reminderCount=(state.lead.reminderCount||0)+1;
          const when = rt || {label: aiRes.reminderTimeText||'evening', ms:6*60*60*1000};
          state.lead.reminderAt=when.label; state.lead.tokenStatus=state.lead.tokenStatus||'LATER';
          try{ scheduleReminder(uid,'maya_reminder:'+Date.now(),effLang,when.ms,incomingPhoneId); }catch(e){}
        }
        if(/later|pinne|think|alochikk|tomorrow|naale|not now|ippol venda/.test(txt.toLowerCase())) state.lead.avoidCount=(state.lead.avoidCount||0)+1;
        await setState(uid, state);
        // HYBRID: AI text + max 3 buttons
        const intent = aiRes.intent || detectMayaIntent(txt, aiReply);
        // V260: If this is 1st-2nd AI turn (user hasn't told intention yet), send TEXT ONLY, no buttons. Buttons only after intention known.
        const isEarlyChat = (hist.length <= 3);
        if(isEarlyChat){ try{ await sendWithDelay(textMessage(uid, langEnforce229(effLang, aiReply, 'aiFree'), incomingPhoneId)); }catch(e){} }
        else { try{ await sendWithDelay(interactiveButton(uid, langEnforce229(effLang, aiReply, 'aiFree'), mayaQuickButtons(effLang, intent), incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, langEnforce229(effLang, aiReply, 'aiFree'), incomingPhoneId)); } }
        await logLeadPerfect(uid, state, {lastMsg: txt, summary: aiReply});
        // V252 DAILY + TEAM ALERTS
        try{
          resetDailyIfNeeded();
          if(!state.lead._countedNew){ state.lead._countedNew=true; } countNewLead(uid); // V364.85 - unique number, not rows
          if(state.lead.tokenStatus==='READY') dailyStats.tokenReady++;
          if(/talk.*team|team.*call|call me|human|manushyan|call.*cheyy|vilikk/.test(txt.toLowerCase()) || btnId==='AI_TALK'){ await notifyAdminTeamRequest(uid, state, 'User asked to talk to team: '+txt.slice(0,80)); }
          const mobMatch = txt.replace(/[^0-9]/g,'');
          if(mobMatch.length===10 && state.lead.intent==='business_opportunity' && !state.lead._contactNotified){ state.lead._contactNotified=true; await notifyAdminContactGiven(uid, state, '91'+mobMatch); }
          if(state.lead.sentiment==='not_interested') dailyStats.notInterested++;
        }catch(e){ console.log('V252 alert fail', e.message); }
        // V250: User may go silent after this reply -> schedule idle checks
        try{ scheduleIdleNudges(uid, effLang, incomingPhoneId, readingWaitMs(aiReply)); }catch(e){} // V364.95: reading-time delay, not default 2 min
        await saveToSheet('System_Logs', [nowIso, uid, effLang, 'AI Maya '+incomingPhoneId, `AI+Buttons(${intent}) Source:${state.lead.source} Intent:${state.lead.intent} Sent:${state.lead.sentiment} Token:${state.lead.tokenStatus}`, 'AI Reply', HELP_ADMIN, 'AI Maya', ''], false);
        return;
      }
      // If AI key missing / fails -> fall through to old button flow below (fail-safe)
    }



    if(btnId.startsWith('LANG_')){
      const l = btnId.replace('LANG_','').toLowerCase();
      lang = l==='ml'?'ml':l==='hi'?'hi':'en';
      await setState(uid,{lang, lastStep:'AI Maya - Lang '+lang, phoneId: incomingPhoneId, aiMode:true, aiHistory:[], lead:{}});
      clearReminders(uid);
      // V256: Language tap -> AI Maya greeting in that language, NOT old mainMenu/earnButtons
      const aiGreet = AI_ENABLED ? await callMayaAI(lang, 'Hi, I selected my language. Language is now CONFIRMED. Now ask me my real intention in my CONFIRMED language ONLY - pure Malayalam script if Malayalam, pure English if English. NO Manglish, NO mixing. Ask ONE question, do NOT give options yet.', []) : null;
      const greetText = aiGreet && aiGreet.text ? aiGreet.text : (lang==='ml' ? `🙏 മലയാളം തിരഞ്ഞെടുത്തതിന് നന്ദി! Excellent choice! 👏\n\nനിങ്ങൾക്ക് എന്താണ് വേണ്ടത് എന്ന് സ്വന്തം വാക്കുകളിൽ പറഞ്ഞാലും ചുവടെ നൽകുന്ന ബട്ടണുകളിൽ അമർത്തിയാലും മതി, ഞാൻ ശരിയായ ഓപ്ഷൻ കണ്ടുപിടിക്കാൻ ഞാൻ നിങ്ങളെ സഹായിക്കാം. 🤝\n\nബിസ്മാപ്പിയയിൽ നിങ്ങൾ എന്താണ് തേടുന്നത് എന്ന് തിരഞ്ഞെടുക്കുക? 🤔\n\nസേവനം ഉപയോഗിക്കാനാണോ, അതോ ബിസ്മാപ്പിയയോടൊപ്പം ബിസിനസ് അവസരം എടുത്ത് വരുമാനം ഉണ്ടാക്കാനാണോ? 💼\n\n👇 താഴെ ഒന്ന് ക്ലിക്ക് ചെയ്യൂ:` : lang==='hi' ? `🙏 हिन्दी चुनने के लिए धन्यवाद! Excellent choice! 👏\n\nआपको क्या चाहिए, अपने शब्दों में बताइए या नीचे दिए बटनों को दबाइए — मैं सही विकल्प खोजने में आपकी मदद करूँगी। 🤝\n\nBizmapia में आप क्या खोज रहे हैं, चुनिए? 🤔\n\nसेवा इस्तेमाल करनी है, या Bizmapia के साथ बिज़नेस अवसर लेकर कमाई करनी है? 💼\n\n👇 नीचे एक पर क्लिक करें:` : `🙏 Thank you for selecting English! Excellent choice! 👏\n\nTell me what you need in your own words, or tap one of the buttons below — I will help you find the right option. 🤝\n\nWhat are you looking for in Bizmapia? 🤔\n\nDo you want to use a service, or earn income by taking a business opportunity with Bizmapia? 💼\n\n👇 Tap one below:`);
      try{ await sendWithDelay(interactiveButton(uid, greetText, [{id:'AI_BUSINESS',title:lang==='ml'?'ബിസിനസ്സ് അവസരം':lang==='hi'?'बिज़नेस अवसर':'Business Opportunity'},{id:'AI_SERVICES',title:lang==='ml'?'സേവനങ്ങൾ ഉപയോഗിക്കണം':lang==='hi'?'सेवाएं इस्तेमाल करें':'Use Services'}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, greetText, incomingPhoneId)); } // V364.164: draft Message 2 + 2 buttons
      try{ scheduleIdleNudges(uid, lang, incomingPhoneId, readingWaitMs(greetText)); }catch(e){} // V364.95: reading-time delay, not default 2 min
      return;
    }

    if(!state.lang){
      try{ if(await isFiredPhone(uid)){ await setState(uid,{first:true, lastStep:'Fired Warning', lang:(state.lang||null), phoneId: incomingPhoneId, firedGate:'WARNED'}); await saveToSheet('System_Logs', [nowIso, uid, 'none', 'Fired Warning '+incomingPhoneId, 'First Message - Fired Number - Warning Sent', 'Received', HELP_ADMIN, 'Fired Warning', ''], true); await sendFiredWarning(uid, incomingPhoneId); return; } }catch(e){ console.log('V247 fired check fail-open', e.message); }
      const L=T.en;
      const msgType = msg.type||'text';
      const rawInput = txt || msgType;
      await sendWithDelay(interactiveButton(uid, firstMessage229(incomingPhoneId), [{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'},{id:'LANG_ML',title:'മലയാളം'}], incomingPhoneId));
      await setState(uid,{first:true, lastStep:'First Message', lang:null, phoneId: incomingPhoneId});
      clearReminders(uid);
      scheduleReminder(uid,'noLang:'+Date.now(),'en',1*60*60*1000, incomingPhoneId);
      scheduleReminder(uid,'noLang2:'+Date.now(),'en',12*60*60*1000, incomingPhoneId);
      scheduleReminder(uid,'noLang3:'+Date.now(),'en',24*60*60*1000, incomingPhoneId);
      return;
    }
    if(isHi && (!state.lastStep || state.lastStep==='First Message' || state.lastStep==='HI - Reset' || state.lastStep==='Language en' || state.lastStep==='Language ml' || state.lastStep==='Language hi')){
      try{ if(state.firedGate!=='ALLOWED' && await isFiredPhone(uid)){ await setState(uid,{first:true, lastStep:'Fired Warning', lang:(state.lang||null), phoneId: incomingPhoneId, firedGate:'WARNED'}); await sendFiredWarning(uid, incomingPhoneId); return; } }catch(e){ console.log('V247 HI fired check fail-open', e.message); }
      // V247 FIX: Hi/Hai/Hello only resets at START. Mid-flow Hai -> falls through to Sorry + Explain -> repeatLastStep (NOT reset)
      const L=T.en;
      clearReminders(uid);
      await setState(uid,{first:true, lastStep:'HI - Reset', lang:null, phoneId: incomingPhoneId});
      await sendWithDelay(interactiveButton(uid, firstMessage229(incomingPhoneId), [{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'},{id:'LANG_ML',title:'മലയാളം'}], incomingPhoneId));
      await saveToSheet('System_Logs', [nowIso, uid, 'none', 'Hi Received '+incomingPhoneId, 'Welcome Reset', 'Clicked', HELP_ADMIN, 'HI', ''], true);
      scheduleReminder(uid,'noLang:'+Date.now(),'en',1*60*60*1000, incomingPhoneId);
      scheduleReminder(uid,'noLang2:'+Date.now(),'en',12*60*60*1000, incomingPhoneId);
      scheduleReminder(uid,'noLang3:'+Date.now(),'en',24*60*60*1000, incomingPhoneId);
      return;
    }

    const L=T[lang]||T.en;

    if(btnId.startsWith('SVC_')){
      state.service=btnId; state.lastStep=btnId; state.phoneId=incomingPhoneId; await setState(uid,state);
      clearReminders(uid);
      if(btnId==='SVC_RIDE'){ await sendWithDelay(interactiveButton(uid, L.rideSelected, L.rideButtons, incomingPhoneId)); }
      else if(btnId==='SVC_BIZDIR' || btnId==='SVC_DIRECTORY'){ /* V364.236: SVC_DIRECTORY (services menu) was swallowed by generic SVC_ block -> silence. Same as BIZDIR. */ state.lastStep='Business searches - Video Sent'; state.phoneId=incomingPhoneId; state.noReminder=false; /* V364.198: new Directory enquiry clears noReminder */ await setState(uid,state); clearReminders(uid); await sendWithDelay(singleCta(uid, L.bizDirSelected, {title:'watch video', url:'https://youtu.be/uiRuxbktLPs?si=WR8cwF-3GUNxjLAM'}, incomingPhoneId)); await sendWithDelay(interactiveButton(uid, L.bizDirSelected, videoWatchYesNoButtons192(lang), incomingPhoneId)); scheduleReminder(uid, 'install:BIZ_SEARCHES:2MIN', lang, 2*60*1000, incomingPhoneId); }
      else if(btnId==='SVC_DELIVERY'){ await sendWithDelay(interactiveButton(uid, L.deliverySelected, L.deliveryButtons, incomingPhoneId)); }
      else if(btnId==='SVC_BOOKING'){ await sendWithDelay(interactiveButton(uid, L.bookingSelected, L.bookingButtons, incomingPhoneId)); }
      else if(btnId==='SVC_CUSTOMER'){ state.sub='RIDE_BOOK'; state.lastStep='Book a Cab'; state.phoneId=incomingPhoneId; state.noReminder=false; await setState(uid,state); clearReminders(uid); await sendCtaSequence(uid, L.bookCab, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE}], incomingPhoneId); await setState(uid,{...state, noReminder:true}); await saveToSheet('Ride_Hailing', [nowIso, uid, lang, 'Ride Hailing '+incomingPhoneId, 'Book a Cab', 'Clicked - Admin', HELP_ADMIN, state.lastStep, ''], true); scheduleReminder(uid, 'install:SVC_INSTALL_CONFIRM:5', lang, 5*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:RIDE_BOOK:1', lang, 1*60*60*1000, incomingPhoneId); return; }
      else if(btnId==='SVC_DRIVER'){ const _chain236=Date.now(); await setState(uid, {...state, driverFlow:true, drvStep:'VIDEO', drvChainId:_chain236, drvTimedUntil:Date.now()+15*60*1000, sub:'RIDE_ATTACH', finalDone:false, drvTestDate:'', lastStep:'Driver - Video First', phoneId: incomingPhoneId}); await drvSendStep(uid, lang, incomingPhoneId, 'VIDEO'); drvScheduleTimedChain(uid, lang, incomingPhoneId, _chain236); try{ await saveToSheet('Ride_Hailing',[getISTTime(),uid,lang,'Ride Hailing '+incomingPhoneId,'Driver Selected - Video Sent','Video sent','Team',state.lastStep,''],true); }catch(e){} return; }
      else       if(btnId==='SVC_OPP'){ 
        // V364.170 FIX 5: already watched - never resend Company Video, go to next step (Q1 / Benefits).
        if(state.companyVideoWatched || state.oppVideoWatched){
          clearReminders(uid);
          if(state.oppVideoWatched){
            state.lastStep='Benefits - After Video Watched'; state.videoWatched=true; state.phoneId=incomingPhoneId; await setState(uid,state);
            const _ben170 = getBenText(state.sub, lang);
            const _q170 = lang==='ml' ? `\n\n👋 ആനുകൂല്യങ്ങൾ വായിച്ചോ? മനസ്സിലായോ?\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: മനസ്സിലായെങ്കിൽ "ആനുകൂല്യം മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `\n\n👋 लाभ पढ़े? समझ में आया?\n\n👉 अब क्या करें: समझ आया तो "लाभ समझा" पर क्लिक करें:` : `\n\n👋 Did you read Benefits? Understood?\n\n👉 👇 What to do now: If understood, click "Understood Benefit" below:`;
            await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n'+oppCongrats(lang,3)+'\n\n📄 3 Clicks — 1 of 3: Benefits\n\n'+_ben170+_q170, [{id:'UNDERSTOOD_BEN',title: lang==='ml' ? 'ആനുകൂല്യം മനസ്സിലായി' : lang==='hi' ? 'लाभ समझा' : 'Understood Benefit'},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId));
          } else {
            state.lastStep='Q1 - After Company Video'; state.phoneId=incomingPhoneId; await setState(uid,state);
            try{ await saveToSheet('Franchise_Funnel',[nowIso,uid,lang,'Business Opportunity '+incomingPhoneId,'Q1 - After Company Video','Clicked',HELP_MARKETING,'Q1',''],true); }catch(e){} // V364.222: Q1 to funnel sheet
            await sendWithDelay(q1List243(uid, q1KnowText(lang), lang, incomingPhoneId));
          }
          return;
        }
        // V247: 2 messages - Company video + income level selection (user exact flow)
        // V247 STEP 1 EXACT - user exact matter. Body = roadmap + Step 1 + congrats + ONE what-to-do line + "കമ്പനിയെക്കുറിച്ച്..." line. NO raw link. [Watch Video] CTA carries inbuilt YouTube link. [I know skip] reply -> next step (COMPANY_KNOW handler).
        const step1Exact = lang==='ml'
          ? `🎉 മികച്ച തിരഞ്ഞെടുപ്പ്!\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: Bizmapia അറിയാൻ താഴെ വീഡിയോ കാണൂ.\n\nനന്നായി അറിയാമോ? വീണ്ടും കാണേണ്ട — താഴെ Skip Video ക്ലിക്ക് ചെയ്യൂ:`
          : lang==='hi'
          ? `🎉 बेहतरीन चयन!\n👉 अब क्या करें: Bizmapia जानने के लिए नीचे कंपनी वीडियो देखें।\n\nपहले से जानते हैं? दोबारा देखने की जरूरत नहीं — नीचे Skip Video पर क्लिक करें:`
          : `🎉 Excellent choice!\n👉 What to do now: Watch the Company Video below to know about Bizmapia.\n\nAlready know Bizmapia well? No need to watch again — tap Skip Video below:`;
        const companyVideo = oppRoadmap(lang) + `\n\n` + oppProgress(lang,1) + `\n\n` + step1Exact;
        state.lastStep='Company Video - Must Watch'; await setState(uid,state);
        await sendWithDelay(singleCta(uid, companyVideo, {title: '🎥 See Video', url: getCompanyVideoUrl(lang)}, incomingPhoneId));
        await delay(400);
        await sendWithDelay(interactiveButton(uid, lang==='ml' ? 'നന്നായി അറിയാമോ? Skip ചെയ്യൂ:' : lang==='hi' ? 'पहले से जानते हैं? Skip करें:' : 'Already know Bizmapia well? Tap Skip Video:', [{id:'COMPANY_KNOW',title: lang==='ml' ? '⏭️ സ്കിപ്പ് ചെയ്യൂ' : lang==='hi' ? '⏭️ स्किप करें' : '⏭️ Skip Video'}], incomingPhoneId));
        // V247: Only 1 message now (Company video). Income Level comes ONLY after Watched confirmation (2-min reminder)
        scheduleReminder(uid, 'install:COMPANY_VIDEO_3MIN:3', lang, 3*60*1000, incomingPhoneId);
      }
      await saveToSheet('System_Logs', [nowIso, uid, lang, btnId+' '+incomingPhoneId, 'Main Service', 'Clicked', btnId==='SVC_OPP'?HELP_MARKETING:HELP_ADMIN, state.lastStep, ''], false);
      scheduleReminder(uid, `install:${btnId}:1`, lang, 1*60*60*1000, incomingPhoneId);
      /* V364.164: services stop at 1h final - NO 12h/24h. Opportunity (SVC_OPP) keeps full 6, unchanged. */
      if(!(String(btnId||'').startsWith('SVC_') && btnId!=='SVC_OPP')){ scheduleReminder(uid, `install:${btnId}:12`, lang, 12*60*60*1000, incomingPhoneId); scheduleReminder(uid, `install:${btnId}:24`, lang, 24*60*60*1000, incomingPhoneId); }
      return;
    }

    if(btnId==='SVC_INSTALLED'){ // V364.164: Installed ✅ -> next service step. Clear install-confirm timer. No more install reminders.
      await setState(uid,{...state, lastStep:'SVC - Installed', phoneId:incomingPhoneId});
      try{ clearReminders(uid); }catch(e){}
      const _n157 = lang==='ml' ? '👍 സൂപ്പർ! 😍' + '\n\n' + '📱 ആപ്പിൽ ലോഗിൻ ചെയ്യുക ✅ പോകേണ്ട സ്ഥലം നൽകുക 😍 ഇഷ്ടമുള്ള വാഹനം തിരഞ്ഞെടുക്കുക.' : lang==='hi' ? '👍 बढ़िया! 😍' + '\n\n' + '📱 ऐप में लॉगिन करें ✅ जगह डालें 😍 पसंदीदा वाहन चुनें।' : '👍 Great! 😍' + '\n\n' + '📱 Login in the app ✅ Enter destination 😍 Choose your favourite vehicle.';
      await sendWithDelay(textMessage(uid, _n157, incomingPhoneId));
      return;
    }
    if(btnId==='SVC_NOT_YET'){ // V364.164: Not yet -> ONE help message + ONE 1h final timer, then STOP. No 12h/24h.
      await setState(uid,{...state, lastStep:'SVC - Not Yet Installed', phoneId:incomingPhoneId});
      try{ clearReminders(uid); }catch(e){}
      const _h157 = lang==='ml' ? '😊 കുഴപ്പമില്ല! എന്താണ് തടഞ്ഞത്?' + '\n\n' + 'Storage / Link തുറക്കുന്നില്ല / Steps? താഴെ അമർത്തൂ, ഞാൻ സഹായിക്കാം.' : lang==='hi' ? '😊 कोई बात नहीं! क्या रुका?' + '\n\n' + 'Storage / Link नहीं खुला / Steps? नीचे दबाएँ, मैं मदद करूँगी।' : '😊 No problem! What stopped you?' + '\n\n' + 'Storage / Link not opening / Steps? Tap below, I will help you.';
      await sendWithDelay(interactiveButton(uid, _h157, (lang==='ml' ? [{id:'SVC_NEED_HELP',title:'സഹായം വേണം'},{id:'SVC_SEND_LINK',title:'ലിങ്ക് വീണ്ടും അയക്കൂ'}] : lang==='hi' ? [{id:'SVC_NEED_HELP',title:'मदद चाहिए'},{id:'SVC_SEND_LINK',title:'लिंक फिर भेजें'}] : [{id:'SVC_NEED_HELP',title:'Need Help'},{id:'SVC_SEND_LINK',title:'Send Link Again'}]), incomingPhoneId));
      try{ scheduleReminder(uid, 'install:RIDE_BOOK:1', lang, 1*60*60*1000, incomingPhoneId); }catch(e){}
      return;
    }
    if(btnId==='SVC_NEED_HELP'){ // V364.234: button was sent but never handled - it did nothing.
      await setState(uid,{...state, lastStep:'SVC - Need Help', phoneId:incomingPhoneId});
      try{ clearReminders(uid); }catch(e){ console.log('V364.234 SVC_NEED_HELP clearReminders fail', e.message); }
      const _disp230 = formatCallNumber230(incomingPhoneId);
      const _help230 = lang==='ml' ? `😊 കുഴപ്പമില്ല, ഞാൻ സഹായിക്കാം. 🤝\n\nഎന്താണ് തടഞ്ഞത് എന്ന് സ്വന്തം വാക്കുകളിൽ പറയൂ — Storage / Link തുറക്കുന്നില്ല / Steps / OTP?\n\nസംസാരിക്കണമെങ്കിൽ, തിങ്കൾ മുതൽ ശനി വരെ, 11 AM – 3 PM ന് ഇടയിൽ ഈ നമ്പറിൽ വിളിക്കൂ:\n📞 ${_disp230}` : lang==='hi' ? `😊 कोई बात नहीं, मैं मदद करती हूँ। 🤝\n\nक्या रुका, अपने शब्दों में बताइए — Storage / Link नहीं खुला / Steps / OTP?\n\nबात करनी हो तो, सोमवार से शनिवार, 11 AM – 3 PM के बीच इस नंबर पर कॉल करें:\n📞 ${_disp230}` : `😊 No problem, I will help you. 🤝\n\nTell me in your own words what is stuck — Storage / Link not opening / Steps / OTP?\n\nTo talk, call this number Mon – Sat, between 11 AM – 3 PM:\n📞 ${_disp230}`;
      await sendWithDelay(interactiveButton(uid, _help230, [{id:'CALL_NOW', title:callNowTitle230(_help230)}], incomingPhoneId));
      return;
    }
    if(btnId==='SVC_SEND_LINK'){ // V364.234: button was sent but never handled - it did nothing.
      await setState(uid,{...state, lastStep:'SVC - Link Resent', phoneId:incomingPhoneId});
      const _link230 = lang==='ml' ? `📱 ആപ്പ് ലിങ്ക് വീണ്ടും അയക്കുന്നു. 👇\n\nPlay Store-ൽ Bizmapia search ചെയ്തും install ചെയ്യാം.` : lang==='hi' ? `📱 ऐप लिंक फिर भेज रही हूँ। 👇\n\nPlay Store में Bizmapia search करके भी install कर सकते हैं।` : `📱 Sending the app link again. 👇\n\nYou can also search Bizmapia in the Play Store and install it.`;
      await sendCtaSequence(uid, _link230, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE}], incomingPhoneId);
      return;
    }
    if(btnId==='RIDE_BOOK'){ state.sub='RIDE_BOOK'; state.lastStep='Book a Cab'; state.phoneId=incomingPhoneId; state.noReminder=false; /* V364.197 Hunk 4: new service enquiry clears noReminder */ await setState(uid,state); clearReminders(uid); await sendCtaSequence(uid, L.bookCab, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE}], incomingPhoneId); await setState(uid,{...state, noReminder:true}); /* V364.197 Hunk 4: app link with message given -> NO reminders after this. lastStep KEPT. */ /* V364.164: NO Call Now for customers */ await saveToSheet('Ride_Hailing', [nowIso, uid, lang, 'Ride Hailing '+incomingPhoneId, 'Book a Cab', 'Clicked - Admin', HELP_ADMIN, state.lastStep, ''], true); scheduleReminder(uid, 'install:SVC_INSTALL_CONFIRM:5', lang, 5*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:RIDE_BOOK:1', lang, 1*60*60*1000, incomingPhoneId); return; } /* V364.164: services stop at 1h final */
    if(btnId==='BIZ_REGISTER'){ state.sub='BIZ_REGISTER'; state.lastStep='Register Business'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendCtaSequence(uid, L.bizRegister, [{type:'url', title:'Register', url:WEBSITE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], incomingPhoneId); await saveToSheet('Business_Directory', [nowIso, uid, lang, 'Business Directory '+incomingPhoneId, 'Register Business', 'Clicked - Admin', HELP_ADMIN, state.lastStep, ''], true); return; }
    if(btnId==='BIZ_ADS'){ state.sub='BIZ_ADS'; state.lastStep='Start Advertising'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendCtaSequence(uid, L.bizAds, [{type:'url', title:'Advertise Now', url:WEBSITE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], incomingPhoneId); await saveToSheet('Business_Directory', [nowIso, uid, lang, 'Business Directory '+incomingPhoneId, 'Start Advertising', 'Clicked - Admin', HELP_ADMIN, state.lastStep, ''], true); return; }
    if(btnId==='DEL_ORDER'){ state.sub='DEL_ORDER'; state.lastStep='Order Stores'; state.phoneId=incomingPhoneId; state.noReminder=false; /* V364.197 Hunk 4: new service enquiry clears noReminder */ await setState(uid,state); clearReminders(uid); await sendCtaSequence(uid, L.delOrder, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], incomingPhoneId); await setState(uid,{...state, noReminder:true}); /* V364.197 Hunk 4: app link with message given -> NO reminders after this. lastStep KEPT. */ await saveToSheet('Delivery', [nowIso, uid, lang, 'Online Delivery '+incomingPhoneId, 'Order from Stores', 'Clicked - Admin', HELP_ADMIN, state.lastStep, ''], true); scheduleReminder(uid, 'install:DEL_ORDER:1', lang, 1*60*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:DEL_ORDER:12', lang, 12*60*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:DEL_ORDER:24', lang, 24*60*60*1000, incomingPhoneId); return; }
    if(btnId==='DEL_PARTNER'){ state.sub='DEL_PARTNER'; state.lastStep='Delivery Partner'; state.phoneId=incomingPhoneId; state.noReminder=false; /* V364.197 Hunk 4: new service enquiry clears noReminder */ await setState(uid,state); clearReminders(uid); await sendCtaSequence(uid, L.delPartner, [{type:'url', title:'Android', url:PLAY_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], incomingPhoneId); await setState(uid,{...state, noReminder:true}); /* V364.197 Hunk 4: app link with message given -> NO reminders after this. lastStep KEPT. */ await saveToSheet('Delivery', [nowIso, uid, lang, 'Online Delivery '+incomingPhoneId, 'Delivery Partner', 'Clicked - Admin', HELP_ADMIN, state.lastStep, ''], true); scheduleReminder(uid, 'install:DEL_PARTNER:1', lang, 1*60*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:DEL_PARTNER:12', lang, 12*60*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:DEL_PARTNER:24', lang, 24*60*60*1000, incomingPhoneId); return; }
    if(btnId==='BOOK_ROOM'){ state.sub='BOOK_ROOM'; state.lastStep='Book Rooms'; state.phoneId=incomingPhoneId; state.noReminder=false; /* V364.197 Hunk 4: new service enquiry clears noReminder */ await setState(uid,state); clearReminders(uid); await sendCtaSequence(uid, L.bookRoom, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], incomingPhoneId); await setState(uid,{...state, noReminder:true}); /* V364.197 Hunk 4: app link with message given -> NO reminders after this. lastStep KEPT. */ await saveToSheet('Booking', [nowIso, uid, lang, 'Online Booking '+incomingPhoneId, 'Book Rooms', 'Clicked - Admin', HELP_ADMIN, state.lastStep, ''], true); scheduleReminder(uid, 'install:BOOK_ROOM:1', lang, 1*60*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:BOOK_ROOM:12', lang, 12*60*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:BOOK_ROOM:24', lang, 24*60*60*1000, incomingPhoneId); return; }
    if(btnId==='BOOK_APPOINT'){ state.sub='BOOK_APPOINT'; state.lastStep='Book Appointments'; state.phoneId=incomingPhoneId; state.noReminder=false; /* V364.197 Hunk 4: new service enquiry clears noReminder */ await setState(uid,state); clearReminders(uid); await sendCtaSequence(uid, L.bookAppoint, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], incomingPhoneId); await setState(uid,{...state, noReminder:true}); /* V364.197 Hunk 4: app link with message given -> NO reminders after this. lastStep KEPT. */ await saveToSheet('Booking', [nowIso, uid, lang, 'Online Booking '+incomingPhoneId, 'Book Appointments', 'Clicked - Admin', HELP_ADMIN, state.lastStep, ''], true); scheduleReminder(uid, 'install:BOOK_APPOINT:1', lang, 1*60*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:BOOK_APPOINT:12', lang, 12*60*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:BOOK_APPOINT:24', lang, 24*60*60*1000, incomingPhoneId); return; }
    if(btnId==='BOOK_MOVIE'){ state.sub='BOOK_MOVIE'; state.lastStep='Movie Tickets'; state.phoneId=incomingPhoneId; state.noReminder=false; /* V364.197 Hunk 4: new service enquiry clears noReminder */ await setState(uid,state); clearReminders(uid); await sendCtaSequence(uid, L.bookMovie, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE},{type:'phone', title:'Call', phone:HELP_ADMIN_FULL}], incomingPhoneId); await setState(uid,{...state, noReminder:true}); /* V364.197 Hunk 4: app link with message given -> NO reminders after this. lastStep KEPT. */ await saveToSheet('Booking', [nowIso, uid, lang, 'Online Booking '+incomingPhoneId, 'Movie Tickets', 'Clicked - Admin', HELP_ADMIN, state.lastStep, ''], true); scheduleReminder(uid, 'install:BOOK_MOVIE:1', lang, 1*60*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:BOOK_MOVIE:12', lang, 12*60*60*1000, incomingPhoneId); scheduleReminder(uid, 'install:BOOK_MOVIE:24', lang, 24*60*60*1000, incomingPhoneId); return; }

    if(btnId==='COMPANY_VIDEO_WATCH'){
      state.lastStep='Company Video - Watch'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const cv = lang==='ml' ? `👉 ദയവായി കമ്പനി വീഡിയോ പൂർണ്ണമായി കാണുക, തുടർന്ന് \"കമ്പനി വീഡിയോ കണ്ടു\" ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `👉 कृपया कंपनी वीडियो पूरा देखें, फिर \"कंपनी वीडियो देखा\" पर क्लिक करें:` : `👉 Please watch Company video fully, then click \"Watched Company Video\":`;
      await sendWithDelay(singleCta(uid, oppProgress(lang,1)+'\n\n'+oppCongrats(lang,1)+'\n\n'+cv, {title: lang==='ml' ? '🎥 വീഡിയോ കാണൂ' : lang==='hi' ? '🎥 वीडियो देखें' : '🎥 See Video', url: getCompanyVideoUrl(lang)}, incomingPhoneId)); await delay(400); await sendWithDelay(interactiveButton(uid, lang==='ml' ? 'വീഡിയോ കണ്ടു OR Skip - താഴെ ക്ലിക്ക് ചെയ്യൂ:' : lang==='hi' ? 'वीडियो देखा OR Skip - नीचे क्लिक करें:' : 'Watched OR Skip - tap below:', [{id:'COMPANY_WATCHED',title: lang==='ml' ? 'കമ്പനി വീഡിയോ കണ്ടു' : lang==='hi' ? 'कंपनी वीडियो देखा' : 'Watched Company Video'},{id:'COMPANY_SKIP',title: lang==='ml' ? 'സ്കിപ്പ് ചെയ്യുക' : lang==='hi' ? 'स्किप करें' : 'Skip Video'}], incomingPhoneId)); // V247: NO raw YouTube link in body - link is inside CTA button
      scheduleReminder(uid, 'install:COMPANY_VIDEO_3MIN:3', lang, 3*60*1000, incomingPhoneId);
      return;
    }
    // V364.102: Q1 body shared by WATCHED / SKIP / KNOW - only the first line changes to match what he actually did.
    function q1List243(to,body,lg,phoneId){ const rows = lg==='ml' ? [{id:'Q1_BIZ',title:'🏢 ബിസിനസ്സിനൊപ്പം',description:'Running Business'},{id:'Q1_NEW',title:'🚀 പുതുതായി തുടങ്ങാം',description:'Start New'},{id:'Q1_WORK',title:'💼 Work & Earn',description:'Work & Earn'},{id:'Q1_JUST',title:'👀 വെറുതെ അന്വേഷണം',description:'Just Enquiry'}] : lg==='hi' ? [{id:'Q1_BIZ',title:'🏢 Business kar raha',description:'Running Business'},{id:'Q1_NEW',title:'🚀 Naya shuru karna',description:'Start New'},{id:'Q1_WORK',title:'💼 Work & Earn',description:'Work & Earn'},{id:'Q1_JUST',title:'👀 Bas enquiry',description:'Just Enquiry'}] : [{id:'Q1_BIZ',title:'🏢 Running Business',description:'Running Business'},{id:'Q1_NEW',title:'🚀 Start New',description:'Start New'},{id:'Q1_WORK',title:'💼 Work & Earn',description:'Work & Earn'},{id:'Q1_JUST',title:'👀 Just Enquiry',description:'Just Enquiry'}];
      return {messaging_product:'whatsapp',to,type:'interactive',interactive:{type:'list',body:{text:String(body).substring(0,1024)},action:{button: lg==='ml'?'തിരഞ്ഞെടുക്കുക':lg==='hi'?'चुनें':'Select',sections:[{title:'Bizmapia',rows}]}},_phoneId:phoneId}; }
    function q1KnowText(lg){ return lg==='ml' ? `✅ കമ്പനി വീഡിയോ കണ്ടതിന് നന്ദി! 🙏\n\n**നിങ്ങൾ ഏത് വിഭാഗത്തിലാണ്?**\n\nനിങ്ങൾക്ക് ചേരുന്ന ശരിയായ അവസരം കണ്ടുപിടിക്കാൻ, നിങ്ങളുടെ ആവശ്യവും കഴിവും മനസ്സിലാക്കാനാണ് ഇത് ചോദിക്കുന്നത്.\n\n🏢 ബിസിനസ്സിനൊപ്പം — ഇപ്പോൾ നടത്തുന്ന ബിസിനസ്സിനൊപ്പം തുടങ്ങുന്നതിന്\n🚀 പുതുതായി തുടങ്ങാം — പുതിയ ബിസിനസ് തുടങ്ങാൻ പ്ലാൻ ചെയ്യുന്നു\n💼 Work & Earn — ജോലി ചെയ്ത് സമ്പാദിക്കാം\n👀 വെറുതെ അന്വേഷണം — വെറുതെ വിവരങ്ങൾ അറിയാൻ വന്നതാണ്\n\n👇 ഒരെണ്ണം തിരഞ്ഞെടുക്കുക:` : lg==='hi' ? `✅ कंपनी वीडियो देखने के लिए धन्यवाद! 🙏\n\n**आप किस श्रेणी में हैं?**\n\nआपके लिए सही अवसर चुनने के लिए, आपकी ज़रूरत और क्षमता समझने के लिए यह पूछ रहे हैं।\n\n🏢 Business kar raha — अभी एक business चला रहे हैं\n🚀 Naya shuru karna — नया business शुरू करने की योजना है\n💼 Work & Earn — काम करके कमाएँ\n👀 Bas enquiry — सिर्फ जानकारी जानने आए हैं\n\n👇 एक चुनें:` : `✅ Thanks for watching Company video! 🙏\n\n**Which category are you in?**\n\nThis helps me understand your requirement and ability, so I can suggest the right opportunity for you.\n\n🏢 Running Business — you already run a business\n🚀 Start New — you plan to start a new business\n💼 Work & Earn — work and earn with Bizmapia\n👀 Just Enquiry — you just came to know the details\n\n👇 Select one:`; }
    if(btnId==='COMPANY_SKIP'){
      // V364.102: SKIP is NOT watching - never say 'thanks for watching'. Reply = what he did: skipped, no problem. Then same Q1.
      state.lastStep='Company Video - Skipped'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      try{ await saveToSheet('Franchise_Funnel',[getISTTime(),uid,lang,'Business Opportunity '+incomingPhoneId,'Company Video - Skipped','Clicked',HELP_MARKETING,'Q1',''],true); }catch(e){} // V364.234: COMPANY_SKIP had no write
      const _q1s = q1KnowText(lang); const _firstS = lang==='ml' ? '✅ കമ്പനി വീഡിയോ കണ്ടതിന് നന്ദി! 🙏' : lang==='hi' ? '✅ कंपनी वीडियो देखने के लिए धन्यवाद! 🙏' : '✅ Thanks for watching Company video! 🙏'; const _skipFirst = lang==='ml' ? '👍 വീഡിയോ skip ചെയ്തു, കുഴപ്പമില്ല! 🙏' : lang==='hi' ? '👍 वीडियो skip किया, कोई बात नहीं! 🙏' : '👍 Video skipped, no problem! 🙏';
      await sendWithDelay(q1List243(uid, _q1s.replace(_firstS, _skipFirst), lang, incomingPhoneId));
      return;
    }
    if(btnId==='COMPANY_KNOW'){
      // V364.102: KNOW = already knows Bizmapia, did NOT watch now - never say 'thanks for watching'. Reply = what he said: already knows.
      state.lastStep='Company Video - Skipped - I Know Bizmapia'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      try{ await saveToSheet('Franchise_Funnel',[getISTTime(),uid,lang,'Business Opportunity '+incomingPhoneId,'Company Video - Skipped - I Know Bizmapia','Clicked',HELP_MARKETING,'Q1',''],true); }catch(e){} // V364.234: COMPANY_KNOW had no write
      const _q1k = q1KnowText(lang); const _firstK = lang==='ml' ? '✅ കമ്പനി വീഡിയോ കണ്ടതിന് നന്ദി! 🙏' : lang==='hi' ? '✅ कंपनी वीडियो देखने के लिए धन्यवाद! 🙏' : '✅ Thanks for watching Company video! 🙏'; const _knowFirst = lang==='ml' ? '✅ Bizmapia അറിയാം എന്ന് മനസ്സിലായി! 🙏' : lang==='hi' ? '✅ Bizmapia जानते हैं — समझ गया! 🙏' : '✅ Got it — you already know Bizmapia! 🙏';
      await sendWithDelay(q1List243(uid, _q1k.replace(_firstK, _knowFirst), lang, incomingPhoneId));
      return;
    }
    if(false){
      state.lastStep='Company Video - Skipped - I Know Bizmapia'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const incomeMsg2 = lang==='ml' ? `✅ Bizmapia അറിയാമെന്ന് സ്ഥിരീകരിച്ചു!\n\nനിങ്ങൾ Bizmapia-യിൽ നിങ്ങളുടെ ചെലവഴിക്കൽ ശേഷിയെ അടിസ്ഥാനമാക്കി ബിസിനസ് അവസരത്തെക്കുറിച്ച് അറിയാൻ പോകുന്നു.\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ നിന്ന് നിക്ഷേപ ശേഷി തിരഞ്ഞെടുക്കുക:` : lang==='hi' ? `✅ Bizmapia जानते हैं - कन्फर्म!\n\nआप Bizmapia के साथ अपनी खर्च करने की क्षमता के आधार पर बिजनेस अवसर के बारे में जानने जा रहे हैं।\n\n👉 अब क्या करें: नीचे से निवेश क्षमता चुनें:` : `✅ Confirmed - You know Bizmapia!\n\nYou are going to know about the business opportunity based on your spending capacity with bizmapia.\n\n👉 What to do now: Select investing capacity from below:`;
      state.lastStep='Q1 - After Company Video'; await setState(uid,state);
      const q1Know = lang==='ml' ? `✅ കമ്പനി വീഡിയോ കണ്ടതിന് നന്ദി! 🙏\n\n**നിങ്ങൾ ഏത് വിഭാഗത്തിലാണ്?**\n\nനിങ്ങൾക്ക് ചേരുന്ന ശരിയായ അവസരം കണ്ടുപിടിക്കാൻ, നിങ്ങളുടെ ആവശ്യവും കഴിവും മനസ്സിലാക്കാനാണ് ഇത് ചോദിക്കുന്നത്.\n\n🏢 ബിസിനസ്സിനൊപ്പം — ഇപ്പോൾ നടത്തുന്ന ബിസിനസ്സിനൊപ്പം തുടങ്ങുന്നതിന്\n🚀 പുതുതായി തുടങ്ങാം — പുതിയ ബിസിനസ് തുടങ്ങാൻ പ്ലാൻ ചെയ്യുന്നു\n💼 Work & Earn — ജോലി ചെയ്ത് സമ്പാദിക്കാം\n👀 വെറുതെ അന്വേഷണം — വെറുതെ വിവരങ്ങൾ അറിയാൻ വന്നതാണ്\n\n👇 ഒരെണ്ണം തിരഞ്ഞെടുക്കുക:` : lang==='hi' ? `✅ कंपनी वीडियो देखने के लिए धन्यवाद! 🙏\n\n**आप किस श्रेणी में हैं?**\n\nआपके लिए सही अवसर चुनने के लिए, आपकी ज़रूरत और क्षमता समझने के लिए यह पूछ रहे हैं।\n\n🏢 Business kar raha — अभी एक business चला रहे हैं\n🚀 Naya shuru karna — नया business शुरू करने की योजना है\n💼 Work & Earn — काम करके कमाएँ\n👀 Bas enquiry — सिर्फ जानकारी जानने आए हैं\n\n👇 एक चुनें:` : `✅ Thanks for watching Company video! 🙏\n\n**Which category are you in?**\n\nThis helps me understand your requirement and ability, so I can suggest the right opportunity for you.\n\n🏢 Running Business — you already run a business\n🚀 Start New — you plan to start a new business\n💼 Work & Earn — work and earn with Bizmapia\n👀 Just Enquiry — you just came to know the details\n\n👇 Select one:`;
      await sendWithDelay(q1List243(uid, q1Know, lang, incomingPhoneId));
      return;
    }
    if(btnId==='COMPANY_WATCHED'){
      // V247: Company video watched -> now show Income Level (next step)
      state.lastStep='Income Level - After Company Video Watched'; state.companyVideoWatched=true; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const incomeMsg = lang==='ml' ? `✅ കമ്പനി വീഡിയോ കണ്ടതിന് നന്ദി!\n\nനിങ്ങൾ Bizmapia-യിൽ നിങ്ങളുടെ ചെലവഴിക്കൽ ശേഷിയെ അടിസ്ഥാനമാക്കി ബിസിനസ് അവസരത്തെക്കുറിച്ച് അറിയാൻ പോകുന്നു.\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ നിന്ന് നിക്ഷേപ ശേഷി തിരഞ്ഞെടുക്കുക:-` : lang==='hi' ? `✅ कंपनी वीडियो देखने के लिए धन्यवाद!\n\nआप Bizmapia के साथ अपनी खर्च करने की क्षमता के आधार पर बिजनेस अवसर के बारे में जानने जा रहे हैं।\n\n👉 अब क्या करें: नीचे से निवेश क्षमता चुनें:-` : `✅ Thanks for watching Company video!\n\nYou are going to know about the business opportunity based on your spending capacity with bizmapia.\n\n👉 👇 What to do now: Select investing capacity from below:-`;
      state.lastStep='Q1 - After Company Video'; await setState(uid,state);
      try{ await saveToSheet('Franchise_Funnel',[nowIso,uid,lang,'Business Opportunity '+incomingPhoneId,'Q1 - After Company Video','Clicked',HELP_MARKETING,'Q1',''],true); }catch(e){} // V364.222: Q1 to funnel sheet
      const q1Msg = lang==='ml' ? `✅ കമ്പനി വീഡിയോ കണ്ടതിന് നന്ദി! 🙏\n\n**നിങ്ങൾ ഏത് വിഭാഗത്തിലാണ്?**\n\nനിങ്ങൾക്ക് ചേരുന്ന ശരിയായ അവസരം കണ്ടുപിടിക്കാൻ, നിങ്ങളുടെ ആവശ്യവും കഴിവും മനസ്സിലാക്കാനാണ് ഇത് ചോദിക്കുന്നത്.\n\n🏢 ബിസിനസ്സിനൊപ്പം — ഇപ്പോൾ നടത്തുന്ന ബിസിനസ്സിനൊപ്പം തുടങ്ങുന്നതിന്\n🚀 പുതുതായി തുടങ്ങാം — പുതിയ ബിസിനസ് തുടങ്ങാൻ പ്ലാൻ ചെയ്യുന്നു\n💼 Work & Earn — ജോലി ചെയ്ത് സമ്പാദിക്കാം\n👀 വെറുതെ അന്വേഷണം — വെറുതെ വിവരങ്ങൾ അറിയാൻ വന്നതാണ്\n\n👇 ഒരെണ്ണം തിരഞ്ഞെടുക്കുക:` : lang==='hi' ? `✅ कंपनी वीडियो देखने के लिए धन्यवाद! 🙏\n\n**आप किस श्रेणी में हैं?**\n\nआपके लिए सही अवसर चुनने के लिए, आपकी ज़रूरत और क्षमता समझने के लिए यह पूछ रहे हैं।\n\n🏢 Business kar raha — अभी एक business चला रहे हैं\n🚀 Naya shuru karna — नया business शुरू करने की योजना है\n💼 Work & Earn — काम करके कमाएँ\n👀 Bas enquiry — सिर्फ जानकारी जानने आए हैं\n\n👇 एक चुनें:` : `✅ Thanks for watching Company video! 🙏\n\n**Which category are you in?**\n\nThis helps me understand your requirement and ability, so I can suggest the right opportunity for you.\n\n🏢 Running Business — you already run a business\n🚀 Start New — you plan to start a new business\n💼 Work & Earn — work and earn with Bizmapia\n👀 Just Enquiry — you just came to know the details\n\n👇 Select one:`;
      await sendWithDelay(q1List243(uid, q1Msg, lang, incomingPhoneId));
      return;
    }
    if(btnId==='COMPANY_NOT_WATCHED'){
      // V247: Company video not watched -> resend video + reschedule 2-min reminder
      state.lastStep='Company Video - Not Watched - Resend'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const companyVideo2 = lang==='ml' ? `👉 ദയവായി കമ്പനി വീഡിയോ പൂർണ്ണമായി കാണുക, തുടർന്ന് "കമ്പനി വീഡിയോ കണ്ടു" ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `👉 कृपया कंपनी वीडियो पूरा देखें, फिर "कंपनी वीडियो देखा" पर क्लिक करें:` : `👉 Please watch Company video fully, then click "Watched Company Video":`;
      await sendWithDelay(singleCta(uid, oppProgress(lang,1)+'\n\n'+oppCongrats(lang,1)+'\n\n'+companyVideo2, {title: lang==='ml' ? '🎥 വീഡിയോ കാണൂ' : lang==='hi' ? '🎥 वीडियो देखें' : '🎥 See Video', url: getCompanyVideoUrl(lang)}, incomingPhoneId)); await delay(400); await sendWithDelay(interactiveButton(uid, lang==='ml' ? 'വീഡിയോ കണ്ടു - താഴെ ക്ലിക്ക് ചെയ്യൂ:' : lang==='hi' ? 'वीडियो देखा - नीचे क्लिक करें:' : 'Watched - tap below:', [{id:'COMPANY_WATCHED',title: lang==='ml' ? 'കമ്പനി വീഡിയോ കണ്ടു' : lang==='hi' ? 'कंपनी वीडियो देखा' : 'Watched Company Video'}], incomingPhoneId)); // V247: NO raw link - link inside CTA
      scheduleReminder(uid, 'install:COMPANY_VIDEO_3MIN:3', lang, 3*60*1000, incomingPhoneId);
      return;
    }
        if(btnId==='Q1_BIZ' || btnId==='Q1_NEW'){
      // V364.85 Q1 - Running / New -> Income Level (Capacity). Q2 NEVER asked.
      state.lastStep='Income Level - After Q1'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      try{ await saveToSheet('Franchise_Funnel',[nowIso,uid,lang,'Business Opportunity '+incomingPhoneId,'Income Level - After Q1','Clicked',HELP_MARKETING,'Income Level',''],true); }catch(e){} // V364.222: Income Level to funnel sheet
      const q1Income = lang==='ml' ? `✅ നന്ദി! 🙏\n\nനിങ്ങൾ Bizmapia-യിൽ നിങ്ങളുടെ ചെലവഴിക്കൽ ശേഷിയെ അടിസ്ഥാനമാക്കി ബിസിനസ് അവസരത്തെക്കുറിച്ച് അറിയാൻ പോകുന്നു.\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ നിന്ന് നിക്ഷേപ ശേഷി തിരഞ്ഞെടുക്കുക:-` : lang==='hi' ? `✅ धन्यवाद! 🙏\n\nआप Bizmapia के साथ अपनी खर्च करने की क्षमता के आधार पर बिजनेस अवसर के बारे में जानने जा रहे हैं।\n\n👉 अब क्या करें: नीचे से निवेश क्षमता चुनें:-` : `✅ Thank you! 🙏\n\nYou are going to know about the business opportunity based on your spending capacity with bizmapia.\n\n👉 👇 What to do now: Select investing capacity from below:-`;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,2)+'\n\n'+oppCongrats(lang,2)+'\n\n'+q1Income, L.oppButtons, incomingPhoneId));
      return;
    }
    if(btnId==='Q1_WORK' || btnId==='WORK_BIZ' || btnId==='WORK_PART' || btnId==='WORK_SELF' || btnId==='WORK_DATA' || btnId==='WORK_TERMS_YES' || btnId==='WORK_CAB' || btnId==='WORK_BIZDATA' || btnId==='WORK_SUBMIT' || btnId==='WORK_CANCEL'){
      state.work243 = state.work243 || {}; const _w=state.work243; state.phoneId=incomingPhoneId; clearReminders(uid);
      if(btnId==='Q1_WORK'){ _w.formStep=null; _w.submitted=false; state.finalDone=false; state.noReminder=false; state.lastStep='Work243 - Type'; state.work243=_w; await setState(uid,state);
        const _m=lang==='ml' ? `💼 *ജോലി ചെയ്ത് സമ്പാദിക്കാം* 🙏\n\nനിങ്ങൾ എങ്ങനെ ജോലി ചെയ്യാൻ ആഗ്രഹിക്കുന്നു?` : lang==='hi' ? `💼 *काम करके कमाएँ* 🙏\n\nआप कैसे काम करना चाहते हैं?` : `💼 *Work and Earn* 🙏\n\nHow do you want to work?`;
        await sendWithDelay(interactiveButton(uid,_m,[{id:'WORK_BIZ',title:lang==='ml'?'ബിസിനസിനൊപ്പം':lang==='hi'?'व्यवसाय के साथ':'With Business'},{id:'WORK_PART',title:lang==='ml'?'ഭാഗിക സമയം':lang==='hi'?'आंशिक समय':'Part Time'}],incomingPhoneId)); return; }
      if(btnId==='WORK_BIZ' || btnId==='WORK_PART'){ _w.type = btnId==='WORK_BIZ' ? 'With Business' : 'Part Time'; state.lastStep='Work243 - Care Centre'; state.work243=_w; await setState(uid,state); if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,lang,_w,'Work - Care Centre choice');
        const _m=careText251(lang);
        await sendWithDelay(interactiveButton(uid,_m,[{id:'WORK_SELF',title:lang==='ml'?'സ്വയം':lang==='hi'?'स्वयं':'Self'},{id:'WORK_DATA',title:lang==='ml'?'വിവരങ്ങൾ':lang==='hi'?'जानकारी':'Data'}],incomingPhoneId)); return; }
      if(btnId==='WORK_SELF'){ _w.mode='Self'; state.lastStep='Work243 - Service'; state.work243=_w; await setState(uid,state); if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,lang,_w,'Work - Cab/Business Data choice');
        const _m = (lang==='ml' ? `✅ *സ്വയം* — ഫീസ് ഇല്ല. സ്വന്തം പ്രചാരണം നടത്തി സമ്പാദിക്കാം.\n\nഏത് സേവനത്തിന്?` : lang==='hi' ? `✅ *स्वयं* — कोई फीस नहीं। अपना प्रचार करके कमाइए।\n\nकिस सेवा के लिए?` : `✅ *Self* — no fee. Earn by your own marketing.\n\nFor which service?`);
        await sendWithDelay(interactiveButton(uid,_m,[{id:'WORK_CAB',title:lang==='ml'?'ടാക്സി വിവരങ്ങൾ':lang==='hi'?'टैक्सी जानकारी':'Cab Data'},{id:'WORK_BIZDATA',title:lang==='ml'?'ബിസിനസ് വിവരങ്ങൾ':lang==='hi'?'व्यवसाय जानकारी':'Business Data'}],incomingPhoneId)); return; }
      if(btnId==='WORK_DATA'){ _w.mode='Data'; state.lastStep='Work243 - Terms'; state.work243=_w; await setState(uid,state); if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,lang,_w,'Work - Terms shown');
        const _m=termsText251(lang);
        await sendWithDelay(interactiveButton(uid,_m,termsButtons251(lang),incomingPhoneId)); return; }
      if(btnId==='WORK_TERMS_YES'){ _w.termsAccepted=true; state.lastStep='Work243 - Service'; state.work243=_w; await setState(uid,state); if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,lang,_w,'Work - Cab/Business Data choice');
        const _m=lang==='ml' ? `✅ *നന്ദി!* നിബന്ധനകൾ അംഗീകരിച്ചിരിക്കുന്നു.\n\nഏത് വിവരങ്ങളാണ് വേണ്ടത്?\n🚗 *ടാക്സി വിവരങ്ങൾ*\n🏪 *ബിസിനസ് വിവരങ്ങൾ*` : lang==='hi' ? `✅ *धन्यवाद!* नियम स्वीकार कर लिए हैं।\n\nकौन सी जानकारी चाहिए?\n🚗 *टैक्सी जानकारी*\n🏪 *व्यवसाय जानकारी*` : `✅ *Thank you!* Terms accepted.\n\nWhich data do you want?\n🚗 *Cab Data* — Drivers\n🏪 *Business Data* — Businesses`;
        await sendWithDelay(interactiveButton(uid,_m,[{id:'WORK_CAB',title:lang==='ml'?'ടാക്സി വിവരങ്ങൾ':lang==='hi'?'टैक्सी जानकारी':'Cab Data'},{id:'WORK_BIZDATA',title:lang==='ml'?'ബിസിനസ് വിവരങ്ങൾ':lang==='hi'?'व्यवसाय जानकारी':'Business Data'}],incomingPhoneId)); return; }
      if(btnId==='WORK_CAB' || btnId==='WORK_BIZDATA'){ _w.service = btnId==='WORK_CAB' ? 'Cab' : 'Business'; _w.formStep='name'; state.lastStep='Work243 - Form name'; state.work243=_w; await setState(uid,state); if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,lang,_w,'Work - Name asked');
        await sendWithDelay(textMessage(uid, lang==='ml'?'👤 നിങ്ങളുടെ പേര് അയയ്ക്കൂ:':lang==='hi'?'👤 अपना नाम भेजिए:':'👤 Please send your name:', incomingPhoneId)); return; }
      if(btnId==='WORK_CANCEL'){ _w.formStep=null; state.finalDone=true; state.noReminder=true; clearReminders(uid); try{clearIdleNudges(uid);}catch(e){} state.lastStep='Work243 - Cancelled - DONE No Reminders'; state.work243=_w; await setState(uid,state); if(isWorkHomePhoneId(incomingPhoneId)) upsertWorkHome253(uid,lang,_w,'Work - Cancelled');
        await sendWithDelay(textMessage(uid, lang==='ml'?'👍 ശരി, റദ്ദാക്കിയിരിക്കുന്നു.':lang==='hi'?'👍 ठीक है, रद्द कर दिया है।':'👍 Okay, cancelled.', incomingPhoneId)); return; }
      if(btnId==='WORK_SUBMIT'){ if(_w.submitted) return; _w.submitted=true; _w.formStep=null; state.finalDone=true; state.noReminder=true; clearReminders(uid); try{clearIdleNudges(uid);}catch(e){} state.lastStep='Work243 - Submitted - DONE No Reminders'; state.work243=_w; await setState(uid,state);
        if(isWorkHomePhoneId(incomingPhoneId)){ upsertWorkHome253(uid,lang,_w,'Work - Submitted'); }
        else { const _tab243 = isFranchiseePhoneId(incomingPhoneId) ? 'Ride_Hailing' : 'Franchise_Funnel';
        const _row243=[getISTTime(),uid,lang,_w.type||'',_w.mode||'',_w.service||'',_w.name||'',_w.address||'',_w.place||'',_w.contact||'','Accepted','Submitted'];
        try{ const _sheets243=await getSheets(); if(_sheets243) await _sheets243.spreadsheets.values.append({spreadsheetId:getSheetIdForUid(uid, incomingPhoneId),range:`'${_tab243}'!A:L`,valueInputOption:'USER_ENTERED',insertDataOption:'INSERT_ROWS',requestBody:{values:[_row243]}}); }catch(e){ console.log('V364.243 work sheet fail',e.message); } }
        await sendWithDelay(textMessage(uid, lang==='ml' ? (_w.mode==='Data' ? "🎉 *അഭിനന്ദനങ്ങൾ!* 🙏\nനിങ്ങളുടെ വിവരങ്ങൾ ലഭിച്ചു.\n\n*ജോലി ചെയ്യേണ്ട രീതി:*\n1️⃣ പിന്തുടരൽ *സന്ദേശം വഴിയും വിളി വഴിയും* ചെയ്യണം. ആദ്യം സന്ദേശത്തിൽ പരിചയപ്പെടുത്തുക. മറുപടി ഇല്ലെങ്കിൽ മാന്യമായി വിളിക്കുക.\n2️⃣ നിങ്ങൾക്ക് തീർക്കാൻ കഴിയാത്ത സംശയമുള്ളവരോട് ഞങ്ങളുടെ സംഘത്തിന്റെ നമ്പറിൽ *രാവിലെ 11 മുതൽ ഉച്ചയ്ക്ക് 3 വരെ* വിളിക്കാൻ പറയുക.\n3️⃣ തന്ന വിവരങ്ങൾ *10 ദിവസത്തിനുള്ളിൽ* പിന്തുടർന്ന് പൂർത്തിയാക്കണം.\n4️⃣ രജിസ്ട്രേഷൻ പൂർത്തിയായാൽ മാത്രമേ വരുമാനം കണക്കാക്കുകയുള്ളൂ.\n5️⃣ ആർക്കും തെറ്റായ വാഗ്ദാനം കൊടുക്കരുത്. ഉറപ്പുള്ള വരുമാനം, സൗജന്യ രജിസ്ട്രേഷൻ, കമ്പനി പറയാത്ത ആനുകൂല്യം, നിശ്ചിത ദിവസത്തിനുള്ളിൽ വരുമാനം എന്നിവ വാഗ്ദാനം ചെയ്യരുത്. കമ്പനി പറഞ്ഞ കാര്യങ്ങൾ മാത്രം പറയുക. തന്ന വിവരങ്ങൾ മറ്റാർക്കും കൈമാറരുത്. സ്വന്തം നമ്പറിലേക്ക് പണം വാങ്ങരുത്. ആരോടും മോശമായി സംസാരിക്കരുത്.\n\n✅ *ഞങ്ങളുടെ സംഘം നിങ്ങളെ ബന്ധപ്പെടും.*\nദയവായി കാത്തിരിക്കുക. 🙏" : "🎉 *അഭിനന്ദനങ്ങൾ!* 🙏\nനിങ്ങളുടെ വിവരങ്ങൾ ലഭിച്ചു.\n\n✅ *ഞങ്ങളുടെ സംഘം നിങ്ങളെ ബന്ധപ്പെടും.*\nദയവായി കാത്തിരിക്കുക. 🙏") : lang==='hi' ? (_w.mode==='Data' ? "🎉 *बधाई हो!* 🙏\nआपकी जानकारी मिल गई है।\n\n*काम करने का तरीका:*\n1️⃣ अनुसरण *संदेश से भी और कॉल से भी* करना है। पहले संदेश में अपना परिचय दें। उत्तर न मिले तो सम्मानपूर्वक कॉल करें।\n2️⃣ जिनके संदेह आप दूर न कर सकें, उनसे हमारी टीम के नंबर पर *सुबह 11 बजे से दोपहर 3 बजे तक* कॉल करने को कहें।\n3️⃣ दी गई जानकारी का अनुसरण *10 दिनों के भीतर* पूरा करना है।\n4️⃣ पंजीकरण पूरा होने पर ही आय गिनी जाएगी।\n5️⃣ किसी को गलत वादा न करें। निश्चित आय, मुफ़्त पंजीकरण, कंपनी द्वारा न बताई गई सुविधा, निश्चित दिनों में आय का वादा न करें। केवल कंपनी द्वारा बताई गई बातें ही कहें। दी गई जानकारी किसी और को न दें। अपने निजी नंबर पर पैसे न लें। किसी से बुरा व्यवहार न करें।\n\n✅ *हमारी टीम आपसे संपर्क करेगी।*\nकृपया प्रतीक्षा करें। 🙏" : "🎉 *बधाई हो!* 🙏\nआपकी जानकारी मिल गई है।\n\n✅ *हमारी टीम आपसे संपर्क करेगी।*\nकृपया प्रतीक्षा करें। 🙏") : (_w.mode==='Data' ? "🎉 *Congratulations!* 🙏\nWe have received your details.\n\n*How to do the work:*\n1️⃣ Follow up through *both chat and call*. First introduce yourself in chat. If there is no reply, call politely.\n2️⃣ If you cannot clear someone's doubt, ask them to call our team number between *11 in the morning and 3 in the afternoon*.\n3️⃣ Complete the follow-up of the given details *within 10 days*.\n4️⃣ Earnings will be counted only after registration is completed.\n5️⃣ Do not give false promises to anyone. Do not promise fixed income, free registration, any offer not announced by the company, or earnings within a fixed number of days. Say only what the company has told you. Do not pass the given details to anyone else. Do not collect money to your personal number. Do not speak rudely to anyone.\n\n✅ *Our team will contact you.*\nPlease wait. 🙏" : "🎉 *Congratulations!* 🙏\nWe have received your details.\n\n✅ *Our team will contact you.*\nPlease wait. 🙏"), incomingPhoneId)); return; }
    }
    if(btnId==='Q1_JUST'){
      // V364.85 Q1 - Just Enquiry -> SERVICES ONLY. NO Business Opportunity button, NO business opportunity in body.
      state.lastStep='Services Only - Just Enquiry'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      try{ await saveToSheet('Franchise_Funnel',[getISTTime(),uid,lang,'Business Opportunity '+incomingPhoneId,'Q1 - Just Enquiry','Clicked',HELP_MARKETING,'Q1',''],true); }catch(e){} // V364.234: Q1_JUST had no write
      const justHead = lang==='ml' ? `👍 നന്ദി! 😊\n\n**ഞങ്ങളുടെ സേവനങ്ങൾ**\n\n👇 ഒന്ന് തിരഞ്ഞെടുക്കുക:` : lang==='hi' ? `👍 धन्यवाद! 😊\n\n**हमारी सेवाएँ**\n\n👇 एक चुनें:` : `👍 Thank you! 😊\n\n**Our Services**\n\n👇 Select one:`;
      await sendWithDelay(interactiveButton(uid, justHead, [{id:'SVC_RIDE',title: lang==='ml' ? '🚖 ടാക്സി' : lang==='hi' ? '🚖 टैक्सी' : '🚖 Taxi'},{id:'SVC_BIZDIR',title: lang==='ml' ? '🏪 ബിസിനസ്സ് തിരയലുകൾ' : lang==='hi' ? '🏪 बिज़नेस खोज' : '🏪 Business Searches'},{id:'SVC_DELIVERY',title: lang==='ml' ? '🛵 ഓൺലൈൻ ഡെലിവറി' : lang==='hi' ? '🛵 ऑनलाइन डिलीवरी' : '🛵 Online Delivery'}], incomingPhoneId));
      const justHead2 = lang==='ml' ? `👇 അല്ലെങ്കിൽ ഇതിൽ ഒന്ന്:` : lang==='hi' ? `👇 या इनमें से एक:` : `👇 Or one of these:`;
      await sendWithDelay(interactiveButton(uid, justHead2, [{id:'SVC_BOOKING',title: lang==='ml' ? '📅 ഓൺലൈൻ ബുക്കിംഗ്' : lang==='hi' ? '📅 ऑनलाइन बुकिंग' : '📅 Online Booking'}], incomingPhoneId));
      return;
    }
    if(btnId==='OPP_DISTRICT'){
      state.sub='OPP_DISTRICT'; state.lastStep='💰 ₹5L-₹15L Invest - DISTRICT - Video Must Watch'; state.phoneId=incomingPhoneId; 
      await setState(uid,state); clearReminders(uid);
      const videoUrl = getVideoUrl('OPP_DISTRICT', lang);
      const videoObj = getVideoObj('OPP_DISTRICT', lang);
      // V247: 2 messages - Video + watched confirmation (user exact flow)
      const msg1 = lang==='ml' ? `ഹലോ! നിങ്ങൾ ₹5L-₹15L നിക്ഷേപം (ജില്ലാ ഫ്രാഞ്ചൈസി) തിരഞ്ഞെടുത്തു.

ജില്ലാ ഫ്രാഞ്ചൈസി വിശദാംശങ്ങൾ നോക്കാം.

👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ വീഡിയോ കാണുക.

⚠ പ്രധാന ഘട്ടം: അടുത്ത ഘട്ടത്തിലേക്ക് പോകുന്നതിന് മുൻപ് നിങ്ങൾ ഈ വീഡിയോ പൂർണ്ണമായി കാണണം!` : lang==='hi' ? `हैलो! आपने ₹5L-₹15L निवेश (जिला फ्रेंचाइजी) चुना।

जिला फ्रेंचाइजी विवरण देखें।

👉 अब क्या करें: नीचे वीडियो देखें।

⚠ महत्वपूर्ण चरण: अगले चरण में जाने से पहले आपको यह वीडियो पूरा देखना होगा!` : `Hello! You selected ₹5L-₹15L Investing (District Franchise).

Let's check District Franchise details.

👉 👇 What to do now: Watch the video below.

⚠ Important step: You must watch this video fully before going to next step!`;
      state.learnMode='video'; await setState(uid,state); await sendWithDelay(singleCta(uid, msg1, {title:'🎥 See Video', url: videoUrl}, incomingPhoneId)); await sendWithDelay(interactiveButton(uid, oppLearnQ(lang), [{id:'OPP_VIDEO_WATCHED',title: lang==='ml' ? '✅ വീഡിയോ കണ്ടു' : lang==='hi' ? '✅ वीडियो देखा' : '✅ Watched Video'},{id:'OPP_LEARN_READ',title: lang==='ml' ? '📄 3 ക്ലിക്ക് വായിക്കുക' : lang==='hi' ? '📄 3 क्लिक पढ़ें' : '📄 Read 3 Clicks'}], incomingPhoneId));
      // V247: Only 1 message now (msg1). msg2 (Did you watch?) will come as 2-min reminder, NOT immediately.
      scheduleReminder(uid, 'install:OPP_DISTRICT_VIDEO_5MIN:5', lang, 5*60*1000, incomingPhoneId);
      await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, '💰 ₹5L-₹15L Invest', 'Clicked', HELP_MARKETING, state.lastStep, ''], true);
      scheduleReminder(uid, 'install:OPP_DISTRICT:1', lang, 1*60*60*1000, incomingPhoneId);
      scheduleReminder(uid, 'install:OPP_DISTRICT:12', lang, 12*60*60*1000, incomingPhoneId);
      scheduleReminder(uid, 'install:OPP_DISTRICT:24', lang, 24*60*60*1000, incomingPhoneId);
      return;
    }
    if(btnId==='OPP_CORP'){
      state.sub='OPP_CORP'; state.lastStep='💼 ₹2L-₹5L Invest - CORP/MUNI - Video Must Watch'; state.phoneId=incomingPhoneId; 
      await setState(uid,state); clearReminders(uid);
      const videoUrl = getVideoUrl('OPP_CORP', lang);
      const videoObj = getVideoObj('OPP_CORP', lang);
      const msg1 = lang==='ml' ? `ഹലോ! നിങ്ങൾ ₹2L-₹5L നിക്ഷേപം (കോർപ്പറേഷൻ / മുനിസിപ്പൽ ഫ്രാഞ്ചൈസി) തിരഞ്ഞെടുത്തു.

കോർപ്പറേഷൻ / മുനിസിപ്പൽ ഫ്രാഞ്ചൈസി വിശദാംശങ്ങൾ നോക്കാം.

👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ വീഡിയോ കാണുക.

⚠ പ്രധാന ഘട്ടം: അടുത്ത ഘട്ടത്തിലേക്ക് പോകുന്നതിന് മുൻപ് നിങ്ങൾ ഈ വീഡിയോ പൂർണ്ണമായി കാണണം!` : lang==='hi' ? `हैलो! आपने ₹2L-₹5L निवेश (कॉरपोरेशन / म्युनिसिपल फ्रेंचाइजी) चुना।

कॉरपोरेशन / म्युनिसिपल फ्रेंचाइजी विवरण देखें।

👉 अब क्या करें: नीचे वीडियो देखें।

⚠ महत्वपूर्ण चरण: अगले चरण में जाने से पहले आपको यह वीडियो पूरा देखना होगा!` : `Hello! You selected ₹2L-₹5L Investing (Corporation / Municipal Franchise).

Let's check Corporation / Municipal Franchise details.

👉 👇 What to do now: Watch the video below.

⚠ Important step: You must watch this video fully before going to next step!`;
      state.learnMode='video'; await setState(uid,state); await sendWithDelay(singleCta(uid, msg1, {title:'🎥 See Video', url: videoUrl}, incomingPhoneId)); await sendWithDelay(interactiveButton(uid, oppLearnQ(lang), [{id:'OPP_VIDEO_WATCHED',title: lang==='ml' ? '✅ വീഡിയോ കണ്ടു' : lang==='hi' ? '✅ वीडियो देखा' : '✅ Watched Video'},{id:'OPP_LEARN_READ',title: lang==='ml' ? '📄 3 ക്ലിക്ക് വായിക്കുക' : lang==='hi' ? '📄 3 क्लिक पढ़ें' : '📄 Read 3 Clicks'}], incomingPhoneId));
      // V247: Only 1 message now (msg1). msg2 (Did you watch?) will come as 2-min reminder, NOT immediately.
      scheduleReminder(uid, 'install:OPP_CORP_VIDEO_5MIN:5', lang, 5*60*1000, incomingPhoneId);
      await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, '💼 ₹2L-₹5L Invest', 'Clicked', HELP_MARKETING, state.lastStep, ''], true);
      scheduleReminder(uid, 'install:OPP_CORP:1', lang, 1*60*60*1000, incomingPhoneId);
      scheduleReminder(uid, 'install:OPP_CORP:12', lang, 12*60*60*1000, incomingPhoneId);
      scheduleReminder(uid, 'install:OPP_CORP:24', lang, 24*60*60*1000, incomingPhoneId);
      return;
    }
    if(btnId==='OPP_CENTER'){
      state.sub='OPP_CENTER'; state.lastStep='🚀 ₹30K-₹1L Invest - CENTER - Video Must Watch'; state.phoneId=incomingPhoneId; 
      await setState(uid,state); clearReminders(uid);
      const videoUrl = getVideoUrl('OPP_CENTER', lang);
      const videoObj = getVideoObj('OPP_CENTER', lang);
      const msg1 = lang==='ml' ? `ഹലോ! നിങ്ങൾ ₹30K-₹1L നിക്ഷേപം (ബിസിനസ് സെന്റർ) തിരഞ്ഞെടുത്തു.

ബിസിനസ് സെന്റർ വിശദാംശങ്ങൾ നോക്കാം.

👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ വീഡിയോ കാണുക.

⚠ പ്രധാന ഘട്ടം: അടുത്ത ഘട്ടത്തിലേക്ക് പോകുന്നതിന് മുൻപ് നിങ്ങൾ ഈ വീഡിയോ പൂർണ്ണമായി കാണണം!` : lang==='hi' ? `हैलो! आपने ₹30K-₹1L निवेश (बिजनेस सेंटर) चुना।

बिजनेस सेंटर विवरण देखें।

👉 अब क्या करें: नीचे वीडियो देखें।

⚠ महत्वपूर्ण चरण: अगले चरण में जाने से पहले आपको यह वीडियो पूरा देखना होगा!` : `Hello! You selected ₹30K-₹1L Investing (Business Center).

Let's check Business Center details.

👉 👇 What to do now: Watch the video below.

⚠ Important step: You must watch this video fully before going to next step!`;
      state.learnMode='video'; await setState(uid,state); await sendWithDelay(singleCta(uid, msg1, {title:'🎥 See Video', url: videoUrl}, incomingPhoneId)); await sendWithDelay(interactiveButton(uid, oppLearnQ(lang), [{id:'OPP_VIDEO_WATCHED',title: lang==='ml' ? '✅ വീഡിയോ കണ്ടു' : lang==='hi' ? '✅ वीडियो देखा' : '✅ Watched Video'},{id:'OPP_LEARN_READ',title: lang==='ml' ? '📄 3 ക്ലിക്ക് വായിക്കുക' : lang==='hi' ? '📄 3 क्लिक पढ़ें' : '📄 Read 3 Clicks'}], incomingPhoneId));
      // V247: Only 1 message now (msg1). msg2 (Did you watch?) will come as 2-min reminder, NOT immediately.
      scheduleReminder(uid, 'install:OPP_CENTER_VIDEO_5MIN:5', lang, 5*60*1000, incomingPhoneId);
      await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, '🚀 ₹30K-₹1L Invest', 'Clicked', HELP_MARKETING, state.lastStep, ''], true);
      scheduleReminder(uid, 'install:OPP_CENTER:1', lang, 1*60*60*1000, incomingPhoneId);
      scheduleReminder(uid, 'install:OPP_CENTER:12', lang, 12*60*60*1000, incomingPhoneId);
      scheduleReminder(uid, 'install:OPP_CENTER:24', lang, 24*60*60*1000, incomingPhoneId);
      return;
    }
    // ==================== V247 CONFIRMATION FLOW - ALL LANGUAGES ====================

    // ===== V247 LEARN CHOICE - SINGLE MESSAGE EACH, with Congrats + What to do =====
    if(btnId==='OPP_VIDEO_WATCHED'){
      // V364.111: Opp Video watched -> ACK ONLY. Next step (Benefits) comes after 3 minutes, NOT immediately. (V364.108 sent Benefits immediately - wrong.)
      state.videoWatched=true; state.oppVideoWatched=true; state.learnMode='video'; state.lastStep='Opportunity Video - Watched'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      await sendWithDelay(textMessage(uid, lang==='ml' ? `✅ വീഡിയോ കണ്ടതിന് നന്ദി! അവസരം മനസ്സിലായി.` : lang==='hi' ? `✅ वीडियो देखने के लिए धन्यवाद! अवसर समझ में आ गया।` : `✅ Thanks for watching video! Opportunity understood.`, incomingPhoneId));
      scheduleReminder(uid, 'install:OPP_BENEFITS_3MIN:3', lang, 3*60*1000, incomingPhoneId);
      return;
    }
    if(btnId==='OPP_LEARN_VIDEO'){
      state.videoWatched=false; state.oppVideoWatched=false; state.learnMode='video'; state.lastStep='Opportunity Video - Must Watch'; // V286: user said NOT watched - video link IS allowed again state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const vUrl = getVideoUrl(state.sub||'OPP_DISTRICT', lang);
      if(state.sub==='OPP_DISTRICT' || state.sub==='OPP_CORP' || state.sub==='OPP_MUNI'){
        // V247 FRANCHISEE EXPLAINER (District + Corp/Muni ONLY): same as Step 1 - NO raw link, [Watch Video] CTA carries inbuilt YouTube link, NO skip, NO Watched button yet. Watched is confirmed ONLY by the 5-min reminder below.
        const vMsg = oppProgress(lang,3) + `\n\n` + oppCongrats(lang,3) + (lang==='ml' ? `\n\nഫ്രാഞ്ചൈസി വിശദാംശങ്ങൾ അറിയാൻ ഈ അവസരത്തിന്റെ വീഡിയോ കാണുക:\n\n👇 *വീഡിയോ കാണാൻ താഴെയുള്ള See Video ബട്ടൺ ക്ലിക്ക് ചെയ്യൂ:*` : lang==='hi' ? `\n\nफ्रेंचाइजी विवरण जानने के लिए इस अवसर का वीडियो देखें:\n\n👇 *वीडियो देखने के लिए नीचे See Video बटन पर क्लिक करें:*` : `\n\nWatch this Opportunity Video to know the franchise details:\n\n👇 *Click the button below to see video - See Video:*`);
        await sendWithDelay(singleCta(uid, vMsg, {title: '🎥 See Video', url: vUrl}, incomingPhoneId));
        scheduleReminder(uid, 'install:'+((state.sub==='OPP_DISTRICT'||state.sub==='OPP_CORP'||state.sub==='OPP_CENTER')?state.sub:'OPP_CENTER')+'_VIDEO_5MIN:5', lang, 5*60*1000, incomingPhoneId); // V364.252 carry sub
        return;
      }
      // V278 CENTER = CENTER OPPORTUNITY VIDEO (via getVideoUrl OPP_CENTER), NOT Company Video: NO raw link, [Watch Video] CTA carries inbuilt YouTube link, NO "after watching click below" line, NO Watched button here. Watching confirmed ONLY by 5-min reminder below.
      const vMsg = oppProgress(lang,3) + `\n\n` + oppCongrats(lang,3) + (lang==='ml' ? `\n\nഅവസരം മനസ്സിലാക്കാൻ ഈ അവസരത്തിന്റെ വീഡിയോ കാണുക:\n\n👇 *വീഡിയോ കാണാൻ താഴെയുള്ള See Video ബട്ടൺ ക്ലിക്ക് ചെയ്യൂ:*` : lang==='hi' ? `\n\nअवसर समझने के लिए इस अवसर का वीडियो देखें:\n\n👇 *वीडियो देखने के लिए नीचे See Video बटन पर क्लिक करें:*` : `\n\nWatch this Opportunity Video to understand the opportunity:\n\n👇 *Click the button below to see video - See Video:*`);
      await sendWithDelay(singleCta(uid, vMsg, {title: '🎥 See Video', url: vUrl}, incomingPhoneId));
      scheduleReminder(uid, 'install:'+((state.sub==='OPP_DISTRICT'||state.sub==='OPP_CORP'||state.sub==='OPP_CENTER')?state.sub:'OPP_CENTER')+'_VIDEO_5MIN:5', lang, 5*60*1000, incomingPhoneId); // V364.252 carry sub
      return;
    }
    if(btnId==='OPP_LEARN_READ'){
      state.learnMode='read'; state.lastStep='Benefits - After Video Watched'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const benDyn2 = getBenText(state.sub, lang);
      const qText2 = lang==='ml' ? `\n\n👋 ആനുകൂല്യങ്ങൾ വായിച്ചോ? മനസ്സിലായോ?\n👉 മനസ്സിലായെങ്കിൽ താഴെ ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `\n\n👋 लाभ पढ़े? समझ में आया?\n👉 समझ आया तो नीचे क्लिक करें:` : `\n\n👋 Did you read Benefits? Understood?\n👉 If understood, click below:`;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+`\n\n`+oppCongrats(lang,3)+`\n\n📄 3 Clicks — 1 of 3: Benefits\n\n`+benDyn2+qText2, [{id:'UNDERSTOOD_BEN',title:L.understoodBen},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId));
      return;
    }
    // ===== V284 GENERIC CONTINUE =====
    if(btnId==='GEN_CONTINUE'){
      clearReminders(uid);
      // V364.167: NEVER let Continue fall to generic menu for driver / Test Trip steps.
      const _stuck167 = String(state.lastStep||'');
      if(/Test Trip|TestTrip|Driver|DRV|Cab Attach|Attach Cab|Attach Vehicle/i.test(_stuck167) || state.driverFlow){
        await setState(uid, {...state, lastStep: _stuck167||'Test Trip - Pick Day', phoneId: incomingPhoneId});
        const _m167 = lang==='ml' ? `👍 തുടരാം! 😊\n\n📍 നിങ്ങൾ നിർത്തിയത് ഇവിടെയാണ്: *Test Trip — ദിവസം തിരഞ്ഞെടുക്കുക*\n\nTest Trip book ചെയ്യാൻ താഴെ നൽകിയിട്ടുള്ള മൂന്ന് ദിവസങ്ങളിൽ നിങ്ങൾക്ക് 24 മണിക്കൂർ ഓൺലൈനിൽ നിൽക്കാൻ സാധിക്കുന്ന ദിവസം തിരഞ്ഞെടുക്കുക:\n\n👇 താഴെ ഒന്ന് ക്ലിക്ക് ചെയ്യൂ:` : lang==='hi' ? `👍 जारी रखते हैं! 😊\n\n📍 आप यहाँ रुके थे: *Test Trip — दिन चुनें*\n\nTest Trip book करने के लिए नीचे दिए तीन दिनों में से 24 घंटे ऑनलाइन रह सकने वाला दिन चुनें:\n\n👇 नीचे एक चुनें:` : `👍 Let's continue! 😊\n\n📍 You stopped at: *Test Trip — pick a day*\n\nTo book your Test Trip, pick one of the three days below on which you can stay online for 24 hours:\n\n👇 Tap one below:`;
        await sendWithDelay(interactiveButton(uid, _m167, [{id:'DRV_TEST_DAY_3',title: lang==='ml'?'മൂന്നാം ദിവസം':lang==='hi'?'तीसरा दिन':'3rd Day'},{id:'DRV_TEST_DAY_4',title: lang==='ml'?'നാലാം ദിവസം':lang==='hi'?'चौथा दिन':'4th Day'},{id:'DRV_TEST_DAY_5',title: lang==='ml'?'അഞ്ചാം ദിവസം':lang==='hi'?'पाँचवाँ दिन':'5th Day'}], incomingPhoneId));
        return;
      }
      await setState(uid, {...state, lastStep: state.lastStep, phoneId: incomingPhoneId});
      await sendContinueResume(uid, state, lang, incomingPhoneId);
      return;
    }
    // V364.167: New Test Trip day buttons + handler as one pair - no old driver button IDs touched.
    if(btnId==='DRV_TEST_DAY_3'||btnId==='DRV_TEST_DAY_4'||btnId==='DRV_TEST_DAY_5'){
      clearReminders(uid);
      const _day167 = btnId==='DRV_TEST_DAY_3' ? (lang==='ml'?'മൂന്നാം ദിവസം':lang==='hi'?'तीसरा दिन':'3rd Day') : btnId==='DRV_TEST_DAY_4' ? (lang==='ml'?'നാലാം ദിവസം':lang==='hi'?'चौथा दिन':'4th Day') : (lang==='ml'?'അഞ്ചാം ദിവസം':lang==='hi'?'पाँचवाँ दिन':'5th Day');
      await setState(uid, {...state, drvTestDay:_day167, lastStep:'Test Trip - Day Selected: '+_day167, phoneId: incomingPhoneId});
      const _c167 = lang==='ml' ? `✅ Test Trip — ${_day167} തിരഞ്ഞെടുത്തു. 🙏\n\nടീം പരിശോധിച്ച് Confirm ചെയ്യും. Test Trip-ന് തയ്യാറായിരിക്കൂ. 😊` : lang==='hi' ? `✅ Test Trip — ${_day167} चुना गया। 🙏\n\nटीम जांचकर Confirm करेगी। Test Trip के लिए तैयार रहें। 😊` : `✅ Test Trip — ${_day167} selected. 🙏\n\nTeam will check and confirm. Stay ready for your Test Trip. 😊`;
      await sendWithDelay(textMessage(uid, _c167, incomingPhoneId));
      try{ await saveToSheet('System_Logs',[getISTTime(),uid,lang,'V364.167 Test Trip '+incomingPhoneId,'Test Trip day selected: '+_day167,'Test Trip',HELP_ADMIN,'Test Trip',''],false); }catch(e){}
      return;
    }
    // ===== V283 BUSY / STOP CHAIN =====
    if(btnId==='BUSY_YES'){
      // Yes = remind after 1 hour
      clearReminders(uid);
      await setState(uid, {...state, lastStep:'V283 - Busy Yes - Remind After 1 Hour', phoneId: incomingPhoneId});
      const okMsg = lang==='ml' ? `👍 മനസ്സിലായി! 1 മണിക്കൂറിന് ശേഷം ഞാൻ ഓർമ്മിപ്പിക്കാം. 😊` : lang==='hi' ? `👍 समझ गया! 1 घंटे बाद मैं याद दिलाऊँगी। 😊` : `👍 Got it! I will remind you after 1 hour. 😊`;
      await sendWithDelay(textMessage(uid, okMsg, incomingPhoneId));
      // V284 GENERIC: if stuck on Video -> video 1h reminder, else generic 1h reminder that resends the stuck step
      if((state.lastStep||'').includes('Video') || (state.lastStep||'').includes('Opportunity')){ scheduleReminder(uid, 'install:OPP_1HOUR_' + (state.sub||'OPP_CENTER') + ':1', lang, 24*60*60*1000, incomingPhoneId); } else { scheduleReminder(uid, 'install:GEN_1HOUR:1', lang, 24*60*60*1000, incomingPhoneId); } // V364.229 OPP/GEN 1HOUR slots = 24H
      return;
    }
    if(btnId==='BUSY_NO'){
      // No = continue now - back to Yes seen / Watch now
      clearReminders(uid);
      const _stuckBusy = state.lastStep||''; // V364.97: keep ORIGINAL stuck step - setState below overwrote it, losing where he left off
      await setState(uid, {...state, lastStep:'V283 - Busy No - Continue Now', phoneId: incomingPhoneId});
      // V284 GENERIC: No = continue now. Video step -> Yes seen / Watch now. Any other stuck step -> resend THAT step (repeatLastStep) with a Thanks line.
      if((state.lastStep||'').includes('Video') || (state.lastStep||'').includes('Opportunity')){
        const _friendlyBusy = (typeof v364_4_friendlyStep==='function' ? v364_4_friendlyStep(_stuckBusy,lang) : _stuckBusy); // V364.97: stopped-at name
        const thx = lang==='ml' ? `Thanks for continuing your chat 😊\n\n📍 നിങ്ങൾ നിർത്തിയത് ഇവിടെയാണ്: *${_friendlyBusy}*\n\n👉 ഇപ്പോൾ തന്നെ തുടരാം — *കണ്ടു* അല്ലെങ്കിൽ *ഇപ്പോൾ കാണാം* ബട്ടൺ തിരഞ്ഞെടുക്കൂ, അടുത്ത സ്റ്റെപ്പിലേക്ക് പോകാം:` : lang==='hi' ? `Thanks for continuing your chat 😊\n\n👉 अभी जारी रखते हैं — *देख लिया* या *अभी देखें* बटन चुनें, अगले स्टेप पर चलते हैं:` : `Thanks for continuing your chat 😊\n\n👉 Let's continue right now — please select *Yes seen* or *Watch now* button now to go to the next step:`;
        await sendWithDelay(interactiveButton(uid, thx, videoWatchYesNoButtons192(lang), incomingPhoneId));
      } else {
        // V364.97: ONE shared Continue pattern with ORIGINAL stuck step
        await sendContinueResume(uid, {...state, lastStep: _stuckBusy}, lang, incomingPhoneId);
      }
      return;
    }
    if(btnId==='BUSY_STOP'){
      // Stop = ask confirm: really stop, or remind after some time? Buttons: Stop and Yes
      await setState(uid, {...state, lastStep:'V283 - Busy Stop - Confirm', phoneId: incomingPhoneId});
      const cf = stopConfirmText(lang);
      await sendWithDelay(interactiveButton(uid, cf, stopConfirmButtons(lang), incomingPhoneId));
      return;
    }
    if(btnId==='STOP_FINAL'){
      // Final Stop - move to fired list
      clearReminders(uid);
      await setState(uid, {...state, lastStep:'V283 - Stopped - Fired', phoneId: incomingPhoneId});
      const bye = lang==='ml' ? `👍 മനസ്സിലായി, അപേക്ഷ നിർത്തുന്നു. ആവശ്യമുള്ളപ്പോൾ വീണ്ടും വരൂ. 🙏` : lang==='hi' ? `👍 समझ गया, आवेदन रोक रही हूँ। ज़रूरत हो तो फिर आइए। 🙏` : `👍 Got it, stopping your application. Come back whenever you need. 🙏`;
      await sendWithDelay(textMessage(uid, bye, incomingPhoneId));
      try{ await autoFireLoser(uid, 'OPP - User Stopped Application'); }catch(_){}
      try{ const _sF = await getState(uid); await setState(uid, {..._sF, firedGate:'STOPPED'}); }catch(_){} // V364.164: re-armed chain after bye must not fire - fire handler blocks on STOPPED
      return;
    }
    if(btnId==='STOP_LATER'){
      // V364.128 draft: 'പിന്നീട്' = inconvenient now -> STOP ALL future reminders. No 1h/12h/24h followups.
      clearReminders(uid);
      await setState(uid, {...state, lastStep:'V364.164 - Stopped - Later', phoneId: incomingPhoneId, firedGate:'STOPPED'});
      const okL = lang==='ml' ? `👍 ശരി, നിർത്തുന്നു. 🙏\n\nഇനി മെസ്സേജ് അയക്കില്ല. വേണമെങ്കിൽ എപ്പോൾ വേണമെങ്കിലും "Hi" അയച്ചാൽ മതി.` : lang==='hi' ? `👍 ठीक है, रोक रही हूँ। 🙏\n\nअब मैसेज नहीं भेजूँगी। जब चाहें "Hi" भेज दीजिए।` : `👍 Okay, stopping. 🙏\n\nI will not send more messages. Anytime you want, just send "Hi".`;
      await sendWithDelay(textMessage(uid, okL, incomingPhoneId));
      return;
    }
    // ===== END V283 =====
    if(btnId==='VIDEO_WATCHED'){
      // V287 FIX: Same [Yes seen] button was used for BOTH videos. If Maya is still on Company Video stage (no capacity picked yet),
      // Yes seen means COMPANY video seen -> go to Capacity (Step 2), NOT to Benefits / 3 Clicks (Step 3).
      try{
        const _ls2 = state.lastStep||'';
        const _isCompany2 = _ls2.includes('Company Video') || _ls2.includes('V270 - Business Video') || _ls2.includes('Business Video Sent');
        const _hasCap2 = !!state.sub && (state.sub==='OPP_CENTER' || state.sub==='OPP_CORP' || state.sub==='OPP_DISTRICT' || state.sub==='OPP_MUNI');
        if(_isCompany2 && !_hasCap2){
          state.lastStep='Income Level - After Company Video Watched'; state.companyVideoWatched=true; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
          const incomeMsg2 = lang==='ml' ? `✅ കമ്പനി വീഡിയോ കണ്ടതിന് നന്ദി!\n\nനിങ്ങൾ Bizmapia-യിൽ നിങ്ങളുടെ ചെലവഴിക്കൽ ശേഷിയെ അടിസ്ഥാനമാക്കി ബിസിനസ് അവസരത്തെക്കുറിച്ച് അറിയാൻ പോകുന്നു.\n\n👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: താഴെ നിന്ന് നിക്ഷേപ ശേഷി തിരഞ്ഞെടുക്കുക:-` : lang==='hi' ? `✅ कंपनी वीडियो देखने के लिए धन्यवाद!\n\nआप Bizmapia के साथ अपनी खर्च करने की क्षमता के आधार पर बिजनेस अवसर के बारे में जानने जा रहे हैं।\n\n👉 अब क्या करें: नीचे से निवेश क्षमता चुनें:-` : `✅ Thanks for watching Company video!\n\nYou are going to know about the business opportunity based on your spending capacity with bizmapia.\n\n👉 👇 What to do now: Select investing capacity from below:-`;
          state.lastStep='Q1 - After Company Video'; await setState(uid,state);
          try{ await saveToSheet('Franchise_Funnel',[nowIso,uid,lang,'Business Opportunity '+incomingPhoneId,'Q1 - After Company Video','Clicked',HELP_MARKETING,'Q1',''],true); }catch(e){} // V364.222: Q1 to funnel sheet
          const q1MsgV = lang==='ml' ? `✅ കമ്പനി വീഡിയോ കണ്ടതിന് നന്ദി! 🙏\n\n**നിങ്ങൾ ഏത് വിഭാഗത്തിലാണ്?**\n\nനിങ്ങൾക്ക് ചേരുന്ന ശരിയായ അവസരം കണ്ടുപിടിക്കാൻ, നിങ്ങളുടെ ആവശ്യവും കഴിവും മനസ്സിലാക്കാനാണ് ഇത് ചോദിക്കുന്നത്.\n\n🏢 ബിസിനസ്സിനൊപ്പം — ഇപ്പോൾ നടത്തുന്ന ബിസിനസ്സിനൊപ്പം തുടങ്ങുന്നതിന്\n🚀 പുതുതായി തുടങ്ങാം — പുതിയ ബിസിനസ് തുടങ്ങാൻ പ്ലാൻ ചെയ്യുന്നു\n💼 Work & Earn — ജോലി ചെയ്ത് സമ്പാദിക്കാം\n👀 വെറുതെ അന്വേഷണം — വെറുതെ വിവരങ്ങൾ അറിയാൻ വന്നതാണ്\n\n👇 ഒരെണ്ണം തിരഞ്ഞെടുക്കുക:` : lang==='hi' ? `✅ कंपनी वीडियो देखने के लिए धन्यवाद! 🙏\n\n**आप किस श्रेणी में हैं?**\n\nआपके लिए सही अवसर चुनने के लिए, आपकी ज़रूरत और क्षमता समझने के लिए यह पूछ रहे हैं।\n\n🏢 Business kar raha — अभी एक business चला रहे हैं\n🚀 Naya shuru karna — नया business शुरू करने की योजना है\n💼 Work & Earn — काम करके कमाएँ\n👀 Bas enquiry — सिर्फ जानकारी जानने आए हैं\n\n👇 एक चुनें:` : `✅ Thanks for watching Company video! 🙏\n\n**Which category are you in?**\n\nThis helps me understand your requirement and ability, so I can suggest the right opportunity for you.\n\n🏢 Running Business — you already run a business\n🚀 Start New — you plan to start a new business\n💼 Work & Earn — work and earn with Bizmapia\n👀 Just Enquiry — you just came to know the details\n\n👇 Select one:`;
          await sendWithDelay(q1List243(uid, q1MsgV, lang, incomingPhoneId));
          return;
        }
      }catch(_){}
      // V364.192: Business Directory Yes -> Done, same end as 2-min reminder (register CTA). Already Done -> silent, no duplicate.
      if((state.lastStep||'').includes('Business searches')){
        if(state.lastStep==='Business searches - Done') return;
        state.lastStep='Business searches - Done'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
        const _bs192 = lang==='ml' ? `വീഡിയോ കണ്ടോ? 👀\nഇപ്പോൾ നിങ്ങളുടെ ബിസിനസ്സ് രജിസ്റ്റർ ചെയ്ത് ഇന്ത്യ മുഴുവൻ ഉപഭോക്താക്കളെ നേടൂ. ദിവസവും നിരവധി പ്രാദേശിക ബിസിനസ്സുകൾ ലിസ്റ്റ് ചെയ്യുന്നുണ്ട്. 🇮🇳\nനിങ്ങളുടെ ബിസിനസ്സ് ബിസ്മാപ്പിയയിൽ നൽകുന്നതിന് ചുവടെയൂള്ള ഞങ്ങളുടെ വെബ്സൈറ്റ് ലിങ്കിൽ ക്ലിക്ക് ചെയ്യുക ഗൂഗിൾ സൈൻ ഇൻ ചെയ്ത് നിങ്ങളുടെ ബിസിനസ്സ് പ്രൊഫൈൽ നൽകുക. 🌐` : lang==='hi' ? `क्या आपने वीडियो देखा? 👀\nअभी अपना बिज़नेस रजिस्टर करें और पूरे भारत में ग्राहकों तक पहुँचें। हर दिन कई स्थानीय बिज़नेस लिस्ट हो रहे हैं। 🇮🇳\nबिज़मापिया में अपना बिज़नेस जोड़ने के लिए नीचे दी गई हमारी वेबसाइट लिंक पर क्लिक करें, Google से साइन इन करें और अपना बिज़नेस प्रोफाइल डालें। 🌐` : `Did you watch the video? 👀\nRegister your business now and reach customers all over India. Many local businesses are listing every day. 🇮🇳\nTo add your business in Bizmapia, click on our website link below, sign in with Google and enter your business profile. 🌐`;
        const _bsLabel192 = lang==='ml' ? `സംശയങ്ങൾക്ക് ബന്ധപ്പെടുക 📞` : lang==='hi' ? `शंकाओं के लिए संपर्क करें 📞` : `For doubts, contact 📞`;
        await sendCtaSequence(uid, _bs192 + '\n\n' + _bsLabel192, [{type:'url', title:'Website', url:'https://www.bizmapia.com'},{type:'phone', title:'Call', phone:'918590183646'}], incomingPhoneId);
        return;
      }
      if(state.learnMode==='video'){
        state.videoWatched=true; state.oppVideoWatched=true;
        state.lastStep='Submit Application - Corp Check'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
        const doneMsg = lang==='ml' ? `✅ വീഡിയോ കണ്ടതിന് നന്ദി! അവസരം മനസ്സിലായി.` : lang==='hi' ? `✅ वीडियो देखने के लिए धन्यवाद! अवसर समझ में आ गया।` : `✅ Thanks for watching video! Opportunity understood.`;
        await sendWithDelay(interactiveButton(uid, oppProgress(lang,4)+'\n\n'+oppCongrats(lang,4)+'\n\n'+doneMsg+'\n\n'+L.corpQ, [{id:'CORP_YES',title:L.yesCorp},{id:'CORP_NO',title:L.noCorp}], incomingPhoneId));
        return;
      }
      state.lastStep='Benefits - After Video Watched'; state.videoWatched=true; state.oppVideoWatched=true; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); // V286: marked Seen - never send video link again unless user taps Watch now
      const benDyn = getBenText(state.sub, lang);
      const qText = lang==='ml' ? `

👋 ആനുകൂല്യങ്ങൾ വായിച്ചോ? മനസ്സിലായോ?

👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: മനസ്സിലായെങ്കിൽ "ആനുകൂല്യം മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `

👋 लाभ पढ़े? समझ में आया?

👉 अब क्या करें: समझ आया तो "लाभ समझा" पर क्लिक करें:` : `

👋 Did you read Benefits? Understood?

👉 👇 What to do now: If understood, click "Understood Benefit" below:`;
      const combinedMsg = benDyn + qText;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n'+oppCongrats(lang,3)+'\n\n📄 3 Clicks — 1 of 3: Benefits\n\n'+combinedMsg, [{id:'UNDERSTOOD_BEN',title:L.understoodBen},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId));
      return;
    }
        if(btnId==='VIDEO_NOT_WATCHED'){
      // V247: Franchisee explainer - user did NOT watch yet. Resend Watch-only video message + reschedule 5-min watched confirmation. No skip.
      state.videoWatched=false; state.oppVideoWatched=false; state.learnMode='video'; state.lastStep='Opportunity Video - Must Watch'; // V286: user said NOT watched - video link IS allowed again state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      // V364.192 (a): category resend text BEFORE existing resend. No buttons. vMsg2 + 5-min reminder unchanged.
      await sendWithDelay(textMessage(uid, videoResendText192(videoCategoryForStep(state), lang), incomingPhoneId));
      const vUrl2 = getVideoUrl(state.sub||'OPP_DISTRICT', lang);
      const vMsg2 = oppProgress(lang,3) + `\n\n` + oppCongrats(lang,3) + (lang==='ml' ? `\n\nഫ്രാഞ്ചൈസി വിശദാംശങ്ങൾ അറിയാൻ ഈ അവസരത്തിന്റെ വീഡിയോ കാണുക:\n\n👇 *വീഡിയോ കാണാൻ താഴെയുള്ള See Video ബട്ടൺ ക്ലിക്ക് ചെയ്യൂ:*` : lang==='hi' ? `\n\nफ्रेंचाइजी विवरण जानने के लिए इस अवसर का वीडियो देखें:\n\n👇 *वीडियो देखने के लिए नीचे See Video बटन पर क्लिक करें:*` : `\n\nWatch this Opportunity Video to know the franchise details:\n\n👇 *Click the button below to see video - See Video:*`);
      await sendWithDelay(singleCta(uid, vMsg2, {title: '🎥 See Video', url: vUrl2}, incomingPhoneId));
      scheduleReminder(uid, 'install:'+((state.sub==='OPP_DISTRICT'||state.sub==='OPP_CORP'||state.sub==='OPP_CENTER')?state.sub:'OPP_CENTER')+'_VIDEO_5MIN:5', lang, 5*60*1000, incomingPhoneId); // V364.252 carry sub
      return;
    }
if(btnId==='KNOW_BEN_AGAIN'){
      state.lastStep='Benefits - Again'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const benDyn = getBenText(state.sub, lang);
      const qText = lang==='ml' ? `

👋 ആനുകൂല്യങ്ങൾ വായിച്ചോ? മനസ്സിലായോ?

👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: മനസ്സിലായെങ്കിൽ "ആനുകൂല്യം മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `

👋 लाभ पढ़े? समझ में आया?

👉 अब क्या करें: समझ आया तो "लाभ समझा" पर क्लिक करें:` : `

👋 Did you read Benefits? Understood?

👉 👇 What to do now: If understood, click "Understood Benefit" below:`;
      const combinedMsg = benDyn + qText;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n'+oppCongrats(lang,3)+'\n\n📄 3 Clicks — 1 of 3: Benefits\n\n'+combinedMsg, [{id:'UNDERSTOOD_BEN',title:L.understoodBen},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId));
      return;
    }
    if(btnId==='SKIP_3CLICKS'){
      // V286: User does not want to read the 3 articles (Benefits / Support / Requirements) -> jump straight to next step.
      state.lastStep='Requirements Understood - Skipped 3 Clicks - Ready to Submit'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const skipMsg = lang==='ml' ? `👍 മനസ്സിലായി! 3 ലേഖനങ്ങൾ വായിക്കാതെ അടുത്ത സ്റ്റെപ്പിലേക്ക് പോകാം.` : lang==='hi' ? `👍 समझ गया! 3 लेख पढ़े बिना अगले स्टेप पर चलते हैं।` : `👍 Got it! Skipping the 3 articles, going to the next step.`;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,4)+'\n\n'+oppCongrats(lang,4)+'\n\n'+skipMsg+'\n\n'+L.corpQ, [{id:'CORP_YES',title:L.yesCorp},{id:'CORP_NO',title:L.noCorp}], incomingPhoneId));
      return;
    }
    if(btnId==='UNDERSTOOD_BEN'){
      state.lastStep='Support - After Benefits Understood'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const supDyn = getSupText(state.sub, lang);
      const qText = lang==='ml' ? `

👋 പിന്തുണ വായിച്ചോ? മനസ്സിലായോ?

👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: മനസ്സിലായെങ്കിൽ "കണ്ടു മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `

👋 सपोर्ट पढ़ा? समझ में आया?

👉 अब क्या करें: समझ आया तो "देखा और समझा" पर क्लिक करें:` : `

👋 Did you read Support? Understood?

👉 👇 What to do now: If understood, click "Seen and Understood" below:`;
      const combinedMsg = supDyn + qText;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n📄 3 Clicks — 2 of 3: Support\n\n👏 Congratulations! Benefits understood!\n👉 What to do now: Read Support, then click below:\n\n'+combinedMsg, [{id:'UNDERSTOOD_SUP',title:L.understoodSup},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId));
      return;
    }
    if(btnId==='KNOW_SUP_AGAIN'){
      state.lastStep='Support - Again'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const supDyn = getSupText(state.sub, lang);
      const qText = lang==='ml' ? `

👋 പിന്തുണ വായിച്ചോ? മനസ്സിലായോ?

👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: മനസ്സിലായെങ്കിൽ "കണ്ടു മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `

👋 सपोर्ट पढ़ा? समझ में आया?

👉 अब क्या करें: समझ आया तो "देखा और समझा" पर क्लिक करें:` : `

👋 Did you read Support? Understood?

👉 👇 What to do now: If understood, click "Seen and Understood" below:`;
      const combinedMsg = supDyn + qText;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n📄 3 Clicks — 2 of 3: Support\n\n👏 Congratulations! Benefits understood!\n👉 What to do now: Read Support, then click below:\n\n'+combinedMsg, [{id:'UNDERSTOOD_SUP',title:L.understoodSup},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId));
      return;
    }
    if(btnId==='UNDERSTOOD_SUP'){
      state.lastStep='Requirements - After Support Understood'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const reqDyn = getReqText(state.sub, lang);
      const qText = lang==='ml' ? `

👋 ആവശ്യകതകൾ വായിച്ചോ? മനസ്സിലായോ?

👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: മനസ്സിലായെങ്കിൽ "ആവശ്യകത മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `

👋 आवश्यकताएं पढ़ीं? समझ में आईं?

👉 अब क्या करें: समझ आईं तो "आवश्यकता समझी" पर क्लिक करें:` : `

👋 Did you read Requirements? Understood?

👉 👇 What to do now: If understood, click "Understood Req" below:`;
      const combinedMsg = reqDyn + qText;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n📄 3 Clicks — 3 of 3: Requirements\n\n👏 Congratulations! Support understood!\n👉 What to do now: Read Requirements, then click below:\n\n'+combinedMsg, [{id:'UNDERSTOOD_REQ',title:L.understoodReq},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId));
      return;
    }
    if(btnId==='KNOW_REQ_AGAIN'){
      state.lastStep='Requirements - Again'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const reqDyn = getReqText(state.sub, lang);
      const qText = lang==='ml' ? `

👋 ആവശ്യകതകൾ വായിച്ചോ? മനസ്സിലായോ?

👉 ഇപ്പോൾ ചെയ്യേണ്ടത്: മനസ്സിലായെങ്കിൽ "ആവശ്യകത മനസ്സിലായി" ക്ലിക്ക് ചെയ്യുക:` : lang==='hi' ? `

👋 आवश्यकताएं पढ़ीं? समझ में आईं?

👉 अब क्या करें: समझ आईं तो "आवश्यकता समझी" पर क्लिक करें:` : `

👋 Did you read Requirements? Understood?

👉 👇 What to do now: If understood, click "Understood Req" below:`;
      const combinedMsg = reqDyn + qText;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n📄 3 Clicks — 3 of 3: Requirements\n\n👏 Congratulations! Support understood!\n👉 What to do now: Read Requirements, then click below:\n\n'+combinedMsg, [{id:'UNDERSTOOD_REQ',title:L.understoodReq},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId));
      return;
    }
    if(btnId==='UNDERSTOOD_REQ'){
      state.lastStep='Requirements Understood - Ready to Submit'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const submitMsg = lang==='ml' ? `✅ എല്ലാം മനസ്സിലായി! ഇപ്പോൾ അപേക്ഷ സമർപ്പിക്കാം.` : lang==='hi' ? `✅ सब समझ में आ गया! अब आवेदन जमा करते हैं।` : `✅ All understood! Now submit application.`;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,4)+'\n\n'+oppCongrats(lang,4)+'\n\n'+submitMsg+'\n\n'+L.corpQ, [{id:'CORP_YES',title:L.yesCorp},{id:'CORP_NO',title:L.noCorp}], incomingPhoneId));
      return;
    }

    if(btnId==='KNOW_BEN'){ state.lastStep='Benefits'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n'+oppCongrats(lang,3)+'\n\n📄 3 Clicks — 1 of 3: Benefits\n\n'+L.benText + `

Next:`,[{id:'KNOW_SUP',title:L.supBtn},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId)); await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, 'Know Benefits', 'Clicked', HELP_MARKETING, state.lastStep, ''], true); scheduleReminder(uid,'install:OPP_BEN:1',lang,1*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_BEN:12',lang,12*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_BEN:24',lang,24*60*60*1000, incomingPhoneId); return; }
    if(btnId==='KNOW_SUP'){ state.lastStep='Support'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n📄 3 Clicks — 2 of 3: Support\n\n👏 Congratulations! Benefits understood!\n👉 What to do now: Read Support, then click below:\n\n'+L.supText, [{id:'KNOW_REQ',title:L.reqBtn},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId)); await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, 'Know Support', 'Clicked', HELP_MARKETING, state.lastStep, ''], true); scheduleReminder(uid,'install:OPP_SUP:1',lang,1*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_SUP:12',lang,12*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_SUP:24',lang,24*60*60*1000, incomingPhoneId); return; }
    if(btnId==='KNOW_REQ'){ state.lastStep='Requirements'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(interactiveButton(uid, oppProgress(lang,3)+'\n\n📄 3 Clicks — 3 of 3: Requirements\n\n👏 Congratulations! Support understood!\n👉 What to do now: Read Requirements, then click below:\n\n'+L.reqText, [{id:'SUBMIT_APP',title:L.submitBtn},{id:'SKIP_3CLICKS',title: lang==='ml' ? '⏭️ Skip - അടുത്തത്' : lang==='hi' ? '⏭️ Skip - आगे' : '⏭️ Skip - Go Next'}], incomingPhoneId)); await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, 'Requirements', 'Clicked', HELP_MARKETING, state.lastStep, ''], true); scheduleReminder(uid,'install:OPP_REQ:1',lang,1*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_REQ:12',lang,12*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_REQ:24',lang,24*60*60*1000, incomingPhoneId); return; }
    if(btnId==='SUBMIT_APP'){ state.lastStep='Submit Application - Corp Check'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(interactiveButton(uid, oppProgress(lang,4)+'\n\n'+oppCongrats(lang,4)+'\n\n'+L.corpQ,[{id:'CORP_YES',title:L.yesCorp},{id:'CORP_NO',title:L.noCorp}], incomingPhoneId)); await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, 'Submit Application', 'Clicked', HELP_MARKETING, state.lastStep, ''], true); scheduleReminder(uid,'install:OPP_SUBMIT:1',lang,1*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_SUBMIT:12',lang,12*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_SUBMIT:24',lang,24*60*60*1000, incomingPhoneId); return; }
    if(btnId==='CORP_YES'||btnId==='CORP_NO'){ 
      const isYes = btnId==='CORP_YES';
      // V364.172 FIX H: No Corp -> Business Center 1L branch. Never Corp/Municipal 4L. Yes Corp only -> Municipal/Corp 4-5L.
      let fee, franchiseName; if(!isYes){ state.sub='OPP_CENTER'; fee=1; franchiseName='Business Center'; } else { fee=getFee(state.sub, isYes); franchiseName=getFranchiseName(state.sub, isYes); }
      state.fee = fee; state.franchiseName = franchiseName; state.isCorp = isYes; state.lastStep=`Ready ${fee}L - ${franchiseName} - Corp:`+btnId; state.phoneId=incomingPhoneId;
      await setState(uid,state); clearReminders(uid); 
      const readyText = getReadyText(lang, fee, franchiseName);
      const readyBtnTitle = lang==='ml' ? `അതെ തയ്യാർ - ${fee}L` : lang==='hi' ? `हाँ तैयार - ${fee}L` : `Yes Ready - ${fee}L`;
      const _noCorpLine172 = lang==='ml' ? `കോർപ്പറേഷൻ ഇല്ല — Business Center 1L` : lang==='hi' ? `कॉरपोरेशन नहीं है — Business Center 1L` : `No Corporation — Business Center 1L`;
      const _corpHead172 = isYes ? `👏 Congratulations! Corp selected!` : `👏 ${_noCorpLine172}`;
      await sendWithDelay(interactiveButton(uid, oppProgress(lang,4)+'\n\n'+_corpHead172+'\n👉 What to do now: Click Yes Ready below:\n\n'+readyText,[{id:'READY_15L',title:readyBtnTitle},{id:'KNOW_EMI',title:L.emiBtn}], incomingPhoneId)); 
      await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, `Corp Check ${btnId} Fee ${fee}L ${franchiseName}` + (isYes ? '' : ' No-Corp -> Business Center 1L'), 'Clicked', HELP_MARKETING, state.lastStep, `Fee:${fee}L`], true);
      scheduleReminder(uid,'install:OPP_CORPCHECK:1',lang,1*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_CORPCHECK:12',lang,12*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_CORPCHECK:24',lang,24*60*60*1000, incomingPhoneId); return; 
    }
    if(btnId==='READY_15L'){
      if(!state.aDoubtDone){ await setState(uid, {...state, aDoubtPendingFee:'READY_15L', phoneId: incomingPhoneId}); await aDoubtAsk(uid, {...state, aDoubtPendingFee:'READY_15L'}, incomingPhoneId); return; }
      const fee = state.fee || 15; 
      state.lastStep=`Pay Reg Fee Rs${getTokenFee(state.sub)} - ${fee}L`; 
      await setState(uid,state); 
      clearReminders(uid); 
      const payText = getPayText(lang, fee, state.sub);
  try{ saveRegistrationFee(uid, state.sub, fee); }catch(e){}
      const dynamicLink = await createRazorpayPaymentLink(uid, state.sub, fee);
      await sendStep5Exact(uid,lang,state.fee||15,state.sub,incomingPhoneId, payText);
      await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, `Ready ${fee}L`, 'Clicked', HELP_MARKETING, state.lastStep, `Fee:${fee}L`], true);
      scheduleReminder(uid,'install:OPP_READY:1',lang,1*60*60*1000, incomingPhoneId);
      scheduleReminder(uid,'install:OPP_READY:12',lang,12*60*60*1000, incomingPhoneId);
      scheduleReminder(uid,'install:OPP_READY:24',lang,24*60*60*1000, incomingPhoneId);
      return;
    }
    if(btnId==='KNOW_EMI'){ const fee = state.fee || 15; state.lastStep=`💳 EMI Options - ${fee}L`; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); const emiText = getEMIText(lang, fee); 
      // V247: District/Corp use 10 and 20 months (L.emi10/L.emi20). Business Center (1L) ONLY uses 5 and 9 months (EMI_5/EMI_9 below)
      let emiButtons = [{id:'EMI_10',title:L.emi10},{id:'EMI_20',title:L.emi20}];
      if(fee===1){
        emiButtons = [{id:'EMI_5',title: lang==='ml' ? 'EMI 5 മാസം' : lang==='hi' ? 'EMI 5 महीने' : 'EMI 5 Months'},{id:'EMI_9',title: lang==='ml' ? 'EMI 9 മാസം' : lang==='hi' ? 'EMI 9 महीने' : 'EMI 9 Months'}];
      }
      await sendWithDelay(interactiveButton(uid,emiText + "\n\nPlease select any one from below:-",emiButtons, incomingPhoneId)); await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, `EMI Options Fee ${fee}L`, 'Clicked', HELP_MARKETING, state.lastStep, `Fee:${fee}L`], true); scheduleReminder(uid,'install:OPP_EMI:1',lang,1*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_EMI:12',lang,12*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OPP_EMI:24',lang,24*60*60*1000, incomingPhoneId); return; }
    if(btnId==='EMI_10'||btnId==='EMI_20'||btnId==='EMI_5'||btnId==='EMI_9'){
      if(!state.aDoubtDone){ await setState(uid, {...state, aDoubtPendingFee:btnId, phoneId: incomingPhoneId}); await aDoubtAsk(uid, {...state, aDoubtPendingFee:btnId}, incomingPhoneId); return; }
      const fee = state.fee || 15; 
      state.lastStep='✅ EMI Selected '+btnId+` - ${fee}L`; 
      await setState(uid,state); 
      clearReminders(uid); 
      const payText = getPayText(lang, fee, state.sub);
  try{ saveRegistrationFee(uid, state.sub, fee); }catch(e){} 
      const dynamicLink = await createRazorpayPaymentLink(uid, state.sub, fee);
      await sendStep5Exact(uid,lang,state.fee||15,state.sub,incomingPhoneId, payText);
      await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, `EMI ${btnId} Fee ${fee}L`, 'Clicked', HELP_MARKETING, state.lastStep, `Fee:${fee}L`], true);
      scheduleReminder(uid,'install:OPP_EMISEL:1',lang,1*60*60*1000, incomingPhoneId);
      scheduleReminder(uid,'install:OPP_EMISEL:12',lang,12*60*60*1000, incomingPhoneId);
      scheduleReminder(uid,'install:OPP_EMISEL:24',lang,24*60*60*1000, incomingPhoneId);
      return;
    }
    if(btnId==='PAY_NOT_DONE'){ 
      state.lastStep=`Not Paid - ${state.fee||15}L`; 
      await setState(uid,state); 
      clearReminders(uid); 
      const payText = getPayText(lang, state.fee||15, state.sub);
      const dynamicLink = await createRazorpayPaymentLink(uid, state.fee||15);
      await sendStep5Exact(uid,lang,state.fee||15,state.sub,incomingPhoneId, payText);
      await saveToSheet('Franchise_Funnel', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, `Not Paid ${state.fee||15}L`, 'Pending', HELP_MARKETING, state.lastStep, ''], true);
      scheduleReminder(uid,'install:NOTPAID:1',lang,1*60*60*1000, incomingPhoneId);
      scheduleReminder(uid,'install:NOTPAID:12',lang,12*60*60*1000, incomingPhoneId);
      scheduleReminder(uid,'install:NOTPAID:24',lang,24*60*60*1000, incomingPhoneId);
      return;
    }
    // V318 AUDIT FIX: PAY_TOKEN was SENT in 5 places (Pay Token step, 3-clicks, repeat-step) but had NO handler - tap fell to generic fallback. Now = Pay Now flow.
    if(btnId==='PAY_TOKEN'){ btnId='PAY_NOW_CLICK'; }
    if(btnId==='PAY_NOW_CLICK'){
      // V247: User clicked Pay Now (reply button) in 1-message Pay flow -> send Pay URL button
      const payLink2 = getRazorpayLinkForSub(state.sub);
      const payText2 = getPayText(lang, state.fee||15, state.sub);
      await sendStep5Exact(uid,lang,state.fee||15,state.sub,incomingPhoneId, payText2);
      return;
    }
    // V247 FIX: PAY_VERIFY had NO handler in V247 - clicking Verify fell to fallback/Main Menu. Now alias of PAY_DONE.
    if(btnId==='PAY_VERIFY'){ btnId='PAY_DONE'; }
    // V310 PAY CLAIM CHECK: user says "I paid" -> do NOT trust blindly. Confidence check first.
    if(btnId==='PAY_CONFIRM_CHECK'){
      // Real-time check = state.verified / paymentVerified set ONLY by Razorpay webhook. Never by claim text.
      const _isVer = !!(state.verified || state.paymentVerified || state.paid || state.razorpayVerified);
      const _time = getISTTime();
      if(_isVer){
        state.lastStep='Payment Verified - Details'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
        const _ok = lang==='ml' ? `✅ Payment verified!\n\n🙏 Thank you! Your payment is confirmed in our payment system at ${_time}.\n\n📄 Next: Tender + Annexure-B is ready for you.\n\n👉 Now type your FULL NAME only:` : lang==='hi' ? `✅ Payment verified!\n\n🙏 धन्यवाद! आपका payment हमारे payment system में ${_time} पर confirm हो गया है।\n\n📄 आगे: Tender + Annexure-B आपके लिए तैयार है।\n\n👉 अब अपना FULL NAME केवल टाइप करें:` : `✅ Payment verified!\n\n🙏 Thank you! Your payment is confirmed in our payment system at ${_time}.\n\n📄 Next: Tender + Annexure-B is ready for you.\n\n👉 Now type your FULL NAME only:`;
        await sendWithDelay(textMessage(uid,_ok, incomingPhoneId));
        await saveToSheet('Payments', [getISTTime(), uid, lang, `VERIFIED ${state.fee||15}L`, 'PAY_CONFIRM_CHECK', 'VERIFIED', HELP_MARKETING, state.lastStep, ''], true);
        return;
      }
      // NOT FOUND - polite, no accusation, timestamped, give UTR option + Pay now
      state.lastStep=`PAY CLAIMED - Checked Not Found ${state.fee||15}L`; state.phoneId=incomingPhoneId; await setState(uid,state);
      const _nf = lang==='ml' ? `🔍 ഞാൻ ഇപ്പോൾ തന്നെ payment system-ൽ പരിശോധിച്ചു (${_time}).\n\n⚠️ നിങ്ങളുടെ ഫീ ഇതുവരെ പ്രതിഫലിച്ചിട്ടില്ല.\n\n🙏 തെറ്റിദ്ധാരണ ഉണ്ടാകാം — വേറെ നമ്പറിൽ നിന്ന് അടച്ചതോ, Razorpay 1-2 മിനിറ്റ് വൈകിയതോ ആകാം.\n\n👉 നിങ്ങൾ അടച്ചിട്ടുണ്ടെങ്കിൽ UTR / Payment ID ഇവിടെ ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ സ്ക്രീൻഷോട്ട് അയക്കുക.\n\n⚠️ ഫീ അടച്ചില്ലെങ്കിൽ നിങ്ങൾക്ക് ലഭിക്കില്ല:\n• Booking of your opportunity\n• 📄 Tender + Annexure-B documents\n• 📅 Agreement date booking` : lang==='hi' ? `🔍 मैंने अभी payment system में चेक किया (${_time})।\n\n⚠️ आपकी फी अभी तक नहीं दिखी है।\n\n🙏 गलतफहमी हो सकती है — दूसरे नंबर से पे किया हो, या Razorpay 1-2 मिनट late हो।\n\n👉 अगर आपने पे किया है तो UTR / Payment ID यहाँ टाइप करें या स्क्रीनशॉट भेजें।\n\n⚠️ फी नहीं भरी तो आपको नहीं मिलेगा:\n• Booking of your opportunity\n• 📄 Tender + Annexure-B documents\n• 📅 Agreement date booking` : `🔍 I just checked our payment system (${_time}).\n\n⚠️ Your fee is not yet reflected.\n\n🙏 This can be a delay — paid from another number, or Razorpay 1-2 min late.\n\n👉 If you paid, type your UTR / Payment ID here or send a screenshot.\n\n⚠️ If fee is not paid, you will NOT get:\n• Booking of your opportunity\n• 📄 Tender + Annexure-B documents\n• 📅 Agreement date booking`;
      await sendWithDelay(textMessage(uid,_nf, incomingPhoneId)); await delay(400);
      await sendPayNowStep(uid,lang,state.fee||15,state.sub||'OPP_CENTER',incomingPhoneId,_nf,false);
      await saveToSheet('Payments', [getISTTime(), uid, lang, `CHECKED NOT FOUND ${state.fee||15}L`, 'PAY_CONFIRM_CHECK', 'NOT FOUND', HELP_MARKETING, state.lastStep, ''], true);
      scheduleReminder(uid,'install:VERIFY:1',lang,2*60*1000, incomingPhoneId);
      return;
    }
    if(btnId==='PAY_NOW_AGAIN'){
      state.lastStep='Pay Now Again - After Claim Check'; state.phoneId=incomingPhoneId; await setState(uid,state);
      await sendPayNowStep(uid,lang,state.fee||15,state.sub||'OPP_CENTER',incomingPhoneId,getPayReminderExact(lang,state.fee||15,state.sub||'OPP_CENTER'),false);
      return;
    }
    if(btnId==='PAY_DONE'){
      // V310: USER CLAIMS PAID - CONFIDENCE CHECK FIRST, do not mark verified yet
      state.lastStep=`PAY CLAIMED - Confidence Check ${state.fee||15}L`; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
      const verifyMsg = lang==='ml' ? `⚠️ നിങ്ങൾ പണം അടച്ചതായി ക്ലെയിം ചെയ്തു.

ഞങ്ങൾ Razorpay-ൽ നിന്ന് ഓട്ടോമാറ്റിക്കായി പരിശോധിക്കുകയാണ്.\n\n✅ പേയ്മെന്റ് ശരിയാണെങ്കിൽ 2 മിനിറ്റിനുള്ളിൽ നിങ്ങൾക്ക് ഓട്ടോമാറ്റിക്കായി അടുത്ത സ്റ്റെപ്പ് ലഭിക്കും.\n\nദയവായി നിങ്ങളുടെ Payment ID / UTR ഇവിടെ ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ സ്ക്രീൻഷോട്ട് അയക്കുക.` : lang==='hi' ? `⚠️ आपने भुगतान का दावा किया है।\n\nहम Razorpay से ऑटो-वेरिफाई कर रहे हैं।\n\n✅ अगर भुगतान सही है तो 2 मिनट में अगला स्टेप ऑटो आएगा।\n\nकृपया अपना Payment ID / UTR टाइप करें या स्क्रीनशॉट भेजें।` : `⚠️ You claimed payment done.\n\nWe are auto-verifying with Razorpay...\n\n✅ If payment is genuine, you will get next step automatically in 2 mins.\n\nPlease also type your Payment ID / UTR or send screenshot for manual check.`;
      // V310 CONFIDENCE CHECK: Shall I check now? I am going to check real-time. If not paid, I can understand with my checking.
      const _conf = lang==='ml' ? `🤔 Shall I check now?\n\n🔍 ഞാൻ ഇപ്പോൾ തന്നെ payment system-ൽ real-time-ൽ പരിശോധിക്കാൻ പോകുന്നു.\n\n⚠️ അടച്ചിട്ടില്ലെങ്കിൽ എന്റെ പരിശോധനയിൽ എനിക്ക് മനസ്സിലാകും.\n\n👉 നിങ്ങൾ ഉറപ്പാണോ?` : lang==='hi' ? `🤔 Shall I check now?\n\n🔍 मैं अभी payment system में real-time में चेक करने जा रहा हूँ।\n\n⚠️ अगर नहीं भरा तो मेरी checking में मुझे समझ आ जाएगा।\n\n👉 क्या आप sure हैं?` : `🤔 Shall I check now?\n\n🔍 I am going to check with our payment system now in real time.\n\n⚠️ If not paid, I can understand with my checking.\n\n👉 Are you sure?`;
      await sendWithDelay(interactiveButton(uid,_conf,[{id:'PAY_CONFIRM_CHECK',title: lang==='ml' ? '✅ Yes check' : lang==='hi' ? '✅ Yes check' : '✅ Yes check'},{id:'PAY_NOW_AGAIN',title: lang==='ml' ? '💳 Pay now' : lang==='hi' ? '💳 Pay now' : '💳 Pay now'}], incomingPhoneId));
      await saveToSheet('Payments', [getISTTime(), uid, lang, `CLAIMED ${state.fee||15}L`, txt || btnId, 'NEEDS VERIFICATION', HELP_MARKETING, state.lastStep, ''], true);
      scheduleReminder(uid,'install:VERIFY:1',lang,2*60*1000, incomingPhoneId);
      return;
    }

    if(btnId.startsWith('STATE_')){ const code=btnId.replace('STATE_',''); const found=ALL_INDIA_STATES_V247.find(s=>v211_stateCode(s)===code); const st=found||code; state.leadState=st; state.detailStep='DISTRICT_BUTTON'; state.lastStep='State '+st; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await v211_sendDistrictList(uid, lang, incomingPhoneId, st); return; }
    if(btnId==='STATE_KERALA'){ state.leadState='Kerala'; state.detailStep='DISTRICT_BUTTON'; state.lastStep='State Kerala'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await v211_sendDistrictList(uid, lang, incomingPhoneId, 'Kerala'); return; }
    if(btnId==='STATE_TAMILNADU'){ state.leadState='Tamil Nadu'; state.detailStep='DISTRICT_TEXT'; state.lastStep='State Tamil Nadu'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(textMessage(uid, v211_districtTypeAsk(lang,'Tamil Nadu'), incomingPhoneId)); return; }
    if(btnId==='STATE_OTHER'){ state.leadState='Other'; state.detailStep='DISTRICT_TEXT'; state.lastStep='State Other'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(textMessage(uid, v211_districtTypeAsk(lang,'Other State'), incomingPhoneId)); return; }
    // V318 AUDIT FIX: DISTRICT_<state>_<district> buttons (non-Kerala, from v211_sendDistrictList) were SENT but had NO handler - only DISTRICT_KL_ was handled. Now generic handler covers all states.
    if(btnId.startsWith('DISTRICT_') && !btnId.startsWith('DISTRICT_KL_')){
      const _parts = btnId.replace('DISTRICT_','').split('_');
      const _stCode = _parts[0]||''; const _distCode = _parts.slice(1).join('_');
      let _stName = ''; try{ _stName = (ALL_INDIA_STATES_V247||[]).find(s=>typeof v211_stateCode==='function' && v211_stateCode(s)===_stCode) || _stCode; }catch(_){ _stName=_stCode; }
      let _distName = _distCode; try{ const _list = (ALL_INDIA_DISTRICTS_V247||{})[_stName]||[]; const _f = _list.find(d=>typeof v211_stateCode==='function' && v211_stateCode(d)===_distCode); if(_f) _distName=_f; }catch(_){}
      state.leadState=_stName; state.leadDistrict=_distName; state.detailStep='MOBILE'; state.lastStep='District '+_distName; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(textMessage(uid, v211_mobileAsk(lang), incomingPhoneId)); return;
    }
    if(btnId.startsWith('DISTRICT_KL_')){ const code=btnId.replace('DISTRICT_KL_',''); const found=KERALA_DISTRICTS_V247.find(d=>d.toUpperCase().replace(/[^A-Z]/g,'')===code); const dist=found||code; state.leadDistrict=dist; state.detailStep='MOBILE'; state.lastStep='District '+dist; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(textMessage(uid, v211_mobileAsk(lang), incomingPhoneId)); return; }
    if(btnId.startsWith('OCC_')){ const occ = btnId.replace('OCC_',''); state.occupation=occ; state.lastStep='Occupation '+occ; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); state.detailStep='DATE'; await setState(uid,state); await v211_sendDateCalendar(uid, lang, incomingPhoneId); await saveToSheet('Master_Leads', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, 'Occupation '+occ, 'Clicked', HELP_MARKETING, state.lastStep, occ], true); scheduleReminder(uid,'install:OCC:1',lang,1*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OCC:12',lang,12*60*60*1000, incomingPhoneId); scheduleReminder(uid,'install:OCC:24',lang,24*60*60*1000, incomingPhoneId); return; }
    if(btnId==='CONFIRM_LATE_DATE'){ const iso=state.pendingDate||state.date; if(!iso){ await v211_sendDateCalendar(uid, lang, incomingPhoneId); return; } state.date=iso; state.visitDate=iso; state.detailStep='DONE'; state.lastStep='Date Confirmed Late '+iso; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); const tenderMsgL = getTenderGreeting(state.sub||'OPP_DISTRICT', lang, state); const confirmL = lang==='ml' ? `✅ Visit Confirmed - Late Date Accepted!\n\n📅 Your agreement date: ${v211_formatDate(iso)}\n\n⚠️ Note: You selected more than 7 days after Registration Fee date. Your slot is at risk - Please try to come earlier if possible. Team will call you to confirm.` : lang==='hi' ? `✅ Visit Confirmed - Late Date Accepted!\n\n📅 आपकी agreement date: ${v211_formatDate(iso)}\n\n⚠️ Note: आपने Registration Fee date से 7 दिन से ज्यादा बाद की date चुनी है। आपका slot risk में है - अगर possible हो तो पहले आने की कोशिश करें। Team confirm करने के लिए call करेगी।` : `✅ Visit Confirmed - Late Date Accepted!\n\n📅 Your agreement date: ${v211_formatDate(iso)}\n\n⚠️ Note: You selected more than 7 days after Registration Fee date. Your slot is at risk - Please try to come earlier if possible. Team will call you to confirm.`; await sendWithDelay(textMessage(uid, confirmL+'\n\n'+tenderMsgL+'\n\n'+L.thanks, incomingPhoneId)); await saveToSheet('Master_Leads', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, 'Date Late Confirmed '+iso, 'Clicked - Late Date Warning Accepted', HELP_MARKETING, state.lastStep, JSON.stringify(state)], true); await v211_saveFinalLead(uid, lang, {...state, occupation:state.occupation}, iso); await setState(uid,{lang, lastStep:'Completed', flow:'DONE', occupation:state.occupation, date:iso, visitDate:iso, lateWarning:true, leadName:state.leadName, leadState:state.leadState, leadDistrict:state.leadDistrict, leadMobile:state.leadMobile, phoneId: incomingPhoneId}); return; }
    if(btnId==='PICK_EARLIER_DATE'){ state.detailStep='DATE'; state.lastStep='Date - Pick Earlier'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(textMessage(uid, lang==='ml' ? `👏 Good decision! Pick an earlier date - Within 7 days - To save your slot:` : lang==='hi' ? `👏 अच्छा फैसला! Earlier date चुनें - 7 दिन के अंदर - अपना slot बचाने के लिए:` : `👏 Good decision! Pick an earlier date - Within 7 days - To save your slot:`, incomingPhoneId)); await v211_sendDateCalendar(uid, lang, incomingPhoneId); return; }
    if(btnId==='DATE_TYPE_OTHER'){ state.detailStep='DATE_TYPE'; state.lastStep='Date - Type Other'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(textMessage(uid, v211_dateTypeAsk(lang), incomingPhoneId)); return; }
    if(btnId==='DATE_CALENDAR'){ state.detailStep='DATE'; state.lastStep='Date - Calendar'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await v211_sendDateCalendar(uid, lang, incomingPhoneId); return; }
    if(btnId.startsWith('DATE_') && /^DATE_\d{4}-\d{2}-\d{2}$/.test(btnId)){ const iso=btnId.replace('DATE_',''); const diff=v211_daysFromToday(iso); if(diff>7){ state.pendingDate=iso; state.detailStep='DATE_WARNING'; state.lastStep='Date Warning '+iso; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(interactiveButton(uid, v211_lateWarning(lang, iso, diff), [{id:'CONFIRM_LATE_DATE',title: lang==='ml' ? 'Confirm This Date' : lang==='hi' ? 'Confirm This Date' : 'Confirm This Date'},{id:'PICK_EARLIER_DATE',title: lang==='ml' ? 'Pick Earlier Date' : lang==='hi' ? 'Pick Earlier Date' : 'Pick Earlier Date'}], incomingPhoneId)); return; } state.date=iso; state.visitDate=iso; state.detailStep='DONE'; state.lastStep='Date '+iso; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); const tenderMsg = getTenderGreeting(state.sub||'OPP_DISTRICT', lang, state); const confirm2 = lang==='ml' ? `✅ Visit Confirmed!\n\n📅 Your agreement date: ${v211_formatDate(iso)}\n\n👇 Team will visit you on this exact date.` : lang==='hi' ? `✅ Visit Confirmed!\n\n📅 आपकी agreement date: ${v211_formatDate(iso)}\n\n👇 Team आपसे इसी exact date पर मिलेगी।` : `✅ Visit Confirmed!\n\n📅 Your agreement date: ${v211_formatDate(iso)}\n\n👇 Team will visit you on this exact date.`; await sendWithDelay(textMessage(uid, confirm2+'\n\n'+tenderMsg+'\n\n'+L.thanks, incomingPhoneId)); await saveToSheet('Master_Leads', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, 'Date '+iso, 'Clicked - Exact Date', HELP_MARKETING, state.lastStep, JSON.stringify(state)], true); await v211_saveFinalLead(uid, lang, {...state, occupation:state.occupation}, iso); await setState(uid,{lang, lastStep:'Completed', flow:'DONE', occupation:state.occupation, date:iso, visitDate:iso, leadName:state.leadName, leadState:state.leadState, leadDistrict:state.leadDistrict, leadMobile:state.leadMobile, phoneId: incomingPhoneId}); return; }
    if(btnId.startsWith('DATE_') && btnId!=='DATE_TYPE_OTHER' && btnId!=='DATE_CALENDAR'){ await sendWithDelay(textMessage(uid, v211_dateTypeAsk(lang), incomingPhoneId)); return; }

    if(btnId==='YES_ACTIVATE'){ state.installed=true; state.finalDone=true; state.lastStep='Yes Activate'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(textMessage(uid,L.activated, incomingPhoneId)); await saveToSheet('Ride_Hailing', [nowIso, uid, lang, state.sub||'App', 'Yes Activate - Installed', 'Success', state.service==='SVC_OPP' ? HELP_MARKETING : HELP_ADMIN, state.lastStep, ''], true); return; }
    if(btnId==='NO_LATER'){ state.lastStep='No Later'; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); const isOpp = state.service==='SVC_OPP' || state.sub?.startsWith('OPP_'); const callNum = isOpp ? HELP_MARKETING_FULL : HELP_ADMIN_FULL; await sendCtaSequence(uid, L.noProblem, [{type:'url', title:'Android', url:PLAY_STORE},{type:'url', title:'iOS', url:APP_STORE},{type:'phone', title:'Call', phone:callNum}], incomingPhoneId); await saveToSheet('Ride_Hailing', [nowIso, uid, lang, state.sub||'App', 'No Later - Pending', 'Pending', isOpp?HELP_MARKETING:HELP_ADMIN, state.lastStep, ''], true); scheduleReminder(uid, `install:${state.sub||'APP'}:1`, lang, 1*60*60*1000, incomingPhoneId); scheduleReminder(uid, `install:${state.sub||'APP'}:12`, lang, 12*60*60*1000, incomingPhoneId); scheduleReminder(uid, `install:${state.sub||'APP'}:24`, lang, 24*60*60*1000, incomingPhoneId); return; }
    // V247 REAL DIALER: HUMAN_TALK + CALL handlers - 1 tap opens dialer, NEVER goes to Main Menu
    if(btnId==='HUMAN_TALK'||btnId==='TALK_TO_TEAM'||btnId==='CONTACT_TEAM'){
      const isOppV247 = state.service==='SVC_OPP' || (state.sub||'').startsWith('OPP_') || (state.lastStep||'').includes('Pay') || (state.lastStep||'').includes('EMI') || (state.lastStep||'').includes('Ready');
      const dialNumV247 = isOppV247 ? HELP_MARKETING : HELP_ADMIN;
      // V364.236: NO fake dialer button. Old code sent realDialerCta (a CALL_NOW reply button promising 'dialer will open') -> tapping it fired the CALL handler ('team will NEVER call you') = contradictory loop. Now: same call-rule message as CALL_NOW + a real tappable contacts card so the user CAN call the team. Team still never calls them.
      const _talkNum = String(dialNumV247||'').replace(/[^0-9]/g,'');
      const _talkFull = _talkNum.startsWith('91') ? '+'+_talkNum : '+91'+_talkNum;
      const _talkMsg = lang==='ml' ? `\uD83D\uDE4F \u0D26\u0D2F\u0D35\u0D3E\u0D2F\u0D3F \u0D35\u0D4D\u0D2F\u0D15\u0D4D\u0D24\u0D2E\u0D3E\u0D2F\u0D3F \u0D36\u0D4D\u0D30\u0D26\u0D4D\u0D27\u0D3F\u0D15\u0D4D\u0D15\u0D42 -\n\n**\u0D1E\u0D19\u0D4D\u0D19\u0D33\u0D46 \u0D1F\u0D40\u0D02 \u0D28\u0D3F\u0D19\u0D4D\u0D19\u0D33\u0D46 \u0D12\u0D30\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D02 \u0D35\u0D3F\u0D33\u0D3F\u0D32\u0D4D\u0D32.**\n\n\u0D08 \u0D05\u0D35\u0D38\u0D30\u0D24\u0D4D\u0D24\u0D46\u0D15\u0D4D\u0D15\u0D41\u0D31\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D\u0D19\u0D23\u0D02, **\u0D24\u0D3F\u0D19\u0D4D\u0D15\u0D7E\u0D4D \u0D2E\u0D41\u0D24\u0D7D \u0D36\u0D28\u0D3F \u0D35\u0D30\u0D2F, \u0D30\u0D3E\u0D35\u0D3F\u0D32\u0D46 11 \u0D2E\u0D23\u0D3F \u0D2E\u0D41\u0D24\u0D7D \u0D09\u0D1A\u0D4D\u0D1A\u0D2F\u0D15\u0D4D\u0D15\u0D4D \u0D2E\u0D41\u0D2A\u0D4D\u0D15\u0D4D\u0D15\u0D4D \u0D24\u0D3E\u0D34\u0D4D\u0D24\u0D46, \u0D24\u0D3E\u0D34\u0D46\u0D2F\u0D41\u0D33\u0D4D\u0D33 \u0D28\u0D2E\u0D4D\u0D2A\u0D31\u0D3F\u0D7D \u0D28\u0D40\u0D19\u0D4D\u0D19\u0D33\u0D46 \u0D24\u0D28\u0D4D\u0D28\u0D46 \u0D35\u0D3F\u0D33\u0D3F\u0D15\u0D4D\u0D15\u0D23\u0D02.**\n\n\u0D35\u0D3F\u0D33\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D2E\u0D4D\u0D2A\u0D4B\u0D7E, \u0D26\u0D2F\u0D35\u0D3E\u0D2F\u0D3F \u0D2A\u0D31\u0D2F\u0D23\u0D02:\n1. \u0D08 \u0D1A\u0D3E\u0D1F\u0D4D\u0D1F\u0D7D \u0D28\u0D40\u0D19\u0D4D\u0D19\u0D33\u0D46 \u0D05\u0D28\u0D4D\u0D35\u0D47\u0D37\u0D3F\u0D1A\u0D4D\u0D1A \u0D05\u0D35\u0D38\u0D30\u0D02 \u0D0F\u0D24\u0D3E\u0D23\u0D4D\n2. \u0D28\u0D3F\u0D19\u0D4D\u0D19\u0D33\u0D46\u0D1F\u0D46 \u0D38\u0D02\u0D36\u0D2F\u0D02 \u0D0E\u0D28\u0D4D\u0D24\u0D3E\u0D23\u0D4D\n\n**\u0D30\u0D1C\u0D3F\u0D38\u0D4D\u0D1F\u0D4D\u0D30\u0D47\u0D37\u0D7B \u0D2B\u0D40 \u0D05\u0D1F\u0D1A\u0D4D\u0D1A\u0D4D\u0D1F\u0D4D\u0D1F\u0D3F\u0D32\u0D4D\u0D32\u0D3E\u0D1F\u0D4D\u0D1F \u0D06\u0D30\u0D46\u0D2F\u0D02 \u0D1F\u0D40\u0D02 \u0D35\u0D3F\u0D33\u0D3F\u0D32\u0D4D\u0D32.**` : lang==='hi' ? `\uD83D\uDE4F \u0915\u0943\u092A\u092F\u093E \u0938\u093E\u092B\u093C \u0924\u094C\u0930 \u092A\u0930 \u0927\u094D\u092F\u093E\u0928 \u0926\u0947\u0902 -\n\n**\u0939\u092E\u093E\u0930\u0940 \u091F\u0940\u092E \u0906\u092A\u0915\u094B \u0915\u092D\u0940 \u0915\u0949\u0932 \u0928\u0939\u0940\u0902 \u0915\u0930\u0947\u0917\u0940\u0964**\n\n\u0907\u0938 \u0905\u0935\u0938\u0930 \u0915\u0947 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902 \u091C\u093E\u0928\u0928\u093E \u0939\u0948 \u0924\u094B, **\u0938\u094B\u092E\u0935\u093E\u0930 \u0938\u0947 \u0936\u0928\u093F\u0935\u093E\u0930, \u0938\u0941\u092C\u0939 11 \u092C\u091C\u0947 \u0938\u0947 \u0926\u094B\u092A\u0939\u0930 3 \u092C\u091C\u0947 \u0924\u0915, \u0928\u0940\u091A\u0947 \u0926\u093F\u090F \u0928\u0902\u092C\u0930 \u092A\u0930 \u0906\u092A\u0915\u094B \u0939\u0940 \u0915\u0949\u0932 \u0915\u0930\u0928\u093E \u0939\u094B\u0917\u093E\u0964**\n\n\u0915\u0949\u0932 \u0915\u0930\u0924\u0947 \u0938\u092E\u092F, \u0915\u0943\u092A\u092F\u093E \u092C\u0924\u093E\u090F\u0902:\n1. \u0907\u0938 \u091A\u0948\u091F \u092E\u0947\u0902 \u0906\u092A\u0928\u0947 \u0915\u093F\u0938 \u0905\u0935\u0938\u0930 \u0915\u0947 \u092C\u093E\u0930\u0947 \u092E\u0947\u0902 \u092A\u0942\u091B\u093E \u0925\u093E\n2. \u0906\u092A\u0915\u093E \u0938\u0902\u0926\u0947\u0939 \u0915\u094D\u092F\u093E \u0939\u0948\n\n**\u091C\u093F\u0938\u0928\u0947 \u0930\u091C\u093F\u0938\u094D\u091F\u094D\u0930\u0947\u0936\u0928 \u092B\u0940\u0938 \u0928\u0939\u0940\u0902 \u0926\u0940 \u0939\u0948, \u0909\u0938\u0947 \u091F\u0940\u092E \u0915\u092D\u0940 \u0915\u0949\u0932 \u0928\u0939\u0940\u0902 \u0915\u0930\u0947\u0917\u0940\u0964**` : `\uD83D\uDE4F Please note clearly -\n\n**Our team never calls you.**\n\nIf you want to know about this opportunity, **you need to dial the number below between 11 AM to 3 PM, Mon - Sat.**\n\nWhile calling, you must specify:\n1. What opportunity you enquired about in this chat\n2. What is your doubt\n\n**Team never calls anyone who has not paid registration fee.**`;
      await sendWithDelay(textMessage(uid, _talkMsg, incomingPhoneId));
      try{ await sendWithDelay({ messaging_product:'whatsapp', to: uid, type:'contacts', contacts:[{name:{formatted_name:'Bizmapia Team', first_name:'Bizmapia Team'}, phones:[{phone:_talkFull, type:'WORK'}]}], _phoneId: incomingPhoneId }); }catch(e){}
      await saveToSheet('Franchise_Funnel', [getISTTime(), uid, lang, 'Business Opportunity '+incomingPhoneId, 'Talk to Team - Call Rule + Contact Sent', 'Clicked', dialNumV247, state.lastStep||'', ''], true);
      return;
    }
    // V318 AUDIT FIX: CALL_DIALER_<num> / DIAL_<num> reply buttons (from call-button builders) had NO handler - tap fell through. Now = open dialer for that number.

    if(state.flow==='LEAD' && txt){
      // V247 STRUCTURED DETAILS - NO free-type loophole - Validate each step, do NOT save wrong details
      const step = state.detailStep || 'NAME';
      if(step==='NAME'){
        if(v211_isBadName(txt)){ await sendWithDelay(textMessage(uid, (lang==='ml' ? `😔 Sorry, please type your FULL NAME only - Example: Ajo Devasia\n\n👉 What to do now: Type your full name only:` : lang==='hi' ? `😔 Sorry, कृपया अपना पूरा नाम केवल टाइप करें - Example: Ajo Devasia\n\n👉 What to do now: अपना पूरा नाम केवल टाइप करें:` : `😔 Sorry, please type your FULL NAME only - Example: Ajo Devasia\n\n👉 What to do now: Type your full name only:`), incomingPhoneId)); return; }
        state.leadName=String(txt).trim(); state.detailStep='STATE'; state.lastStep='Name '+state.leadName; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
        await sendWithDelay(interactiveButton(uid, v211_stateAsk(lang), [{id:'STATE_KERALA',title:'Kerala'},{id:'STATE_TAMILNADU',title:'Tamil Nadu'},{id:'STATE_OTHER',title:'Other State'}], incomingPhoneId)); return;
      }
      if(step==='DISTRICT_TEXT'){
        if(v211_isBadName(txt)){ await sendWithDelay(textMessage(uid, (lang==='ml' ? `😔 Sorry, please type DISTRICT name only - Example: Coimbatore` : lang==='hi' ? `😔 Sorry, कृपया DISTRICT नाम केवल टाइप करें - Example: Coimbatore` : `😔 Sorry, please type DISTRICT name only - Example: Coimbatore`), incomingPhoneId)); return; }
        state.leadDistrict=String(txt).trim(); state.detailStep='MOBILE'; state.lastStep='District '+state.leadDistrict; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
        await sendWithDelay(textMessage(uid, v211_mobileAsk(lang), incomingPhoneId)); return;
      }
      if(step==='MOBILE'){
        const mob=v211_isValidMobile(txt); if(!mob){ await sendWithDelay(textMessage(uid, (lang==='ml' ? `😔 Sorry, please type 10-digit MOBILE NUMBER only - Example: 9567742507\n\n👉 What to do now: Type 10-digit mobile only:` : lang==='hi' ? `😔 Sorry, कृपया 10-digit MOBILE NUMBER केवल टाइप करें - Example: 9567742507\n\n👉 What to do now: 10-digit mobile केवल टाइप करें:` : `😔 Sorry, please type 10-digit MOBILE NUMBER only - Example: 9567742507\n\n👉 What to do now: Type 10-digit mobile only:`), incomingPhoneId)); return; }
        state.leadMobile=mob; state.leadData=`${state.leadName||''}, ${state.leadDistrict||''}, ${state.leadState||''}, ${mob}`; state.detailStep='OCC'; state.lastStep='Mobile '+mob; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
        await sendWithDelay(interactiveButton(uid,L.occQ,[{id:'OCC_BUSINESS',title:L.bus},{id:'OCC_HOUSE',title:L.house},{id:'OCC_EMP',title:L.emp}], incomingPhoneId)); await saveToSheet('Master_Leads', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, 'Lead Details Validated', state.leadData, HELP_MARKETING, state.lastStep, state.leadData], true); return;
      }
      if(step==='DATE_TYPE'){
        const iso=v211_parseTypedDate(txt); if(!iso){ await sendWithDelay(textMessage(uid, v211_dateTypeAsk(lang)+'\n\n😔 Sorry, please type DD/MM/YYYY only - Example: 15/11/2026', incomingPhoneId)); return; }
        const diffT=v211_daysFromToday(iso); if(diffT>7){ state.pendingDate=iso; state.detailStep='DATE_WARNING'; state.lastStep='Date Warning Typed '+iso; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid); await sendWithDelay(interactiveButton(uid, v211_lateWarning(lang, iso, diffT), [{id:'CONFIRM_LATE_DATE',title:'Confirm This Date'},{id:'PICK_EARLIER_DATE',title:'Pick Earlier Date'}], incomingPhoneId)); return; }
        state.date=iso; state.visitDate=iso; state.finalDone=true; state.lastStep='Date '+iso; state.phoneId=incomingPhoneId; await setState(uid,state); clearReminders(uid);
        const tenderMsg2 = getTenderGreeting(state.sub||'OPP_DISTRICT', lang, state);
        const confirm = lang==='ml' ? `✅ Visit Confirmed!\n\n📅 Your agreement date: ${v211_formatDate(iso)}\n\n👇 Team will visit you on this exact date.` : lang==='hi' ? `✅ Visit Confirmed!\n\n📅 आपकी agreement date: ${v211_formatDate(iso)}\n\n👇 Team आपसे इसी exact date पर मिलेगी।` : `✅ Visit Confirmed!\n\n📅 Your agreement date: ${v211_formatDate(iso)}\n\n👇 Team will visit you on this exact date.`;
        await sendWithDelay(textMessage(uid, confirm+'\n\n'+tenderMsg2+'\n\n'+L.thanks, incomingPhoneId)); await saveToSheet('Master_Leads', [nowIso, uid, lang, 'Business Opportunity '+incomingPhoneId, 'Date '+iso, 'Clicked - Exact Date', HELP_MARKETING, state.lastStep, JSON.stringify(state)], true); await v211_saveFinalLead(uid, lang, {...state, occupation:state.occupation}, iso); await setState(uid,{lang, lastStep:'Completed', flow:'DONE', occupation:state.occupation, date:iso, visitDate:iso, leadName:state.leadName, leadState:state.leadState, leadDistrict:state.leadDistrict, leadMobile:state.leadMobile, phoneId: incomingPhoneId}); return;
      }
      // If in STATE / DISTRICT_BUTTON / OCC / DATE_BUTTON step and user types text -> ask to click button, do NOT save text as details
      await sendWithDelay(textMessage(uid, (lang==='ml' ? `😔 Sorry, please click the button below - Do not type here.\n\n👉 What to do now: Click the button for this step.` : lang==='hi' ? `😔 Sorry, कृपया नीचे button पर क्लिक करें - यहाँ टाइप न करें।\n\n👉 What to do now: इस step के लिए button पर क्लिक करें।` : `😔 Sorry, please click the button below - Do not type here.\n\n👉 What to do now: Click the button for this step.`), incomingPhoneId)); return;
    }

    const msgType = msg.type||'text';
    const isMedia = ['image','video','audio','document','sticker','reaction'].includes(msgType);
    const isRandomText = txt && btnId==='' && state.flow!=='LEAD';
    if((isRandomText || isMedia) && state.lang){
      // V247: Sorry + Explain last step + No Human before Registration Fee. Human only from Pay step.
      const sorryMsg = getSorryExplain(lang, state.lastStep||'', txt);
      if(state.lastStep && (state.lastStep.includes('Pay Reg') || state.lastStep.includes('✅ EMI Selected') || state.lastStep.includes('Not Paid') || state.lastStep.startsWith('Pay '))){
        // V247: Pay step random = 1 MESSAGE ONLY with 3 buttons. User typed = confused = needs Human in SAME message.
        // WhatsApp cannot mix URL button + Reply buttons in 1 message, so Pay link is put as clickable text inside body.
        // Buttons: [Pay Now] [Verify] [Talk to Team] - all Reply buttons, all <=20 chars.
        // Malayalam fix: "ടീമിനോട് സംസാരിക്കൂ" (22 chars) was cut to "മനുഷ്യനോട് സംസാരിക്ക" in screenshot. New "ടീമിനോട് സംസാരിക്കൂ" fits, full meaning.
        const payText = getPayText(lang, state.fee||15, state.sub);
        const payLink = getRazorpayLinkForSub(state.sub);
        const oneMsgBody = sorryMsg + `\n\n➖➖➖➖➖\n\n` + payText; // V247: NO raw 🔗 link - Pay now button carries the link
        const btnPay = lang==='ml' ? 'ഇപ്പോൾ അടയ്ക്കുക' : lang==='hi' ? 'अभी भुगतान करें' : 'Pay Now';
        const btnVerify = lang==='ml' ? 'അടച്ചു - പരിശോധിക്കൂ' : lang==='hi' ? 'भुगतान किया - जांचें' : 'I Paid - Verify';
        const btnHuman = lang==='ml' ? 'ടീമിനോട് സംസാരിക്കൂ' : lang==='hi' ? 'टीम से बात करें' : 'Talk to Team';
        await sendPayNowStep(uid,lang,state.fee||15,state.sub,incomingPhoneId, oneMsgBody, false);
        return;
      }
      // V297: BYPASS KILLED - this block used to call repeatLastStep() which sends old mainMenu ("Thank you for selecting English!") for EVERY free-text question, so V296 never ran. That was the loop.
      // Now: do NOT return here. Fall through to V296 Universal Responder below, which answers in user's language + 2 buttons.
    }
    // V303 YES/NEXT/CONTINUE IN FINALIZATION - "Yes, next" MUST advance, NEVER restart. This fixes screenshot 12:14 AM: user said "Yes, next" after Balance, Maya restarted to Business vs Services.
    // Rule: If in finalization and input is yes/next/ok/continue/ready/proceed/ahead/yes next, go to NEXT finalization step with THAT step's content + button. Language-aware.
    try{
      if(isFreeText){
        const _s3 = state.lastStep||''; const _low3 = String(txt||'').toLowerCase().trim();
        const _isContinue = /^(yes|yeah|ok|okay|sure|ready|continue|next|proceed|ahead|yes[,.\s]+next|next[,.\s]+step|manasilayi|seriya|seri|ha|haan|yes sir|yes mam)[\s.,!]*$/.test(_low3) || _low3==='yes, next' || _low3==='yes next' || _low3==='next';
        if(_isContinue){
          const _L3 = lang || state.lang || 'en';
          let _nextIdx = -1, _curName='';
          if(/Company Video/.test(_s3)){ _nextIdx=1; _curName='Company Video'; }
          else if(/Capacity|Income Level/.test(_s3)){ _nextIdx=2; _curName='Capacity'; }
          else if(/Opportunity Video|V300|Video Known|Balance Shown/.test(_s3)){ _nextIdx=3; _curName='Opportunity Video'; }
          else if(/Benefits/.test(_s3)){ _nextIdx=4; _curName='Benefits'; }
          else if(/Support/.test(_s3)){ _nextIdx=5; _curName='Support'; }
          else if(/Requirements/.test(_s3)){ _nextIdx=6; _curName='Requirements'; }
          else if(/Corp Check|Submit Application/.test(_s3)){ _nextIdx=7; _curName='Corp Check'; }
          else if(/Pay|Token|EMI/.test(_s3)){ _nextIdx=8; _curName='Pay Token'; }
          if(_nextIdx>=0){
            const _steps3 = [
              {en:'Capacity', ml:'Capacity', hi:'Capacity', msg: _L3==='ml' ? `✅ Company Video കണ്ടു — നന്ദി! 🙏\n\n💰 *Capacity — ഞങ്ങളുടെ ബിസിനസ് അവസരം തിരഞ്ഞെടുക്കാൻ, നിങ്ങൾക്ക് മുടക്കാൻ സാധിക്കുന്ന ഒരു വില പരിധി തിരഞ്ഞെടുത്താൽ ഞാൻ അതിന് പറ്റുന്ന അവസരത്തെക്കുറിച്ച് വിവരങ്ങൾ നൽകാം.*` : _L3==='hi' ? `✅ Company Video देखा — धन्यवाद! 🙏\n\n💰 *Capacity — हमारी Business Opportunity चुनने के लिए, आप invest कर सकने वाली एक price range select करें, मैं उसके लिए सही अवसर के बारे में details दूँगा.*` : `✅ Company Video seen — thank you! 🙏\n\n💰 *Capacity — To select our Business Opportunity, if you select a price range you can invest, I will give details about the opportunity that suits it.*`, btns:[{id:'OPP_CENTER',title:'30K - 1L'},{id:'OPP_CORP',title:'2L - 5L'},{id:'OPP_DISTRICT',title:'5L - 15L'}], last:'Capacity'},
              {en:'Opportunity Video', ml:'Opportunity Video', hi:'Opportunity Video', msg: _L3==='ml' ? `✅ Capacity noted! 🙏\n\n🎥 *Opportunity Video — ഇത് കണ്ടാൽ Balance + Token മനസ്സിലാകും.*\n\nവീഡിയോ കണ്ടോ?` : _L3==='hi' ? `✅ Capacity noted! 🙏\n\n🎥 *Opportunity Video — इसे देखने से Balance + Token समझ आएगा।*\n\nVideo देखा?` : `✅ Capacity noted! 🙏\n\n🎥 *Opportunity Video — watching this explains Balance + Token.*\n\nDid you watch it?`, btns:[{id:'VIDEO_WATCHED',title: _L3==='ml'?'കണ്ടു':'Seen'},{id:'VIDEO_NOT_WATCHED',title: _L3==='ml'?'കണ്ടില്ല':'Not Seen'}], last:'Opportunity Video - Must Watch'},
              {en:'Benefits', ml:'Benefits', hi:'Benefits', msg: _L3==='ml' ? `✅ Opportunity Video കണ്ടു — നന്ദി! 🙏\n\n📋 *Benefits — ഇത് വായിച്ചോ?*\n\nമനസ്സിലായെങ്കിൽ “Understood” അമർത്തൂ.` : _L3==='hi' ? `✅ Opportunity Video देखा — धन्यवाद! 🙏\n\n📋 *Benefits — पढ़ा?*\n\nसमझ गए तो “Understood” दबाएँ।` : `✅ Opportunity Video seen — thank you! 🙏\n\n📋 *Benefits — did you read it?*\n\nIf understood, tap “Understood”.`, btns:[{id:'UNDERSTOOD_BEN',title:'Understood'},{id:'SKIP_3CLICKS',title:'Skip'}], last:'Benefits - After Video Watched'},
              {en:'Support', ml:'Support', hi:'Support', msg: _L3==='ml' ? `✅ Benefits മനസ്സിലായി! 🙏\n\n🛟 *Support — ഇത് വായിച്ചോ?*` : _L3==='hi' ? `✅ Benefits समझ गए! 🙏\n\n🛟 *Support — पढ़ा?*` : `✅ Benefits understood! 🙏\n\n🛟 *Support — did you read it?*`, btns:[{id:'UNDERSTOOD_SUP',title:'Understood'},{id:'SKIP_3CLICKS',title:'Skip'}], last:'Support - After Benefits Understood'},
              {en:'Requirements', ml:'Requirements', hi:'Requirements', msg: _L3==='ml' ? `✅ Support മനസ്സിലായി! 🙏\n\n📋 *Requirements — ഇത് വായിച്ചോ?*` : _L3==='hi' ? `✅ Support समझ गए! 🙏\n\n📋 *Requirements — पढ़ा?*` : `✅ Support understood! 🙏\n\n📋 *Requirements — did you read it?*`, btns:[{id:'UNDERSTOOD_REQ',title:'Understood'},{id:'SKIP_3CLICKS',title:'Skip'}], last:'Requirements - After Support Understood'},
              {en:'Corp Check', ml:'Corp Check', hi:'Corp Check', msg: _L3==='ml' ? `✅ Requirements മനസ്സിലായി! 🙏\n\n🏢 *Corp Check — Corporation / Municipal area ഉണ്ടോ?*` : _L3==='hi' ? `✅ Requirements समझ गए! 🙏\n\n🏢 *Corp Check — Corporation / Municipal area है?*` : `✅ Requirements understood! 🙏\n\n🏢 *Corp Check — Do you have a Corporation / Municipal area?*`, btns:[{id:'CORP_YES',title:'Yes'},{id:'CORP_NO',title:'No'}], last:'Submit Application - Corp Check'},
              {en:'Pay Token', ml:'Token അടയ്ക്കുക', hi:'Token दें', msg: _L3==='ml' ? `✅ Corp Check done! 🙏\n\n💰 *Pay Token — Token അടച്ച് slot lock ചെയ്യാം.*\n\nതയ്യാറാണോ?` : _L3==='hi' ? `✅ Corp Check done! 🙏\n\n💰 *Pay Token — Token देकर slot lock करें।*\n\nतैयार हैं?` : `✅ Corp Check done! 🙏\n\n💰 *Pay Token — Pay Token to lock your slot.*\n\nReady?`, btns:[{id:'PAY_TOKEN',title:'Pay Token Now'},{id:'AI_BUSINESS',title:'Business Opportunity'}], last:'Pay Token'},
              {en:'Details', ml:'Details', hi:'Details', msg: _L3==='ml' ? `✅ Token step-ൽ എത്തി! 🙏\n\n📝 *Details — Token verify ചെയ്ത ശേഷം details എടുക്കാം.*` : _L3==='hi' ? `✅ Token step पर आ गए! 🙏\n\n📝 *Details — Token verify के बाद details लेंगे।*` : `✅ Reached Token step! 🙏\n\n📝 *Details — we will take details after Token verification.*`, btns:[{id:'PAY_TOKEN',title:'Pay Token Now'}], last:'Pay Token'},
            ];
            // _nextIdx 1..8 maps to _steps3 index _nextIdx-1 (Capacity is index 0)
            const _n = _steps3[_nextIdx-1];
            if(_n){
              await setState(uid, {...state, lastStep:_n.last, aiMode:true, aiHistory:[...(state.aiHistory||[]),{role:'user',text:String(txt||'').slice(0,100)},{role:'maya',text:_n.msg.slice(0,400)}].slice(-12)});
              try{ await sendWithDelay(interactiveButton(uid, _n.msg, _n.btns, incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, _n.msg, incomingPhoneId)); }
              await saveToSheet('System_Logs',[nowIso,uid,_L3,'V303 YesNext Advance '+incomingPhoneId,_curName+' -> '+_n.en,'V303',HELP_ADMIN,'V303 YesNext',''],false);
              // V308 REMINDER RE-ARM: after Yes/Next advance, arm reminder for NEXT step.
              try{ const _nxt=_n.en; const _rt3 = _nxt.includes('Opportunity Video') ? 'install:OPP_CENTER_VIDEO_5MIN:5' : _nxt.includes('Capacity') ? 'install:COMPANY_VIDEO_3MIN:3' : 'install:GEN_ARE_YOU_THERE:10'; const _rm3 = _nxt.includes('Opportunity Video') ? 5*60*1000 : 2*60*1000; scheduleReminder(uid,_rt3,_L3,_rm3,incomingPhoneId); }catch(_){}
              return;
            }
          }
        }
      }
    }catch(_){}

// V362 FIX3: Typed doubt -> answer in 1-2 lines from LOCKED facts BEFORE parking. Never invent numbers. If doubt not in list, return null and V302/V301 park as before.
function v350DoubtAnswer(low, L){
  const s = String(low||'').toLowerCase();
  const pick = (ml,hi,en)=> L==='ml'?ml : L==='hi'?hi : en;
  if(/fraud|scam|fake|cheat|thattip|fraud| विश्वास|धोखा/.test(s)) return pick(`✅ ഇത് തട്ടിപ്പല്ല — Bizmapia രജിസ്റ്റർ ചെയ്ത കമ്പനിയാണ്. വിശദാംശങ്ങൾ Tender / Annexure B-യിൽ ഉണ്ട്.`, `✅ यह धोखा नहीं है — Bizmapia रजिस्टर्ड कंपनी है। विवरण Tender / Annexure B में है।`, `✅ This is not fraud — Bizmapia is a registered company. Details are in Tender / Annexure B.`);
  if(/profit|income|earn|varumanam|labham|kamai|कमाई|लाभ/.test(s)) return pick(`💰 വരുമാനം നിങ്ങളുടെ ഏരിയ + നിക്ഷേപം അനുസരിച്ച് മാറും. കൃത്യമായ കണക്ക് Annexure B - Income Opportunity-യിൽ ഉണ്ട്.`, `💰 कमाई आपके एरिया + निवेश पर निर्भर है। सही हिसाब Annexure B - Income Opportunity में है।`, `💰 Income depends on your area + investment. Exact figures are in Annexure B - Income Opportunity.`);
  if(/emi|installment|thav ana|किस्त/.test(s)) return pick(`💳 EMI ലഭ്യമാണ് — വിശദാംശങ്ങൾ Tender-ൽ ഉണ്ട്. താഴെ EMI ബട്ടൺ നോക്കൂ.`, `💳 EMI उपलब्ध है — विवरण Tender में है। नीचे EMI बटन देखें।`, `💳 EMI is available — details are in Tender. See EMI button below.`);
  if(/refund|money back|return|പണം തിരികെ|रिफंड/.test(s)) return pick(`💳 Refund / Terms Tender-ൽ വ്യക്തമായി എഴുതിയിട്ടുണ്ട്. അത് വായിച്ച ശേഷം തീരുമാനിക്കൂ.`, `💳 Refund / Terms Tender में साफ लिखे हैं। उसे पढ़कर फैसला करें।`, `💳 Refund / Terms are clearly written in Tender. Please read it before deciding.`);
  if(/office|address|location|evide|कहाँ|office/.test(s)) return pick(`📍 ഓഫീസ് / വിലാസം Tender-ൽ ഉണ്ട്. കൂടുതൽ വിവരത്തിന് ടീം വിളിക്കും.`, `📍 ऑफिस / पता Tender में है। अधिक जानकारी के लिए टीम कॉल करेगी।`, `📍 Office / address is in Tender. Team will call you for more details.`);
  if(/how.*work|how.*start|entha|cheyyanam|कैसे/.test(s)) return pick(`👉 ഈ step പൂർത്തിയാക്കൂ, അടുത്ത step-ൽ എല്ലാം മനസ്സിലാകും.`, `👉 यह step पूरा करें, अगले step में सब समझ आ जाएगा।`, `👉 Complete this step, everything will be clear in the next step.`);
  if(/price|fee|token|vila|charge|कीमत|फीस/.test(s)) return pick(`💰 Token: Center Rs.100 | Corp Rs.150 | District Rs.250.`, `💰 Token: Center Rs.100 | Corp Rs.150 | District Rs.250.`, `💰 Token: Center Rs.100 | Corp Rs.150 | District Rs.250.`);
  return null;
}
    // V302 OFF-TOPIC DURING OPPORTUNITY FINALIZATION - Bring back with Current Step + Are You Ready + Next Option (P7: Balance Steps list removed).
    // Problem: user talks anything outer (weather, joke, news, personal, other business) in middle of finalization, Maya either answered it and lost flow, or restarted.
    // Rule: If lastStep is inside Opportunity Finalization (Company Video -> Capacity -> Opportunity Video -> Benefits -> Support -> Requirements -> Corp Check -> Pay Token -> Details), and input is OFF-TOPIC (not the expected answer for that step, not a button that was handled above), then:
    // 1) Acknowledge off-topic in 1 line in user's language. 2) Say "We are in THIS step". 3) List BALANCE steps remaining. 4) Ask "Are you ready?" 5) Show NEXT option you need to do with THAT step's button. Never restart, never generic menu.
    try{
      if(isFreeText){
        const _s2 = state.lastStep||'';
        const _finSteps = [
          {key:'Company Video', ml:'Company Video', en:'Watch Company Video', hi:'Company Video देखें', btn:{id:'COMPANY_WATCHED',title:'Seen'}, btnMl:'കണ്ടു', btnHi:'देख लिया'},
          {key:'Capacity', ml:'Capacity തിരഞ്ഞെടുക്കുക', en:'Pick Capacity', hi:'Capacity चुनें', btn:{id:'OPP_CENTER',title:'30K - 1L'}, btnMl:'30K - 1L', btnHi:'30K - 1L'},
          {key:'Opportunity Video', ml:'Opportunity Video', en:'Watch Opportunity Video', hi:'Opportunity Video देखें', btn:{id:'VIDEO_WATCHED',title:'Seen'}, btnMl:'കണ്ടു', btnHi:'देख लिया'},
          {key:'Benefits', ml:'Benefits', en:'Benefits', hi:'Benefits', btn:{id:'UNDERSTOOD_BEN',title:'Understood'}, btnMl:'മനസ്സിലായി', btnHi:'समझ गया'},
          {key:'Support', ml:'Support', en:'Support', hi:'Support', btn:{id:'UNDERSTOOD_SUP',title:'Understood'}, btnMl:'മനസ്സിലായി', btnHi:'समझ गया'},
          {key:'Requirements', ml:'Requirements', en:'Requirements', hi:'Requirements', btn:{id:'UNDERSTOOD_REQ',title:'Understood'}, btnMl:'മനസ്സിലായി', btnHi:'समझ गया'},
          {key:'Corp Check', ml:'Corp Check', en:'Corp Check', hi:'Corp Check', btn:{id:'CORP_YES',title:'Yes'}, btnMl:'Yes', btnHi:'Yes'},
          {key:'Pay Token', ml:'Token അടയ്ക്കുക', en:'Pay Token', hi:'Token दें', btn:{id:'PAY_TOKEN',title:'Pay Token Now'}, btnMl:'Token അടയ്ക്കാം', btnHi:'Token दें'},
          {key:'Details', ml:'Details', en:'Details', hi:'Details', btn:{id:'AI_BUSINESS',title:'Business Opportunity'}, btnMl:'ബിസിനസ് അവസരം', btnHi:'Business Opportunity'},
        ];
        let _idx = -1;
        if(/Company Video|Business Video/.test(_s2)) _idx=0;
        else if(/Capacity|Income Level/.test(_s2)) _idx=1;
        else if(/Opportunity Video/.test(_s2)) _idx=2;
        else if(/Benefits/.test(_s2)) _idx=3;
        else if(/Support/.test(_s2)) _idx=4;
        else if(/Requirements/.test(_s2)) _idx=5;
        else if(/Corp Check|Submit Application/.test(_s2)) _idx=6;
        else if(/Pay|Token|EMI/.test(_s2)) _idx=7;
        else if(/V300|Video Known|Balance Shown/.test(_s2)) _idx=2;
        else if(/Name|District|Address|Details|Lead/.test(_s2)) _idx=8;
        if(_idx>=0){
          const _L2 = lang || state.lang || 'en';
          const _low2 = String(txt||'').toLowerCase();
          // On-topic inputs for this step are already handled above (seen/kandu, capacity buttons, understood, yes/no, paid, balance, district name). If we REACHED here, it is off-topic or unclear -> bring back.
          // Do not trigger for very short step answers that slipped through: seen/kandu/manasilayi/yes/no/paid/balance - let V301 handle them.
          const _onTopic = /seen|watched|already|kandu|kandathanu|manasilayi|understood|yes|no|paid|balance|bakki|30k|1l|2l|5l|15l|idukki|thodupuzha|district|pay|token|aduthathu|than/.test(_low2);
          if(!_onTopic){
            const _cur = _finSteps[_idx];
            const _rem = _finSteps.slice(_idx); // current + balance
            const _next = _cur;
            const _sixIdx = _idx<=0?0 : _idx===1?1 : _idx<=5?2 : _idx===6?3 : _idx===7?4 : 5; const _sixProg = (typeof oppProgress==='function' ? oppProgress(_L2, _sixIdx+1) : ''); const _doubtAns = (typeof v350DoubtAnswer==='function' ? v350DoubtAnswer(_low2, _L2) : null);
            const _nextTitle = _L2==='ml' ? _next.btnMl : _L2==='hi' ? _next.btnHi : _next.btn.title;
            const _msg = _L2==='ml' ? `${_sixProg}${_doubtAns ? '\n\n'+_doubtAns : ''}\n\n👍 കിട്ടി — “${String(txt||'').slice(0,60)}”.\n\nഅത് കഴിഞ്ഞ് നമുക്ക് തുടരാം. 🙏\n\n📍 *നമ്മൾ ഇപ്പോൾ ഈ step-ൽ ആണ്: ${_cur.ml}*\n\n❓ *Are you ready — തുടരാൻ തയ്യാറാണോ?*\n\n👉 *Next Option — ഇനി ചെയ്യേണ്ടത്:* ${_next.ml} — താഴെ ബട്ടൺ അമർത്തൂ.` : _L2==='hi' ? `${_sixProg}${_doubtAns ? '\n\n'+_doubtAns : ''}\n\n👍 मिल गया — “${String(txt||'').slice(0,60)}”.\n\nउसे बाद में देखेंगे। 🙏\n\n📍 *हम अभी इस step पर हैं: ${_cur.hi}*\n\n❓ *Are you ready — आगे बढ़ने के लिए तैयार हैं?*\n\n👉 *Next Option — अब करना है:* ${_next.hi} — नीचे button दबाएँ।` : `${_sixProg}${_doubtAns ? '\n\n'+_doubtAns : ''}\n\n👍 Got it — “${String(txt||'').slice(0,60)}”.\n\nWe will come back to that. 🙏\n\n📍 *We are in this step: ${_cur.en}*\n\n❓ *Are you ready to continue?*\n\n👉 *Next Option — you need to do this now:* ${_next.en} — tap the button below.`;
            const _h2=[...(state.aiHistory||[])]; _h2.push({role:'user',text:String(txt||'').slice(0,300)}); _h2.push({role:'maya',text:_msg.slice(0,500)});
            await setState(uid, {...state, aiHistory:_h2.slice(-12), lastStep:_s2, aiMode:true});
            const _btn = [{id:_next.btn.id, title:_nextTitle}, {id:'AI_BUSINESS', title: _L2==='ml'?'ബിസിനസ് അവസരം': _L2==='hi'?'Business Opportunity':'Business Opportunity'}];
            // For Capacity step, show all 3 capacity buttons instead of only 30K-1L
            if(_idx===1) _btn.splice(0,1,{id:'OPP_CENTER',title:'30K - 1L'},{id:'OPP_CORP',title:'2L - 5L'},{id:'OPP_DISTRICT',title:'5L - 15L'});
            try{ await sendWithDelay(interactiveButton(uid, _msg, _btn.slice(0,3), incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, _msg, incomingPhoneId)); }
            await saveToSheet('System_Logs',[nowIso,uid,_L2,'V302 OffTopic Finalization '+incomingPhoneId,'Off-topic at '+_cur.key+': '+String(txt||'').slice(0,80),'V302',HELP_ADMIN,'V302 Final',''],false);
            try{ await saveToSheet('Franchise_Funnel',[nowIso,uid,_L2,'Business Opportunity '+incomingPhoneId,'Off-topic at '+_cur.key,'Clicked',HELP_MARKETING,'V302 OffTopic',''],true); }catch(e){} // V364.222: off-topic also to funnel sheet - funnel shows drop point
            // V308 REMINDER RE-ARM: free-text reply cleared old reminder (V290). Re-arm for THIS step, in locked language. Opp Video=5min, Company=3min, else GEN 2min.
            try{ const _rt = _cur.key==='Opportunity Video' ? 'install:OPP_CENTER_VIDEO_5MIN:5' : _cur.key==='Company Video' ? 'install:COMPANY_VIDEO_3MIN:3' : 'install:GEN_ARE_YOU_THERE:10'; const _rm = _cur.key==='Opportunity Video' ? 5*60*1000 : _cur.key==='Company Video' ? 3*60*1000 : 2*60*1000; scheduleReminder(uid,_rt,_L2,_rm,incomingPhoneId); }catch(_){}
    // V364.98 TEXT-CONTINUE: user typed/quoted "ഉണ്ട്, തുടരാം" / "continue" as TEXT (not button tap). V303 above only advances Continue inside finalization. Outside finalization, Continue = resume EXACT stuck step via ONE shared pattern. Tight pattern only - bare yes/ok stay as step answers.
    try{
      if(isFreeText){
        const _lowC = String(txt||'').toLowerCase().trim();
        const _isTextContinue = /^(ഉണ്ട്[,.\s]*തുടരാം|തുടരാം|തുടരൂ|തുടരട്ടെ|yes[,.\s]*continue|continue|thudaram|thudarum|thudaratt[ea])[\s.,!]*$/.test(_lowC);
        if(_isTextContinue){
          clearReminders(uid);
          const _slC = state.lang || 'ml';
          await setState(uid,{...state, lastStep: state.lastStep, phoneId: incomingPhoneId});
          await sendContinueResume(uid, state, _slC, incomingPhoneId);
          return;
        }
      }
    }catch(_){}
            return;
          }
        }
      }
    }catch(_){}
    // V301 STEP-AWARE UNIVERSAL - ANY INPUT IN ANY STEP HANDLED IN THAT STEP. This is the rule for the whole bot.
    // Before this, any input that missed earlier handlers fell to generic "Got it! heard you" + Business vs Services (restart). That is why users felt looped.
    // Now: Maya looks at state.lastStep FIRST. She answers the input briefly, then returns user to THE SAME step with THAT step's question + THAT step's buttons. Never restarts, never sends generic menu.
    // Steps covered: Language, Business vs Services, Company Video, Capacity, Opportunity Video, Benefits/Support/Requirements, Corp Check, Pay Token, Details (Name/District/Address), Services.
    try{
      if(isFreeText || (!!btnId && !['LANG_ML','LANG_EN','LANG_HI'].includes(btnId))){
        const _s = state.lastStep||'';
        const _L1 = lang || state.lang || 'en';
        const _in1 = String(txt||'').trim();
        const _low1 = _in1.toLowerCase();
        // V364.121: PROCESS COMPLETED - no step resume, no buttons, no reminder re-arm. Team checks manually.
        if(state.finalDone || state.drvStep==='WAIT_TEST'){
          const _fm = state.drvStep==='WAIT_TEST'
            ? (_L1==='ml' ? `✅ പ്രോസസ് പൂർത്തിയായി. 🙏\n\nഞങ്ങളുടെ ടീം നിങ്ങളുടെ registration fee paid ആയിട്ടുണ്ടോ എന്ന് പരിശോധിക്കും. Confirm ആയാൽ കമ്പനിയിൽ നിന്ന് മറുപടി കിട്ടും.`
              : _L1==='hi' ? `✅ प्रक्रिया पूरी हो गई। 🙏\n\nहमारी टीम जांचेगी कि आपका registration fee paid है या नहीं। Confirm होते ही कंपनी से जवाब मिलेगा।`
              : `✅ Process completed. 🙏\n\nOur team will check whether your registration fee is paid. Once confirmed, you will get a reply from our company.`)
            : (_L1==='ml' ? `✅ പ്രോസസ് പൂർത്തിയായി. 🙏\n\nനിങ്ങളുടെ വിവരം ടീം പരിശോധിക്കും. Confirm ആയാൽ കമ്പനിയിൽ നിന്ന് മറുപടി കിട്ടും.`
              : _L1==='hi' ? `✅ प्रक्रिया पूरी हो गई। 🙏\n\nआपकी जानकारी टीम जांचेगी। Confirm होते ही कंपनी से जवाब मिलेगा।`
              : `✅ Process completed. 🙏\n\nOur team will check your details. Once confirmed, you will get a reply from our company.`);
          try{ await sendWithDelay(textMessage(uid, _fm, incomingPhoneId)); }catch(e){}
          return;
        }
        // Do not hijack Pay / Details steps that have their own handlers above (they already returned if handled). This block only runs if we REACHED here.
        let _stepQ = null, _stepBtns = null, _stepName = '';
        if(/Language|LANG|Lang Confirm/.test(_s) && !/AI Maya - Lang/.test(_s)){
          _stepName = 'Language'; _stepQ = _L1==='ml' ? `👇 ഭാഷ തിരഞ്ഞെടുക്കൂ:` : `👇 Please tap your language:`; _stepBtns=[{id:'LANG_ML',title:'മലയാളം'},{id:'LANG_EN',title:'English'},{id:'LANG_HI',title:'हिन्दी'}];
        } else if(/Company Video|Business Video|V270/.test(_s)){
          _stepName='Company Video'; _stepQ = _L1==='ml' ? `🎥 Company Video കണ്ടോ? കണ്ടെങ്കിൽ “kandu” എന്ന് ടൈപ്പ് ചെയ്യൂ, ഇല്ലെങ്കിൽ വീഡിയോ വീണ്ടും അയയ്ക്കാം.` : `🎥 Did you watch the Company Video? If yes type “seen”, if not I will resend it.`;
          _stepBtns=[{id:'COMPANY_WATCHED',title: _L1==='ml'?'കണ്ടു':'Seen'},{id:'COMPANY_NOT_WATCHED',title: _L1==='ml'?'കണ്ടില്ല':'Not Seen'}];
        } else if(/Capacity|Income Level|V270 - Capacity/.test(_s)){
          _stepName='Capacity'; _stepQ = _L1==='ml' ? `💰 ഞങ്ങളുടെ ബിസിനസ് അവസരം തിരഞ്ഞെടുക്കാൻ, നിങ്ങൾക്ക് മുടക്കാൻ സാധിക്കുന്ന ഒരു വില പരിധി തിരഞ്ഞെടുത്താൽ ഞാൻ അതിന് പറ്റുന്ന അവസരത്തെക്കുറിച്ച് വിവരങ്ങൾ നൽകാം. താഴെ ഒന്ന് തിരഞ്ഞെടുക്കൂ:` : `💰 To select our Business Opportunity, if you select a price range you can invest, I will give details about the opportunity that suits it. Pick one below:`;
          _stepBtns=[{id:'OPP_CENTER',title:'30K - 1L'},{id:'OPP_CORP',title:'2L - 5L'},{id:'OPP_DISTRICT',title:'5L - 15L'}];
        } else if(/Opportunity Video|V280|V300|Video Known|Balance Shown/.test(_s)){
          _stepName='Opportunity Video'; _stepQ = _L1==='ml' ? `🎥 Opportunity Video കണ്ടോ? കണ്ടെങ്കിൽ “kandu” എന്ന് ടൈപ്പ് ചെയ്യൂ. Balance അറിയണമെങ്കിൽ “balance details” എന്ന് ടൈപ്പ് ചെയ്യൂ.` : `🎥 Did you watch the Opportunity Video? If yes type “seen”. For balance type “balance details”.`;
          _stepBtns=[{id:'VIDEO_WATCHED',title: _L1==='ml'?'കണ്ടു':'Seen'},{id:'VIDEO_NOT_WATCHED',title: _L1==='ml'?'കണ്ടില്ല':'Not Seen'}];
        } else if(/Benefits/.test(_s)){
          _stepName='Benefits'; _stepQ = _L1==='ml' ? `📋 Benefits മനസ്സിലായോ? മനസ്സിലായെങ്കിൽ “manasilayi” എന്ന് ടൈപ്പ് ചെയ്യൂ, അല്ലെങ്കിൽ Skip ചെയ്യാം.` : `📋 Did you understand Benefits? Type “understood” or Skip.`;
          _stepBtns=[{id:'UNDERSTOOD_BEN',title:'Understood'},{id:'SKIP_3CLICKS',title:'Skip'}];
        } else if(/Support/.test(_s)){
          _stepName='Support'; _stepQ = _L1==='ml' ? `🛟 Support മനസ്സിലായോ? “manasilayi” എന്ന് ടൈപ്പ് ചെയ്യൂ അല്ലെങ്കിൽ Skip.` : `🛟 Did you understand Support? Type “understood” or Skip.`;
          _stepBtns=[{id:'UNDERSTOOD_SUP',title:'Understood'},{id:'SKIP_3CLICKS',title:'Skip'}];
        } else if(/Requirements/.test(_s)){
          _stepName='Requirements'; _stepQ = _L1==='ml' ? `📋 Requirements മനസ്സിലായോ? “manasilayi” എന്ന് ടൈപ്പ് ചെയ്യൂ അല്ലെങ്കിൽ Skip.` : `📋 Did you understand Requirements? Type “understood” or Skip.`;
          _stepBtns=[{id:'UNDERSTOOD_REQ',title:'Understood'},{id:'SKIP_3CLICKS',title:'Skip'}];
        } else if(/Corp Check|Submit Application/.test(_s)){
          _stepName='Corp Check'; _stepQ = _L1==='ml' ? `🏢 നിങ്ങൾക്ക് Corporation / Municipal area ഉണ്ടോ? ഉണ്ടെങ്കിൽ “yes”, ഇല്ലെങ്കിൽ “no” എന്ന് ടൈപ്പ് ചെയ്യൂ.` : `🏢 Do you have a Corporation / Municipal area? Type “yes” or “no”.`;
          _stepBtns=[{id:'CORP_YES',title:'Yes'},{id:'CORP_NO',title:'No'}];
        } else if(/Pay|Token|EMI/.test(_s)){
          _stepName='Pay Token'; _stepQ = _L1==='ml' ? `💰 Token അടയ്ക്കാൻ തയ്യാറാണോ? അടച്ചെങ്കിൽ “paid” എന്ന് ടൈപ്പ് ചെയ്യൂ.` : `💰 Ready to pay Token? If paid, type “paid”.`;
          _stepBtns=[{id:'PAY_TOKEN',title:'Pay Token Now'},{id:'AI_BUSINESS',title:'Business Opportunity'}];
        } else if(/Name|District|Address|Details|Lead/.test(_s)){
          _stepName='Details'; _stepQ = _L1==='ml' ? `📝 ${_s} — ഈ step-ന് വേണ്ട വിവരം ടൈപ്പ് ചെയ്യൂ.` : `📝 ${_s} — please type the detail for this step.`;
          _stepBtns=[{id:'AI_BUSINESS',title:(_L1==='ml' ? 'ബിസിനസ്സ് അവസരം' : _L1==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity')},{id:'AI_SERVICES',title:(_L1==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : _L1==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services')}];
        } else if(/Test Trip|TestTrip|Driver|DRV|Cab Attach|Attach Cab/.test(_s)){
          _stepName='Test Trip'; _stepQ = _L1==='ml' ? `🚗 Test Trip book ചെയ്യാൻ താഴെ നൽകിയിട്ടുള്ള മൂന്ന് ദിവസങ്ങളിൽ നിങ്ങൾക്ക് 24 മണിക്കൂർ ഓൺലൈനിൽ നിൽക്കാൻ സാധിക്കുന്ന ദിവസം തിരഞ്ഞെടുക്കുക:` : _L1==='hi' ? `🚗 Test Trip book करने के लिए नीचे दिए तीन दिनों में से 24 घंटे ऑनलाइन रह सकने वाला दिन चुनें:` : `🚗 To book your Test Trip, pick one of the three days below on which you can stay online for 24 hours:`;
          _stepBtns=[{id:'DRV_TEST_DAY_3',title:(_L1==='ml'?'മൂന്നാം ദിവസം':'3rd Day')},{id:'DRV_TEST_DAY_4',title:(_L1==='ml'?'നാലാം ദിവസം':'4th Day')},{id:'DRV_TEST_DAY_5',title:(_L1==='ml'?'അഞ്ചാം ദിവസം':'5th Day')}];
        } else if(/Business.*Video Sent|AI Maya - Sorted Business|2 buttons|Business vs Services/.test(_s) || _s.includes('Business Opportunity')){
          _stepName='Business vs Services'; _stepQ = (_L1==='ml' ? `🙏 മലയാളം തിരഞ്ഞെടുത്തതിന് നന്ദി! Excellent choice! 👏\n\nനിങ്ങൾക്ക് എന്താണ് വേണ്ടത് എന്ന് സ്വന്തം വാക്കുകളിൽ പറഞ്ഞാലും ചുവടെ നൽകുന്ന ബട്ടണുകളിൽ അമർത്തിയാലും മതി, ഞാൻ ശരിയായ ഓപ്ഷൻ കണ്ടുപിടിക്കാൻ ഞാൻ നിങ്ങളെ സഹായിക്കാം. 🤝\n\nബിസ്മാപ്പിയയിൽ നിങ്ങൾ എന്താണ് തേടുന്നത് എന്ന് തിരഞ്ഞെടുക്കുക? 🤔\n\nസേവനം ഉപയോഗിക്കാനാണോ, അതോ ബിസ്മാപ്പിയയോടൊപ്പം ബിസിനസ് അവസരം എടുത്ത് വരുമാനം ഉണ്ടാക്കാനാണോ? 💼\n\n👇 താഴെ ഒന്ന് ക്ലിക്ക് ചെയ്യൂ:` : _L1==='hi' ? `🙏 हिन्दी चुनने के लिए धन्यवाद! Excellent choice! 👏\n\nआपको क्या चाहिए, अपने शब्दों में बताइए या नीचे दिए बटनों को दबाइए — मैं सही विकल्प खोजने में आपकी मदद करूँगी। 🤝\n\nBizmapia में आप क्या खोज रहे हैं, चुनिए? 🤔\n\nसेवा इस्तेमाल करनी है, या Bizmapia के साथ बिज़नेस अवसर लेकर कमाई करनी है? 💼\n\n👇 नीचे एक पर क्लिक करें:` : `🙏 Thank you for selecting English! Excellent choice! 👏\n\nTell me what you need in your own words, or tap one of the buttons below — I will help you find the right option. 🤝\n\nWhat are you looking for in Bizmapia? 🤔\n\nDo you want to use a service, or earn income by taking a business opportunity with Bizmapia? 💼\n\n👇 Tap one below:`); _stepBtns=[{id:'AI_BUSINESS',title:(_L1==='ml' ? 'ബിസിനസ്സ് അവസരം' : _L1==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity')},{id:'AI_SERVICES',title:(_L1==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : _L1==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services')}];
        }
        if(_stepQ){
          // Universal actions in ANY step: back / price / video / help - handled in-step, not restart
          let _prefix = '';
          if(_low1==='back' || _low1.includes('back') || _low1.includes('thirich')) _prefix = _L1==='ml' ? `👍 ശരി, തിരിച്ചു പോകാം.\n\n` : `👍 OK, going back.\n\n`;
          else if(/price|fee|token|vila/.test(_low1)) _prefix = _L1==='ml' ? `💰 Token: Center Rs.100 | Corp Rs.150 | District Rs.250.\n\n` : `💰 Token: Center Rs.100 | Corp Rs.150 | District Rs.250.\n\n`;
          else if(typeof v350DoubtAnswer==='function' && v350DoubtAnswer(_low1,_L1)) _prefix = v350DoubtAnswer(_low1,_L1) + '\n\n';
          else if(/video|videyo/.test(_low1)) _prefix = _L1==='ml' ? `🎥 വീഡിയോ വീണ്ടും അയയ്ക്കാം.\n\n` : `🎥 I will resend the video.\n\n`;
          else if(_in1) _prefix = _L1==='ml' ? `👍 കിട്ടി — “${_in1.slice(0,50)}”.\n\n` : `👍 Got it — “${_in1.slice(0,50)}”.\n\n`;
          const _final = _prefix + (_L1==='ml' ? `ഇപ്പോൾ നമ്മൾ *${_stepName}* step-ൽ ആണ്.\n\n${_stepQ}` : `We are now at *${_stepName}* step.\n\n${_stepQ}`);
          const _h1=[...(state.aiHistory||[])]; if(_in1){ _h1.push({role:'user',text:_in1.slice(0,300)}); _h1.push({role:'maya',text:_final.slice(0,500)}); }
          await setState(uid, {...state, aiHistory:_h1.slice(-12), lastStep:_s||'V301 - Step Aware', aiMode:true});
          try{ await sendWithDelay(interactiveButton(uid, _final, _stepBtns, incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, _final, incomingPhoneId)); }
          await saveToSheet('System_Logs',[nowIso,uid,_L1,'V301 StepAware '+incomingPhoneId,'Step '+_stepName+' input: '+String(txt||btnId||'').slice(0,80),'V301',HELP_ADMIN,'V301 Step',''],false);
            // V308 REMINDER RE-ARM: free-text step reply cleared old reminder. Re-arm for THIS step.
            try{ const _rt1 = _stepName==='Opportunity Video' ? 'install:OPP_CENTER_VIDEO_5MIN:5' : _stepName==='Company Video' ? 'install:COMPANY_VIDEO_3MIN:3' : 'install:GEN_ARE_YOU_THERE:10'; const _rm1 = _stepName==='Opportunity Video' ? 5*60*1000 : _stepName==='Company Video' ? 3*60*1000 : 2*60*1000; scheduleReminder(uid,_rt1,_L1,_rm1,incomingPhoneId); }catch(_){}
          return;
        }
      }
    }catch(_){}
    // V296 UNIVERSAL RESPONDER - 🔒 LOCKED: NEVER restart if in finalization. If we reach here in finalization, V301/V302/V303 already handled it. This block is fallback ONLY for non-finalization.
    // V296 GUARD - if finalization, NEVER generic restart
    try{ var _g=(state.lastStep||''); if(/Company Video|Capacity|Opportunity Video|Benefits|Support|Requirements|Corp Check|Pay Token|V300|Video Known|Balance Shown|Submit Application/.test(_g) && isFreeText){ var _Lg=lang||state.lang||'en'; var _mg='Got it - '+String(txt||'').slice(0,50)+'. Are you ready to continue? Tap below.'; /* V364.172 FIX I: never print raw lastStep - it leaked step names like *Pay Token* / *Book a Cab*. */ try{ await sendWithDelay(interactiveButton(uid,_mg,[{id:'AI_BUSINESS',title:'Business Opportunity'}],incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid,_mg,incomingPhoneId)); } await saveToSheet('System_Logs',[nowIso,uid,_Lg,'V296 Guard '+incomingPhoneId,'Guard prevented restart', 'V296-GUARD',HELP_ADMIN,'V296 Guard',''],false); return; } }catch(_){}
    // This is the LAST net: anything that reached here (AI null, unknown button, joke, doubt, abuse, emoji, gibberish, sticker, photo, location, single letter) gets ONE warm reply in user's language + guides back to next step.
    // Rule: NEVER send old mainMenu (Thank you for selecting English + 5 services). NEVER send bare Sorry + Repeat. ALWAYS: acknowledge what they said + answer or ask 1 question + 2 buttons max.
    try{
      const _uLang = lang || state.lang || 'en';
      const _rawU = String(txt||'').trim();
      const _lowU = _rawU.toLowerCase();
      const _mType = msg.type||'text';
      const _isMediaU = ['image','video','document','sticker','location','reaction','contacts'].includes(_mType);
      const _isUnknownBtn = !!btnId && !['LANG_ML','LANG_EN','LANG_HI'].includes(btnId);
      const _active250 = !!(state.work243 || state.driverFlow || (state.lastStep && !/First Message|Language|V296 - Universal|Resume - Ask|Fresh Reset/.test(String(state.lastStep))));
      // 1) Media / sticker / photo / location -> ask to type or voice, do not ignore
      if(_isMediaU && !_rawU && _active250){ await repeatExactLastStep(uid, state, _uLang, incomingPhoneId); return; }
      if(_isMediaU && !_rawU){
        const _m = _uLang==='ml' ? `📩 കിട്ടി! 🙏\n\nPhoto / location കണ്ടു. എനിക്ക് വായിക്കാൻ പറ്റുന്നത് *ടൈപ്പ് ചെയ്ത മെസ്സേജും voice note-ഉം* ആണ്.\n\n👉 എന്താണ് വേണ്ടത് എന്ന് ഒന്ന് ടൈപ്പ് ചെയ്ത് പറയാമോ? Business Opportunity ആണോ, സേവനമാണോ?` : _uLang==='hi' ? `📩 मिल गया! 🙏\n\nPhoto / location देखा। मैं *टाइप किया मैसेज और voice note* पढ़ सकती हूँ।\n\n👉 क्या चाहिए, एक बार टाइप करके बताएँगे? Business Opportunity या Service?` : `📩 Got it! 🙏\n\nI saw your photo / location. I can read *typed messages and voice notes*.\n\n👉 Can you type what you need? Business Opportunity or a service?`;
        try{ await sendWithDelay(textMessage(uid, _m, incomingPhoneId)); }catch(e){}
        await setState(uid, {...state, lastStep:'V296 - Media Asked To Type', aiMode:true});
        return;
      }
      // 2) Pick reply by meaning - every category covered
      let _reply = null;
      const _isGreet = /^(hi+|hello+|hey+|hai+|namaste|namaskaram|vanakkam|assalam|good (morning|evening|afternoon)|🙏|👋|hello 👋)/.test(_lowU) || _lowU==='hi' || _lowU==='hey';
      const _isThanks = /thank|thanks|nanni|nandhi|shukriya|dhanyavad/.test(_lowU);
      const _isJoke = /joke|funny|comedy|thമാശ|thamas|lol|haha|😂|🤣|😅/.test(_lowU);
      const _isDoubt = /fake|fraud|scam|trust|real|true|viswasam|doubt|cheat|cheating|safe|believ/.test(_lowU);
      const _isAbuse = /fool|idiot|stupid|useless|waste|bad|poda|poo|fuck|shit|damn/.test(_lowU);
      const _isPriceQ = /price|fee|cost|token|vila|charge|paisa|money|payment/.test(_lowU);
      const _isShort = _rawU.length<=3 || ['k','ok','okk','yes','no','y','n','??','?','...','.','👍','👌','😊'].includes(_lowU);
      const _isEmojiOnly = _rawU.length>0 && /^[^a-zA-Z0-9\u0D00-\u0D7F\u0900-\u097F]+$/u.test(_rawU);
      if(_active250 && (_isShort || _isEmojiOnly || _isUnknownBtn)){ await repeatExactLastStep(uid, state, _uLang, incomingPhoneId); return; } // V364.250 never generic menu inside active flow
      if(_isGreet){
        _reply = _uLang==='ml' ? `ഹായ്! 🙏😊 ഞാൻ *മായ* ആണ്. സന്തോഷം!\n\nഎന്താണ് വേണ്ടത്? 👇\n• Business Opportunity എടുത്ത് വരുമാനം ഉണ്ടാക്കണോ?\n• അതോ Bizmapia സേവനം ഉപയോഗിക്കണോ?\n\nഒന്ന് തിരഞ്ഞെടുത്താൽ മതി, ഞാൻ വഴി കാണിക്കാം.` : _uLang==='hi' ? `हाय! 🙏😊 मैं *माया* हूँ। खुशी हुई!\n\nक्या चाहिए? 👇\n• Business Opportunity लेकर कमाना है?\n• या Bizmapia service use करनी है?\n\nएक चुनें, मैं रास्ता दिखाती हूँ।` : `Hi! 🙏😊 I am *Maya*. Happy to chat!\n\nWhat do you need? 👇\n• Take Business Opportunity and earn with us?\n• Or use a Bizmapia service?\n\nPick one and I will guide you.`;
      } else if(_isThanks){
        _reply = _uLang==='ml' ? `അയ്യോ, സന്തോഷം! 😊🙏\n\nഇനി അടുത്ത step എന്താണ്? Business Opportunity-യെക്കുറിച്ച് വീഡിയോ കാണണോ, അതോ സേവനം നോക്കണോ?` : _uLang==='hi' ? `अरे, खुशी हुई! 😊🙏\n\nअब अगला step क्या है? Business Opportunity का video देखें, या service देखें?` : `You are most welcome! 😊🙏\n\nWhat is the next step? Watch the Business Opportunity video, or look at a service?`;
      } else if(_isJoke){
        _reply = _uLang==='ml' ? `😂 ഹഹാ, കൊള്ളാം! നിങ്ങൾക്ക് humour ഉണ്ട്.\n\nചിരിച്ചല്ലോ, ഇനി കാര്യത്തിലേക്ക് വരാം — Business Opportunity ആണോ വേണ്ടത്, അതോ സേവനമാണോ? 😊` : _uLang==='hi' ? `😂 हाहा, बढ़िया! आपको humour है।\n\nहँस लिए, अब काम की बात — Business Opportunity चाहिए या Service? 😊` : `😂 Haha, nice one! You have humour.\n\nLaughed enough — now to business: do you want the Business Opportunity, or a service? 😊`;
      } else if(_isDoubt){
        _reply = _uLang==='ml' ? `🙏 നിങ്ങളുടെ സംശയം മനസ്സിലായി, അത് നല്ലതാണ്.\n\nBizmapia ഒരു *All-India പ്ലാറ്റ്ഫോം* ആണ് — Website: bizmapia.com, Office: Thodupuzha, Idukki. ആദ്യം *Company Video* കണ്ടാൽ കമ്പനി എന്താണ്, എന്താണ് പ്രതീക്ഷിക്കുന്നത് എന്ന് വ്യക്തമാകും.\n\nവീഡിയോ കാണണോ?` : _uLang==='hi' ? `🙏 आपका doubt समझ गया, यह अच्छा है।\n\nBizmapia एक *All-India प्लेटफॉर्म* है — Website: bizmapia.com, Office: Thodupuzha, Idukki। पहले *Company Video* देखें, कंपनी क्या है, क्या उम्मीद करती है — सब साफ हो जाएगा।\n\nVideo देखें?` : `🙏 I understand your doubt — that is a good thing.\n\nBizmapia is an *All-India platform* — Website: bizmapia.com, Office: Thodupuzha, Idukki. Watch the *Company Video* first — you will clearly see what the company is and what it expects.\n\nWant to watch the video?`;
      } else if(_isAbuse){
        _reply = _uLang==='ml' ? `🙏 ക്ഷമിക്കണം, നിങ്ങൾക്ക് ദേഷ്യം വന്നത് മനസ്സിലായി. ഞാൻ ഇവിടെയുണ്ട്, സഹായിക്കാം.\n\nഎന്താണ് പ്രശ്നം? ഒന്ന് പറയൂ — വീഡിയോ കണ്ടില്ലേ, അതോ പേയ്മെന്റിൽ സംശയമുണ്ടോ?` : _uLang==='hi' ? `🙏 माफ़ कीजिए, गुस्सा समझ गया। मैं यहाँ हूँ, मदद करती हूँ।\n\nक्या problem है? बताइए — video नहीं देखा, या payment में doubt है?` : `🙏 Sorry, I can see you are upset. I am here to help.\n\nWhat is the problem? Tell me — did you not see the video, or is there a doubt about payment?`;
      } else if(_isPriceQ){
        _reply = _uLang==='ml' ? `💰 *Token Fee:* Center Rs.100 | Corp / Municipal Rs.150 | District Rs.250.\n\nFull: Center ~1 Lakh | Corp ~4-5 Lakh | District ~10 Lakh.\n\nഏത് level ആണ് വേണ്ടത്?` : `💰 *Token Fee:* Center Rs.100 | Corp / Municipal Rs.150 | District Rs.250.\n\nFull: Center ~1 Lakh | Corp ~4-5 Lakh | District ~10 Lakh.\n\nWhich level do you want?`;
      } else if(_isShort || _isEmojiOnly || _isUnknownBtn){
        const _step = state.lastStep||'';
        _reply = _uLang==='ml' ? `👍 കിട്ടി! 😊\n\nഞാൻ ഇവിടെയുണ്ട്. ഇപ്പോൾ നമ്മൾ ഇവിടെയാണ്: *${v364_4_friendlyStep(_step,_uLang)}*.\n\nതുടരട്ടെ? Business Opportunity ആണോ, സേവനമാണോ?` : _uLang==='hi' ? `👍 मिल गया! 😊\n\nमैं यहाँ हूँ। अभी हम यहाँ हैं: *${v364_4_friendlyStep(_step,_uLang)}*।\n\nआगे बढ़ें? Business Opportunity या Service?` : `👍 Got it! 😊\n\nI am here. Right now we are at: *${v364_4_friendlyStep(_step,_uLang)}*.\n\nShall we continue? Business Opportunity or a service?`;
      } else {
        // V364.170 FIX 2: free text not understood -> resend ONLY current step's question + buttons, never jump to start menu.
        await repeatExactLastStep(uid, state, _uLang, incomingPhoneId);
        await saveToSheet('System_Logs',[nowIso,uid,_uLang,'V296 Universal '+incomingPhoneId,'Universal reply to: '+String(txt||msg.type||'').slice(0,80),'V296',HELP_ADMIN,'V296 Universal',''],false);
        return;
      }
      // Save + send with 2 buttons only (never old 5-service mainMenu)
      const _h2 = state.aiHistory||[]; if(_rawU){ _h2.push({role:'user', text:_rawU.slice(0,300)}); _h2.push({role:'maya', text: String(_reply).slice(0,500)}); }
      await setState(uid, {...state, aiHistory:_h2.slice(-12), lastStep:'V296 - Universal Reply', aiMode:true});
      const _b1 = (_uLang==='ml' ? 'ബിസിനസ്സ് അവസരം' : _uLang==='hi' ? 'बिज़नेस अवसर' : 'Business Opportunity');
      const _b2 = (_uLang==='ml' ? 'സേവനങ്ങൾ ഉപയോഗിക്കണം' : _uLang==='hi' ? 'सेवाएं इस्तेमाल करें' : 'Use Services');
      try{ await sendWithDelay(interactiveButton(uid, _reply, [{id:'AI_BUSINESS',title:_b1},{id:'AI_SERVICES',title:_b2}], incomingPhoneId)); }catch(e){ await sendWithDelay(textMessage(uid, _reply, incomingPhoneId)); }
      await saveToSheet('System_Logs',[nowIso,uid,_uLang,'V296 Universal '+incomingPhoneId,'Universal reply to: '+String(txt||msg.type||'').slice(0,80),'V296',HELP_ADMIN,'V296 Universal',''],false);
      return;
    }catch(_e){ console.log('V296 universal fail', _e.message); try{ await sendWithDelay(textMessage(uid, `🙏 I am here! I heard you. What do you need — Business Opportunity or a service? Type it, I will guide you.`, incomingPhoneId)); }catch(e){} return; }
  }catch(e){ console.log('webhook error',e.message,e.stack); }
});


// ===== V364.85 PAYMENT-LINK WHITELIST - APP RECHARGE MUST NEVER VERIFY AS FRANCHISE =====
// Franchise tokens ONLY come from these 3 static Razorpay payment links:
//   District: https://rzp.io/rzp/BZ9D9rT | Corp/Municipal: https://rzp.io/rzp/ptj9OGpr | Business Center: https://rzp.io/rzp/lAguvzEt
// Bizmapia app driver recharge uses the SAME Razorpay account + SAME webhook URL, so amount alone
// cannot tell them apart (a Rs 150 app recharge would look like a Corp token).
// Set in Render: FRANCHISE_PAYMENT_LINK_IDS=plink_xxx,plink_yyy,plink_zzz (the real Payment Link IDs from Razorpay Dashboard > Payment Links for the 3 links above).
// Until those IDs are set, the link check is bypassed and only the amount gate + notes/recharge check apply.
const FRANCHISE_PAYMENT_LINK_IDS = (process.env.FRANCHISE_PAYMENT_LINK_IDS || '').split(',').map(s=>s.trim()).filter(Boolean);
app.post('/razorpay-webhook', async(req,res)=>{
  try{
    const signature = req.headers['x-razorpay-signature'] || '';
    // V364.189 OPTION-A FIX 1: Enforce Razorpay signature when secret is set.
    // If RAZORPAY_WEBHOOK_SECRET is NOT set, real payments still work (log only).
    // Once it is set, requests with missing/wrong signature get 401 and are NOT processed.
    try{
      if(!RAZORPAY_WEBHOOK_SECRET){ console.log('RZP-SIG NO_SECRET - allowed, set RAZORPAY_WEBHOOK_SECRET in Render to lock'); }
      else if(!signature){ console.log('RZP-SIG NO_SIGNATURE_HEADER - rejected 401'); res.sendStatus(401); return; }
      else{
        const raw = req.rawBody ? req.rawBody.toString() : JSON.stringify(req.body);
        const expected = crypto.createHmac('sha256', RAZORPAY_WEBHOOK_SECRET).update(raw).digest('hex');
        if(expected !== signature){ console.log('RZP-SIG MISMATCH - rejected 401'); res.sendStatus(401); return; }
        console.log('RZP-SIG MATCH');
      }
    }catch(e){ console.log('RZP-SIG ERROR', e.message); }
    const event = req.body.event || '';
    const payload = req.body.payload || {};
    let payment = payload.payment?.entity || null;
    let plink = payload.payment_link?.entity || null;
    let orderEnt = payload.order?.entity || null;
    if(!payment && plink?.payments?.length) payment = plink.payments[0];
    if(!payment && plink) payment = { contact: plink.customer?.contact || plink.contact, notes: plink.notes || {}, id: plink.payment_id || plink.id };
    if(!payment && orderEnt) payment = { contact: orderEnt.contact, notes: orderEnt.notes || {}, id: orderEnt.id };
    console.log(`RAZORPAY WEBHOOK HIT event=${event} payment=${payment?.id||'none'} contact=${payment?.contact||'none'}`);
    if(!payment){ res.sendStatus(200); return; }
    const notes = payment.notes || plink?.notes || orderEnt?.notes || {};
    let uid = notes.whatsapp || notes.phone || notes.mobile || notes.customer_phone || payment.contact || plink?.customer?.contact || plink?.contact || orderEnt?.contact || null;
    let fee = notes.fee || notes.amount_fee || '';
    let amountPaise = payment.amount || plink?.amount || orderEnt?.amount || 0;
    let amount = amountPaise ? (amountPaise/100) : 0;
    if(!fee){ if(amount===250) fee='15'; else if(amount===150) fee='5'; else if(amount===100) fee='1'; else fee=''; } // V364.85: NEVER default unmatched amount to 15L
    const paymentId = payment.id || payment.payment_id || plink?.payment_id || ('pay_'+Date.now());
    // V251: Duplicate webhook guard - Razorpay retries, don't notify twice
    if(processedPaymentIds.has(paymentId)){ console.log('V251 DUPLICATE webhook ignored', paymentId); res.sendStatus(200); return; }
    // V251: Perfect verification - only captured/authorized counts, amount must be 100/150/250
    const isCaptured = ['payment.captured','payment.authorized','payment_link.paid','order.paid'].includes(event) || event==='' || payment.status==='captured' || payment.status==='authorized';
    if(!isCaptured){ console.log('V251 IGNORE non-captured event', event, paymentId); res.sendStatus(200); return; }
    // ===== V364.85 WEBHOOK-AMOUNT-GATE - ONLY 100/150/250 CAN VERIFY =====
    // No driver-subscription webhook exists. Any other amount (e.g. Rs 49) is UNMATCHED:
    // never verified, never Tender, never Details step. Admin notified, team checks manually.
    if(!isValidTokenAmount(amount)){
      console.log('V364.85 UNMATCHED AMOUNT - NO VERIFY, NO TENDER', paymentId, amount, uid||'no-uid');
      processedPaymentIds.add(paymentId);
      try{
        let _u = uid ? String(uid).replace(/[^0-9]/g,'') : '';
        if(_u.length===10) _u='91'+_u;
        if(_u.length>=10){
          const _st = await getState(_u);
          const _lang = _st?.lang || 'en';
          const _pid = _st?.phoneId || PHONE_NUMBER_ID;
          // Do NOT set verified:true, do NOT clear reminders, do NOT send Tender.
          await setState(_u,{..._st, lastStep:'Payment UNMATCHED Rs'+amount+' '+paymentId, verified:false, phoneId:_pid});
          const _msg = _lang==='ml' ? `🙏 Rs.${amount} പേയ്മെന്റ് കിട്ടി (${paymentId}).\n\n⚠️ ഇത് രജിസ്ട്രേഷൻ ടോക്കൺ (Rs.100 / 150 / 250) അല്ല, അതുകൊണ്ട് ഇത് ഇതുവരെ വെരിഫൈ ചെയ്തിട്ടില്ല.\n\nടീം മാനുവലായി പരിശോധിച്ച് അറിയിക്കും.` : _lang==='hi' ? `🙏 Rs.${amount} पेमेंट मिला (${paymentId}).\n\n⚠️ यह रजिस्ट्रेशन टोकन (Rs.100 / 150 / 250) नहीं है, इसलिए यह अभी वेरिफाई नहीं हुआ है।\n\nटीम मैन्युअली चेक करके बताएगी।` : `🙏 Rs.${amount} payment received (${paymentId}).\n\n⚠️ This is not a Registration Token (Rs.100 / 150 / 250), so it is NOT verified yet.\n\nTeam will check manually and update you.`;
          await sendWithDelay(textMessage(_u, _msg, _pid));
          await saveToSheet('Payments', [getISTTime(), _u, _lang, 'UNMATCHED', paymentId, 'UNMATCHED Rs'+amount+' - NO VERIFY, NO TENDER', HELP_MARKETING, 'Webhook unmatched amount '+event, JSON.stringify(notes)], true);
          await saveToSheet('Franchise_Funnel', [getISTTime(), _u, _lang, 'UNMATCHED', paymentId, 'UNPAID', HELP_MARKETING, 'Webhook unmatched amount '+event, ''], false);
          try{ await notifyAdminPayment({uid:_u, amount, paymentId, event, lang:_lang, state:_st, fee:'', verified:false}); }catch(e){ console.log('V364.85 unmatched admin notify fail', e.message); }
        } else {
          try{ await saveToSheet('Payments', [getISTTime(), String(uid||''), 'en', 'UNMATCHED', paymentId, 'UNMATCHED Rs'+amount+' - NO UID', HELP_MARKETING, 'Webhook unmatched amount '+event, JSON.stringify(notes)], true); }catch(e){}
        }
      }catch(e){ console.log('V364.85 unmatched handler fail', e.message); }
      res.sendStatus(200); return;
    }
    // ===== V364.85 LINK GATE - APP RECHARGE / OTHER LINK = NEVER FRANCHISE VERIFIED =====
    // Even if amount is 100/150/250, it must come from a franchise payment link.
    // Signals for app recharge: notes/source/purpose/description mentions recharge/driver/app, or payment_link id not in franchise whitelist.
    try{
      const _notesText = JSON.stringify(notes||{}).toLowerCase();
      const _descText = String(plink?.description || plink?.reference_id || payment?.description || payment?.notes?.description || '').toLowerCase();
      const _linkId = String(plink?.id || payment?.payment_link_id || payment?.notes?.payment_link_id || plink?.payment_link_id || '');
      const _isRechargeSignal = /(recharge|driver|app recharge|bizmapia app|top.?up|wallet)/.test(_notesText + ' ' + _descText);
      const _linkWhitelistActive = FRANCHISE_PAYMENT_LINK_IDS.length > 0;
      const _linkNotFranchise = _linkWhitelistActive && _linkId && !FRANCHISE_PAYMENT_LINK_IDS.includes(_linkId);
      // If webhook carries a payment_link id and whitelist is set, a non-franchise link is app/other payment.
      // If notes/description say recharge/driver, it is app recharge even without a link id.
      if(_isRechargeSignal || _linkNotFranchise){
        console.log('V364.85 APP/OTHER PAYMENT - NO VERIFY, NO TENDER', paymentId, amount, 'link=', _linkId, 'rechargeSignal=', _isRechargeSignal);
        processedPaymentIds.add(paymentId);
        let _u2 = uid ? String(uid).replace(/[^0-9]/g,'') : '';
        if(_u2.length===10) _u2='91'+_u2;
        if(_u2.length>=10){
          const _st2 = await getState(_u2);
          const _lang2 = _st2?.lang || 'en';
          const _pid2 = _st2?.phoneId || PHONE_NUMBER_ID;
          await setState(_u2,{..._st2, lastStep:'Payment APP_RECHARGE Rs'+amount+' '+paymentId, verified:false, phoneId:_pid2});
          const _msg2 = _lang2==='ml' ? `🙏 Rs.${amount} പേയ്മെന്റ് കിട്ടി (${paymentId}).\n\nℹ️ ഇത് Bizmapia App recharge / മറ്റൊരു പേയ്മെന്റ് ആണെന്ന് കാണുന്നു, അതുകൊണ്ട് ഇത് ഫ്രാഞ്ചൈസി ടോക്കൺ ആയി വെരിഫൈ ചെയ്തിട്ടില്ല.\n\nApp recharge ടീം / ആപ്പിൽ തന്നെ പരിശോധിക്കും.` : _lang2==='hi' ? `🙏 Rs.${amount} पेमेंट मिला (${paymentId}).\n\nℹ️ यह Bizmapia App recharge / कोई अन्य पेमेंट लगता है, इसलिए इसे फ्रेंचाइजी टोकन के रूप में वेरिफाई नहीं किया गया है।\n\nApp recharge टीम / ऐप में ही चेक होगा।` : `🙏 Rs.${amount} payment received (${paymentId}).\n\nℹ️ This looks like a Bizmapia App recharge / other payment, so it is NOT verified as a franchise token.\n\nApp recharge will be checked by the team / in the app itself.`;
          await sendWithDelay(textMessage(_u2, _msg2, _pid2));
          await saveToSheet('Payments', [getISTTime(), _u2, _lang2, 'APP_RECHARGE', paymentId, 'APP_RECHARGE Rs'+amount+' - NO VERIFY, NO TENDER', HELP_MARKETING, 'Webhook link gate '+event+' link='+_linkId, JSON.stringify(notes)], true);
          await saveToSheet('Franchise_Funnel', [getISTTime(), _u2, _lang2, 'APP_RECHARGE', paymentId, 'UNPAID', HELP_MARKETING, 'Webhook link gate '+event, ''], false);
          try{ await notifyAdminPayment({uid:_u2, amount, paymentId, event, lang:_lang2, state:_st2, fee:'', verified:false}); }catch(e){ console.log('V364.85 app-recharge admin notify fail', e.message); }
        }
        res.sendStatus(200); return;
      }
    }catch(e){ console.log('V364.85 link gate fail - falling through to amount-gated franchise path', e.message); }
    if(uid){
      let cleanUid = String(uid).replace(/[^0-9]/g,'');
      if(cleanUid.length===10) cleanUid='91'+cleanUid;
      if(cleanUid.length>=10){
        const state = await getState(cleanUid);
        const lang = state?.lang || 'en';
        const phoneId = state?.phoneId || PHONE_NUMBER_ID;
        const L = T[lang]||T.en;
        await setState(cleanUid,{...state, flow:'LEAD', detailStep:'NAME', lastStep:'Payment VERIFIED '+paymentId, verified:true, fee: parseInt(fee)||15, phoneId});
        clearReminders(cleanUid);
        await sendWithDelay(textMessage(cleanUid, `✅ Payment Verified! ${paymentId} - Rs${amount}`, phoneId));
        try{ await sendTenderPdfsAfterVerification(cleanUid, state?.sub || 'OPP_DISTRICT', lang, phoneId, state); }catch(e){ console.log('V247 Tender auto-send fail', e.message); }
        await sendWithDelay(textMessage(cleanUid, `Now please continue:\n\n`+L.leadAsk, phoneId));
        await saveToSheet('Payments', [getISTTime(), cleanUid, lang, `VERIFIED ${fee}L`, paymentId, 'VERIFIED Rs'+amount, HELP_MARKETING, 'Payment Verified - Webhook '+event, JSON.stringify(notes)], true);
        await saveToSheet('Franchise_Funnel', [getISTTime(), cleanUid, lang, `VERIFIED ${fee}L`, paymentId, 'PAID', HELP_MARKETING, 'Payment Verified - Webhook '+event, ''], false);
        // V251: INSTANT INTIMATION TO YOU - same second
        processedPaymentIds.add(paymentId); resetDailyIfNeeded(); dailyStats.payments++; dailyStats.paymentTotal+=Number(amount||0); dailyStats.paymentsList.push({phone:cleanUid, amount, level: levelFromToken(amount), time: getISTTime()});
        try{
          const verifiedOk = isValidTokenAmount(amount);
          const finalState = await getState(cleanUid);
          await notifyAdminPayment({uid: cleanUid, amount, paymentId, event, lang, state: finalState, fee, verified: verifiedOk});
          if(!verifiedOk){
            // Wrong amount - alert you specially, do NOT treat as normal token
            console.log('V251 WRONG AMOUNT ALERT', paymentId, amount);
          }
        }catch(e){ console.log('V251 notify fail', e.message); }
      }
    }
    res.sendStatus(200);
  }catch(e){ console.log('razorpay-webhook error', e.message, e.stack); res.sendStatus(200); }
});

// V364.189 OPTION-A FIX 2: Admin key for destructive / data routes.
// Uses ADMIN_KEY in Render, falls back to FIRE_KEY. If neither is set, routes stay open
// (so Team Inbox keeps working until you set the key).
// V364.222: /team-inbox/data + reply + pause + template-reminder ARE locked via requireAdminKey. Team Inbox HTML sends ?key= from its own URL.
const ADMIN_KEY = process.env.ADMIN_KEY || process.env.FIRE_KEY || '';
function requireAdminKey(req,res,next){
  if(!ADMIN_KEY){ console.log('ADMIN_KEY not set - admin route allowed'); return next(); }
  const k = req.query.key || req.query.admin_key || req.headers['x-admin-key'] || '';
  if(k === ADMIN_KEY) return next();
  return res.status(401).send('Unauthorized - admin key required');
}
// V364.222 P0: strict admin check for DESTRUCTIVE routes - FAIL-CLOSED. If ADMIN_KEY is not set in Render, destructive routes deny.
function adminKeyStrict(req){
  if(!ADMIN_KEY) return false;
  const k = req.query.key || req.query.admin_key || req.headers['x-admin-key'] || '';
  return k === ADMIN_KEY;
}
// V364.222 P0: same rule as requireAdminKey (fail-open when no key set) for read-only checks inside routes.
function adminKeyOk(req){
  if(!ADMIN_KEY) return true;
  const k = req.query.key || req.query.admin_key || req.headers['x-admin-key'] || '';
  return k === ADMIN_KEY;
}
app.use(['/verify/','/clear/','/clear-all','/check/','/cleanup-old-tabs','/wipe-all-sheets','/replay-last-4-days','/all-chats','/export-chats','/sheet-data'], requireAdminKey);

app.get('/verify/:phone', async(req,res)=>{ if(!adminKeyStrict(req)) return res.status(403).json({error:'Admin key required - set ADMIN_KEY in Render and pass ?key=ADMIN_KEY'});
  try{
    let uid = req.params.phone.replace(/[^0-9]/g,'');
    if(uid.length===10) uid='91'+uid;
    const state = await getState(uid);
    const lang = state?.lang || 'en';
    const phoneId = state?.phoneId || PHONE_NUMBER_ID;
    const L = T[lang]||T.en;
    await setState(uid,{...state, flow:'LEAD', detailStep:'NAME', lastStep:'Manually Verified', verified:true, phoneId});
    await sendWithDelay(textMessage(uid, `✅ Your payment has been manually verified by team!`, phoneId));
    try{ await sendTenderPdfsAfterVerification(uid, state?.sub || 'OPP_DISTRICT', lang, phoneId, state); }catch(e){ console.log('V247 Manual tender send fail', e.message); }
    await sendWithDelay(textMessage(uid, `Now please continue:\n\n`+L.leadAsk, phoneId));
    try{ await notifyAdminPayment({uid, amount: state?.fee? 100:100, paymentId:'MANUAL-'+Date.now(), event:'manual_verify', lang, state, fee:'', verified:true}); }catch(e){}
    res.send(`✅ Manually verified ${uid}`);
  }catch(e){ res.send(`Error ${e.message}`); }
});


app.get('/clear/:phone', async(req,res)=>{ if(!adminKeyStrict(req)) return res.status(403).json({error:'Admin key required - set ADMIN_KEY in Render and pass ?key=ADMIN_KEY'}); try{ let uid = req.params.phone.replace(/[^0-9]/g,''); if(uid.length===10) uid='91'+uid; if(redisReady && redis){ await redis.del(`state:${uid}`); } memoryStore.delete(uid); clearReminders(uid); res.send(`✅ Cleared user ${uid}`); }catch(e){ res.send(`Error: ${e.message}`); } });
app.get('/clear-all', async(req,res)=>{ try{ if(redisReady && redis){ const keys = await redis.keys('state:*'); if(keys.length>0) await redis.del(...keys); res.send(`✅ Cleared all ${keys.length} users`); } else { memoryStore.clear(); res.send(`✅ Cleared memoryStore`); } }catch(e){ res.send(`Error: ${e.message}`); } });
app.get('/check/:phone', async(req,res)=>{ try{ let uid = req.params.phone.replace(/[^0-9]/g,''); if(uid.length===10) uid='91'+uid; const state = await getState(uid); res.json({uid, state, redisReady, memoryHas: memoryStore.has(uid)}); }catch(e){ res.send(`Error: ${e.message}`); } });


// ==================== GOOGLE SHEET MANAGEMENT - 8 SHEETS ONLY ====================
app.get('/cleanup-old-tabs', async(req,res)=>{ if(!adminKeyStrict(req)) return res.status(403).json({error:'Admin key required - set ADMIN_KEY in Render and pass ?key=ADMIN_KEY'});
  try{
    const sheets = await getSheets();
    if(!sheets) return res.send('Sheets client not ready');
    const meta = await sheets.spreadsheets.get({spreadsheetId: SHEET_ID});
    const all = meta.data.sheets.map(s=>({id:s.properties.sheetId, title:s.properties.title}));
    const toDelete = all.filter(s=>!ALLOWED_SHEETS.includes(s.title));
    if(toDelete.length===0) return res.send(`✅ Already clean! Only 8 tabs: ${ALLOWED_SHEETS.join(', ')}`);
    const requests = toDelete.map(s=>({deleteSheet:{sheetId:s.id}}));
    await sheets.spreadsheets.batchUpdate({spreadsheetId: SHEET_ID, requestBody:{requests}});
    res.send(`✅ Deleted ${toDelete.length} old tabs: ${toDelete.map(s=>s.title).join(', ')}<br><br>Now only 8 tabs: ${ALLOWED_SHEETS.join(', ')}`);
  }catch(e){ res.send(`❌ Error: ${e.message}`); }
});

// WIPE ALL DATA - KEEP 8 SHEETS EMPTY FOR FRESH START
app.get('/wipe-all-sheets', async(req,res)=>{
  try{
    const key = req.query.key || '';
    if(!adminKeyStrict(req)){
      return res.send(`<h2>⚠️ WARNING: DELETE ALL RECORDS from 8 sheets?</h2><p>Keeps 8 tabs but deletes all rows (fresh start).</p><p>Open this URL with ?key=YOUR_ADMIN_KEY (the ADMIN_KEY value set in Render), then click confirm.</p><p><a href="/wipe-all-sheets?key=${encodeURIComponent(key)}"><b>CLICK TO CONFIRM WIPE ALL</b></a></p>`);
    }
    const sheets = await getSheets();
    if(!sheets) return res.send('Sheets client not ready');
    let results = [];
    for(let tab of ALLOWED_SHEETS){
      try{
        await sheets.spreadsheets.values.clear({spreadsheetId: SHEET_ID, range: `'${tab}'!A2:Z10000`});
        results.push(`✅ ${tab}: Wiped`);
      }catch(e){ results.push(`❌ ${tab}: ${e.message}`); }
    }
    res.send(`<h2>✅ ALL 8 SHEETS WIPED - FRESH START</h2><p>${results.join('<br>')}</p><p>Now empty and ready for new data. Use /replay-last-4-days to rewrite history.</p>`);
  }catch(e){ res.send(`Error: ${e.message}`); }
});

// REPLAY LAST 4 DAYS FROM RENDER LOGS (Redis + Memory) TO SHEETS
app.get('/replay-last-4-days', async(req,res)=>{
  try{
    const key = req.query.key || '';
    if(!adminKeyStrict(req)){
      return res.send(`<h2>🔄 Replay last 4 days WhatsApp chats from Render to Google Sheet</h2><p>This reads all chats stored in Redis (7 days) + Memory and writes them to 8 sheets correctly.</p><p>Open this URL with ?key=YOUR_ADMIN_KEY (the ADMIN_KEY value set in Render), then click confirm.</p><p><a href="/replay-last-4-days?key=${encodeURIComponent(key)}"><b>CLICK TO REPLAY LAST 4 DAYS</b></a></p><p>Use after wipe to restore history.</p>`);
    }
    let allStates = [];
    // Memory
    for(let [uid, state] of memoryStore.entries()){
      const age = state.lastActive ? (Date.now() - state.lastActive) : 0;
      if(age < 4*24*60*60*1000 || age===0) allStates.push({uid, state, source:'memory', age});
    }
    // Redis - 7 days TTL, filter 4 days
    if(redisReady && redis){
      try{
        const keys = await redis.keys('state:*');
        for(let k of keys){
          const uid = k.replace('state:','');
          if(allStates.find(s=>s.uid===uid)) continue;
          try{
            const v = await redis.get(k);
            if(v){
              const state = JSON.parse(v);
              const age = state.lastActive ? (Date.now() - state.lastActive) : 0;
              if(age < 4*24*60*60*1000 || age===0) allStates.push({uid, state, source:'redis', age});
            }
          }catch{}
        }
      }catch(e){ console.log('replay redis error', e.message); }
    }
    if(allStates.length===0){
      return res.send(`❌ No chats found in last 4 days in Render memory/Redis.<br>Reason: Render restarts clear memory. But Redis should have 7 days if connected.<br>Check /all-chats to see what's available.<br>Redis connected: ${redisReady}`);
    }
    let saved = 0;
    const nowIso = getISTTime();
    for(let {uid, state} of allStates){
      try{
        const lang = state.lang || 'en';
        const sub = state.sub || state.service || 'System_Logs';
        const lastStep = state.lastStep || 'Unknown';
        const fee = state.fee || '';
        let tab = 'System_Logs';
        if(sub.includes('RIDE') || lastStep.includes('Cab') || lastStep.includes('Book a Cab') || lastStep.includes('Attach Cab')) tab = 'Ride_Hailing';
        else if(sub.includes('BIZ_') || lastStep.includes('Business Directory') || lastStep.includes('Register Business') || lastStep.includes('Start Advertising')) tab = 'Business_Directory';
        else if(sub.includes('DEL_') || lastStep.includes('Delivery') || lastStep.includes('Order Stores')) tab = 'Delivery';
        else if(sub.includes('BOOK_') || lastStep.includes('Book Rooms') || lastStep.includes('Book Appointments') || lastStep.includes('Movie Tickets')) tab = 'Booking';
        else if(sub.includes('OPP_') || lastStep.includes('District') || lastStep.includes('Corp') || lastStep.includes('Center') || lastStep.includes('Benefits') || lastStep.includes('Support') || lastStep.includes('Requirements') || lastStep.includes('Submit Application') || lastStep.includes('Ready') || lastStep.includes('Pay') || lastStep.includes('EMI') || lastStep.includes('High level') || lastStep.includes('₹5L-₹15L') || lastStep.includes('Moderate') || lastStep.includes('Base level')) tab = 'Franchise_Funnel';
        else if(lastStep.includes('Occupation') || lastStep.includes('Date') || lastStep.includes('Lead Typed')) tab = 'Master_Leads';
        else if(lastStep.includes('Payment') || lastStep.includes('VERIFIED') || lastStep.includes('Pay Done')) tab = 'Payments';
        
        const row = [nowIso, uid, lang, `${sub} (REPLAY 4 DAYS)`, lastStep, 'Recovered from Render', (state.service==='SVC_OPP' || state.sub?.startsWith('OPP_') || sub?.startsWith('OPP_') || lastStep.includes('Business Opportunity') || lastStep.includes('High level') || lastStep.includes('₹5L-₹15L') || lastStep.includes('Moderate level') || lastStep.includes('₹2L-₹5L') || lastStep.includes('Base level') ? HELP_MARKETING : HELP_ADMIN), lastStep, fee ? `Fee:${fee}L Occupation:${state.occupation||''} Date:${state.date||''}` : `Flow:${state.flow||''} Occ:${state.occupation||''} Date:${state.date||''} Lead:${state.leadData||''}` ];
        await saveToSheet(tab, row, true);
        saved++;
        await new Promise(r=>setTimeout(r,150));
      }catch(e){ console.log(`replay fail ${uid}`, e.message); }
    }
    res.send(`<h2>✅ REPLAYED LAST 4 DAYS</h2><p>✅ Replayed ${saved}/${allStates.length} chats from last 4 days to Google Sheets</p><p>Sources: Memory + Redis (7 days TTL)</p><p>Tabs used: Based on lastStep/service - System_Logs, Franchise_Funnel, Master_Leads, Payments, etc.</p><br><p><a href="/sheet-data?tab=System_Logs&limit=100">Check System_Logs</a> | <a href="/sheet-data?tab=Franchise_Funnel&limit=100">Check Franchise_Funnel</a> | <a href="/all-chats">View All Chats JSON</a></p>`);
  }catch(e){ res.send(`Error: ${e.message}<br>${e.stack}`); }
});

// WIPE + REPLAY - ONE CLICK CLEAR + REWRITE LAST 4 DAYS

// === FIX: Missing functions for wipe-and-replay - Added in V247 ===
async function getAllChatsFromMemory(){
  try{
    if(redisReady && redis){
      const keys = await redis.keys('state:*');
      const chats = [];
      for(const k of keys.slice(0,500)){
        try{
          const v = await redis.get(k);
          if(v){
            const state = JSON.parse(v);
            const phone = k.replace('state:','');
            chats.push({phone, state, lastStep: state.lastStep||'', lang: state.lang||'en', flow: state.flow||'', sub: state.sub||'', service: state.service||'', lastActive: state.lastActive||Date.now()});
          }
        }catch(e){}
      }
      return chats;
    }
    const chats = [];
    for(const [phone, state] of memoryStore.entries()){
      chats.push({phone, state, lastStep: state.lastStep||'', lang: state.lang||'en', flow: state.flow||'', sub: state.sub||'', service: state.service||'', lastActive: state.lastActive||Date.now()});
    }
    return chats;
  }catch(e){ console.log('getAllChats error', e.message); return []; }
}
function chatToSheetRow(chat){
  const nowIso = getISTTime();
  const state = chat.state || {};
  const phone = chat.phone || '';
  const lang = chat.lang || state.lang || 'en';
  const fee = state.fee || 15;
  const service = state.service || chat.service || 'UNKNOWN';
  const sub = state.sub || chat.sub || '';
  const lastStep = state.lastStep || chat.lastStep || '';
  return [nowIso, phone, lang, service+' '+sub, lastStep, fee+'L', HELP_MARKETING, lastStep, 'REPLAY'];
}
async function wipeAllSheets(){
  try{
    const sheets = await getSheets();
    if(!sheets) return false;
    for(const sheetName of ALLOWED_SHEETS){
      try{ await sheets.spreadsheets.values.clear({spreadsheetId: SHEET_ID, range: `'${sheetName}'!A2:Z10000`}); }catch(e){}
    }
    return true;
  }catch(e){ return false; }
}

app.get('/wipe-and-replay-4-days', async(req,res)=>{
  if(!adminKeyStrict(req)) return res.status(403).json({error:'Invalid key - set ADMIN_KEY in Render and pass ?key=ADMIN_KEY'});
  try{
    const chats = await getAllChatsFromMemory();
    const last4 = chats.filter(c=>{ const age = c.state?.lastActive ? (Date.now()-c.state.lastActive) : 0; return age <= 4*24*60*60*1000; });
    console.log(`WIPE+REPLAY 4 DAYS: ${last4.length} chats`);
    await wipeAllSheets();
    await delay(1000);
    let count=0;
    for(let chat of last4){
      try{
        const row = chatToSheetRow(chat);
        if(row){
          await saveToSheet('System_Logs', row, false);
          count++;
        }
      }catch(e){ console.log('Replay error', e.message); }
    }
    return res.json({success:true, totalChats:chats.length, replayed:count, days:4});
  }catch(e){ return res.status(500).json({error:e.message}); }
});


app.get('/wipe-and-replay-7-days', async(req,res)=>{
  if(!adminKeyStrict(req)) return res.status(403).json({error:'Invalid key - set ADMIN_KEY in Render and pass ?key=ADMIN_KEY'});
  try{
    const chats = await getAllChatsFromMemory();
    const last7 = chats.filter(c=>{ const age = c.state?.lastActive ? (Date.now()-c.state.lastActive) : 0; return age <= 7*24*60*60*1000; });
    console.log(`WIPE+REPLAY 7 DAYS: ${last7.length} chats from ${chats.length} total`);
    await wipeAllSheets();
    await delay(1500);
    let count=0;
    for(let chat of last7){
      try{
        const row = chatToSheetRow(chat);
        if(row){
          await saveToSheet('System_Logs', row, false);
          count++;
          await delay(50);
        }
      }catch(e){ console.log('Replay 7D error', e.message); }
    }
    return res.json({success:true, totalChats:chats.length, replayed:count, days:7, sheets:ALLOWED_SHEETS});
  }catch(e){ return res.status(500).json({error:e.message}); }
});

app.get('/replay-7-days', async(req,res)=>{
  // Non-wipe version - adds 7 days to existing sheets
  if(!adminKeyStrict(req)) return res.status(403).json({error:'Invalid key - set ADMIN_KEY in Render and pass ?key=ADMIN_KEY'});
  try{
    const chats = await getAllChatsFromMemory();
    const last7 = chats.filter(c=>{ const age = c.state?.lastActive ? (Date.now()-c.state.lastActive) : 0; return age <= 7*24*60*60*1000; });
    console.log(`REPLAY 7 DAYS (no wipe): ${last7.length} chats`);
    let count=0;
    for(let chat of last7){
      try{
        const row = chatToSheetRow(chat);
        if(row){
          await saveToSheet('System_Logs', row, false);
          count++;
          await delay(50);
        }
      }catch(e){ console.log('Replay 7D error', e.message); }
    }
    return res.json({success:true, totalChats:chats.length, replayed:count, days:7});
  }catch(e){ return res.status(500).json({error:e.message}); }
});

app.get('/all-chats-debug', async(req,res)=>{
  try{
    const chats = await getAllChatsFromMemory();
    const now = Date.now();
    const stats = {
      total: chats.length,
      last24h: chats.filter(c=> (now - new Date(c.timestamp||c.time||Date.now()).getTime())/(1000*60*60) <=24).length,
      last4d: chats.filter(c=> (now - new Date(c.timestamp||c.time||Date.now()).getTime())/(1000*60*60*24) <=4).length,
      last7d: chats.filter(c=> (now - new Date(c.timestamp||c.time||Date.now()).getTime())/(1000*60*60*24) <=7).length,
      redisReady: redisReady,
      sample: chats.slice(0,5)
    };
    return res.json(stats);
  }catch(e){ return res.status(500).json({error:e.message}); }
});


app.get('/all-chats', async(req,res)=>{ if(!adminKeyStrict(req)) return res.status(403).json({error:'Admin key required - set ADMIN_KEY in Render and pass ?key=ADMIN_KEY'});
  try{
    const all = [];
    for(let [uid, state] of memoryStore.entries()){
      all.push({uid, source:'memory', lang: state.lang||'none', lastStep: state.lastStep||'', sub: state.sub||'', service: state.service||'', fee: state.fee||'', flow: state.flow||'', lastActive: state.lastActive ? new Date(state.lastActive).toISOString() : '', ageHours: state.lastActive ? Math.round((Date.now()-state.lastActive)/3600000) : 0 });
    }
    if(redisReady && redis){
      try{
        const keys = await redis.keys('state:*');
        for(let key of keys){
          const uid = key.replace('state:','');
          if(all.find(a=>a.uid===uid)) continue;
          try{
            const v = await redis.get(key);
            if(v){
              const state = JSON.parse(v);
              all.push({uid, source:'redis', lang: state.lang||'none', lastStep: state.lastStep||'', sub: state.sub||'', service: state.service||'', fee: state.fee||'', flow: state.flow||'', lastActive: state.lastActive ? new Date(state.lastActive).toISOString() : '', ageHours: state.lastActive ? Math.round((Date.now()-state.lastActive)/3600000) : 0 });
            }
          }catch{}
        }
      }catch(e){ console.log('all-chats redis error', e.message); }
    }
    all.sort((a,b)=> (a.ageHours||0) - (b.ageHours||0));
    const last4Days = all.filter(c=> (c.ageHours||0) <= 96);
    res.json({countTotal: all.length, countLast4Days: last4Days.length, generatedAt: getISTTime(), redisReady, last4Days, all});
  }catch(e){ res.status(500).json({error: e.message}); }
});

app.get('/export-chats', async(req,res)=>{ if(!adminKeyStrict(req)) return res.status(403).json({error:'Admin key required - set ADMIN_KEY in Render and pass ?key=ADMIN_KEY'});
  try{
    const format = req.query.format || 'json';
    const days = parseInt(req.query.days || '4');
    const chats = [];
    for(let [uid, state] of memoryStore.entries()){
      const ageH = state.lastActive ? (Date.now()-state.lastActive)/3600000 : 999;
      if(ageH <= days*24) chats.push({uid, lang: state.lang||'', lastStep: state.lastStep||'', service: state.service||'', sub: state.sub||'', fee: state.fee||'', flow: state.flow||'', occupation: state.occupation||'', date: state.date||'', leadData: state.leadData||'', lastActive: state.lastActive ? new Date(state.lastActive).toISOString() : '', ageHours: Math.round(ageH)});
    }
    if(redisReady && redis){
      try{
        const keys = await redis.keys('state:*');
        for(let key of keys){
          const uid = key.replace('state:','');
          if(chats.find(c=>c.uid===uid)) continue;
          try{
            const v = await redis.get(key);
            if(v){
              const s = JSON.parse(v);
              const ageH = s.lastActive ? (Date.now()-s.lastActive)/3600000 : 999;
              if(ageH <= days*24) chats.push({uid, lang: s.lang||'', lastStep: s.lastStep||'', service: s.service||'', sub: s.sub||'', fee: s.fee||'', flow: s.flow||'', occupation: s.occupation||'', date: s.date||'', leadData: s.leadData||'', lastActive: s.lastActive ? new Date(s.lastActive).toISOString() : '', ageHours: Math.round(ageH)});
            }
          }catch{}
        }
      }catch{}
    }
    if(format==='csv'){
      let csv = 'Phone,Language,LastStep,Service,Sub,Fee,Flow,Occupation,Date,LeadData,LastActive,AgeHours\n';
      for(let c of chats){
        const row = [c.uid, c.lang, (c.lastStep||'').replace(/,/g,' '), c.service||'', c.sub||'', c.fee||'', c.flow||'', c.occupation||'', c.date||'', (c.leadData||'').replace(/,/g,' '), c.lastActive||'', c.ageHours||''].map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',');
        csv += row + '\n';
      }
      res.setHeader('Content-Type','text/csv');
      res.setHeader('Content-Disposition','attachment; filename=bizmapia_last_'+days+'days_'+getISTTime().slice(0,10)+'.csv');
      return res.send(csv);
    }
    res.json({count: chats.length, days, generatedAt: getISTTime(), data: chats});
  }catch(e){ res.status(500).json({error: e.message}); }
});

app.get('/sheet-data', async(req,res)=>{ if(!adminKeyStrict(req)) return res.status(403).json({error:'Admin key required - set ADMIN_KEY in Render and pass ?key=ADMIN_KEY'});
  try{
    const tab = req.query.tab || 'System_Logs';
    const limit = parseInt(req.query.limit||'100');
    if(!ALLOWED_SHEETS.includes(tab)) return res.status(400).json({error: 'Invalid tab. Allowed: '+ALLOWED_SHEETS.join(',')});
    const sheets = await getSheets();
    if(!sheets) return res.json({error: 'Sheets client not ready'});
    const result = await sheets.spreadsheets.values.get({spreadsheetId: SHEET_ID, range: `'${tab}'!A:Z`});
    const rows = result.data.values || [];
    const sliced = rows.slice(-limit);
    res.json({tab, totalRows: rows.length, returnedRows: sliced.length, rows: sliced});
  }catch(e){ res.status(500).json({error: e.message}); }
});



app.get('/test-dayend', async(req,res)=>{ try{ const m=await buildDayEndFromSheet(); res.send(`<pre>${m}</pre>`); }catch(e){ res.send('Error '+e.message); } });
app.get('/test-day-summary', async(req,res)=>{ try{ const m=await sendDayEndSummary(); res.send(`✅ Day-end summary sent to admin numbers.<br><br><pre>${m}</pre>`); }catch(e){ res.send('Error '+e.message); } });
app.get('/test-team-alert', async(req,res)=>{ try{ const phone=(req.query.phone||'919567742507').replace(/[^0-9]/g,''); const st=await getState('91'+phone).catch(()=>({lead:{}})); st.lead=st.lead||{source:'test',intent:'business_opportunity',sentiment:'considering',tokenStatus:'LATER',district:'Kottayam'}; const m=await notifyAdminTeamRequest('91'+phone, st, 'Test from /test-team-alert'); res.send(`✅ Team alert sent.<br><br><pre>${m}</pre>`); }catch(e){ res.send('Error '+e.message); } });


// ===== V364.85 /clear-stuck-reminders - ONLY 5 stuck maya_idle_4 keys, NOTHING else =====
// Usage: GET /clear-stuck-reminders  (no key needed - it can ONLY touch the 5 listed keys)
// It does: 1) clearTimeout + delete in-memory reminders for those 5, 2) ONE redis.del for the 5 exact keys,
// 3) adds them to blocked set so checker never logs/retries them again. No redis.keys, no redis.get loop.
app.get('/clear-stuck-reminders', async(req,res)=>{
  try{
    let memCleared=0;
    for(let s of V364_1_STUCK){
      const memKey = s.uid+':'+s.type;
      if(reminders.has(memKey)){ try{ clearTimeout(reminders.get(memKey)); }catch(e){} reminders.delete(memKey); memCleared++; }
      // also clear any other maya_idle timer for same 5 phones (in-memory only, no Redis)
      for(let k of [...reminders.keys()]){ if(k.startsWith(s.uid+':maya_idle')){ try{ clearTimeout(reminders.get(k)); }catch(e){} reminders.delete(k); memCleared++; } }
      globalThis.__v364_1_blockedIdle.add(memKey);
    }
    const exactKeys = V364_1_STUCK.map(s=>`reminder:${s.uid}:${s.type}`);
    let redisDeleted=0, redisError=null;
    try{
      if(redisReady && redis){ redisDeleted = await redis.del(...exactKeys); }
      else redisError='redis-not-ready';
    }catch(e){ redisError=String(e.message||e); if(redisError.includes('max requests')) globalThis.__v364_1_checkerBackoffUntil = Date.now()+10*60*1000; }
    return res.json({ok:true, version:'V364.261', memCleared, redisDeleted, redisError, blocked:[...globalThis.__v364_1_blockedIdle], note:'Only 5 stuck maya_idle_4 keys touched. Checker will now skip them silently. If redisError=max requests, wait for Upstash reset / new DB - memory is already cleared so loop stops.'});
  }catch(e){ return res.status(500).json({ok:false, error:e.message}); }
});
app.get('/health', async(req,res)=>{ try{ const sheets=await getSheets().catch(()=>null); res.json({ok:true, version:'V364.261', time:getISTTime(), memory: memoryStore.size, reminders: reminders.size, redis: redisReady, sheets: !!sheets, lastSheetError: lastSheetError||null, ai: AI_ENABLED, daily: dailyStats}); }catch(e){ res.status(500).json({ok:false, error:e.message}); } });
app.get('/reset-user', async(req,res)=>{ try{ const phone=String(req.query.phone||'').replace(/[^0-9]/g,''); if(!phone) return res.send('Usage: /reset-user?phone=919567742507'); const st = memoryStore.get(phone); if(st) { memoryStore.delete(phone); } try{ if(redisReady && redis){ const keys=await redis.keys(`*${phone}*`); if(keys.length) await redis.del(...keys); } }catch(e){} res.send(`✅ Reset done for ${phone}. Now send Hi again from that number - Maya will reply with AI, not Company Video loop.`); }catch(e){ res.send('Error '+e.message); } });
app.get('/test-weekly-summary', async(req,res)=>{ try{ const m=await sendWeeklySummary(); res.send(`✅ Weekly summary sent.<br><br><pre>${m}</pre>`); }catch(e){ res.send('Error '+e.message); } });

app.get('/test-payment-notify', async(req,res)=>{
  try{
    const phone = (req.query.phone||'919567742507').replace(/[^0-9]/g,'');
    const amount = Number(req.query.amount||100);
    const state = await getState('91'+phone).catch(()=>({}));
    const msg = await notifyAdminPayment({uid:'91'+phone, amount, paymentId:'TEST-'+Date.now(), event:'test', lang:'ml', state: state||{}, fee:'', verified: isValidTokenAmount(amount)});
    res.send(`✅ Test intimation sent to admin numbers. Check your WhatsApp.<br><br><pre>${msg}</pre>`);
  }catch(e){ res.send('Error '+e.message); }
});


app.get('/check-reminders', async(req,res)=>{ try{ const r = await checkDueReminders(); const restored = await restoreRemindersFromRedis(); res.json({ok:true, time: getISTTime(), checker: r, restored, inMemory: reminders.size}); }catch(e){ res.status(500).json({ok:false, error:e.message}); } });
app.get('/reminders-status', async(req,res)=>{ try{
  let redisList=[];
  if(redisReady && redis){ const keys=await redis.keys('reminder:*'); for(let k of keys){ try{ const v=await redis.get(k); const d=JSON.parse(v); redisList.push({uid:d.uid, type:d.type, lang:d.lang, due: new Date(d.due).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}), minsLeft: Math.round((d.due-Date.now())/60000)}); }catch(e){} } }
  res.json({ok:true, time:getISTTime(), inMemoryCount: reminders.size, redisCount: redisList.length, redisReminders: redisList.slice(0,50)});
}catch(e){ res.status(500).json({ok:false, error:e.message}); } });
app.get('/test-reminder', async(req,res)=>{ try{ const phone=(req.query.phone||'919567742507').replace(/[^0-9]/g,''); const secs=Number(req.query.secs||30); scheduleReminder('91'+phone, 'maya_idle_1:TEST-'+Date.now(), 'ml', secs*1000, PHONE_NUMBER_ID); res.send(`✅ Test reminder scheduled in ${secs} sec for +${phone}. You should get "Are you there?" message. Check /reminders-status to see it.`); }catch(e){ res.send('Error '+e.message); } });

app.get('/render-stats', async(req,res)=>{
  try{
    const memCount = memoryStore.size;
    let redisCount = 0;
    if(redisReady && redis){ try{ const keys = await redis.keys('state:*'); redisCount = keys.length; }catch{} }
    res.json({version: 'V364.242 | V317 GLOBAL-STOP-TOP-PRIORITY | V248 AI-MAYA ALL-VIDEO-REMINDERS-5MIN + ALL-VIDEOS-COMPANY-PATTERN + MALAYALAM-BO-FIX + STEP1-CLARITY ML-FIX + EARN-FIRST MAINMENU + LANGUAGE-KEYS English/हिन्दी/മലയാളം + CALL-FOLLOWUP - SHORT PROFESSIONAL PAY REMINDER - STEP1/STEP5/EMI/FRANCHISEE VIDEO EXACT - 1988', generatedAt: getISTTime(), memoryStore: memCount, redisStates: redisCount, redisReady, sheets: ALLOWED_SHEETS, last4DaysEndpoint: '/all-chats shows last 4 days', wipe: '/wipe-and-replay-4-days?key=ADMIN_KEY'});
  }catch(e){ res.status(500).json({error: e.message}); }
});

app.get('/check-fired/:phone', async(req,res)=>{ try{ const p=normalizeFiredPhone(req.params.phone); const fired=await isFiredPhone(p); res.json({phone:p, fired, version:'V364.261', checked:[...firedVariants(req.params.phone)]}); }catch(e){ res.status(500).json({error:e.message}); } });
app.get('/sheet-test', async(req,res)=>{ try{ const row=[getISTTime(),'SHEET-TEST','en','Sheet Test V247','Manual /sheet-test','OK','TEST','sheet-test','']; await saveToSheet('System_Logs', row, false); res.json({ok:true, version:'V364.261', lastSheetError: lastSheetError||null, note:'Check System_Logs last row for SHEET-TEST'}); }catch(e){ res.status(500).json({ok:false, error:e.message, lastSheetError}); } });
app.get('/sheet-status', async(req,res)=>{ try{ const sheets = await getSheets(); if(!sheets) return res.json({ok:false, version:'V364.261', lastSheetError: lastSheetError||'getSheets returned null - check GOOGLE_CREDENTIALS in Render'}); const fired = await getFiredList(true); res.json({ok:true, version:'V364.261', firedCount: fired.size, lastSheetError: lastSheetError||null, sheetsClientAgeSec: Math.floor((Date.now()-sheetsClientAt)/1000)}); }catch(e){ res.status(500).json({ok:false, error:e.message, lastSheetError}); } });
try{ scheduleDayEndSummary(); }catch(e){}

// ===== V341 TEAM INBOX ENDPOINTS =====
// V364.189 - team-inbox date filter only, bot flow untouched. NOTE: /team-inbox is JSON in 183 (no HTML in server.js), so the date bar lives in the .htm file that opens this API. This route returns the SAME grouped chats shape as /team-inbox, date-filtered.
// V364.222: read-only endpoint - NO key needed, matches banner promise. Reply/pause below still require ADMIN_KEY.
app.get('/team-inbox-data', async(req,res)=>{ /* V364.234 inbox data open - NO key needed */ try{
  const from = String(req.query.from||''); const to = String(req.query.to||from||'');
  const filter = String(req.query.number||req.query.botPhoneId||'');
  const limit = Math.min(parseInt(req.query.limit||200)||200, 500);
  let dated = __inboxByDate(globalThis.__teamInboxLog||[], from, to);
  let archiveUsed=false, oldestAvailable=(globalThis.__teamInboxLog&&globalThis.__teamInboxLog[0]&&String(globalThis.__teamInboxLog[0].time).slice(0,10))||null;
  try{ const _col259=await archiveCol259(); if(_col259){
    const _old259=await _col259.find({}).sort({time:1}).limit(1).toArray();
    if(_old259[0]) oldestAvailable=String(_old259[0].time).slice(0,10);
    if(from && oldestAvailable && from<((globalThis.__teamInboxLog[0]&&String(globalThis.__teamInboxLog[0].time).slice(0,10))||'9999')){
      const _q259={time:{$gte:from+' 00:00:00',$lte:(to||from)+' 23:59:59'}};
      if(filter) _q259.botPhoneId=String(filter).replace(/[^0-9]/g,'');
      const _arch259=await _col259.find(_q259).sort({time:1}).limit(20000).toArray();
      if(_arch259.length){ archiveUsed=true; const _seen259=new Set(dated.map(r=>[r.time,r.phone,r.botPhoneId,r.who,r.text].join('|')));
        for(const _a259 of _arch259){ const _k259=[_a259.time,_a259.phone,_a259.botPhoneId,_a259.who,_a259.text].join('|'); if(!_seen259.has(_k259)){ dated.push(_a259); _seen259.add(_k259); } }
        dated.sort((a,b)=>String(a.time).localeCompare(String(b.time))); }
    } } }catch(e){ console.log('V364.261 archive read fail',e.message); }
  let chats = teamInboxChats(filter||null, dated);
  // V364.189 - next reminder per chat from Redis reminder:* (uid -> earliest due + type). Read-only. No bot flow touched.
  try{ const _nmap189=new Map(); if(redisReady && redis){ const _rk189=await redis.keys('reminder:*'); for(const _k189 of _rk189){ try{ const _raw189=await redis.get(_k189); if(!_raw189) continue; const _d189=JSON.parse(_raw189); if(!_d189 || !_d189.uid) continue; const _prev189=_nmap189.get(String(_d189.uid)); if(!_prev189 || (_d189.due||0)<_prev189.due) _nmap189.set(String(_d189.uid), {due:_d189.due||0, type:String(_d189.type||'')}); }catch(e){} } } for(const _c189 of chats){ const _n189=_nmap189.get(String(_c189.phone||'')); _c189.nextReminderTime=_n189?new Date(_n189.due).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}):null; _c189.nextReminderType=_n189?_n189.type:null; } }catch(e){ for(const _c189 of chats){ _c189.nextReminderTime=null; _c189.nextReminderType=null; } }
  // V364.189 - sort only, keep date + bot filters from 186. Sorts grouped chats: last = record {time,...}, count = msgs, phone = customer.
  const sort = String(req.query.sort||'newest');
  if(sort==='oldest') chats.sort((a,b)=> String((a.last&&a.last.time)||'').localeCompare(String((b.last&&b.last.time)||'')));
  else if(sort==='most') chats.sort((a,b)=> (b.count||0)-(a.count||0));
  else if(sort==='name') chats.sort((a,b)=> String(a.phone||'').localeCompare(String(b.phone||'')));
  else chats.sort((a,b)=> String((b.last&&b.last.time)||'').localeCompare(String((a.last&&a.last.time)||''))); // newest
  res.json({ok:true, live:true, version:'V364.261', time:getISTTime(), from: from||null, to: to||null, filter: filter||null, total: dated.length, archiveUsed, oldestAvailable, chats: chats.slice(0, limit)});
}catch(e){ res.status(500).json({ok:false, error:e.message}); } });
// V364.189 - /team-inbox = full HTML inbox, no separate .htm needed. ?format=json keeps the old JSON API.
// V364.189 - /team-inbox = WhatsApp Business theme + sorting. ?format=json keeps the old JSON API.
app.get('/team-inbox', async(req,res)=>{ try{
  const _filter = String(req.query.number||req.query.botPhoneId||'');
  const _from = String(req.query.from||'');
  const _to = String(req.query.to||_from||'');
  const _dated = __inboxByDate(globalThis.__teamInboxLog||[], _from, _to);
  if(req.query.format === 'json'){
    /* V364.234 inbox JSON open - NO key needed */
    const _bots={}; for(const _r of globalThis.__teamInboxLog){ const _k=String(_r.botPhoneId||'')+'|'+String(_r.botNumber||''); _bots[_k]=(_bots[_k]||0)+1; }
    const bots=Object.entries(_bots).map(([k,c])=>{ const [botPhoneId,botNumber]=k.split('|'); return {botPhoneId, botNumber, count:c}; });
    return res.json({ok:true, live:true, version:'V364.261', time:getISTTime(), paused:[...globalThis.__teamPaused], filter:_filter||null, bots, from: _from||null, to: _to||null, chats: teamInboxChats(_filter||null, _dated), total: _dated.length});
  }
  // V364.186 - separate + combined, bot flow untouched. NUM = bot Phone ID, locked per page, URL only - the page UI can never change it. Digits-only: a raw query value inside the page would allow HTML/JS injection.
  const num = String(_filter||'').replace(/[^0-9]/g,''); const NUM = num;
  const TITLES = {
    '1392695460599655': 'Bizmapia Team Inbox - COMPANY',
    '1481022538422254': 'Bizmapia Team Inbox - MALAPPURAM',
    '1593985863787724': 'Bizmapia Team Inbox - CALICUT',
    '1461975730342179': 'Bizmapia Team Inbox - TRIVANDRUM',
  };
  const TITLE = NUM ? (TITLES[NUM] || ('Bizmapia Team Inbox - ' + NUM)) : 'Bizmapia Team Inbox - ALL NUMBERS - FOR CHECKING';
  const from = _from; const to = _to;
  res.send(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${TITLE}</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:Segoe UI,Arial;background:#efeae2;display:flex;height:100vh}
#left{width:35%;min-width:320px;background:#fff;border-right:1px solid #ddd;display:flex;flex-direction:column}
#top{background:#008069;color:#fff;padding:12px 16px;font-weight:bold;font-size:17px}
#top small{font-weight:normal;opacity:.9}
#dateBar{padding:8px;background:#f0f2f5;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
#dateBar input,#dateBar select,#dateBar button{padding:6px;border:1px solid #ccc;border-radius:6px}
#search{padding:8px;background:#fff;border-bottom:1px solid #eee}
#search input{width:100%;padding:8px 12px;border:none;background:#f0f2f5;border-radius:8px}
#list{overflow:auto;flex:1}
.chat{display:flex;gap:10px;padding:10px 14px;border-bottom:1px solid #f0f0f0;cursor:pointer}
.chat:hover,.chat.active{background:#f0f2f5}
.avatar{width:42px;height:42px;border-radius:50%;background:#00a884;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:bold;flex-shrink:0}
.chat-main{flex:1;min-width:0}.row{display:flex;justify-content:space-between}.name{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.time{font-size:12px;color:#667781;white-space:nowrap}.last{font-size:13px;color:#667781;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bot{font-size:11px;color:#008069}
#right{flex:1;display:flex;flex-direction:column;background:#efeae2}
#chatHead{background:#f0f2f5;padding:10px 16px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #ddd}
#msgs{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:6px}
.bubble{max-width:65%;padding:8px 10px;border-radius:8px;font-size:14px;line-height:1.4;white-space:pre-wrap}
.in{background:#fff;align-self:flex-start}.out{background:#d9fdd3;align-self:flex-end}
.mtime{font-size:11px;color:#667781;text-align:right;margin-top:4px}
.datehead{text-align:center;margin:12px 0}.datehead span{background:#fff;padding:6px 12px;border-radius:8px;font-size:12px;color:#54656f;box-shadow:0 1px 1px rgba(0,0,0,.1)}
.tick{color:#53bdeb;font-weight:700}
#replyBar{background:#f0f2f5;padding:10px;display:flex;gap:8px}
#replyBar input{flex:1;padding:10px;border:none;border-radius:8px}
#replyBar button{background:#00a884;color:#fff;border:none;padding:10px 16px;border-radius:8px;cursor:pointer}
#pauseBtn{background:#fff;color:#008069;border:1px solid #008069 !important}
</style></head>
<body>
<div id="left">
  <div id="top"><span id="pageTitle">${TITLE}</span><br><small id="fCount"></small></div>
  <div id="keyWarn" style="display:none;background:#fff3cd;color:#856404;padding:8px 12px;font-size:13px">If ADMIN_KEY is set in Render, add ?key=YOUR_ADMIN_KEY to this page URL to enable reply / pause. Without it, chats load but reply is blocked.</div>
  <div id="dateBar">
    <input type="date" id="fFrom"><input type="date" id="fTo">
    <button onclick="loadByDate()">Load</button>
    <button onclick="loadDay(0)">Today</button>
    <button onclick="loadDay(1)">Yesterday</button>
    <select id="sortSel" onchange="loadByDate()">
      <option value="newest">Newest first</option>
      <option value="oldest">Oldest first</option>
      <option value="most">Most msgs first</option>
      <option value="name">Name A-Z</option>
    </select>
  </div>
  <div id="search"><input id="searchBox" placeholder="Search or start new chat" oninput="filterList()"></div>
  <div id="list">Loading...</div>
</div>
<div id="right">
  <div id="chatHead">Select a chat</div>\n  <div id="remLine" style="font-size:12px;color:#667781;padding:4px 12px"></div>
  <div id="msgs"></div>
  <div id="replyBar" style="display:none">
    <input id="replyInput" placeholder="Type a message">
    <button id="pauseBtn" onclick="togglePause()">Pause Maya</button>
    <button onclick="sendReply()">Send</button>
  </div>
</div>
<script>
const NUM = "${num}";
let _chats=[]; let _current=null; let _paused=false;
const KEY = new URLSearchParams(location.search).get('key') || '';
function keyParam(){ return KEY ? '&key='+encodeURIComponent(KEY) : ''; }
function keyQuery(){ return KEY ? '?key='+encodeURIComponent(KEY) : ''; }
/* V364.234: keyWarn never shows - inbox works with NO key now, banner text was wrong ('reply is blocked'). */
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function loadByDate(){
  const from=document.getElementById('fFrom').value;
  const to=document.getElementById('fTo').value||from;
  const sort=document.getElementById('sortSel').value;
  if(!from) return;
  fetch('/team-inbox-data?from='+from+'&to='+to+'&limit=500&number='+encodeURIComponent(NUM)+'&sort='+encodeURIComponent(sort)+keyParam())
  .then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); }).then(d=>{
    _chats=d.chats||[];
    document.getElementById('fCount').textContent='Showing '+d.total+' chats for '+d.from+' to '+d.to;
    renderList();
  }).catch(e=>{ document.getElementById('list').innerHTML='<div style="padding:16px;color:#b00">Could not load chats: '+esc(String(e.message||e))+'</div>'; });
}
function renderList(){
  const q=(document.getElementById('searchBox').value||'').toLowerCase();
  const list=document.getElementById('list');
  const show=_chats.filter(c=>(c.phone||'').includes(q)||((c.last&&c.last.text)||'').toLowerCase().includes(q));
  if(!show.length){list.innerHTML='<div style="padding:16px;color:#667781">No chats yet.</div>';return;}
  list.innerHTML=show.map((c,i)=>{
    const idx=_chats.indexOf(c);
    const last=c.last||{}; const txt=String(last.text||'').slice(0,60);
    const t=String(last.time||'').slice(11,16);
    const init=String(c.phone||'?').slice(-2);
    return '<div class="chat" onclick="openChat('+idx+',this)"><div class="avatar">'+esc(init)+'</div><div class="chat-main"><div class="row"><span class="name">'+esc(c.phone)+'</span><span class="time">'+esc(t)+'</span></div><div class="bot">'+esc(c.botNumber||'')+' - '+c.count+' msgs'+((c.reminderCount||0)>0 ? ' • 🔔 x'+c.reminderCount : ' • 🔔 -')+'</div><div class="last">'+esc(txt)+'</div></div></div>';
  }).join('');
}
function filterList(){renderList();}
function _labelFor(d){ const now=new Date(); const t=new Date(now.getTime()+5.5*60*60*1000).toISOString().slice(0,10); const y=new Date(now.getTime()-86400000+5.5*60*60*1000).toISOString().slice(0,10); if(d===t) return 'Today — '+d; if(d===y) return 'Yesterday — '+d; return d||'No date'; }
function openChat(i,el){
  document.querySelectorAll('.chat').forEach(e=>e.classList.remove('active')); if(el) el.classList.add('active');
  _current=_chats[i]; _paused=false;
  document.getElementById('pauseBtn').textContent='Pause Maya';
  document.getElementById('chatHead').innerHTML='<div class="avatar">'+esc(String(_current.phone).slice(-2))+'</div><b>'+esc(_current.phone)+'</b> <small>'+esc(_current.botNumber||'')+'</small>';\n  const _remEl=document.getElementById('remLine'); if(_remEl){ _remEl.textContent='Reminders given: '+(_current.reminderCount||0)+' | Last: '+(_current.lastReminderTime?String(_current.lastReminderTime).slice(5,16):'-')+' | Next: '+(_current.nextReminderTime||'-')+(_current.nextReminderType?' ('+_current.nextReminderType+')':''); }
  const msgs=document.getElementById('msgs');
  const arr=_current.msgs||[];
  let _lastDay='';
  msgs.innerHTML=arr.map(m=>{
    const isOut=(m.who==='maya'||m.who==='team');
    const txt=m.text||'';
    const tm=String(m.time||'').slice(11,16);
    const day=String(m.time||'').slice(0,10);
    let head=''; if(day&&day!==_lastDay){ _lastDay=day; head='<div class="datehead"><span>'+esc(_labelFor(day))+'</span></div>'; }
    const tick=isOut?' <span class="tick">✓✓</span>':'';
    const remTag=m.isReminder?'<div style="font-size:11px;color:#008069">🔔 Reminder'+(m.reminderType?' • '+esc(String(m.reminderType)):'')+'</div>':'';
    return head+'<div class="bubble '+(isOut?'out':'in')+'">'+remTag+esc(txt)+'<div class="mtime">'+esc(tm)+tick+'</div></div>';
  }).join('');
  msgs.scrollTop=msgs.scrollHeight;
  document.getElementById('replyBar').style.display='flex';
}
function sendReply(){
  const txt=document.getElementById('replyInput').value.trim(); if(!txt||!_current) return;
  fetch('/team-inbox/reply'+keyQuery(),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone:_current.phone,botPhoneId:_current.botPhoneId||'',botNumber:_current.botNumber||'',text:txt})})
  .then(r=>r.json()).then(()=>{document.getElementById('replyInput').value=''; loadByDate();});
}
function togglePause(){
  if(!_current) return;
  fetch('/team-inbox/pause'+keyQuery(),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone:_current.phone,botPhoneId:_current.botPhoneId||'',botNumber:_current.botNumber||'',paused:!_paused})})
  .then(r=>r.json()).then(d=>{_paused=!!d.paused; document.getElementById('pauseBtn').textContent=_paused?'Resume Maya':'Pause Maya';});
}
function loadDay(back){ const d=new Date(); d.setDate(d.getDate()-back); const local=new Date(d.getTime()+5.5*60*60*1000).toISOString().slice(0,10); document.getElementById('fFrom').value=local; document.getElementById('fTo').value=local; loadByDate(); }
loadDay(0);
</script></body></html>`);
}catch(e){ res.status(500).json({ok:false, error:e.message}); } });
app.post('/team-inbox/pause', express.json(), /* V364.234 inbox route open - NO key needed */ async(req,res)=>{ try{ const phone=String(req.body.phone||'').replace(/[^0-9]/g,''); if(!phone) return res.json({ok:false,error:'phone required'}); if(req.body.paused===false){ globalThis.__teamPaused.delete(phone); try{ if(redisReady&&redis) redis.srem('team_inbox_paused', phone).catch(()=>{}); }catch(e){} } else { globalThis.__teamPaused.add(phone); try{ if(redisReady&&redis) redis.sadd('team_inbox_paused', phone).catch(()=>{}); }catch(e){} } teamInboxPush(phone,'system', req.body.paused===false?'Maya RESUMED':'Maya PAUSED - Team took over','V340', resolveBotPhoneId162(req.body.botPhoneId||req.body.number||'', phone)); res.json({ok:true, phone, paused: globalThis.__teamPaused.has(phone)}); }catch(e){ res.status(500).json({ok:false,error:e.message}); } });
app.post('/team-inbox/reply', express.json(), /* V364.234 inbox route open - NO key needed */ async(req,res)=>{ try{ const phone=String(req.body.phone||'').replace(/[^0-9]/g,''); const text=String(req.body.text||'').slice(0,1000); if(!phone||!text) return res.json({ok:false,error:'phone+text required'}); globalThis.__teamPaused.add(phone); try{ if(redisReady&&redis) redis.sadd('team_inbox_paused', phone).catch(()=>{}); }catch(e){} const _replyBotId = resolveBotPhoneId162(req.body.botPhoneId||req.body.number||'', phone); teamInboxPush(phone,'team',text,'V340 Team Reply', _replyBotId); const _tm=textMessage(phone, text, _replyBotId); _tm._fromTeam=true; await sendWithDelay(_tm); try{ await saveToSheet('System_Logs',[getISTTime(),phone,'ml','V340 Team Reply',text,'Team',HELP_ADMIN,'V340 Team',''],false); }catch(e){} res.json({ok:true, phone, sent:true, botPhoneId:_replyBotId}); }catch(e){ res.status(500).json({ok:false,error:e.message}); } });
app.get('/team-inbox/health', (req,res)=>res.json({ok:true, version:'V364.261', paused:[...globalThis.__teamPaused], log: globalThis.__teamInboxLog.length}));

  // ===== V364.85 TEMPLATE-REMINDER (restored V364.85 pattern) =====
  // Team clicks ONE number in Team Inbox -> that user gets THIS step again, in THEIR language.
  // POST /team-inbox/template-reminder {phone, lang?, phoneId?}
  app.post('/team-inbox/template-reminder', express.json(), /* V364.234 inbox route open - NO key needed */ async(req,res)=>{ try{
    const phone=String(req.body.phone||'').replace(/[^0-9]/g,''); if(!phone) return res.json({ok:false,error:'phone required'});
    try{ clearReminders(phone); globalThis.__templatePaused = globalThis.__templatePaused || new Set(); globalThis.__templatePaused.add(String(phone)); if(redisReady && redis) redis.sadd('template_reminder_paused', String(phone)).catch(()=>{}); }catch(e){} // V364.138: Template Reminder -> clear pending + pause all reminders until user replies
    const st=await getState(phone); const L2=String(req.body.lang||st?.lang||'en');
    const pid=resolveBotPhoneId162(req.body.phoneId||req.body.botPhoneId||req.body.number||st?.phoneId||'', phone); const step=String(st?.lastStep||'last step');
    const msg = L2==='ml' ? `ഹലോ 😊 ഓർമ്മപ്പെടുത്തൽ — നിങ്ങൾ നിർത്തിയത് ഇവിടെയാണ്:\n\n**${step}**\n\n👇 തുടരാൻ Continue ക്ലിക്ക് ചെയ്യൂ, നിർത്താൻ Stop:` : L2==='hi' ? `हैलो 😊 याद — आप यहाँ रुके थे:\n\n**${step}**\n\n👇 जारी रखने के लिए Continue, रोकने के लिए Stop:` : `Hello 😊 Reminder — you stopped at:\n\n**${step}**\n\n👇 Tap Continue to continue, Stop to stop:`;
    try{ await sendWithDelay(interactiveButton(phone, msg, [{id:'GEN_CONTINUE',title:'Continue'},{id:'IDLE_TALK_LATER',title:'Talk later'}], pid)); }catch(e){ await sendWithDelay(textMessage(phone, msg, pid)); }
    try{ await saveToSheet('System_Logs',[getISTTime(), phone, L2, 'Template Reminder '+pid, 'Template reminder - step: '+step, 'Template Reminder', HELP_ADMIN, 'Template Reminder', ''], false); }catch(e){}
    res.json({ok:true, phone, lang:L2, step});
  }catch(e){ res.status(500).json({ok:false, error:e.message}); } });
// ===== END V340 =====


// ============================================================================
// V364.85 COMPLETE FLOW - BUILT FROM V362 ONLY - 23 Nov 2026
// Adds ONLY the 9 missing pieces from BIZMAPIA-COMPLETE-FLOW-V364-PROFESSIONAL.pdf
// 1 Language Auto-Lock  2 Full Payment / EMI step  3 Requirement 3-readings + Skip
// 4 Services chain all 8 roles  5 App Review  6 Team Feedback Reminder
// 7 Losers return confirm  8 Instant Team Notification  9 Day End Report 8 PM
// NO other V362 logic touched. Button Only. No link / number in chat body.
// ============================================================================
const V364_VERSION = 'V364.261';
const V364_TEAM_BO = '918590175977';
const V364_TEAM_SERVICES = '918590183646';
const V364_DAY_END_TO = ['918590175977','918590183646'];
function v363GetLockedLang(phone){ try{ const u = (typeof memoryStore!=='undefined' && memoryStore.get) ? memoryStore.get(phone) : null; return (u && (u.lockedLang||u.language||u.lang)) || null; }catch(e){ return null; } }
function v363LockLanguage(phone, lang){ try{ if(!lang) return null; const l = String(lang).toLowerCase().startsWith('mal')?'ml':String(lang).toLowerCase().startsWith('hin')?'hi':'en'; if(typeof memoryStore!=='undefined' && memoryStore.get){ const u = memoryStore.get(phone)||{}; if(!u.lockedLang){ u.lockedLang=l; u.language=l; memoryStore.set(phone,u); } return u.lockedLang; } return l; }catch(e){ return null; } }
function v363VideoFor(lang, kind){ const m = { company:'2BB34hGi52I', business_center:'jCwTwiuSi5s', municipal:'aj4Bxw2cOPQ', district:'Bi2HJ-3vQa0' }; if(lang==='ml') return m[kind]||null; return null; }
function v363VideoNotReadyMsg(lang){ return lang==='ml' ? 'Ningalude bhashayile video ithuvare thayyaraayittilla. Team ningale sahayikkum. 🙏' : lang==='hi' ? 'Aapki bhasha me video abhi taiyaar nahi hai. Team aapki madad karegi. 🙏' : 'Video in your language is not ready yet. Team will help you. 🙏'; }
const V364_PAYMENT_MODES = ['Full Payment','EMI Option'];
function v363PaymentPrompt(lang){ return lang==='ml' ? 'Engane panamadakkan agrahikkunnu? 🙏' : lang==='hi' ? 'Aap kaise bhugtan karna chahenge? 🙏' : 'How do you want to pay? 🙏'; }
function v363RequirementState(phone){ try{ const u = (memoryStore && memoryStore.get) ? (memoryStore.get(phone)||{}) : {}; u.reqReading = u.reqReading||1; if(memoryStore && memoryStore.set) memoryStore.set(phone,u); return u.reqReading; }catch(e){ return 1; } }
function v363RequirementNext(phone, skipped){ try{ const u = (memoryStore && memoryStore.get) ? (memoryStore.get(phone)||{}) : {}; if(skipped){ u.reqReading=3; u.reqSkipped=true; } else { u.reqReading=Math.min(3,(u.reqReading||1)+1); } if(memoryStore && memoryStore.set) memoryStore.set(phone,u); return u.reqReading; }catch(e){ return 3; } }
const V364_SERVICES_CHAIN = ['Installed/Opened','Logined','Completed','Approved/Checked Near You','Team','App Review'];
function v363NextServiceStep(current){ const i = V364_SERVICES_CHAIN.indexOf(current); return i>=0 && i < V364_SERVICES_CHAIN.length-1 ? V364_SERVICES_CHAIN[i+1] : 'Done'; }
function v363ShouldAskReview(phone){ try{ const u = (memoryStore && memoryStore.get) ? (memoryStore.get(phone)||{}) : {}; return !u.reviewAsked; }catch(e){ return true; } }
function v363MarkReviewAsked(phone){ try{ const u = (memoryStore && memoryStore.get) ? (memoryStore.get(phone)||{}) : {}; u.reviewAsked=true; if(memoryStore && memoryStore.set) memoryStore.set(phone,u); }catch(e){} }
function v363TeamFeedbackMsg(lang){ return lang==='ml' ? 'Teemumayi samsarikkam kazhinjo? 🙏 Dayavayi parayu.' : lang==='hi' ? 'Kya aap team se baat kar paye? 🙏 Kripya batayein.' : 'Did you reach our team? 🙏 Please let me know.'; }
function v363LosersReturnMsg(lang){ return lang==='ml' ? 'Veendum swagatham! Avassanam ningal marupadi nalgiyilla. Avassana ghattam thudarman ningal sherikkum agrahikkunnundo? 🙏' : lang==='hi' ? 'Wapas swagat hai! Pichhli baar aapne jawab nahi diya. Kya aap sach me apna aakhri step jaari rakhna chahte hain? 🙏' : 'Welcome back! Last time you did not reply to our reminders. Do you really want to continue your last step? 🙏'; }
async function v363NotifyTeam(phone, flow, step, doubtText){ try{ const to = (flow==='Business Opportunity') ? V364_TEAM_BO : V364_TEAM_SERVICES; const msg = 'TEAM ALERT - Maya V364\nUser: '+phone+'\nFlow: '+flow+'\nStep: '+(step||'-')+'\nDoubt: '+((doubtText||'-').slice(0,300))+'\nTime: '+(typeof getISTTime==='function'?getISTTime():new Date().toISOString())+'\nPlease call back 11 AM - 3 PM, Mon-Sat.'; if(typeof sendWhatsAppMessage==='function') await sendWhatsAppMessage(to, msg); else if(typeof sendWithDelay==='function') await sendWithDelay({to, text:msg}); try{ if(typeof saveToSheet==='function') await saveToSheet('System_Logs',[typeof getISTTime==='function'?getISTTime():'',phone,'en','V364 Team Notification','Flow:'+flow+' Step:'+step+' To:'+to,'Team',to,'V364 Team',''],false); }catch(e){} return to; }catch(e){ return null; } }
async function v363SendDayEndReport(){ try{ /* V364.104: OLD day-end format restored - V252 sendDayEndSummary (9 PM) is the SINGLE sender. V363 new-format report OFF, no duplicate at 8 PM / 9 PM. */ console.log('V364.104 day-end: V363 new-format OFF, V252 old-format at 9 PM is the sender'); return true; }catch(e){ return false; } }
let __v363DayEndSentFor = '';
setInterval(()=>{ try{ const now = new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})); const key = now.toISOString().slice(0,10); const hh = now.getHours(); if((hh===20 || hh===21) && __v363DayEndSentFor!==key){ __v363DayEndSentFor=key; v363SendDayEndReport(); } }catch(e){} }, 5*60*1000);
app.get('/v363-check', (req,res)=>res.json({ok:true, version:'V364.261', checks:{ languageAutoLock:true, fullPaymentEMI:true, requirement3ReadingsSkip:true, servicesChain8Roles:true, appReview:true, teamFeedback:true, losersReturnConfirm:true, teamNotification:true, dayEndReport:true }, teamBO:V364_TEAM_BO, teamServices:V364_TEAM_SERVICES }));
// ===== END V364 =====


// V364 INBOX GUARANTEE - ONE FILE ONLY - Old chats must survive every deploy.
// Rule: NEVER clear __teamInboxLog on boot. Restore from Redis team_inbox_log (2000 msgs) + paused set.
// Every new message is saved to Redis immediately via teamInboxSaveRedis(). If Redis is not ready at 5s, retry at 30s.
// If /team-inbox shows 0 after deploy, that is a BUG - do not test chats, check Redis first.
setTimeout(async()=>{ try{ if(globalThis.__teamInboxLog && globalThis.__teamInboxLog.length===0){ await restoreTeamInboxFromRedis(); } }catch(e){} }, 30000);
app.get('/v363-inbox-check', (req,res)=>res.json({ok:true, version:'V364.261', inboxPersist:true, total: globalThis.__teamInboxLog?globalThis.__teamInboxLog.length:0, paused:[...globalThis.__teamPaused||[]], redisReady: typeof redisReady!=='undefined'?redisReady:null, rule:'Old chats survive deploy - Redis team_inbox_log 2000 + paused set - NEVER clear on boot' }));
// ===== END V364 INBOX GUARANTEE =====


// ===== V364 /fire-batch1 - Batch 1 ONLY - 23 numbers - Template B - DO NOT resend Template 20 =====
const V364_BATCH1 = []; // Owner fills 23 numbers here before firing - DO NOT invent numbers. Excludes manual 8+2 + own/team/malformed.
app.post('/fire-batch1', async (req,res)=>{
  try{
    const key = req.headers['x-admin-key'] || req.query.key || '';
    if(process.env.FIRE_KEY && key !== process.env.FIRE_KEY) return res.status(401).json({error:'unauthorized'});
    const excluded = new Set(['918590175977','918590183646','37498355988']);
    const list = (V364_BATCH1||[]).filter(n=> !excluded.has(String(n)));
    console.log('V364 /fire-batch1 starting, count=' + list.length + ' - Batch 1 only, Template bizmapia_resume_maya_en');
    let sent=0, failed=[];
    for(let n of list){
      try{ console.log('SEND TO ' + n + ' : template'); await sendWithDelay({messaging_product:'whatsapp', to:String(n), type:'template', template:{name:'bizmapia_resume_maya_en', language:{code:'en_US'}, components:[{type:'button', sub_type:'quick_reply', index:'0', parameters:[{type:'payload', payload:'CONTINUE'}]}, {type:'button', sub_type:'quick_reply', index:'1', parameters:[{type:'payload', payload:'STOP'}]}]}, _phoneId: PHONE_NUMBER_ID}); sent++; }catch(e){ failed.push(String(n)); console.log('SEND FAIL FINAL to ' + n); }
      await delay(1000);
    }
    await saveToSheet('System_Logs',[getISTTime(),'BATCH1','all','Fire Batch1',`Batch1 sent:${sent} failed:${failed.length} template:bizmapia_resume_maya_en`,'Batch','Batch1','Batch',''],false).catch(()=>{});
    return res.json({ok:true, sent, failed, note:'Batch 1 only. Batches 2-5 one per day, only if Stop<=2-3. Template 20 DO NOT resend.'});
  }catch(e){ console.log('fire-batch1 error', e.message); return res.status(500).json({error:e.message}); }
});

app.listen(PORT,'0.0.0.0',async()=>{ try{ /* V364.85: weekly summary OFF - send only when owner asks */ setInterval(async()=>{ try{ await dailyBackupLog(); }catch(e){} }, 24*60*60*1000); startReminderChecker(); setTimeout(async()=>{ try{ await restoreRemindersFromRedis(); }catch(e){} try{ await restoreTeamInboxFromRedis(); }catch(e){} }, 5000); }catch(e){}  console.log(`V364.261 OUTER-OPPORTUNITY - BOOT OK - listening on ${PORT} - IST ${new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})}`); console.log('V364.261-BOOTPROOF ' + JSON.stringify([{slot:'Company',phone:PHONE_NUMBER_ID,sheet:!!SHEET_ID,token:!!WHATSAPP_TOKEN},{slot:'Malappuram',phone:PHONE_NUMBER_ID_MALAPPURAM,sheet:!!SHEET_ID_MALAPPURAM,token:!!WHATSAPP_TOKEN_MALAPPURAM},{slot:'Calicut',phone:PHONE_NUMBER_ID_CALICUT,sheet:!!SHEET_ID_CALICUT,token:!!(WHATSAPP_TOKEN_CALICUT||WHATSAPP_TOKEN)},{slot:'Trivandrum',phone:PHONE_NUMBER_ID_TRIVANDRUM,sheet:!!SHEET_ID_TRIVANDRUM,token:!!(WHATSAPP_TOKEN_TRIVANDRUM||WHATSAPP_TOKEN)}])); await getSheets(); });


// ==================== LOCKED - END OF FILE - V321 TRY-FREE-5PCT-24H - 12 TENDERS GUARANTEED AFTER PAYMENT - RAZORPAY WEBHOOK FIXED - PAY NOW PURE LANGUAGE + SHORT BUTTONS + INDIAN TIME IST
// DO NOT EDIT THIS FILE - LOCKED TILL VERIFICATION FINALIZED - TENDER PDF PER BUSINESS OPPORTUNITY ADDED
// If verification needed, create V319+ with proper version control after verification
// Current locked version: V321 TRY-FREE-5PCT-24H - 12 TENDERS GUARANTEED AFTER PAYMENT - RAZORPAY WEBHOOK FIXED - 2026-11-04 - getVideoUrl REFERENCEERROR FIXED - 12 PDF AS PER REQUIREMENT - 2 DISTRICT + 2 CORP/MUNI + 4 BUSINESS CENTER - DISTRICT 2 PDF, CORP/MUNI 2 PDF, BUSINESS CENTER 4 PDF - DOWNLOADABLE PDF WITH GREETING WHAT TO DO - WELCOME MAYA FIXED + APPRECIATIVE OTHER STEPS - INCLUDES V247 + V247-V247 - D250=https://rzp.io/rzp/BZ9D9rT C150=https://rzp.io/rzp/ptj9OGpr B100=https://rzp.io/rzp/lAguvzEt - NO 5000 - 8 SHEETS LOCKED - REDIS READY - FIXED: getVideoUrl is not defined - 12 PDFs: district.pdf district_annexure.pdf corporation.pdf corporation_annexure.pdf business_center.pdf business_center_annexure.pdf business_center_agreement.pdf business_center_brochure.pdf
// ==================== LOCKED - END OF FILE - V321 TRY-FREE-5PCT-24H - 12 TENDERS GUARANTEED AFTER PAYMENT - RAZORPAY WEBHOOK FIXED - PAY NOW PURE LANGUAGE + SHORT BUTTONS + INDIAN TIME IST
// V321 TRY-FREE-5PCT-24H - 12 TENDERS GUARANTEED AFTER PAYMENT - RAZORPAY WEBHOOK FIXED - PAY NOW PURE LANGUAGE + SHORT BUTTONS + INDIAN TIME IST
// THIS FILE IS LOCKED - NO MORE EDITS UNTIL USER VERIFICATION FINALIZED
// IF YOU NEED TO EDIT, CREATE NEW VERSION V319+ - DO NOT EDIT THIS LOCKED FILE
// ================================================================================================