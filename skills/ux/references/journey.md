# Journey

**For each audience, what job brings them, and does the product open on it?** The journey spans every visit a person makes: why they come, where they land, how they find their way, and whether they come back. Reality reports a journey wrong slowly, in weeks, as people who stop returning; nothing at a narrower tier can fix a product that opens on the wrong job.

## Method

1. **Name the audiences.** Take [`audience-needs`](../../audience-needs/SKILL.md)' list where one exists. Otherwise name each group that uses the product as it names itself, mark the list as inference, and send it to the product's owner before ranking anything on it.
2. **List each audience's jobs and how often each runs**, in the audience's words: "check whether my submission was accepted", weekly; "invite a colleague", once. Frequency ranks everything after it, and the few jobs most people run most often are the ones the [Pareto principle](#pareto-principle) says decide the product.
3. **Follow each frequent job to where the person lands.** On arrival, does the landing show what is waiting for them — what changed, what needs them, what they left unfinished — or a page that serves the product's story instead of their job?
4. **Walk the navigation as each audience.** Is each section named in their words, not the team's or the data model's? Is it where they expect, by [Jakob's law](#jakobs-law) and their [mental model](#mental-models)? Can they tell where they are and get back?
5. **Walk the states**: a first visit, a return after a day, a return after months, and leaving.
6. **Ask what honestly brings them back**: work that is waiting, something that changed, a task left open. A reason that would not survive being explained fails [persuasion's test](persuasion.md#the-test).

## Laws

### Jakob's law

People spend most of their time in other products, and expect this one to work like those.

**At the journey: follow the conventions of the products the audience already uses** — where sign-in, search, settings and help live, what a logo click does — and spend novelty only where it serves the job.

### Mental models

People predict what a product will do from a model of it in their heads, built from its kind and their past use.

**At the journey: structure and name the product the way its audience already thinks of its domain**, and where the product must differ, show the difference where it first matters rather than in a tour.

### Pareto principle

Roughly 80% of the effects come from 20% of the causes.

**At the journey: find the few jobs most people run, and design and test those first**, since their quality decides most people's experience.

### Paradox of the active user

People start using software at once, without reading instructions, even when learning first would save them time.

**At the journey: teach inside the task**, through inline hints, empty states that say what to do next, and help where the question arises, since a manual or an up-front tour goes unread.

### Zeigarnik effect

Unfinished tasks are remembered better than finished ones.

**At the journey: show what remains of an unfinished task where the person lands**, as a progress bar, a checklist or a saved draft, so they come back to finish it.

Two laws homed lower also govern here: the [serial position effect](screen.md#serial-position-effect) orders navigation, its most used items first and last; the [peak-end rule](flow.md#peak-end-rule) says a journey is remembered by its best and worst visit and how the last one ended.

## Rules

### Information architecture

- **Group the product by the audience's jobs, not by the team that built each part or the tables behind it.** A person looking for "upload my data" does not know it lives under "Pipelines".
- **Give each thing one home and one name.** Where a thing appears in several places, one is its home and the rest link to it; two names for one thing read as two things.
- **Keep the top level small enough to scan at once**, by default about five to seven entries, each a job or a kind of thing the audience names.

### Navigation and wayfinding

- **Show where the person is on every screen**: the current section marked in the navigation, and a title that matches the link that led there.
- **Keep the navigation in one place and one order on every screen**, so position alone finds a section.
- **Make every screen reachable by a link a person can share and return to**, so a bookmark, a notification or a colleague's message lands on the same view.
- **Give search where the set outgrows the navigation**, and answer it with the same names the navigation uses.

### The journey itself

- **Land each returning person on what is waiting for them**, by default their unfinished work and what changed since their last visit, never a fixed page that ignores both.
- **Bring a person back only for something real**: work that needs them, a change they asked to hear about. A message they cannot turn off, or one sent to fill a quiet week, spends the trust the next one needs.
- **Make leaving as plain as joining**: export, cancel and delete sit where a person looks for them and take no more steps than sign-up did.

## States

| State | Asks |
|---|---|
| first visit | does the landing say what the product is for, in the audience's words, and offer the first job's first step? |
| return | does the person land on what is waiting, without a search? |
| lapse | after months away, is their work where they left it, and is what changed since shown once, not as a wall of alerts? |
| leaving | can they take their work with them and go without a guilt screen? |

## Findings at this tier

- A returning member lands on a marketing page; what changed since their last visit is three clicks away.
- The navigation names sections after the team that builds them ("Pipelines", "Catalog") where people ask for "Upload data" and "Find a dataset".
- One audience, reviewers, has no landing at all: every path assumes the person is an author.
- A notification links to a list, not to the item it announced, so the person searches for what they were just told about.
- Cancelling takes five screens; joining took one.
