// Case study text. Images are set in content/images.js.
export default {
  "label": "Case Study 02",
  "title": "From Laptop-Only to Mobile: Designing a Homeowner App for Home Construction",
  "description": "Designed the homeowner app from scratch, with a new dashboard, and adapted multiple web features to mobile.",
  "meta": {
    "Role": [
      "Lead Product Designer"
    ],
    "Domain": [
      "B2B2C"
    ],
    "Team": [
      "1 Product designer, 3 developers, 1 PM, 2 QA, Stakeholders"
    ],
    "Year": [
      "2026"
    ]
  },
  "problem": {
    "text": "The company's web platform held everything a homeowner needed: Document dashboard, raising issues, change requests, and payment plans. But it only worked on a laptop, and there was no app. Homeowners who weren't at a desk couldn't approve a document, report an issue, or check a payment, so approvals waited and updates came through calls and messages."
  },
  "process": {
    "steps": [
      {
        "number": "01",
        "title": "Understand & Prioritise",
        "text": "Reviewed the web features and homeowner needs. Chose what comes to mobile and what leads the home screen."
      },
      {
        "number": "02",
        "title": "Design & Adapt",
        "text": "Built the dashboard from scratch. Reshaped four web features for mobile."
      },
      {
        "number": "03",
        "title": "Iterate",
        "text": "Added Today's Update and Pending Approvals after review."
      },
      {
        "number": "04",
        "title": "Handoff",
        "text": "Delivered screens to developers."
      }
    ]
  },
  "stories": [
    {
      "title": "Where's my build, what happened today, what needs me?",
      "context": "A homeowner opens the app on a lunch break. In five seconds, what do they want to know, and what can they do about it?",
      "problem": "There was no homeowner app, and the laptop dashboard showed only milestone progress. It said how far along the build was, not what happened today or what needed the homeowner.",
      "before": {
        "image": "decision-1-before",
        "caption": "Web Dashboard showed only milestone progress"
      },
      "draft1": {
        "image": "decision-1-draft1",
        "caption": "Reported status but gave homeowners no news and no action",
        "tab": "Draft 1"
      },
      "draft2": {
        "image": "decision-1-draft2",
        "caption": "Decided to move the WhatsApp site update into the app",
        "tab": "Draft 2"
      },
      "final": {
        "image": "decision-1-final",
        "caption": "A homeowner sees where the build stands, what happened today, and what needs their sign-off on the first screen, and the daily update comes from one source instead of a chat.",
        "tab": "Final design"
      },
      "beforeHeading": "Before Design 01",
      "start": 0
    },
    {
      "title": "From Web to Mobile: Rethinking the Approval Experience",
      "context": "A homeowner gets an agreement to approve. On a laptop, they had the document, the actions, and the comments side by side. What do you keep when all you have is a phone?",
      "problem": "The web dashboard was a wide table with the preview, the actions, and the comments in one view. None of that fits in one phone screen, and carrying it over as it was would have meant tiny tables and a cramped layout.",
      "before": {
        "image": "decision-2-before",
        "caption": "There was no homeowner app, so every document approval meant a laptop. The web dashboard was a wide table with the preview, the actions, and the comments in one view"
      },
      "draft1": {
        "image": "decision-2-draft1",
        "caption": "First draft: Simple digital zoom that just showed pixelation.",
        "tab": "Web u"
      },
      "draft2": {
        "image": "decision-2-draft2",
        "caption": "Second draft: Video backgrounds slowed down the site too much for mobile users.",
        "tab": "draft"
      },
      "final": {
        "image": "decision-2-final",
        "caption": "Final Design: Macro-photography gallery with tactile description layers.",
        "tab": "Final design"
      },
      "beforeHeading": "Before Design 02",
      "start": 0
    },
    {
      "title": "Raising an issue from the site, in a few taps",
      "context": "The site team marks an issue resolved. The homeowner isn't sure it's fixed. What can they do from their phone?",
      "problem": "On web, issues lived in a wide table and were raised through a modal with five fields. A homeowner on site would have to get a photo from their phone onto a laptop before they could attach it, and then report the problem.",
      "before": {
        "image": "decision-3-before",
        "caption": "On web, raising an issue meant a laptop, a five-field modal, and a table to track it afterwards."
      },
      "draft1": {
        "image": "decision-3-draft1",
        "caption": "I rebuilt the feature around status, evidence, and the next step",
        "tab": "draft 1"
      },
      "draft2": {
        "image": "decision-3-draft2",
        "caption": "Second draft: Image-based nav was slow to load and hard to scan.",
        "tab": "draft 2"
      },
      "final": {
        "image": "decision-3-final",
        "caption": "Final Design: A clean, typography-first nav with subtle hover states for discovery.",
        "tab": "final design"
      },
      "beforeHeading": "Before Design 03",
      "start": 0
    },
    {
      "title": "Putting cost and schedule impact first",
      "context": "A change request comes back at 7 days and ₹20,000. Is that acceptable, and what did the last estimate say?",
      "problem": "Carrying the web panel over as a long list of seven fields, with the history inline. It would have been like-for-like, but the numbers would sit among fields a homeowner doesn't act on.",
      "before": {
        "image": "decision-4-before",
        "caption": "Original generic checkout that broke the brand's luxury spell."
      },
      "draft1": {
        "image": "decision-4-draft1",
        "caption": "First draft: Minimal branding that still felt disconnected.",
        "tab": "draft 1"
      },
      "draft2": {
        "image": "decision-4-draft2",
        "caption": "Second draft: Too many visual distractions at a critical conversion point.",
        "tab": "draft 2"
      },
      "final": {
        "image": "decision-4-final",
        "caption": "Final Design: A refined, minimal flow that retained luxury through typography and spacing.",
        "tab": "Final design"
      },
      "beforeHeading": "Before Design 04",
      "start": 0
    },
    {
      "title": "Turning a Gantt chart into a timeline a homeowner can follow",
      "context": "The project is 30% complete. A homeowner opens the timeline to see what's finished, what's happening now, and what's running late, and on web they got a Gantt chart built for planners.",
      "problem": "The web timeline was a Gantt chart: stages and tasks on the left, bars across months and weeks on the right, and arrows between dependent tasks. It showed delays as \"+4 days\" on a bar, but a homeowner had to scroll sideways across months to find a task, and nothing explained why it slipped.",
      "before": {
        "image": "decision-5-before",
        "caption": "Web timeline was a Gantt char"
      },
      "draft1": {
        "image": "decision-5-draft1",
        "caption": "First draft: Over-animated transitions that felt laggy and distracting.",
        "tab": "Draft 1"
      },
      "draft2": {
        "image": "decision-5-draft2",
        "caption": "Second draft: Too subtle, didn't provide enough feedback.",
        "tab": "Draft 2"
      },
      "final": {
        "image": "decision-5-final",
        "caption": "Final Design: Smooth, intentional motion that guides the user and adds premium polish.",
        "tab": "Final design"
      },
      "beforeHeading": "Before Design 05",
      "start": 0
    }
  ],
  "outcomes": [
    {
      "value": "60%",
      "label": "fewer Schedule-status queries",
      "detail": "\"Is it late?\" and \"why is it late?\" questions to the site team per week"
    },
    {
      "value": "90%",
      "label": "delay-reason coverage",
      "detail": "Share of delayed tasks that explain why they slipped"
    },
    {
      "value": "3x",
      "label": "faster Time to check build status",
      "detail": "Mobile timeline compared with scrolling the web Gantt chart"
    }
  ],
  "headings": {
    "process": "The Process",
    "stories": "Decision Stories",
    "outcome": "Overall Outcome",
    "storyProblem": "Problem"
  },
  "start": 0,
  "pager": [
    {
      "label": "Previous",
      "title": "Designing Document Approvals",
      "href": "/work/buildx-homes"
    },
    {
      "label": "Next",
      "title": "Coming Soon.."
    }
  ]
};
