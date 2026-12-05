/**
 * Blog posts: the single source for the blog list (/blog) and each post page (/blog/<slug>).
 * Add a post by adding an entry; the post page is generated from it. `blocks` is the article body
 * (paragraphs, headings, images, lists) in reading order.
 */
import type { ComponentProps } from 'astro/types';
import type ArticleBody from '../sections/article-body/ArticleBody.astro';
import { photo, type PhotoKey } from '../data/photos';

type Blocks = NonNullable<ComponentProps<typeof ArticleBody>['blocks']>;

export type Post = {
  slug: string;
  /** Title as one line (lists, cards, page title). */
  title: string;
  /** The same title split into the lines of the post heading. */
  titleLines: string[];
  /** Display date and machine date (YYYY-MM-DD). */
  date: string;
  datetime: string;
  /** Cover photo (list cards, "More Like This" cards, social image). */
  cover: PhotoKey;
  lead: string;
  blocks: Blocks;
};

/** The article photo shared by the sample posts. */
const notebook = photo('eArticleNotebook', 734, 481, 'center');

export const posts: Post[] = [
  {
    slug: 'build-a-lead-list-that-converts',
    title: 'How to Build a Lead List That Converts Into Sales',
    titleLines: ['How to Build a Lead List', 'That Converts Into Sales'],
    date: 'Feb 9, 2026',
    datetime: '2026-02-09',
    cover: 'ePostDesk',
    lead: 'A long list of names is easy to buy. A short list of people who actually need what you sell is what fills a calendar. Here is how we build the second kind, one filter at a time.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Most teams start prospecting by pulling every contact that matches a job title. The list looks impressive, yet reply rates stay low because half of those people have no reason to talk to you this quarter. A better list begins with the problem you solve and works backwards to the companies that feel it right now.',
      },
      {
        type: 'paragraph',
        text: 'Start with your last twenty closed deals. Note the company size, the tools they used and what changed just before they bought. Those signals are far better filters than titles alone, and they are easy to search for.',
      },
      { type: 'image', src: notebook.src, alt: notebook.alt },
      { type: 'heading', text: 'Why does the list matter?' },
      {
        type: 'paragraph',
        text: 'Every message you send to the wrong person costs time and slowly hurts how your emails land. A focused list keeps your sender score healthy, makes each message more relevant and gives your team cleaner data about what works.',
      },
      {
        type: 'paragraph',
        text: 'It also changes the tone of your outreach. When you know why a company fits, you can open with something useful instead of a generic pitch. Prospects notice the difference within the first two lines. Replies rise, meetings get booked faster and the calls that follow are shorter because the buyer already understands why you reached out. Over a quarter, that adds up to far more pipeline from the same effort.',
      },
      { type: 'heading', text: 'How can you do it better?' },
      {
        type: 'paragraph',
        text: 'Keep the first version small: fifty accounts you would be proud to win. Write down why each one fits, then look for more companies that share those reasons.',
      },
      {
        type: 'paragraph',
        text: 'Review the list every two weeks. Remove contacts who bounced or changed roles, and add new ones when a company hires, raises money or launches a product. Track which filters produce booked calls and drop the ones that do not. Share the notes with the whole team, so every rep writes from the same picture of the ideal customer. Finally, connect the list to your calendar tool so a positive reply turns straight into a meeting.',
      },
      { type: 'heading', text: 'Final thoughts' },
      {
        type: 'paragraph',
        text: 'A lead list is never finished. Treat it as a living document that improves with every reply, every meeting and every closed deal. Start narrow, learn from the results and widen it only when the numbers say so. The teams that do this well spend less time prospecting and more time talking to people who are glad to hear from them.',
      },
    ],
  },
  {
    slug: 'build-a-steady-sales-pipeline',
    title: 'How to Build a Steady Sales Pipeline in Business.',
    titleLines: ['How to Build a Steady', 'Sales Pipeline in Business.'],
    date: 'Mar 27, 2026',
    datetime: '2026-03-27',
    cover: 'ePostTablet',
    lead: 'We work with fast-growing sales teams around the world to help them plan a calmer, more predictable month. Every team knows the feeling of a quiet pipeline in the last week of a quarter.',
    blocks: [
      {
        type: 'paragraph',
        text: 'A pipeline that swings from busy to empty makes every forecast a guess. The fix is rarely a bigger push at the end of the month. It is a small, steady routine that adds new conversations every week, so the numbers grow at a pace you can actually plan around and explain.',
      },
      {
        type: 'paragraph',
        text: 'The routine does not need to be complex. A few hours of focused prospecting, quick follow-ups and a weekly review are enough to see a clear change within one quarter.',
      },
      { type: 'image', src: notebook.src, alt: notebook.alt },
      { type: 'heading', text: 'Why should you start now?' },
      {
        type: 'paragraph',
        text: 'Deals take time to mature. The calls you book this week become the revenue you close next month, so every week you wait shows up later as a gap. Starting now, even in a small way, smooths out the months ahead.',
      },
      {
        type: 'paragraph',
        text: 'A steady pipeline also takes pressure off the team. Reps who are not chasing a target in the last few days make better decisions, discount less and give buyers more room to say yes. Managers get forecasts they can trust, and leadership can plan hiring and spending with confidence. It turns sales from a monthly scramble into a process people can improve.',
      },
      { type: 'heading', text: 'How can you do it better?' },
      {
        type: 'paragraph',
        text: 'Block the same two mornings each week for new outreach and protect them like a client meeting. Consistency beats intensity every single time.',
      },
      {
        type: 'paragraph',
        text: 'Measure the inputs, not just the results: messages sent, replies and meetings booked. When a number drops, you will see it weeks before revenue does. Keep every deal in one shared view so nothing slips between tools, and set a clear next step on each one. Close the loop with payments in the same flow, so a signed deal turns into cash without a separate chase.',
      },
      { type: 'heading', text: 'Final thoughts' },
      {
        type: 'paragraph',
        text: 'Building a steady pipeline is about habits more than tactics. Show up for outreach every week, follow up quickly, review the numbers and adjust. Do that for a quarter and you will notice the difference in your calendar, your forecast and the mood of the whole team. Small, regular effort beats the end-of-month rush every time.',
      },
    ],
  },
  {
    slug: 'book-more-meetings-without-extra-tools',
    title: 'Tips for Booking More Meetings Without Extra Tools.',
    titleLines: ['Tips for Booking More Meetings', 'Without Extra Tools.'],
    date: 'Apr 19, 2026',
    datetime: '2026-04-19',
    cover: 'ePostLaptopPair',
    lead: 'You do not need another app to fill your calendar. A few changes to how you ask for the meeting, and when, can lift your booking rate with the tools you already have.',
    blocks: [
      {
        type: 'paragraph',
        text: 'The most common reason a warm lead never books is friction. They have to reply, wait for times, check their calendar and reply again. Each step is a chance for the conversation to stall. Removing even one of those steps makes a visible difference to how many calls land in your week.',
      },
      {
        type: 'paragraph',
        text: 'Start by looking at the last ten leads who replied but never booked. Where did each conversation stop? The answer usually points to the one change that matters most.',
      },
      { type: 'image', src: notebook.src, alt: notebook.alt },
      { type: 'heading', text: 'Why does friction matter?' },
      {
        type: 'paragraph',
        text: 'Interest fades fast. A buyer who is curious on Monday is busy with something else by Thursday. The quicker they can pick a time, the more likely the meeting is to happen and the more engaged they are when it does.',
      },
      {
        type: 'paragraph',
        text: 'Friction also hides in the meeting itself. Long invites, unclear agendas and missing links lead to no-shows. A short invite with a clear purpose, a reminder the day before and a one-click join link keep attendance high. These are small details, but across a month they decide whether your calendar is full or full of gaps.',
      },
      { type: 'heading', text: 'How can you do it better?' },
      {
        type: 'paragraph',
        text: 'Offer two specific times in your first reply instead of asking when they are free. Add a booking link as a backup for people who prefer to choose.',
      },
      {
        type: 'paragraph',
        text: 'Keep meetings short by default; twenty minutes is easier to accept than an hour. Send a one-line agenda with the invite so the buyer knows what they will get. Follow up within an hour of a reply while interest is still high. After the call, send the next step the same day, and if the buyer is ready, include the payment link right in the recap.',
      },
      { type: 'heading', text: 'Final thoughts' },
      {
        type: 'paragraph',
        text: 'Booking more meetings is mostly about making yes easy. Cut the back-and-forth, keep invites short and follow up while the lead is warm. None of this needs a new tool, just a little care at each step. Try one change this week, measure the result and keep the ones that work for your buyers.',
      },
    ],
  },
  {
    slug: 'clean-up-duplicate-contacts',
    title: 'How to Clean Up Duplicate Contacts in Your Lead Database',
    titleLines: ['How to Clean Up Duplicate Contacts', 'in Your Lead Database'],
    date: 'Apr 8, 2026',
    datetime: '2026-04-08',
    cover: 'ePostKeyboard',
    lead: 'Duplicate records split a buyer’s history across two or three entries, so nobody sees the full picture. A short monthly clean-up keeps your data honest and your outreach polite.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Duplicates creep in from everywhere: imports, web forms, event lists and reps adding contacts by hand. Each copy looks harmless, but together they lead to double emails, wrong owners and reports that count the same person twice. Buyers notice when they hear from two reps in one week.',
      },
      {
        type: 'paragraph',
        text: 'The good news is that most duplicates follow a few patterns, so a simple routine catches nearly all of them before they cause trouble.',
      },
      { type: 'image', src: notebook.src, alt: notebook.alt },
      { type: 'heading', text: 'Why clean them up at all?' },
      {
        type: 'paragraph',
        text: 'Clean data makes every other part of selling easier. Lists are more accurate, follow-ups go to the right person and your reports finally match what the team sees each day.',
      },
      {
        type: 'paragraph',
        text: 'It also protects your reputation. Sending the same message twice to one person looks careless and can push your emails toward spam. Merged records keep the whole history of calls, notes and payments in one place, so whoever picks up the conversation next knows exactly where it stands and what was promised.',
      },
      { type: 'heading', text: 'How can you do it better?' },
      {
        type: 'paragraph',
        text: 'Match on email first, then on name plus company. Review the close matches by hand before merging anything.',
      },
      {
        type: 'paragraph',
        text: 'Decide which record wins when two disagree: usually the most recently updated one. Keep notes and activity from both. Add a check to your web forms and imports so new duplicates are caught on the way in, not months later. Run the clean-up on the same day each month and keep a short log of what changed, so you can spot a source that keeps creating copies.',
      },
      { type: 'heading', text: 'Final thoughts' },
      {
        type: 'paragraph',
        text: 'A tidy lead database is not a one-off project. A small monthly routine, a clear rule for merging and a check at every entry point keep duplicates under control. Your team will trust the data again, and your buyers will hear from one person who knows their whole story instead of three who each know part of it.',
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
