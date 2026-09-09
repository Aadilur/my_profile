# Digital Guardian

## My next move

**Md. Adilur Rashid · Concept and planning · September 2026**

I want to build a personal safety app that makes asking for help easier and keeps important records beyond someone's phone.

Think of a woman travelling home on a bus at night. Most passengers have left, and she feels uneasy. She may want someone she trusts to know where she is, without having to explain everything first. If she chooses to capture a photo or recording, taking her phone should not erase a copy that has already reached the server.

That is where I want to start. Women travelling alone would be the first group I design with. Over time, I want to explore support for children and anyone else who needs it, including men. Each group will need its own research and safeguards.

This is a proposed product, not a launched service. Research, development, partnerships, and a pilot are still ahead. I do not have an emergency dispatch agreement or evidence that the idea prevents crime. The working name is Digital Guardian.

## The first version

The first pilot would focus on Android and a small group of consenting adults with trusted contacts. Keeping the scope small would let me test the parts people would need to rely on.

| Capability | Proposed behaviour |
| --- | --- |
| Trusted contacts | The user chooses people, who accept an invitation and can test receiving an alert. Contacts can be changed or removed. |
| One-action alert | A clearly labelled control creates an incident, sends an alert, and shares location with those contacts. Test tap versus press-and-hold with users before deciding. |
| Location | Show the time and accuracy of the latest position. A stale location must never look live. Stop sharing when the incident ends. |
| Photo capture | Upload the photo as soon as a connection allows. Capturing a photo is optional; it must not be required to ask for help. |
| Protected records | Preserve successfully received incident media for a proposed 30 days, subject to the retention review below. |
| Contact response | A contact can acknowledge an alert. The sender sees the difference between an alert being sent, delivered, and acknowledged. An acknowledgement does not mean help is on its way. |
| Accidental alerts | Let the user cancel and send an update to contacts. Keep the original event history; cancellation must not silently erase a report. |
| Weak connections | Show what is waiting, what reached the server, and what failed. Offer a normal phone-call option when available. |

Live audio and video are part of the plan, but would follow a reliable photo-and-alert pilot. No always-on tracking, public incident feed, automatic accusation, or promise of a hidden recording mode.

## What happens during an alert

1. The user activates the alert. Sending an alert does not wait for the camera, identity verification, or a long form.
2. The phone attempts to send an incident ID and a timestamped location. The service queues notifications to accepted contacts and tracks their status separately.
3. The user can capture media if it is safe to do so. The app should never encourage someone to confront a suspected threat or take a photo at personal risk.
4. The server confirms each received file or recording segment only after checking the stored version and its retention setting. The phone then shows it as protected and gives its retention end date.
5. Contacts receive minimal information and a private, authenticated incident link. Access can be revoked; ending an incident stops further location sharing.
6. The user can end the alert, add context, or report a mistake. Contacts receive the update. Ending the alert and deleting stored media are separate actions.

Without internet, cloud uploads cannot complete. Keep an encrypted local queue and retry when the connection returns. If SMS is available, an explicitly configured fallback could send a minimal alert and last known location; this needs carrier, permission, cost, and privacy testing. Never mark a queued alert as sent. Phone loss, shutdown, or an app failure can interrupt capture; only received files are preserved.

## Making the 30-day promise precise

My aim is that an attacker taking the phone or deleting the account cannot remove a confirmed server copy during its retention period. The proposed clock starts separately for each file or recording segment when it reaches storage. The app would show the exact expiry.

One candidate is versioned object storage with a fixed retention lock. AWS S3 Object Lock in compliance mode prevents protected versions from being overwritten or deleted, including by account administrators; governance mode allows privileged bypasses. It is not an absolute guarantee against every failure: AWS documents account deletion as an exception. The design must also protect encryption keys and preserve access to the correct object versions. [AWS Object Lock documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html).

Before storing real incidents, get specialist advice on whether this policy is appropriate for recording consent, deletion rights, unlawful uploads, and child data in the intended launch area. If a fixed lock conflicts with those requirements, change the product policy before launch. A retention lock must not become a reason to keep harmful material accessible.

Proposed controls:

- Keep incident media separate from account and identity documents. Do not apply one blanket retention policy to every kind of personal data.
- Limit who can view records. An abuse report can restrict access while a trained reviewer investigates, even when the underlying copy remains locked.
- Encrypt transport, storage, local queues, and backups. Protect keys separately; record administrative access and use multi-factor authentication for staff.
- Retain timestamps, file hashes, and an access log for exports. These help check whether a stored file changed; they do not prove that its contents are true or establish legal admissibility.
- Schedule deletion after the retention period and verify cleanup across originals, derived media, and backups. Any permitted extension or formal hold needs a recorded basis and a review date.
- Explain that recipients may retain exported copies. The service cannot promise to delete files already saved elsewhere.

## A practical technical starting point

This is a proposed architecture to test, not a committed technology stack.

| Part | Responsibility |
| --- | --- |
| Android client | Accessible alert controls, consent and permissions, location timestamps, media capture, encrypted retry queue, clear delivery states. |
| Incident API | Authenticate users, check access, create incident IDs, issue short-lived upload credentials, prevent duplicate requests. |
| Notification queue | Send to accepted contacts, retry temporary failures, track delivery callbacks, accept acknowledgements. Keep notification providers replaceable. |
| Media storage | Store versioned objects, verify retention, return a receipt for each completed upload. Restrict all public access. |
| Incident database | Store contact relationships, incident status, object-version references, receipt times, and retention dates. |
| Private contact view | Show only authorised incidents and the latest location timestamp. Clearly distinguish receiving an alert from accepting responsibility to respond. |
| Review console | Investigate misuse with limited staff access and audit logs. No general staff browsing of sensitive recordings. |
| Monitoring and cleanup | Detect upload and notification failures, check storage rules, monitor costs, and verify expiry jobs. |

For live audio and video, test short resumable segments with per-segment receipts. A live connection is not evidence that a recording was saved. Keep alert delivery independent of media uploads so a large video cannot delay the first notification.

Android restricts camera and microphone access and some background starts. The prototype must test the appropriate foreground-service behaviour, user permissions, and device states; it cannot assume unrestricted recording while locked or in the background. [Android foreground service documentation](https://developer.android.com/develop/background-work/services/fgs/service-types).

## Identity, children, and misuse

I am exploring adult NID verification and a guardian-led process for children that could use birth registration. Access to an authorised verification provider is not established. A document check alone cannot prove that someone is a safe guardian or responder.

For an adult pilot, begin with phone verification and mutually accepted contacts. Assess a minimal identity check with a suitable provider before expanding access. Where possible, retain a verification result instead of a raw document. Identity documents must never appear in alerts or be visible to other users. An urgent alert should not wait for a document check.

Children would not be part of the first pilot. Work with a child-safeguarding organisation before designing child accounts, consent, guardian verification, recovery, or access to a child's location. A family member can be a source of danger; guardian access must not automatically mean permanent tracking rights.

Misuse controls would include private reports, contact blocking, limits on unsolicited contact requests, review of repeated malicious use, and an appeal process. Distinguish mistakes from malicious behaviour. Do not automatically remove someone's ability to seek help because an algorithm or another user flags them. Provide a way to recover a compromised account and revoke someone who was previously trusted.

There would be no public list of alleged offenders, facial identification, or automatic guilt judgement. Reports are requests for help, not verified findings about another person.

## Nearby help and emergency services

I want nearby people to be able to help eventually. Broadcasting a person's exact location to everyone nearby would introduce another risk, so this needs a controlled responder programme.

Before a local responder pilot, agree who vets and trains responders, who is available, what information they receive, how they accept a request, and how complaints and failed responses are handled. Start with a limited area and a partner organisation. Do not encourage confrontation or independent pursuit of an alleged offender.

Police notification or dispatch needs a formal agreement and a tested handoff. Until then, the product must not imply that an app alert has contacted police. It should offer clear access to the relevant existing emergency calling service without presenting itself as a replacement.

## How I would get to a pilot

These are proposed stages. Progress depends on the evidence from each stage, not a promised launch date.

| Stage | Work | Decision before moving on |
| --- | --- | --- |
| Listen | Interview women who travel alone, trusted contacts, support organisations, and responders. Map unsafe situations, accessibility needs, shared phones, and unwanted tracking risks. | Can people use this without creating greater risk? Which need should the first version solve? |
| Prototype | Test Bengali and English flows, one-handed use, low-light readability, accidental alerts, and contact acknowledgements using fictional scenarios. | Can participants understand who was notified and what was actually saved? |
| Build and challenge | Implement the narrow Android flow. Test denied permissions, weak networks, offline queues, restarts, low battery, failed uploads, duplicate requests, and contact changes. | Do states remain truthful? Are retained files protected and private? Do expiry and recovery work? |
| Independent review | Review security, privacy, recording and retention policy, notification delivery, and abuse handling with appropriate specialists. | Are critical risks resolved and operational responsibilities assigned? |
| Small adult pilot | Run consenting practice sessions in a limited group. Collect feedback without staging danger or collecting unnecessary sensitive footage. | Is the service reliable and understandable enough to continue? What must change before expansion? |

Measure alert delivery time, delivery failures, acknowledgement time, confirmed-upload rate, retry recovery, battery and data use, accidental alerts, access-control failures, and retention cleanup. Agree pass criteria before the pilot and report the device and network conditions behind results. No performance claims exist yet.

Cost estimates should cover storage volume over 30 days, video bandwidth, SMS, verification, monitoring, support, and abuse review. Estimate from prototype measurements, then define sustainable limits and funding. Do not promise free unlimited video or a staffed 24-hour response without an operating budget.

## Why I want to do this

I care about building things people can use when they need them. This is a difficult problem, and an app alone cannot make someone safe. Still, I want to work on a dependable way to ask for help and preserve a record when it matters.

I would like to connect with people working in women's safety, child safeguarding, Android development, security, emergency response, and responsible funding. I can bring my experience in product design and development. I want the next steps to be shaped by the people this is meant to help.

**Let's talk:** [WhatsApp](https://wa.me/8801874427853) · [+880 1874 427853](tel:+8801874427853) · [adolrashid73@gmail.com](mailto:adolrashid73@gmail.com)
