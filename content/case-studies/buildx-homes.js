// Text extracted from your Case-study1.html. Images are set in content/images.js.
export default {
  "title": "3x Faster Approvals, 70% Fewer Follow-Ups: A Home Construction App Redesign",
  "live": {
    "label": "VIEW LIVE SITE",
    "url": "https://play.google.com/store/apps/details?id=com.buildx.homes&hl=en_IN"
  },
  "description": "One app for approvals, tickets, change requests and payments, replacing endless calls, emails and WhatsApp chases.",
  "meta": {
    "Role": [
      "Lead UI/UX Designer"
    ],
    "Domain": [
      "B2B2C"
    ],
    "Team": [
      "1 Lead UI/UX Designer (me), 2 Product Managers, 5 Developers, 2 QA Engineers",
      "Stakeholder: VP of Product"
    ],
    "Timeline": [
      "3 Months (2026)"
    ]
  },
  "problem": {
    "quote": "\"The existing mobile app was just a resized website. Homeowners had to use a laptop to access the features that mattered, and fell back on calls and WhatsApp for everything else.\""
  },
  "process": {
    "intro": "I followed an iterative, end-to-end product design process, transforming the existing homeowner web experience into a dedicated mobile application.",
    "steps": [
      {
        "title": "Discover & Understand",
        "text": "Aligned with the VP of Product, project managers, and internal teams to understand business goals, homeowner needs, and requirements for a dedicated mobile experience."
      },
      {
        "title": "Map & Structure",
        "text": "Studied the existing homeowner web panel, mapped key workflows, and translated requirements into mobile-first user flows and wireframes."
      },
      {
        "title": "Design & Validate",
        "text": "Presented wireframes for stakeholder review, translated approved structures into high-fidelity interfaces, and incorporated feedback through two rounds of design iterations."
      },
      {
        "title": "Refine & Iterate",
        "text": "Incorporated stakeholder feedback through multiple rounds of design iterations, revisiting layouts, interactions, and usability decisions to improve each screen and workflow."
      },
      {
        "title": "Finalize & Deliver",
        "text": "Consolidated approved designs, maintained consistency across all 67+ screens, and prepared interactive prototypes and design specifications for developer handoff."
      }
    ]
  },
  "stories": [
    {
      "title": "From Project Overview to an Actionable Dashboard",
      "context": "Transforming a milestone-focused dashboard into a space that surfaces what needs the homeowner's attention.",
      "problem": "Traders needed to see 4 different market indicators at once, but screen real estate was limited and overlapping windows caused confusion during peak volatility.",
      "before": {
        "image": "decision-1-before",
        "caption": "Legacy system used uncontrolled windows that occluded critical order data."
      },
      "draft1": {
        "image": "decision-1-draft1",
        "caption": "V1 used modals, which blocked the background data and broke the workflow.",
        "label": "Modal"
      },
      "draft2": {
        "image": "decision-1-draft2",
        "caption": "V2 used a 50/50 split, but it forced unnecessary scrolling on smaller monitors.",
        "label": "Split"
      },
      "final": {
        "image": "decision-1-final",
        "caption": "The final solution used a \"Snapping Tile\" system that allows for persistent visibility of 4 widgets.",
        "label": "Tiled"
      }
    },
    {
      "title": "Semantic Color Standards",
      "context": "Reducing cognitive load through consistent chromatic feedback.",
      "problem": "Red and Green were used inconsistently across modules, confusing traders during flash crashes where every millisecond counts.",
      "before": {
        "image": "decision-2-before",
        "caption": "Legacy colors lacked sufficient contrast and accessibility for color-blind users."
      },
      "draft1": {
        "image": "decision-2-draft1",
        "caption": "V1 used high saturation, which caused massive eye fatigue after 1 hour of use.",
        "label": "High Sat"
      },
      "draft2": {
        "image": "decision-2-draft2",
        "caption": "V2 used shapes only, which was too slow for traders used to color detection.",
        "label": "Shapes"
      },
      "final": {
        "image": "decision-2-final",
        "caption": "Final used muted semantic tones with icon reinforcement for high accessibility.",
        "label": "Accessible"
      }
    },
    {
      "title": "Data Filtering Logic",
      "context": "Refining complex queries into a natural language interface.",
      "problem": "Advanced traders were spending 45 seconds on average just to filter market history by asset type and volume.",
      "before": {
        "image": "decision-3-before",
        "caption": "30+ checkboxes and dropdowns cluttered the header area."
      },
      "draft1": {
        "image": "decision-3-draft1",
        "caption": "Sidebar used too much horizontal space, reducing chart width.",
        "label": "Sidebar"
      },
      "draft2": {
        "image": "decision-3-draft2",
        "caption": "Tags were visually messy and didn't support boolean \"NOT\" queries.",
        "label": "Tags"
      },
      "final": {
        "image": "decision-3-final",
        "caption": "Command bar allows traders to type \"BTC vol > 500\" for instant results.",
        "label": "Command"
      }
    },
    {
      "title": "Mobile Charting Interactions",
      "context": "Adapting precise desktop controls for clumsy touch gestures.",
      "problem": "Traders couldn't effectively set limit orders on mobile because the crosshair was blocked by their thumb.",
      "before": {
        "image": "decision-4-before",
        "caption": "Direct touch led to 20% mis-taps on the price axis."
      },
      "draft1": {
        "image": "decision-4-draft1",
        "caption": "Steppers were too slow for fast-moving markets.",
        "label": "Steppers"
      },
      "draft2": {
        "image": "decision-4-draft2",
        "caption": "Joystick lacked the haptic feedback needed for precision.",
        "label": "Joysticks"
      },
      "final": {
        "image": "decision-4-final",
        "caption": "The Offset Cursor puts the indicator 40px above the finger for full visibility.",
        "label": "Offset"
      }
    },
    {
      "title": "Notification Tiering System",
      "context": "Distinguishing market noise from critical execution alerts.",
      "problem": "Traders were missing actual fill orders because they were buried under hundreds of social price alerts.",
      "before": {
        "image": "decision-5-before",
        "caption": "One single bell icon for all 500+ daily notifications."
      },
      "draft1": {
        "image": "decision-5-draft1",
        "caption": "Folders required too much manual sorting and management.",
        "label": "Folders"
      },
      "draft2": {
        "image": "decision-5-draft2",
        "caption": "Removing social alerts led to users leaving the app for news.",
        "label": "Desktop Only"
      },
      "final": {
        "image": "decision-5-final",
        "caption": "Final used 3 tiers (Critical, Insight, Update) with unique sound signatures.",
        "label": "Tiers"
      }
    }
  ],
  "outcomes": [
    {
      "value": "-12%",
      "label": "Reduction in execution errors recorded during the first 3 months post-launch."
    },
    {
      "value": "+40%",
      "label": "Increase in NPS score among the 'Expert' user segment."
    },
    {
      "value": "2x",
      "label": "Faster completion time for core portfolio rebalancing tasks."
    }
  ]
};
