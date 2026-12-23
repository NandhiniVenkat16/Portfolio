// cover: { file: 'cover.png', alt: '...' } with the file in assets/projects/<slug>/
/* TAB SECTIONS: each project can have any number. Order here = order on the page.
   Add a section inside a project object, for example:
   tabSections: [
     iterations(),
     { heading: 'Mobile explorations', tabs: [
       { label: 'Option A', content: { Idea: '...' }, shots: [{ file: 'mobile-a-01.png', alt: '...' }] },
       { label: 'Option B', content: { Idea: '...' }, shots: [] },
     ] },
   ],
   effect: 'worry' or 'celebrate' is optional. */
const draft = (label) => ({ label, effect: 'worry', content: { Direction: 'TODO', Explored: 'TODO', 'What worked': 'TODO', 'What did not': 'TODO', 'Why reconsidered': 'TODO', Decisions: 'TODO' }, shots: [] });
const iterations = () => ({
  heading: 'Iterations and final design',
  requireFinal: true,
  tabs: [
    draft('Draft 1'),
    draft('Draft 2'),
    draft('Draft 3'),
    { label: 'Final Design', effect: 'celebrate', content: { Solution: 'TODO', 'Key decisions': 'TODO', Interactions: 'TODO', Responsive: 'TODO' }, shots: [] },
  ],
});
const base = [
  { slug: 'buildx-homes', tagline: 'Approvals that move across roles and cities.', color: '#f2c14e', title: 'BuildX Homes', domain: 'Construction management', platform: ['Web', 'Mobile'],
    outcomes: [{ value: '70%', label: 'Faster approvals across 500+ documents' }],
    summary: 'End-to-end construction management, simplifying multi-level approvals across four panels and three cities.',
    tags: ['Multi-role workflows', 'Approvals'], cover: null },
  { slug: 'secureserve', tagline: 'Finding a service in fewer steps.', color: '#8fd3d0', title: 'SecureServe', domain: 'Service management', platform: [],
    outcomes: [{ value: '23%', label: 'Contributed to growth in platform visits' }],
    summary: 'Redesigned service discovery and cut key interactions from three clicks to one.',
    tags: ['Service discovery', 'User journeys'], cover: null },
  { slug: 'oncue', independent: true, tagline: 'From an idea to a deployed product.', color: '#f29b85', title: 'OnCue', domain: 'Tracking and alerts', platform: ['Web'],
    summary: 'One place to track price drops, bookings, restocks and appointment slots across websites.',
    tags: ['Independent product', 'Claude', 'Supabase'], cover: null },
];

// Case study content. Replace TODO text per project; delete a key to hide that section.
// shots: [{ file: 'draft-1-01.png', alt: '...', caption: '...' }] in assets/projects/<slug>/
const story = () => ({
  overview: { Background: 'TODO', 'My role': 'TODO', Timeline: 'TODO', 'Team and stakeholders': 'TODO' },
  problem: { 'The problem': 'TODO', Users: 'TODO', 'User challenges': 'TODO', 'Business needs': 'TODO' },
  approach: { 'Design approach': 'TODO', 'User flows': 'TODO', 'Wireframes and explorations': 'TODO', 'Information architecture': 'TODO' },
  tabSections: [iterations()],
  rejected: { Alternative: 'TODO', 'Why rejected': 'TODO', 'Trade-off': 'TODO' },
  outcomes: [],
  learnings: { 'What I learned': 'TODO', 'What I would improve': 'TODO', Takeaways: 'TODO' },
});
export default base.map((p) => ({ ...story(), ...p }));
