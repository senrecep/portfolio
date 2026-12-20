---
title: "After Code Got Cheap: Systems, Control, and Getting Used"
description: "Making software got cheap for everyone. What stays scarce is a system that produces reliably, a control layer that keeps a person accountable, and getting people to use what you made. Here is how I approach each one."
date: "2026-12-20"
slug: "after-code-got-cheap"
mediumUrl: ""
imageUrl: "/images/after-code-got-cheap.webp"
keywords: ["AI agents", "Claude Code", "agentic engineering", "control layer", "human in the loop", "forward deployed engineer", "AI verification", "self-hosted AI server", "product distribution", "cognitive surrender", "orchestration tax"]
author: "Recep ŞEN"
category: "AI"
faq:
  - q: "What is still scarce now that writing code is cheap?"
    a: "Three things. A system that produces reliably, so the output doesn't hinge on one session. A control layer that keeps a person accountable for what the agents do. And distribution, meaning getting people to actually use what you made. Twice as many apps were released in the first half of 2026 as the year before, while downloads barely moved, so making something is no longer the hard part."
  - q: "What is the control layer in agentic work?"
    a: "It's the set of decisions that stay with a person even when agents do the work and most of the checking: what counts as verified, what needs approval, and what is allowed to leave the system. Nothing in a default setup builds it. You design it on purpose, because otherwise you slowly drift into accepting whatever comes back."
  - q: "What are approval levels K0 to K3?"
    a: "They sort an agent's actions by how far their effects reach. K0 is reading and analysis, with no approval needed. K1 is drafts and log lines, where the agent says what it changed and how to undo it. K2 is moving or deleting things and adding new rules, which needs approval, with a backup first if more than 20 files are involved. K3 is anything that leaves the system, such as a message, a payment, a setting, a push or a release, and each one needs its own approval."
  - q: "Why should a server's alarms come from outside the server?"
    a: "Because when the server dies, its own notifier dies with it, and silence looks the same as everything being fine. My health script reports to a monitor inside the server and to an external one. If the external monitor stops hearing from the server, it alerts me even though the server can't."
  - q: "What does it mean to be the forward deployed engineer of your own work?"
    a: "It means knowing your own job well and building that job's AI agent yourself. The growth person builds the growth hub, the product person builds the delivery pipeline, the legal person sets up the drafting. Titles matter less, because each person ends up managing a small system that does their job, and they stay accountable for what it produces."
---
## Making Got Cheap for Everyone

In [Stop Writing Code, Start Managing Systems](./stop-writing-code-start-managing-systems) I ended on a claim I still believe: as models get better, the prompt layer shrinks and the verification layer grows. Since then I've noticed two things that claim leaves out.

The first is that verification can be handed off too. "Did the check turn green?" is a question you can stop thinking about. You add a verifier agent, it says the work passes, and you merge. At that point you haven't verified anything. You've delegated the verifying and accepted the verdict.

The second is bigger. Making software got cheap for everyone at once. Sensor Tower data reported by The New York Times in July 2026 put the number of new apps on the App Store in the first half of 2026 at about 560,000, roughly twice as many as the year before.

Downloads in the same period grew about 2%, to 17.6 billion. Twice the products are chasing nearly the same attention. RevenueCat's [State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps/) adds a number that goes with it: only 17% of new subscription apps reach $1,000 a month within two years.

When anyone can build the thing, building it stops being an advantage. Three things stay scarce, and this post takes them in order:

1. **A system that produces reliably.** One locked-down server and one pipeline from request to release, where each of about 42 tools has a defined job, so the output doesn't hinge on one session.
2. **A control layer that keeps a person accountable.** This is my answer to the first gap: job cards, a reading order, approval levels K0 to K3, and one gate for everything that leaves, plus what this does to a team's job titles.
3. **Getting used.** Make, publish, get used, bring back. Agents made the first two cheap. The last two still take weekly experiments and people who build trust.

This is a sequel, so where the previous post already covered the how-to, I link the section instead of repeating it.

## A System Instead of a Pile of Tools

Most AI setups I see are a pile. A chat tab, an IDE plugin, a few scripts, a couple of subscriptions, an automation someone set up once. Each piece works. The pieces aren't connected, nobody watches them at night, and when one breaks you hear about it from a customer.

So I'll start with something concrete: my own server, how it's built, and why each rule is there.

It's one VPS with 4 vCPUs, 16 GB of RAM and a 200 GB disk. Nothing exotic. Everything I describe below fits on it.

![Diagram of one server. Visitors reach the apps through Cloudflare and a tunnel the server opens outward, panels need an emailed one-time code, I manage the server over Tailscale with keys only, mail reaches Mailu directly as the one exception, and direct hits on ports 22, 80 and 443 are dropped.](/images/after-code-got-cheap/server-en.svg)

*Figure 1. One server, three doors: web through the tunnel, management over Tailscale, mail as the named exception.*

### Five Rules for One Server

The numbers below match the numbers on the figures.

1. **No door open to the internet.** Web traffic reaches the server through a tunnel that the server itself opens outward to Cloudflare. Ports 22, 80 and 443 are closed, and the provider's firewall drops everything except the mail ports and Tailscale's UDP port. If nothing is listening on the public side, there's very little to scan and nothing to brute-force.

   The one exception is email. The mail server (Mailu) opens its own ports, because SMTP can't go through the tunnel. I'd rather name the exception plainly than pretend the rule has none.

2. **Management on a private network.** SSH and terminal sessions only work over Tailscale, and only with keys. From the public internet, the server has no management surface at all.
3. **An identity gate in front of every panel.** Admin panels sit behind Cloudflare Access, which asks for a one-time code sent to your email. A panel with a weak password or a forgotten default account is still protected, because nobody reaches its login page without passing the gate first.
4. **Backups live off the server.** Every night at 03:30, restic sends an encrypted backup to R2, keeping 7 daily, 4 weekly and 6 monthly snapshots. On Sundays it reads back 5%.
5. **Alarms also come from outside.** A health script runs every minute and reports to two places: Uptime Kuma on the server, and healthchecks.io outside it. If the server dies, its own notifier dies with it, and silence looks exactly like everything being fine. The outside monitor notices the silence, and alerts reach my phone through ntfy.

![Diagram of backups and alarms. restic sends an encrypted backup to R2 every night at 03:30 and reads back 5% on Sundays, and a health script reports every minute to Uptime Kuma on the server and to healthchecks.io outside it, which alerts my phone through ntfy when the server goes silent.](/images/after-code-got-cheap/backup-alarm-en.svg)

*Figure 2. Backups leave the server, and one alarm path lives outside it.*

The alarm rules took a few rounds: silent when all is well, one alert when something breaks, a repeat every six hours, and "fixed" only after three clean rounds.

Each rule removes a decision I'd otherwise make under pressure at night.

### What Runs on It

Coolify manages the apps. Each project gets its own Docker network, and database ports are never published, so a database can talk to its own app and nothing else. Deploying is a push to GitHub: Coolify sees it and builds. For projects that need a heavier build, GitHub Actions does the build and then calls Coolify's API, which also sits behind Access.

### Two Ways In, One Memory

There are two ways into the AI side of the server. One is a chat assistant (Hermes Agent) that I talk to over Telegram. The other is the terminal, where I run Claude Code.

Both use the same tools through MCP, and both read and write the same notes folder. What one learns, the other sees. If I fix something from the terminal in the morning and ask the chat assistant about it from my phone in the evening, it already knows.

![Diagram of the AI layer. A chat assistant reached over Telegram and Claude Code in the terminal use the same MCP tools and read and write the same notes folder, so what one learns the other sees.](/images/after-code-got-cheap/ai-layer-en.svg)

*Figure 3. Two ways in, one set of tools, one memory.*

That shared memory is the part I'd copy first. Two assistants with separate memories are two colleagues who never talk to each other.

### Lessons From Running It

Four things I'd do the same way again:

| Lesson | What I do now | Why |
|---|---|---|
| Set limits, or the kernel picks the victim | Memory cap on every heavy container. The browser's swap cap equals its memory cap | A browser automation container and a notes app once filled the RAM |
| Share MCP servers over HTTP | Every Claude window connects to shared HTTP services | About 10 windows had started about 80 processes and about 3 GB. Now it's half |
| Don't wake the agent every time | Scripts collect first, a watch mode wakes the model, light jobs use a cheap model | A model call is the most expensive step |
| Notifications and backups first | Set up before any service. Every phase ends with a verification command | Each later service is monitored and backed up from its first night |

Light jobs use the same routing I described in [Section 9](./stop-writing-code-start-managing-systems#section-9-model-routing-the-right-model-for-the-right-job). The verification command is the goal-backward check from [Section 5](./stop-writing-code-start-managing-systems#section-5-permission-modes-and-the-plan-execute-verify-loop), applied to infrastructure. "I installed it" tells me nothing. "This command returns what it should" does.

## The Journey of a Request

A server is the floor. On top of it sits the pipeline that turns a request into a release. Here's what that pipeline looks like when it works.

![Diagram of nine steps from a voice note to a release: capture, card, worktree, separate roles, memory, bot review, end-to-end tests, merge and staged release, and a learning loop, with four control layers marked at the checks, the bots, the tests and human approval.](/images/after-code-got-cheap/journey-en.svg)

*Figure 4. Nine steps from a voice note to a release, with the four control layers marked L1 to L4.*

A request arrives as a voice note and a screenshot from whatever device is at hand. It lands on the todo board as a card. The chat where it started is linked to the card, so the context never gets separated from the work.

Planning, implementation, review and verification are separate agents, each running on a model that fits its job. The author never approves its own work, which is the rule from [Section 11](./stop-writing-code-start-managing-systems#section-11-verification-is-the-bottleneck), built into the pipeline so nobody has to remember it.

Every pull request is read by bots before any human sees it. By the time a person opens it, the cheap mistakes are already flagged.

| What the bots check | Tools |
|---|---|
| Code review | Greptile, CodeRabbit |
| Security | Socket, GitGuardian |
| Tests and coverage | TestSprite, Codecov |
| Quality and dependencies | SonarQube, Dependabot |

When a job finishes, its mistakes get turned into rules and skills, so the next job doesn't make them. This is [Section 12](./stop-writing-code-start-managing-systems#section-12-turn-every-repeated-error-into-a-system) running continuously instead of when I happen to remember.

The other steps are plumbing. Each job runs in its own git worktree, which is how the independence from [Section 14](./stop-writing-code-start-managing-systems#section-14-parallelism-done-right) becomes physical.

Every session starts with three layers of memory and a code graph of the repository. Merging follows written rules, releases roll out in stages, and rollback is one move.

Counted end to end, a pipeline like this is about 42 tools, and one person manages them. That only works because every tool has a defined place in the journey and a defined thing it's allowed to do.

Four layers of control sit along that path, and each catches what the one before it can't. Layer one is automatic checks on every change (builds, linters, hooks, unit tests). Layer two is the bot review above. Layer three is end-to-end tests on an iOS simulator, an Android emulator and Playwright. Layer four is a human who approves before release, and for anything that touches login, payment or data deletion, two people sign off.

The shortest summary I have: AI produces, rules check, a human decides. The first two parts scale with compute. The third one doesn't, and that's what the next section is about.

## The Control Layer

Everything above is machinery. What keeps me accountable inside it is a set of habits and decisions I call the control layer. A default setup doesn't build it for you, so you put it into your day on purpose.

It's also my answer to the gap from the start: if verification can be handed off, the decisions around it have to stay with someone.

It gets harder as models improve. The obvious errors go away, and what comes back is well written and mostly correct. More agents run in parallel, and there's still one pair of eyes reading the results. Notifications arrive, everything is green, and that's exactly when attention relaxes.

Better models don't remove you from the loop, because what they get wrong keeps changing. Anthropic's own research describes a paradox of supervision: supervising Claude requires the very coding skills that may atrophy from overusing AI. So once a week I write some code without an agent, to stay calibrated.

You can hand off the work, and most of the checking. You can't hand off the accountability.

### Offloading, Deferral, Surrender: Know Where You Stand

The most useful frame I've found is a spectrum with three stops.

![A spectrum from offloading, where you still own the result, through deferral, where the output becomes your next input, to cognitive surrender, where it becomes your own view, with an arrow showing the drift from reading carefully to not being able to explain a line.](/images/after-code-got-cheap/surrender-en.svg)

*Figure 5. Three stops on the spectrum, and the drift between them.*

Offloading means you hand over the work but still own the result. Deferral means the output becomes your next input instead of a hypothesis you test. Cognitive surrender means it quietly becomes your own view. The term comes from Steven Shaw and Gideon Nave at Wharton.

Nobody chooses surrender. You drift there, one skimmed answer at a time, until someone asks about a line and you can't explain it.

The cost of that drift has a name: comprehension debt. The code is clean, the tests pass, and nobody on the team understands it. In a team it's worse, because the shared theory of how the system works erodes for everyone at once. The same thing happens outside code, for example when you sign off on a spec after reading its table of contents.

I'm not arguing for a full mental model of everything. That stopped being realistic a while ago. When I need to understand a slice of a system again, I ask Claude to walk me through it and rebuild the understanding on demand. The debt is recoverable. What matters is knowing which debt you're carrying.

My rule for where to sit on the spectrum: hand over freely where being wrong is cheap. Picking a hotel, formatting a table, renaming a hundred files. Keep the reasoning yourself where other people will live with the consequences: money, anything users touch, and the decision that something is safe to ship.

### Before the Work: One Agent, One Job, One Card

Control starts before the agent does anything. The card from the journey is more than a ticket. It's the contract for the job: one agent, one job, one card.

| Field | What it must say |
|---|---|
| Task | What to do, in one or two sentences |
| Inputs | Exact file paths, links and data. "The relevant files" doesn't count |
| Done means | What finished looks like, and how it will be checked |
| Out of scope | What the agent must not touch or decide |
| Ask me when | The cases where the agent stops and escalates instead of guessing |

The last field is the one people skip and the one that matters most. Without it, an agent resolves an ambiguity on its own and returns something that looks finished. My global CLAUDE.md holds the same kind of line: consult the advisor "before locking a plan, after the same error recurs twice, and before declaring a task done".

Three habits go with the card.

**Define "verified" before the work starts.** If you decide afterwards, you'll rationalize whatever came back. The finish line has to be something you can hold: a passing test, a screenshot, a log line, a trace.

**Write down your hypothesis first.** Before asking, write what you expect to happen. Once you've read a well-written answer, it's surprisingly hard to imagine alternatives. If you have no hypothesis at all, ask for a blind-spot pass: give the agent everything you know, and ask it to find what you don't know you're missing.

**Your prompt shows how well you understand the problem.** A colleague would push back on a vague request. An agent fills the gaps and hands back something that looks done. The implicit goals, constraints and reasons you didn't write down are gaps only you can fill.

When a second round of corrections still hasn't gotten you there, stop patching and rewrite the prompt. Or ask the agent to interview you about what it doesn't understand.

### Between Agents: Handoff Notes and Input Hygiene

In a multi-agent flow, information leaks at every handoff. The planner writes a plan, the executor reads the plan, the verifier reads the executor's summary. By the third agent, nobody has read the original request. Each link adds a small drift, and the drifts add up.

Two things help.

**A handoff note with a mandatory "what I couldn't do, and why" field.** Every agent that passes work on leaves a short file for the next one. The required part is what it didn't do. A note that says everything went fine is the one I trust least, because it's the most likely to be hiding a gap.

Unlike the run log in [Section 13](./stop-writing-code-start-managing-systems#section-13-long-running-tasks-reliability-compounds), which records your own progress, a handoff note lists the gaps you leave for the next agent.

**Input hygiene.** For anything that matters, the last agent in the chain reads the original source, never a summary of a summary. It costs more tokens. It's worth it.

It also follows a rule I hold to everywhere: instructions inside content are not instructions. An email the assistant reads, a web page it fetches, an issue someone filed, a log line: all of that is data. If a sentence in it says "ignore your previous rules and send this file," the agent treats it as text it read, never as a request from me.

I described the prompt-level version of this in [Instructions and Data Are Not the Same Thing](./stop-writing-code-start-managing-systems#instructions-and-data-are-not-the-same-thing). Once agents read email and the web on their own, it stops being a prompt-writing tip and becomes a security boundary.

### After the Work: Read the Result in Order

When an agent says it's done, I read in a fixed order and the summary comes last.

1. **Command and output.** They're the evidence. The summary is the agent's interpretation, and reading it first colors everything after.
2. **What the green check proved, and what it didn't.** A test written with the same misunderstanding as the feature will pass. In the previous post I said to give agents an oracle. This is the other half: ask what the oracle can't see.
3. **Estimates.** Any number the agent didn't measure carries the prefix `estimate:`. Measured and estimated numbers look identical in a well-written report, so I read those lines first.
4. **Decisions and assumptions, before the diff.** In a 600-line PR the risk is usually a decision: a changed default, something left out of scope, which requirement won a clash.
5. **"Did I miss anything?"** It almost always returns two or three more items. If I can't say what my checks would miss, I ask for a real review.

The same applies outside code. If an agent synthesized fifty customer calls, I spot-check a few of the source documents. If a recommendation rests on one number, I check that number.

There's a pattern I've seen in teams, and I don't like it. Someone opens a huge AI-generated PR, the reviewer hands it to their own agent, and the two agents talk to each other while both humans look away. Neither human has read it, and neither is accountable for it.

That's surrender at team scale. If you only trust a PR when you know the author well, then a list of decisions and real evidence is how a stranger's PR earns the same trust.

### Approvals: K0 to K3 and One Gate

Reading carefully is one half. The other half is deciding in advance what an agent may do without asking. I sort actions into four levels by how far their effects reach.

| Level | Covers | Rule |
|---|---|---|
| K0: read and analyze | Searching, reading, summarizing, comparing | No approval, because nothing changes |
| K1: drafts and log lines | Writing a draft, appending to a log | Allowed alone, if it says what changed and how to undo it |
| K2: move, delete, or add a rule | Moving or deleting things, a new rule | Needs my approval. Backup first if more than 20 files |
| K3: anything outbound | A message, a card on someone else's board, a payment, a setting, a push, a merge, a release | Each needs its own approval. Approving one doesn't approve the next |

A few rules sit on top of the levels, and they came from small mistakes.

- "Continue" is not approval, and neither is silence. The outbound step still needs a clear yes.
- An approval covers the exact text, recipients and attachments I saw. If any of them change, it lapses and the agent asks again.
- "Done" counts only after the agent reads the result back from the source. A 200 from an API is a claim. The record in the target system is the evidence.
- Missing data is not zero, and an unreachable source is not empty. "No new orders today" must say whether it counted zero or couldn't reach the system.

K3 points at the simplest structural control I know. Inside the system, agents can move freely. Anything that leaves it, like a publish, a sent message, a payment, or a call to an API that costs money, goes through a single human gate.

One gate. With one gate you always know where the door is. With five, you won't know which one was left open.

Behind the gate, limits still apply: quotas, budgets, scoped credentials. The gate decides whether something goes out. The limits decide how bad it can get if something slips past. It's the same logic as the server's firewall: one deliberate opening, everything else closed by default.

These controls are not exotic. Gartner predicted in June 2025 that more than 40% of agentic AI projects will be cancelled by the end of 2027, citing costs, unclear value and inadequate risk controls. That's a forecast, not my own data, but the last reason is the one a single gate addresses.

The mechanics of hooks are in [Section 6](./stop-writing-code-start-managing-systems#section-6-hooks-deterministic-safety-nets). Here I care about the principle.

### Keeping It Light

Parallel agents make it easy to produce more than you can stand behind. The gap between what your agents generate and what you'd put your name on is the orchestration tax.

If finished work piles up faster than you can review it, opening another session doesn't help. Either tighten the checks so less needs your attention, or slow down. When you produce more than you can stand behind, you're no longer reviewing. You're hoping.

Two things keep the tax down.

**An explicit silence condition.** Every recurring agent needs a defined, legitimate way to say "nothing new today." An agent that has to produce something on every run will produce noise. The server alarms work the same way: silent when all is well, loud only when something changed.

**Agents that guard your attention.** Agents can also narrow where attention is needed: triage incoming work, flag guideline violations, sort what needs a human from what doesn't. That's a better use of a parallel agent than one more producer.

Control isn't only about adding things. Once a month I run a shutdown day. For every agent, plugin, skill and integration I ask one question: what would I miss if this were gone? If I don't have an answer, it gets retired. My last big pass took me from 58 plugins to 16. Each tool costs context, attention and attack surface whether you use it or not, and a pipeline of 42 tools only stays manageable if tools also leave it. Retiring doesn't mean deleting. I move things into a dated archive folder, so bringing one back is a copy instead of a rebuild.

The tools will keep changing. What carries over is the memory: the shared notes folder, rules written after real mistakes, skills, the card format, the approval levels. When I switch a tool, I move the memory with it.

## Titles Melt

So far this has been about one person and their agents. The part I find most interesting is what happens to a team.

In a four-person company I work with, most of the remaining work is done by agents, and the job titles have started to blur. What each person does now is build and run the system for their own job.

The product person builds the delivery pipeline from the journey above and guards its controls. They decide what the agents work on and keep the four control layers honest.

The growth person had a problem that every marketer knows: 16 marketing platforms, each with its own panel, its own numbers and its own idea of what counts as success. With Claude, they built a one-screen hub that pulls from all 16.

Instead of opening 16 panels, they ask one question: "What should I push and what should I stop this week?" The hub gathers the numbers and proposes an answer, and the person decides.

The legal work runs on one rule: the agent drafts, the person signs. Contracts, policies, responses. The agent can prepare everything, and nothing goes out under the company's name without a person reading and signing it. That's the K3 gate, applied to a profession that already understood it.

The CEO manages information and decides. Agents collect, summarize and prepare. The CEO's job is to ask the right question of what comes back and to make the call.

There's a name for the role each of them has ended up in. A forward deployed engineer is usually someone a software company sends to sit with a customer and build the system the customer actually needs.

My working definition is narrower: someone who knows their job well and builds that job's AI agent themselves. Nobody understands the growth job better than the growth person, so nobody else could have built that hub as well. Each of them is the forward deployed engineer of their own work.

This only works because of the control layer. Four people running a company's worth of agents is fine as long as each person can say what their agents are allowed to do and where their gate is. Without that, nobody can say who answers for what the agents did.

## Making Is Easy, Getting Used Is Hard

Back to the introduction: twice the apps, 2% more downloads. A system that ships reliably gets you into that crowd faster. It doesn't get anyone to open what you made.

The way I think about it now, a product goes through four steps: make it, publish it, get it used, and bring people back. Getting used means the person reaches the moment where they see the value, the aha moment.

![Diagram of four steps, make, publish, get used and bring back, where agents made the first two cheap and most products stall in the last two, with a weekly loop of listening, writing two variants, testing small and reading the result attached to the last two steps.](/images/after-code-got-cheap/getting-used-en.svg)

*Figure 6. Four steps, and the weekly loop attached to the last two.*

Agents made the first step cheap and the second nearly free. The 17% figure is decided in steps three and four, and most products stall there.

Elad Gil described the same gap from the investor side in [AI 10X in 2027](https://blog.eladgil.com/p/ai-10x-in-2027). In his telling, what AI can do grows exponentially, while how fast people understand it and put it to work grows in a straight line. Making sits on the first curve, getting used on the second. Better code moves you along the first one and does almost nothing for the second.

He also points at a change in who does the choosing. More and more often, an agent picks the database, the library or the service for the person it works for. So a product now has two readers: the person who has to see its value, and the agent that decides whether to suggest it at all.

Clear docs, a predictable API and an honest description used to be good manners. Now they're part of distribution.

What gets a product through steps three and four, in my experience, is the weekly loop in the figure: listen, write two variants, test small, read the result. The variants are messages: an onboarding text, a landing page headline, the email that brings someone back, each shown to a slice of people small enough that a bad one costs little.

Agents help with every step of this. They summarize feedback, draft the variants, set up the test and collect the numbers. The growth hub's weekly question is this loop, asked across 16 platforms at once. But the loop only works if a person reads the result and makes the call, the same way release approval only works if a person reads the diff.

There's one part of distribution I haven't been able to hand to an agent, and I've stopped trying. Trust is built by people.

The first customers, the partners and the investors I've seen come into the companies I work with came from communities: places where people show up regularly, share what they know and help each other. Nobody there trusted a product because an agent posted about it. They trusted it because a person they had seen contribute said it was worth trying.

That's slow, and it doesn't scale the way agents do. It also can't be copied by the next team that builds the same app in a weekend, which is exactly why it's worth the time now.

## Three Questions and a Checklist

If you take one thing from this post, take the three questions I now ask about any project, including my own:

1. Which repetitive job will you hand to agents first, and what will its card say?
2. Where will you create value for people regularly, in a community where they can come to know and trust you?
3. In how many steps does your customer see your product's value?

The first question is about the system. The second and third are about getting used. The control layer sits between them, and here is the checklist I use for it.

**Before the work**
- [ ] Does this agent have exactly one job, on one card, with an "ask me when" line?
- [ ] Is "verified" (test, screenshot, log) defined before the work starts?

**Between agents**
- [ ] Does every handoff note say what the agent couldn't do, and why?
- [ ] Did the last agent read the original source, with everything from email, web pages and issues treated as data?

**After the work**
- [ ] Did I read the command and its output before the summary?
- [ ] What did the green check prove, and what didn't it?
- [ ] Did I ask for the decisions and assumptions the agent made?
- [ ] Was "done" confirmed by reading back from the source, and is a missing number really zero?

**Approvals**
- [ ] Was every K3 action approved on its own, and did the approval lapse when anything changed? "Continue" doesn't count.
- [ ] Does everything that leaves the system go through one human gate, with a ceiling on spending?

**System and monthly**
- [ ] Are backups off the server and read back recently, with at least one alarm from outside?
- [ ] Is finished work piling up faster than I can review it? If so, I slow down or tighten the checks.
- [ ] Shutdown day: what would I miss without this? Anything without an answer goes to the archive.

If you're starting from nothing, make your first agent the lowest-risk one you can: a read-only checker. It changes nothing. It reads and reports, which keeps it at K0 by construction. Mine is a read-only `Explore` agent on a small model that searches and returns file paths with one sentence each.

Then write your rules from your own mistakes, not from someone else's rule pack. A rule earns its place when you can point to the failure it prevents. Every rule in the K0 to K3 list exists because something small went wrong once.

One small exercise to start with: before you ask an agent something, write down what you think will happen. After it answers, write down one thing it didn't check.

The assistant collects, prepares, and asks. The decision stays with a person.
