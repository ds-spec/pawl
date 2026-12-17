<div align="center">

<a href="https://trypawl.com"><img src=".github/assets/banner.svg" alt="Pawl: answer every customer in seconds, never with a guess" width="100%"></a>

<br>

<a href="https://trypawl.com/#waitlist"><img src="https://img.shields.io/badge/waitlist-open-6e5bff?style=flat-square&labelColor=0a0a0b" alt="Waitlist open"></a>
<a href="https://trypawl.com/#waitlist"><img src="https://img.shields.io/badge/closes_at-100_teams-a99dff?style=flat-square&labelColor=0a0a0b" alt="Closes at 100 teams"></a>
<img src="https://img.shields.io/badge/license-MIT-d4d4d8?style=flat-square&labelColor=0a0a0b" alt="MIT license">
<img src="https://img.shields.io/badge/status-pre--launch-ff9f43?style=flat-square&labelColor=0a0a0b" alt="Pre-launch">

<br><br>

**Pawl answers your customers from your docs, links every sentence to the page it came from,<br>and hands anything it isn’t sure of to your team.**

Fewer tickets for you. No made-up answers for them.

<br>

<a href="https://trypawl.com/#waitlist"><img src=".github/assets/cta-waitlist.svg" alt="Apply to join the waitlist" height="56"></a>&nbsp;
<a href="../../subscription"><img src=".github/assets/cta-watch.svg" alt="Watch for the launch" height="56"></a>&nbsp;
<a href="https://trypawl.com"><img src=".github/assets/cta-site.svg" alt="See it on trypawl.com" height="56"></a>

</div>

<br>

> [!NOTE]
> **Pawl is in its waitlist.** The code lands in this repo at launch, MIT licensed. The first 100 teams get Pawl Cloud first at $49 a month, locked, and we set each one up with them. Applying is free: you pay only when Cloud opens for you. The waitlist closes once 100 teams are in. Watch this repo (Watch → Custom → Releases) to hear the day it ships.

<br>

## Every sentence shows its work

<img src=".github/assets/answer.svg" alt="pawl ask: Pawl reads the docs, answers in three sentences, and cites the page behind each one" width="100%">

Pawl reads your docs, writes the answer, and checks every sentence against a page before it sends it. A sentence with no page behind it never goes out. When nothing answers the question, Pawl says so and hands off instead of guessing.

<br>

## One made-up answer costs you a customer

<img src=".github/assets/compare.svg" alt="The same question to a typical support bot and to Pawl: the bot makes up two answers and gives an outdated one; Pawl cites two pages and hands the refund to a person" width="100%">

Most support bots answer from whatever the model remembers. They sound sure, they’re often wrong, and you find out when the customer cancels. Pawl only says what your docs say, and it knows what it doesn’t know.

<br>

## Your docs in. Cited answers out.

<img src=".github/assets/flow.svg" alt="Sources on the left (a docs site, a help center, Notion, a GitHub repo) flow into Pawl, which reads, cites and routes, and answers out through the website widget and MCP, with Slack and email next" width="100%">

<br>

## What ships at launch

<table>
<tr>
<td width="50%" valign="top">

**Answers**
- Every sentence linked to the page and line it came from
- Says “I don’t know” instead of guessing
- Hand-off rules: refunds, legal, a plan change → a person
- A gaps report: the questions your docs can’t answer yet

</td>
<td width="50%" valign="top">

**Where it answers**
- A website widget, one script tag or a React component
- An MCP server, so your customers’ own AI can ask your docs
- A CLI and an HTTP API
- Slack and email next

</td>
</tr>
<tr>
<td width="50%" valign="top">

**What it reads**
- Your docs site, a help center, Notion
- Markdown in a GitHub repo
- It reads them again on a schedule, so answers change when your docs do

</td>
<td width="50%" valign="top">

**Yours**
- Self-host with Docker, with your own model key
- Claude, GPT or an open model
- Your data never leaves your server
- MIT licensed, the whole product

</td>
</tr>
</table>

<br>

## Set up by your coding agent

At launch, setup is one prompt. Paste this into Claude Code, Cursor or any coding agent:

```text
Set up Pawl on our docs and add the widget to the app.
```

It reads the Pawl skill, installs the CLI, reads your docs, adds the widget and tests an answer. You sign in once, in your browser, and review one two-line diff.

Or by hand, at launch:

```bash
npx pawl init                    # the skill and the CLI
pawl login                       # signs in, in your browser
pawl sources add docs.yourapp.com
pawl ask "how do I verify a domain?"
```

<br>

## Open source or Cloud

| | **Open source** | **Cloud** | **Team** |
|---|---|---|---|
| Price | Free, forever | $79 / month | $249 / month |
| Answers | Unlimited | 2,000 a month, then $20 per 1,000 | 10,000 a month, then $15 per 1,000 |
| Runs on | Your server, your model key | Hosted by us, model costs included | Hosted by us |
| | Every feature, MIT | Hand off to your help desk | Five seats, embed Pawl in your product |

The first 100 teams on the waitlist get Cloud first, at **$49 a month, locked for as long as they stay**. [Apply on trypawl.com →](https://trypawl.com/#waitlist)

<br>

## FAQ

<details>
<summary><b>Does Pawl ever make things up?</b></summary>
<br>
Pawl answers only from the sources you connect, and every sentence it sends has to point at one. When nothing answers the question, it says so and hands off instead of guessing.
</details>

<details>
<summary><b>Is it really open source?</b></summary>
<br>
Yes, under MIT, from launch day. The whole product goes in this repo: the agent, the widget, the MCP server and the CLI. Pawl Cloud runs the same code, hosted for you.
</details>

<details>
<summary><b>When does it hand off to a person?</b></summary>
<br>
When it isn’t sure, when the customer asks for one, and whenever a rule you set matches: refunds, legal, a plan change. The person gets the thread and a drafted reply.
</details>

<details>
<summary><b>Why a waitlist?</b></summary>
<br>
We’re letting 100 teams onto Pawl Cloud first, so we can set each one up with them and fix what we find. They pay $49 a month instead of $79, locked for as long as they stay. The open-source code ships at launch too, and it isn’t gated: anyone can self-host it. The waitlist closes once 100 teams are in.
</details>

<br>

<div align="center">

<a href="https://trypawl.com/#waitlist"><img src=".github/assets/cta-waitlist.svg" alt="Apply to join the waitlist" height="56"></a>

<sub>The examples above use Relay, a made-up email API. Relay, its people and its numbers are placeholders; the product is what Pawl is being built to do.</sub>

</div>
