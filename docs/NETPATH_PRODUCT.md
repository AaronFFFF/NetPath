# NetPath Product & Engineering Source of Truth

Last updated: 2026-07-28

This document is the primary reference for all future NetPath webpage and product work. Before changing the site, read this document first and preserve its decisions unless the owner explicitly changes them.

## 1. Product Vision

NetPath is an English networking education platform inspired by the clarity and practice loop of LeetCode, without copying its branding or trade dress.

Traditional Chinese is out of scope. Do not display, translate, review, or maintain Chinese content unless the owner explicitly reactivates it.

The long-term platform covers:

- CCNA as the first complete learning track.
- CCNP Enterprise as the next professional track.
- CCIE Enterprise Infrastructure as the later expert track.
- Future vendor-neutral, cloud, security, automation, and multi-vendor networking tracks.

Core promise:

> Master networks. One challenge at a time.

NetPath must let users learn, study, practise, build labs, prepare for exams, and compete in challenges from one coherent system. It must remain approachable for complete beginners while scaling to expert material.

## 2. Current Release Definition

The first release is a complete CCNA 200-301 v1.1 MVP:

- 24 English guides across all six domains.
- 58 plain-English vocabulary definitions for complete beginners.
- 100 classified problems spanning recall, analysis, configuration, verification, and troubleshooting.
- 12 Packet Tracer or real-device labs.
- 3 timed mock exams.
- Public browsing with optional ChatGPT sign-in.
- Cloud-saved progress, submissions, exam attempts, XP, and rankings.
- A protected English content editor with draft, review, publish, unpublish, and revision history.
- Free access; no payment or subscription system in v1.

CCNA domain weighting:

| Domain | Weight |
| --- | ---: |
| Network Fundamentals | 20% |
| Network Access | 20% |
| IP Connectivity | 25% |
| IP Services | 10% |
| Security Fundamentals | 15% |
| Automation and Programmability | 10% |

## 3. Experience Principles

### 3.1 Clear separation

Keep the main product areas visually and structurally separate:

- **Learn**: structured certification paths and beginner-friendly guides.
- **Problems**: searchable, filterable challenge list and focused answering workspace.
- **Labs**: guided external labs with output verification.
- **Exam**: timed, blueprint-weighted mock exams and readiness results.
- **Leaderboard**: weekly and all-time challenge rankings.
- **Dashboard**: private learner progress, streaks, bookmarks, and history.
- **Editor**: protected content-authoring and review workflow.

Every area should be reachable in one click from the global navigation. Avoid mixing unrelated dashboards, cards, and actions into one screen.

### 3.2 Learn at the point of confusion

Every problem must include:

- Certification track.
- Blueprint domain and objective code.
- Topic tags.
- Difficulty: Easy, Medium, or Hard.
- Skill type: recall, analysis, calculation, configuration, troubleshooting, or scenario.
- Prerequisite guide.
- Progressive hints.
- Immediate explanation after submission.
- A visible “Learn this topic” panel that opens the exact guide.
- A clear route back to the challenge after studying.

A wrong answer is a learning signal, not a dead end.

### 3.3 Beginner-first guides

Every guide must use this learning sequence:

1. **Why this matters**: practical context before terminology.
2. **Prerequisites**: concepts the learner should know first.
3. **Plain-language mental model**: one short explanation with minimal jargon.
4. **Correct terminology**: introduce and define technical terms.
5. **Worked example**: calculate, trace, configure, or troubleshoot step by step.
6. **Visual or command evidence**: topology, table, packet path, or verified CLI output.
7. **Common mistakes**: explain why tempting wrong answers fail.
8. **Quick check**: two or three retrieval questions.
9. **Next action**: linked problems and labs.
10. **Sources and review date**: authoritative references used to validate the material.

Publish only technically reviewed English content. Chinese content remains unpublished and out of scope.

### 3.4 Correctness over volume

Networking facts and commands must be technically correct.

- Use the current official Cisco exam blueprint as the coverage source.
- Prefer Cisco configuration guides, command references, RFCs, IEEE summaries, IETF documents, and official tool documentation.
- Do not copy protected Cisco courseware or claim Cisco sponsorship.
- Record a source URL, source title, and last-reviewed date for technical content.
- Configuration examples must state their assumed platform or IOS/IOS XE context when syntax varies.
- Verification output must be plausible and must not invent unsupported command behavior.
- Security lessons must avoid unsafe defaults and must explain trust boundaries.
- AI-generated technical content requires editorial review before publication.
- Published content should be re-reviewed when an exam blueprint or major platform behavior changes.

## 4. Visual Direction

NetPath uses a dark network workspace:

- Near-black and graphite surfaces.
- Electric mint for success and primary actions.
- Cyan for links, routes, and information.
- Amber for warnings and exam emphasis.
- Rose for errors or security warnings.
- Violet for automation and programmability.
- Modern sans-serif body type with restrained monospace accents.
- Subtle topology grids, packet paths, status lights, and terminal motifs.

The interface should feel focused and technical, not like a generic corporate dashboard and not like a game for children. Competition supports mastery rather than replacing it.

Accessibility requirements:

- WCAG-friendly color contrast.
- Complete keyboard navigation.
- Visible focus states.
- Accessible labels for controls.
- Touch targets suitable for mobile.
- No essential meaning conveyed by color alone.
- Responsive layouts from small phones to wide desktop workspaces.

## 5. Application Structure

Primary routes:

| Route | Purpose |
| --- | --- |
| `/` | Product overview, study loop, tracks, blueprint, featured challenges |
| `/learn` | Certification tracks and CCNA curriculum |
| `/learn/glossary` | Searchable plain-English networking vocabulary |
| `/learn/[slug]` | Full beginner-first English guide |
| `/problems` | Searchable and filterable classified problem set |
| `/problems/[slug]` | Focused answer workspace with immediate guide access |
| `/labs` | Lab library with device, topic, difficulty, and duration filters |
| `/labs/[slug]` | Objectives, topology, steps, commands, and verifier |
| `/exam` | Mock exam center and readiness model |
| `/exam/[slug]` | Timed mock exam runner |
| `/leaderboard` | Weekly and all-time rankings |
| `/dashboard` | Signed-in learner progress |
| `/admin` | Owner/editor/reviewer content workflow |

Authentication:

- Public content is readable without signing in.
- ChatGPT sign-in is required for saved progress, submissions, bookmarks, profile, and editorial actions.
- Authentication and authorization checks happen on the server.
- Editorial roles are owner, editor, and reviewer.
- The initial private deployment allows the first owner to bootstrap the owner role before public access is enabled.

Persistence:

- Cloudflare D1 stores profiles, roles, progress, submissions, attempts, content, and revisions.
- Browser storage is reserved for non-authoritative device-local preferences.
- R2 is not required in v1 because learners paste text evidence instead of uploading files.
- Authenticated D1 API reads must be dynamic and use private `no-store` caching so an editor or learner immediately sees the result of a write.

## 6. Content Taxonomy

All learning and challenge content uses shared metadata:

- `track`: ccna, ccnp-enterprise, ccie-enterprise-infrastructure, or future track.
- `domain`: certification blueprint domain.
- `objectiveCode`: exact blueprint objective or range.
- `topicTags`: searchable technical topics.
- `level`: beginner, intermediate, advanced, or expert.
- `difficulty`: easy, medium, hard.
- `skillType`: recall, calculation, analysis, configuration, troubleshooting, design, or scenario.
- `prerequisites`: linked guide IDs.
- `guideSlug`: primary explanation for a problem or lab.
- `locale`: English for the active product.
- `status`: draft, review, published, or archived.
- `sources`: authoritative references and review date.

The schema must remain track-agnostic so CCNP and CCIE content can be added without redesigning the site.

## 7. Problem Model

Problem types may include:

- Single-choice and multiple-choice.
- IPv4 or IPv6 calculation.
- Ordering and matching.
- Routing-table interpretation.
- CLI output interpretation.
- Configuration selection.
- Troubleshooting scenario.
- Design trade-off.

The v1 problem runner must:

- Let anonymous users answer.
- Save attempts for signed-in users.
- Show hints progressively.
- Reveal the explanation only after submission.
- Award XP only according to the server-side result.
- Link to the exact guide before and after answering.
- Keep a learner’s current selection while they open the nearby learning panel.

## 8. Lab Model

Labs are completed in Cisco Packet Tracer, Cisco Modeling Labs, or on real equipment. NetPath does not emulate IOS in the browser.

Each lab includes:

- Learning objectives.
- Prerequisites.
- Device inventory.
- Addressing and VLAN tables where needed.
- Topology description.
- Numbered implementation steps.
- Commands to run for evidence.
- Progressive hints.
- Expected outcomes.
- Rule-based verification.
- Reflection and troubleshooting questions.

Topology diagrams use one shared SVG coordinate system. Cables are drawn behind
device bodies so every visible endpoint meets a device edge, and all device and
link labels must remain inside bounded shapes at desktop and mobile sizes.

Verification:

- Users paste `show`, `ping`, `traceroute`, or API output.
- The verifier normalizes harmless formatting differences.
- Each required result is checked by an explicit rule.
- Feedback identifies missing evidence without exposing the final configuration.
- Credentials, secrets, full device backups, and licensed images are never requested.
- A manual checklist remains available when a platform formats output differently.

## 9. Exam and Challenge Model

Mock exams:

- Foundation Check: 24 questions, 35 minutes.
- Blueprint Sprint: 48 questions, 70 minutes.
- Final Readiness: 72 questions, 120 minutes.

Question selection follows the current blueprint weights. Results show:

- Total score.
- Score by domain.
- Time used.
- Weak objectives.
- Recommended guides, problems, and labs.

Competition begins with one-time mastery XP and rankings. Streaks, badges, and weekly challenges are later features and must not reward repeated low-value guessing. Server-side scoring should prevent duplicate XP farming.

## 10. Editorial Workflow

The editor supports:

1. Create an English draft.
2. Validate required fields, taxonomy, and links.
3. Preview learner-facing layout.
4. Submit for review.
5. Reviewer checks technical accuracy, pedagogy, wording, and sources.
6. Publish or return with notes.
7. Keep an immutable revision snapshot.
8. Unpublish or archive without deleting history.

The initial static catalog can be imported into D1 as editable content. New content created in the editor must appear in public indexes only after publication.

## 11. Data Model

Core D1 tables:

- `users`: identity, display name, role, XP, streak, timestamps.
- `progress`: user, item type, item slug, status, score, timestamps.
- `submissions`: user, item, answer or evidence, result, score, timestamp.
- `exam_attempts`: user, exam, answers, score, domain results, timing.
- `content_items`: type, track, slug, status, taxonomy, English fields, payload, audit fields.
- `content_revisions`: content ID, revision number, snapshot, author, timestamp.

All user-owned write endpoints require a signed-in server identity. All editorial endpoints also require an editorial role.

## 12. Release and Validation

During active development, use focused checks for the code or workflow that
changed. Do not run the complete test suite or production build after every
edit. Run the full checklist only when a stable milestone is being prepared for
release.

The production dependency graph must report no known vulnerabilities before a
deployment. Keep security overrides narrow, use patched versions from upstream
advisories, and verify the build after dependency changes. Do not use
`npm audit fix --force`.

Before every production release:

- Run the production build.
- Run type and lint checks.
- Verify the database migration.
- Test anonymous browsing.
- Test sign-in-required routes.
- Test problem search and every filter.
- Test a correct and incorrect problem submission.
- Test all progressive hints and guide links.
- Test representative passing and failing lab evidence.
- Test exam timing, navigation, submission, and score.
- Test editor draft, review, publish, unpublish, and revisions.
- Check mobile, tablet, and desktop layouts.
- Check keyboard navigation and focus.
- Confirm no starter metadata, preview skeleton, or generic social card remains.

## 13. Source Control and Deployment

Target GitHub repository:

- `https://github.com/AaronFFFF/NetPath`

GitHub workflow:

- Keep implementation on an intentional feature branch.
- Stage only NetPath files.
- Use a concise commit describing the complete site.
- Push the branch and open a draft pull request.
- Do not overwrite unrelated remote history.

Sites workflow:

- Keep `.openai/hosting.json` as the source of the Sites project ID and logical D1 binding.
- Build and validate before saving a version.
- Deploy the exact validated commit.
- Start with private owner-only deployment.
- Bootstrap the owner role before changing to public access.

## 14. Roadmap

After the CCNA MVP is stable:

1. Improve CCNA editorial depth, diagrams, and question diversity.
2. Add CCNP Enterprise core and concentration track taxonomy.
3. Add advanced multi-device labs using CML/EVE-NG integration only when licensing and infrastructure are ready.
4. Add CCIE-style design, configuration, and troubleshooting workbooks.
5. Add community discussion only with moderation and reporting.
6. Add instructor cohorts, assignments, and analytics when there is a clear education workflow.

Do not add payment, open user-generated publishing, unmoderated discussions, licensed IOS images, or remote device infrastructure speculatively.
