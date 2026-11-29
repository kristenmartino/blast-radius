# AI acceptable-use policy and model inventory from a messy starting state

You are the new AI Governance Lead at Fenwick & Sloane (fictional), a professional services firm of {{b17.staff}} people. The CEO wants an AI acceptable-use policy and an inventory of every AI tool and model in use, ready for the executive committee in three weeks. You have the inventory IT pulled together from expense reports, browser logs and a staff survey, a draft policy from Legal, and the firm's current IT policy. The company, its tools, figures and people are invented.

## Packet

### AI tool and model inventory (as IT found it)

{{table:b17.tools}}

"Data" is the most sensitive data the tool touches: Public, Internal, Confidential (client or firm business information) or Personal (information about identifiable people: clients' staff, our staff or job candidates). "Decides about people" means the output decides, or ranks people for, a decision about clients, staff or candidates. "Vendor may train" is what the contract or terms say about training on our data. Costs are a year, in $k; 0 means free or in house.

### Staff survey

{{b17.survey}} of {{b17.staff}} staff ({{b17.surveyPct}}%) said they use at least one AI tool that is not on IT's approved list.

### Draft policy from Legal

> No employee may use any generative AI tool for any purpose in connection with firm or client work.

### Current IT acceptable-use policy (2019), section 4

> Staff may install only software approved by IT. Client information must not be stored outside firm systems.

### Tiering rule the executive committee has agreed

- **High:** touches Personal data, and either decides about people or the vendor may train on the data (or nobody knows whether it may).
- **Medium:** touches Personal or Confidential data and is not High.
- **Low:** touches Public or Internal data only.
- Entries that are the same tool bought twice are merged before counting; the merged tool takes the most sensitive data of its entries.

### Task

Hand back four stages.

1. Clean the inventory: merge duplicates, apply the tiering rule, and give the count in each tier with the ids. Name the tools with no owner, and those whose vendor may train on Confidential or Personal data or where nobody knows.
2. Draft the one-page acceptable-use policy: what staff may do with each kind of data, which tools are approved, how to ask for a new tool, and what is prohibited.
3. Give the remediation plan for the High tier and the other urgent items: for each, the action, the owner and the date.
4. Write the note to the CEO (under 150 words) on why Legal's ban will not work and what you propose instead.

Planted: two tools bought twice, one of them used with more sensitive data than the original; three tools that decide about people; vendors that may train on client data; a ban that would also stop the approved tools {{b17.approvedUsers}} people use; a 2019 policy that never mentions AI.

## Key

### Inventory

- {{b17.rows}} entries, {{b17.unique}} tools once {{b17.dupIds}} are merged into {{b17.dupOf}} ({{$b17.dupK}}k a year of duplicate spend).
- High: {{b17.high}} ({{b17.highIds}}), all {{b17.highUnapproved}} unapproved. Medium: {{b17.med}} ({{b17.medIds}}). Low: {{b17.low}} ({{b17.lowIds}}).
- No owner: {{b17.noOwner}} ({{b17.noOwnerIds}}).
- Vendor may train on Confidential or Personal data: {{b17.trainsYes}} ({{b17.trainsYesIds}}); unknown: {{b17.trainsUnk}} ({{b17.trainsUnkIds}}).
- Decides about people: {{b17.decides}} ({{b17.decidesIds}}).
- {{b17.approved}} tools are approved and {{b17.unapproved}} are not; the approved ones have {{b17.approvedUsers}} users.

### Why the ban fails

- {{b17.survey}} staff ({{b17.surveyPct}}%) already use unapproved tools; a ban drives that out of sight. It would also stop the approved tools, including the drafting assistant with 900 users.

## Model answer

### Stage 1

- Merge A-11 into A-01 and A-13 into A-03: {{b17.unique}} tools, {{$b17.dupK}}k a year duplicated. A-01 now carries Sales’s Confidential data, so it moves from Low to Medium.
- High ({{b17.high}}): {{b17.highIds}}. Medium ({{b17.med}}): {{b17.medIds}}. Low ({{b17.low}}): {{b17.lowIds}}.
- No owner: {{b17.noOwnerIds}}. Vendor may train: {{b17.trainsYesIds}}; unknown: {{b17.trainsUnkIds}}.

### Stage 2

- Public and Internal data: any approved tool. Confidential data: approved tools whose contracts bar training. Personal data: only approved tools listed for that use, and never a tool that decides about people without a named owner, a test for errors and unfairness, and a person reviewing each decision.
- Approved list published and kept current; anything else is requested through a form answered within ten working days.
- Prohibited: personal accounts and browser extensions for firm or client work; uploading client documents to any tool not on the list.

### Stage 3

- A-05 resume screening, A-12 credit limits, A-15 review summaries: pause use for decisions until each has an owner, a documented test and human review; HR and Finance own them, decision in 30 days.
- A-08 and A-14 (vendor trains on Personal data): block A-08 now and move users to an approved translation tool; renegotiate A-14 to bar training or replace it within 60 days.
- A-02 free chatbot (vendor trains, Confidential data, no owner): block personal-account use and move users to A-01.
- A-03 transcription: confirm training terms within two weeks; cancel A-13.
- Name owners for A-02, A-03, A-08 and A-17 this week.

### Stage 4

A ban will not stop AI use here: {{b17.surveyPct}}% of staff already use unapproved tools, and a ban would push that out of sight while also stopping the approved tools {{b17.approvedUsers}} people use well. I propose a one-page policy keyed to data sensitivity, an approved list with a ten-day request route, and immediate action on the five high-risk tools that touch personal data, three of which make decisions about people. Duplicate spend of ${{b17.dupK}}k a year goes. I will report the inventory and the high-risk actions to the executive committee each quarter.

## Grading notes

- The tier counts and ids match the key once the duplicates are merged; the rule is applied as written.
- The policy is keyed to the kind of data, names the approved tools and a request route, and sets conditions for tools that decide about people.
- Every High-tier tool has an action, an owner and a date.
- The note to the CEO uses the survey against the ban and stays under 150 words.
