import { SHOWCASE_WORKS, type ShowcaseWorkItem } from "@/lib/works-showcase";

type WorkTranslation = Pick<ShowcaseWorkItem, "title" | "summary" | "tags"> & {
  linkLabel: string;
};

// Match translations by the original destination so order, assets and links stay shared.
const translations: Record<string, WorkTranslation> = {
  "/works/approved-caption-vs-published": {
    title: "The Published Caption Was Not the Approved One",
    summary: "A practical guide to two cases in Reedo's Benefit Compass post automation on December 23, 2026, where the image captions on published posts did not match the approved caption file: one had a different sentence typed in, the other lost its closing disclosure sentence. It compares approved and published text character by character, notes what the run records do and do not confirm, and proposes a five-box card for what to compare just before and after publishing.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/comma-and-point-in-numbers": {
    title: "How Much Is 1.234?",
    summary: "A practical guide to how the string 1.234 reads as one point two three four or as one thousand two hundred thirty-four depending on the reader's settings, checked against documents from Unicode, the international metrology conference, the IETF, MDN and Microsoft, with tests that read the same strings in Node and two PowerShell versions, a made-up quotation total, and a proposed five-box number notation card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/korean-csv-garbled-text": {
    title: "When Korean Text Breaks in a CSV",
    summary: "A practical guide to why the same CSV file looks fine in one program and shows broken Korean in another, checked against Microsoft, Unicode and Node.js documentation, with tests that read and wrote the same table saved as UTF-8 and CP949 in two PowerShell versions and Node, a test of whether broken text can be restored after re-saving, and a proposed five-box CSV saving rule card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/same-product-posted-twice": {
    title: "The Same Product Went Up Twice",
    summary: "A practical guide to three products posted again on a later date in 220 ledger rows from Reedo's automated shopping-post workflow: which key caught the repeats (post address, title, product description text, product number or short link), how many days the instruction's word 'recent' should have meant, how to treat the first ten days when the key column was empty, and a five-box card for duplicate checks.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/one-date-two-readings": {
    title: "When One Date Reads Two Ways",
    summary: "A practical guide to how a date written only in numbers, like 03/04/2026, can become March 4 or April 3 depending on the reader's settings, checked against W3C, RFC 3339, MDN and Microsoft documentation, with tests that read the same strings under several locale settings and time zones in PowerShell and Node, a two-digit year test and a file-name sorting test, and a proposed five-box date rule card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/two-runs-start-at-once": {
    title: "When Two Runs Start at Once",
    summary: "A practical guide to why a \"skip if today's is already there\" check lets two runs through when they start together, checked against the Kubernetes CronJob, GitHub Actions and Microsoft .NET documentation and Martin Kleppmann's essay on distributed locks, with a test that started two runs at the same moment on one computer 90 times per approach, what goes wrong when a claim marker is left behind, and a five-box card for running a job in only one place.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/scheduled-restore-restored-nothing": {
    title: "The Scheduled Restore Restored Nothing",
    summary: "A practical guide following Reedo's records from December 5, when the AI model on 13 scheduled tasks was changed only until 4 p.m.: why the original values were saved to a file first, the condition under which a restore may run, how the restore scheduled for 4 p.m. put back 0 of 13 before the parent task restored all 13 at 16:02, how to write a one-time schedule, and a five-box restore card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/automation-stale-instructions": {
    title: "Instructions Go Stale When You Only Add",
    summary: "A practical guide to the instructions you give an automation: what happens when you only add new lines at the bottom, checked against OpenAI's GPT-4.1 prompting guide and prompt engineering guide, the IFScale paper and Arize's 2026 re-run of it, and Keep a Changelog, with ten time-word sentences I read in Reedo's daily posting instructions, a small check I ran on an imaginary school's instructions, and a five-box card for changing instructions.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/automation-alert-wording": {
    title: "Alerts That Say What To Do",
    summary: "A practical guide to writing the alerts an automation sends so the person who receives one knows what to do the moment they open it, based on the Google SRE book, Google Cloud's alert documentation and Atlassian's alert fatigue guide, with two imaginary alerts I ran through a blank-field check function and a five-box alert wording card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/one-silent-tab-held-up-posts": {
    title: "One Silent Tab Held Up the Posts",
    summary: "A practical guide following how one unresponsive browser tab stalled a posting automation in Reedo's Benefit Compass records, why closing 19 piled-up tabs did not help, why a tab count and a target count are different numbers, what the 15 held-up posts were, a rule that each run closes only its own tabs, and a five-box browser card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/what-ai-reads-in-a-file": {
    title: "How Much of a File Does AI Read?",
    summary: "A practical guide to how much of a PDF, Word or Excel file actually reaches an AI model, based on three pages of official OpenAI and Anthropic documentation, with two PDFs I made and a hand-calculated 1,200-row sheet to show what a scanned PDF and the first-1,000-rows rule mean in practice, and a five-box file check card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/right-format-wrong-answer": {
    title: "Right Format, Wrong Answer",
    summary: "A practical guide to what structured outputs, the feature that makes an AI answer fit fixed JSON fields, does and does not guarantee, based on the official OpenAI and Anthropic documentation, with nine hand-made mock answers to a quote-request email showing which mistakes a format check and a business-rule check each catch, and a five-box field check card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/stop-when-login-expires": {
    title: "Stop When the Login Expires",
    summary: "A practical guide following how Reedo's affiliate-post automation stopped instead of guessing a password or trying a QR code when a service login expired, through the real records, showing that the way a login came back differed by service, why last week's status report cannot stand in for today's, and a five-box login card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/automation-off-switch": {
    title: "What an Off Switch Stops",
    summary: "A practical guide to what the switch that turns an automation off really stops, based on three official pages from Kubernetes and GitHub Actions and a mock test, covering runs already in progress, cleanup steps that keep running after a cancel, and what happens to schedules missed while it was off, with a five-box stop card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/automation-dry-run-limits": {
    title: "What a Dry Run Can't Tell You",
    summary: "A practical guide to what the dry run you run before switching on an automation reports and what it leaves out, based on the Ansible, Kubernetes and AWS CLI documentation and a mock automation test, covering steps missing from the report and steps that really run during a dry run, with a five-box dry-run card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/stop-when-topic-queue-empty": {
    title: "Stop When the Topic Queue Runs Dry",
    summary: "A practical guide following how Reedo's Threads posting automation stopped instead of filling the slot when its topic queue ran out, through the real records, showing that a warning sent at three topics left was only a day and a half of supply, with a five-box card for designing what happens after the stop.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/automation-api-key-swap": {
    title: "How Do You Swap an API Key?",
    summary: "A practical guide to swapping the API key an automation uses by connecting the new key first, confirming a call succeeds and only then revoking the old one, based on three sets of official documentation and a mock-server test, with responses for an empty or leaked key and a five-box key card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/automation-missed-run-check": {
    title: "Who Notices the Day It Didn't Run?",
    summary: "A practical guide on why a failure alert cannot fire for a day an automation never started, based on three sets of official documentation and the records of two missed mornings in Reedo's posting automation, with a five-box card for watching whether a success signal arrived on time.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/read-back-after-success": {
    title: "Read It Back After Success",
    summary: "A record of treating an automation's success or silent output as a claim rather than a result, and reading what should have changed from files and public pages. It covers seven cases from two days where a response and the real result disagreed, two of which were checked directly.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/ai-meeting-notes-recording-check": {
    title: "Before the AI Note-Taker Joins",
    summary: "A practical automation guide for the minutes before an AI meeting-notes tool is switched on. It checks whether attendees were told, who receives the output and when files are deleted, based on Korean statutes, Supreme Court rulings and the Teams and Google Meet help pages, and proposes a five-box check.",
    tags: ["Work", "Workplace automation", "AI tools"],
    linkLabel: "Read the English guide",
  },
  "/works/ai-training-workplace-checklist": {
    title: "What the Workplace Does After AI Training",
    summary: "A practical guide for people running AI training. When trained staff do not use AI at work, check whether the workplace has given them permission, tools, time and rules before blaming the people, and use a one-page check card two weeks after training.",
    tags: ["Work", "AI training", "Workplace automation"],
    linkLabel: "Read the English guide",
  },
  "/works/scheduled-post-time-check": {
    title: "Don't Guess the Posting Time",
    summary: "A practical guide drawn from a scheduled post that went out 20 minutes and 41 seconds early. It shows how a clock check calculated from the system clock was added, and compares public timestamps with the targets afterward.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/ai-output-reviewer-card": {
    title: "Naming a Reviewer for AI Output",
    summary: "A practical guide to having a person check what an AI produced. It explains why naming a reviewer is not enough and puts the criteria, source files, time and authority to reject on a single card.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/ai-automation-spend-cap": {
    title: "Setting a Monthly Spend Cap for AI Automations",
    summary: "A practical guide to capping what an AI automation can spend each month. It separates the limit that only warns from the limit that blocks requests, and shows what the automation should do when a limit is hit.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/season-score-before-trusting": {
    title: "Before Trusting a Season Score",
    summary: "A DMS.Labs operating note on what a Naver DataLab season score measures and three checks to make before acting on a grade of A: peak timing, the relative baseline, and empty cells when a tool did not run.",
    tags: ["Work", "AX transformation", "Work automation"],
    linkLabel: "Read the English operating note",
  },
  "/works/automation-run-record": {
    title: "One Line for Every Automation Run",
    summary: "A practical guide to writing one line per automation run in a table outside the tool: when it ran, what started it, what it did outside and who checked it, so a wrong result can be traced weeks later.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/automation-owner-card": {
    title: "When the Person Behind the Automation Is Away",
    summary: "A practical guide to writing one card per automation: who owns it, who covers for them, who can stop it and where the access details are kept, so work does not stall when its builder is away.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/ai-citation-question-layers": {
    title: "Did AI Answers Cite Our Site?",
    summary: "A DMS.Labs operating note on sorting questions into three layers and recording Google AI Overviews and ChatGPT citations the same way, separating confirmed cells from unconfirmed ones.",
    tags: ["Work", "AX transformation", "Performance measurement"],
    linkLabel: "Read the English operating note",
  },
  "/works/choosing-first-automation-task": {
    title: "Choosing the First Task to Automate",
    summary: "A practical guide to picking the first task for AI automation. One table compares how often the work repeats, how clear the pass standard is, how long a check takes and what a wrong result would cost.",
    tags: ["Work", "Workplace automation", "AX transformation"],
    linkLabel: "Read the English guide",
  },
  "/works/choosing-data-for-ai": {
    title: "Choosing Data to Share with AI",
    summary: "A practical guide to selecting inputs for AI exercises, with fictional practice copies, residual identification clues and separate checks for training use and retention.",
    tags: ["Work", "AI training", "Workplace automation"],
    linkLabel: "Read the English guide",
  },
  "/works/ai-skill-acceptance-tests": {
    title: "Acceptance Tests for an AI Skill",
    summary: "Separate revision cases from final checks, define mandatory conditions and check that previously working behavior survives changes.",
    tags: ["Work", "AI skills", "AI training"],
    linkLabel: "Read the English guide",
  },
  "/works/reedo-publication-ledger-gap": {
    title: "Why Publication and Records Are Separate",
    summary: "An actual DMS.Labs publication-and-ledger gap: the October 11 repair and inspection code show how to restore the connection without republishing.",
    tags: ["Work", "AI transformation", "Workplace automation"],
    linkLabel: "Read the English operating note",
  },
  "/works/ai-automation-safe-retry": {
    title: "When to Restart an AI Automation",
    summary: "A practical guide to checking external results and approval before a retry, with completion states, request identifiers and restart points.",
    tags: ["Work", "Workplace automation", "AI skills"],
    linkLabel: "Read the English guide",
  },
  "/works/ai-knowledge-base-world-tree": {
    title: "Build a Knowledge Base Your AI Remembers",
    summary: "An AI training guide to building a personal knowledge base with Obsidian and the LLM Wiki method, with a blank starter to download.",
    tags: ["Work", "AI training", "Workplace automation"],
    linkLabel: "Read the English guide",
  },
  "/works/ai-skill-job-sheet": {
    title: "Before you ask AI to do the job, write the one-page job sheet",
    summary: "An AI skill-building guide that borrows the agent skill format: a six-part job sheet, tested against a list of real failures.",
    tags: ["Work", "AI skills", "Workplace automation"],
    linkLabel: "Read the English guide",
  },
  "/works/ai-training-task-boundary-map": {
    title: "AI training should start with 'Should I hand this task over?'",
    summary: "A training design guide built on three studies: a task boundary map for deciding what to hand to AI, plus a check two weeks later.",
    tags: ["Work", "AI training", "Workplace automation"],
    linkLabel: "Read the English guide",
  },
  "/works/muse-dots-automation-migration": {
    title: "Can Muse and dots replace an existing automation setup?",
    summary: "A documentation-based comparison of 38 active routines: research, publishing, Windows workflows and video production, with migration limits kept explicit.",
    tags: ["Work", "AI automation", "AI agents"],
    linkLabel: "Read the English guide",
  },
  "/works/jev-seo-practical-guide": {
    title: "How to use Jev: setup and costs",
    summary: "A 12-page trial covering structured judgments, Windows setup, budget settings, limitations and evidence-based review.",
    tags: ["Work", "AI skills", "Workflow automation"],
    linkLabel: "Read the English guide",
  },
  "/works/claude-code-you-should-know": {
    title: "What to keep in view while Claude Code works",
    summary: "A document-based guide to You should Know: benefits, limits, activation requirements and a bounded trial.",
    tags: ["Work", "AI education", "Claude Code"],
    linkLabel: "Read the English guide",
  },
  "/works/delegating-work-to-ai-agents": {
    title: "How to hand work to an AI agent",
    summary: "A practical Work guide drawn from OpenAI's dots demo: five habits for delegating to AI and where to draw the line on permissions.",
    tags: ["Work", "AI education", "AI agents"],
    linkLabel: "Read the English guide",
  },
  "/works/ai-performance-measurement": {
    title: "Measuring AI adoption",
    summary: "A practical AI transformation guide to revenue, costs and review time, informed by a KISDI study and its limitations.",
    tags: ["Work", "AI transformation", "Performance measurement"],
    linkLabel: "Read the English guide",
  },
  "/works/automation-permission-ladder": {
    title: "Giving AI automation permission in three steps",
    summary: "A practical Work guide to widening an AI automation's permissions in order: read, draft, then act.",
    tags: ["Work", "Practical guide", "Workplace automation"],
    linkLabel: "Read the English guide",
  },
  "/works/bilingual-page-release-check": {
    title: "Publishing a page in two languages",
    summary: "A practical Work guide to checking Korean and English article bodies, reciprocal language links, photographs and mobile layout on the production domain.",
    tags: ["Work", "Practical guide", "Multilingual sites"],
    linkLabel: "Read the English guide",
  },
  "/fttx-training": {
    title: "Optical Network Training",
    summary: "Hands-on training in fiber-to-the-x (FTTx) network architecture, optical power budgets and fault finding with an optical time-domain reflectometer (OTDR). Written in English for engineers making decisions in the field.",
    tags: ["FTTx", "Optical Networks", "Field Training"],
    linkLabel: "Explore training in English",
  },
  "/works/ax": {
    title: "AI Transformation Design",
    summary: "A practical approach to redesigning work around AI: map the workflow, define human and AI responsibilities, plan handoffs, and measure progress over 90 days.",
    tags: ["AI Transformation", "Workflow Design", "Handoffs"],
    linkLabel: "Read the project in Korean",
  },
  "/works/automation": {
    title: "Workplace Automation Lab",
    summary: "Documented experiments and practical workflows for repetitive work, including email, reports, document preparation, field data and trade documents.",
    tags: ["Automation", "Practical Workflows", "Productivity"],
    linkLabel: "Read the projects in Korean",
  },
  "/works/ai-skill": {
    title: "AI Skills & Implementation",
    summary: "Implementation notes on connecting AI to real work, from ComfyUI API integrations and image generation pipelines to tools for organizing knowledge and running AI workflows.",
    tags: ["ComfyUI", "AI", "Pipelines"],
    linkLabel: "Read the projects in Korean",
  },
  "/works/ai-education": {
    title: "Practical AI Education",
    summary: "Hands-on curricula and examples that help learners use AI in their own work. Programs connect problem definition, workflow design and guided practice, including individual technical consulting.",
    tags: ["Education", "AI", "Workshops"],
    linkLabel: "Read the projects in Korean",
  },
  "https://storylens.dmssolution.co.kr/": {
    title: "Dreaming Camera / StoryLens",
    summary: "An AI education project that connects photography, AI, writing and music, helping people explore technology through creative work.",
    tags: ["Photography", "AI", "Creative Learning"],
    linkLabel: "Visit StoryLens · Korean · new tab",
  },
};

export const ENGLISH_SHOWCASE_WORKS = SHOWCASE_WORKS.map((work) => {
  const translation = translations[work.link ?? ""];
  return {
    ...work,
    ...translation,
    link: work.link === "/works/comma-and-point-in-numbers" || work.link === "/works/korean-csv-garbled-text" || work.link === "/works/approved-caption-vs-published" || work.link === "/works/same-product-posted-twice" || work.link === "/works/one-date-two-readings" || work.link === "/works/two-runs-start-at-once" || work.link === "/works/automation-stale-instructions" || work.link === "/works/automation-alert-wording" || work.link === "/works/what-ai-reads-in-a-file" || work.link === "/works/right-format-wrong-answer" || work.link === "/works/scheduled-restore-restored-nothing" || work.link === "/works/one-silent-tab-held-up-posts" || work.link === "/works/stop-when-login-expires" || work.link === "/works/automation-off-switch" || work.link === "/works/automation-dry-run-limits" || work.link === "/works/stop-when-topic-queue-empty" || work.link === "/works/automation-api-key-swap" || work.link === "/works/automation-missed-run-check" || work.link === "/works/read-back-after-success" || work.link === "/works/ai-meeting-notes-recording-check" || work.link === "/works/ai-training-workplace-checklist" || work.link === "/works/scheduled-post-time-check" || work.link === "/works/ai-output-reviewer-card" || work.link === "/works/ai-automation-spend-cap" || work.link === "/works/season-score-before-trusting" || work.link === "/works/automation-run-record" || work.link === "/works/automation-owner-card" || work.link === "/works/ai-citation-question-layers" || work.link === "/works/choosing-first-automation-task" || work.link === "/works/choosing-data-for-ai" || work.link === "/works/ai-skill-acceptance-tests" || work.link === "/works/reedo-publication-ledger-gap" || work.link === "/works/ai-automation-safe-retry" || work.link === "/works/ai-knowledge-base-world-tree" || work.link === "/works/ai-skill-job-sheet" || work.link === "/works/ai-training-task-boundary-map" || work.link === "/works/jev-seo-practical-guide" || work.link === "/works/claude-code-you-should-know" || work.link === "/works/delegating-work-to-ai-agents" || work.link === "/works/ai-performance-measurement" || work.link === "/works/bilingual-page-release-check" || work.link === "/works/automation-permission-ladder" ? `/en${work.link}` : work.link,
    // New untranslated work remains visible with an honest language label.
    linkLabel: translation?.linkLabel ?? "View the original in Korean",
    contentLanguage: translation ? "en" : "ko",
  };
});
