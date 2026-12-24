// cover: { file: 'cover.png', alt: '...' } with the file in assets/projects/<slug>/
const base = [
  { slug: 'buildx-homes', intro: { Role: 'UI/UX Designer', Team: 'TODO', Year: 'TODO' }, tagline: "", color: '#f2c14e', title: "3x Faster Approvals, 70% Fewer Follow-Ups: Designing Document Approvals Nobody Has to Chase", domain: "B2B | Enterprise", platform: [],
    outcomes: [{ value: '70%', label: 'Faster approvals across 500+ documents' }],
    summary: "An enterprise document dashboard that shows who holds a file, who did what, and who is next, so approvals stop depending on chasing.",
    tags: [], cover: null },
  { slug: 'homeowner-app', intro: { Role: 'UI/UX Designer', Team: 'TODO', Year: 'TODO' }, tagline: "", color: '#8fd3d0', title: "From Laptop-Only to Mobile: Designing a Homeowner App for Home Construction", domain: "B2B2C", platform: [],
    outcomes: [],
    summary: "Designed the homeowner app from scratch, with a new dashboard, and adapted multiple web features to mobile.",
    tags: [], cover: null },
  { slug: 'oncue', intro: { Role: 'Independent product development', Team: 'TODO', Year: '2026' }, independent: true, tagline: 'From an idea to a deployed product.', color: '#f29b85', title: 'OnCue', domain: 'Tracking and alerts', platform: ['Web'],
    summary: 'One place to track price drops, bookings, restocks and appointment slots across websites.',
    tags: ['Independent product', 'Claude', 'Supabase'], cover: null },
];

// Case study content. Replace TODO text per project; delete a key to hide that section.
// shots: [{ file: 'draft-1-01.png', alt: '...', caption: '...' }] in assets/projects/<slug>/
const story = () => ({
  intro: { Role: 'TODO', Team: 'TODO', Year: 'TODO' },
  overview: { Background: 'TODO', 'My role': 'TODO', Timeline: 'TODO', 'Team and stakeholders': 'TODO' },
  problem: { 'The problem': 'TODO', Users: 'TODO', 'User challenges': 'TODO', 'Business needs': 'TODO' },
  approach: { 'Design approach': 'TODO', 'User flows': 'TODO', 'Wireframes and explorations': 'TODO', 'Information architecture': 'TODO' },
  rejected: { Alternative: 'TODO', 'Why rejected': 'TODO', 'Trade-off': 'TODO' },
  outcomes: [],
  learnings: { 'What I learned': 'TODO', 'What I would improve': 'TODO', Takeaways: 'TODO' },
});
export default base.map((p) => ({ ...story(), ...p }));
