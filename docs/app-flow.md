# Community Launch User App Flow

## Entry points

People may begin from several routes:

| Entry point       | User intent                  | Destination                             |
| ----------------- | ---------------------------- | --------------------------------------- |
| Home page         | Learn what the project is    | Mission, how it works, starter pathways |
| Explore           | Find something nearby        | Places, groups, rituals, filters        |
| Start a community | Create a recurring gathering | Community template and setup flow       |
| Community host    | Offer a location or support  | Business/community-host tools           |

## Flow 1: Explore. Discover a local gathering / place

### Goal

Help a person find a recurring small gathering that feels practical, accessible, and safe enough to try.

### Steps

1. The visitor opens **Explore**.
2. They select a neighborhood, city area, or map location.
3. They optionally select interests, availability, and accessibility needs.
4. They view:
   - Recurring groups
   - Neighborhood rituals
   - Third places
   - Community-host locations
5. They open a group or ritual detail page.
6. They review:
   - Purpose
   - Schedule and recurrence
   - Expected group size
   - Accessibility details
   - Cost, if any
   - Location and transit details
   - Group agreements
   - Host or contact information
7. They choose one of:
   - Join
   - Save locally for later
   - Share the gathering (copy link)
   - Return to explore

### Empty states

| Situation                            | Message or action                                                                                 |
| ------------------------------------ | ------------------------------------------------------------------------------------------------- |
| No groups or places match the search | Suggest searching a broader area. Offer a Start a community pathway and a link to starter guides. |
| No matching with filters             | Explain that no current result matches and allow filters to be adjusted.                          |
| Offline                              | Show previously saved results where available and explain that live results cannot load           |

### Success condition

The person joins, requests to join, or saves a recurring gathering they may reasonably attend.

## Flow 1.1: Join a recurring group

### Goal

Make joining clear, low-pressure, and consent-based.

### Steps

1. The person selects **Join this group**.
2. The application explains whether the group is:
   - Open to join immediately
   - Request-to-join
   - Full or waitlisted
   - Not accepting new members
3. The person sees expectations before confirming:
   - Meeting schedule
   - Location
   - Group size
   - Cost
   - Accessibility information
   - Community agreements
4. They receive a clear confirmation or pending-request state.
5. The group appears in their local saved items or account area.
6. Before the gathering, they can:
   - View directions
   - Update availability
   - Leave the group
   - Post on the group message board

### Confirmation requirements

The confirmation screen must state:

- What happens next
- The next meeting time, if known
- Whether membership is confirmed or pending
- How to leave or undo the action

### Success condition

The person understands what they joined, when it meets, and how to attend or change their mind.

## Flow 2: Create. Start a recurring community

### Goal

Help a person start a small, practical gathering without needing event-planning experience.

### Steps

1. The person selects **Start a community**.
2. They can choose a starter template, such as:
   - Neighborhood walk
   - Library co-working hour
   - Shared meal or potluck
   - Skill-sharing circle
   - Parent or caregiver meet-up
   - Repair or mutual-aid session
   - Local project group
3. They set:
   - Group name
   - Purpose
   - Location, one of the following:
     - Public location: Show the venue and address on the group page.
       - This should be able to select a venue from the existing "Third Places" entered into the system already, or enter a new one, or not.
     - General area: Show the neighborhood publicly; share the exact location with approved participants through the app.
   - Intended group size
   - Recurring schedule
   - Accessibility details
   - Cost expectations
   - Group specific agreements
4. The application recommends starting with three to six people.
5. They preview the group page.
6. They save a draft locally or publish, depending on the current product mode.
7. They receive a host checklist for the first gathering.

### Host checklist

- Confirm time and location
- Make the gathering recurring
- Keep the first format simple
- Welcome newcomers
- Restate group agreements
- Invite participants to share any accommodations they need. Don't ask for a diagnosis or explanation, and share requests with others only with the participant's permission.
- End with a clear next meeting date
- Invite participants to return

### Success condition

A host has a clear recurring plan and a practical path to invite the first three to six participants.

## Flow 2.1: Create place. Add a third place

### Goal

Help people identify welcoming, practical locations for recurring gatherings.

### Steps

1. The person opens **Places** or searches from Explore.
2. They browse the map or list.
3. They filter by:
   - Wheelchair accessibility
   - Kid-friendly space
   - Transit access
   - Low or no cost
   - Indoor or outdoor
   - Quiet or conversation-friendly
   - Public, nonprofit, or community-host location
4. They open a place detail page.
5. They review location details and associated groups or rituals.
6. They can save the place, suggest an update, or use it while starting a group.

### Place data

A third-place record may include:

- Name and address
- Map location
- Opening hours
- Accessibility information
- Transit and bike access
- Cost expectations
- Seating or group capacity
- Restroom availability
- Child-friendly information
- Host policies or reservation requirements
- Notes contributed by the local community

### Success condition

The person finds a viable meeting place or identifies a missing local resource.

## Community anchors and host spaces

Businesses, libraries, nonprofits, and other community spaces can act as neighborhood anchors.

Hosts create a profile to:

- Offer low-cost or free times for recurring gatherings
- Describe the types of groups they welcome
- List capacity, accessibility, transit, kid-friendly, and cost details
- Share reservation requirements or contact instructions
- Appear as an available third place during group creation and exploration

Groups can select or request a suitable space without requiring the host to create, manage, or promote events through a separate event platform.

The goal is to make existing local spaces easier to use for recurring community life.

## Flow 3: Repeat attendance and belonging

### Goal

Encourage return attendance without using manipulative engagement mechanics.

### Steps

1. After a meeting, participants may privately mark:
   - Attended
   - Could not attend
2. The application shows the next scheduled gathering.
3. After repeated attendance, it may invite an optional belonging check-in.
4. After the third attendance, the group may receive a gentle prompt to:
   - Confirm a future schedule
   - Rotate responsibilities
   - Add a shared resource
   - Explore an independent group communication tool, if useful. The group can keep its Community Launch listing.

### Belonging check-in

The check-in should be optional, short, and privacy-preserving.

Example prompts:

- “Did you feel welcome at this gathering?”
- “Would you like to attend again?”
- “Do you feel more connected to people in your area?”
- “Was the gathering accessible to you?”

Responses should be aggregated and de-identified for impact measurement where possible.

### Success condition

The product can measure repeat participation and voluntary belonging signals without optimizing for time spent in the application.

## Flow 4: Graduate an established group

### Goal

Avoid platform dependency and support local ownership.

### Graduation criteria

A group may be ready to graduate when it has:

- Repeated meetings
- Stable participation
- Shared expectations
- A reliable host or rotating responsibilities
- An agreed communication method

### Steps

1. The application recognizes a stable recurring group.
2. It offers a graduation guide rather than forcing a migration.
3. The group chooses an independent tool, such as:
   - Signal
   - Telegram
   - Matrix with Element
   - Mobilizon
   - Discourse
   - Nextcloud Talk
4. The group exports or copies permitted information.
5. The group can keep a public listing, archive it, or remove it.

### Success condition

The platform has helped form a durable local group that can continue with or without centralized dependency.

## Transactional Email Triggers (Amazon SES)

Automated app emails are sent via **Amazon SES** from a dedicated subdomain (`notifications.communitylaunch.app`) to protect sender reputation on the primary human inbox (`hello@communitylaunch.app`).

To respect attention and avoid engagement spam, the app sends **only five high-signal transactional triggers**—no marketing newsletters, weekly digests, or re-engagement nudges:

| Trigger                                                 | Sender                                        | Purpose & When It Fires                                                                                                                                                           |
| :------------------------------------------------------ | :-------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Account & Passwordless Login**                     | `login@notifications.communitylaunch.app`     | Delivers a one-time magic link or 6-digit verification code when a user signs up or logs in.                                                                                      |
| **2. Proposal Reached Threshold (`Proposal → Active`)** | `updates@notifications.communitylaunch.app`   | Notifies all pledged participants the moment a gathering reaches its minimum threshold (e.g., 3–6 neighbors) and confirms the first date, time, and third-place venue.            |
| **3. First Gathering Reminder**                         | `reminders@notifications.communitylaunch.app` | Sends a single reminder 24 hours before the first confirmed gathering with the exact meeting spot, time, and each participant's pledged item/role.                                |
| **4. Schedule, Venue, or Status Change**                | `updates@notifications.communitylaunch.app`   | Alerts pledged members immediately if a host updates the meeting place (e.g., rain backup), changes the time, or cancels an upcoming gathering.                                   |
| **5. Graduation Prompt**                                | `updates@notifications.communitylaunch.app`   | Sent once after a group completes 3–4 recurring gatherings, linking to `/resources/graduation/` so members can transition to a group text, Signal, or shared calendar when ready. |
