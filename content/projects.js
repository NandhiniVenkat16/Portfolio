// cover: { file: 'cover.png', alt: '...' } with the file in assets/projects/<slug>/
const base = [
  { slug: 'buildx-homes', intro: { Role: 'UI/UX Designer', Team: 'TODO', Year: 'TODO' }, tagline: 'Approvals that move across roles and cities.', color: '#f2c14e', title: 'BuildX Homes', domain: 'Construction management', platform: ['Web', 'Mobile'],
    outcomes: [{ value: '70%', label: 'Faster approvals across 500+ documents' }],
    summary: 'End-to-end construction management, simplifying multi-level approvals across four panels and three cities.',
    tags: ['Multi-role workflows', 'Approvals'], cover: null },
  { slug: 'secureserve', intro: { Role: 'UI/UX Designer', Team: 'TODO', Year: 'TODO' }, tagline: 'Finding a service in fewer steps.', color: '#8fd3d0', title: 'SecureServe', domain: 'Service management', platform: [],
    outcomes: [{ value: '23%', label: 'Contributed to growth in platform visits' }],
    summary: 'Redesigned service discovery and cut key interactions from three clicks to one.',
    tags: ['Service discovery', 'User journeys'], cover: null },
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
