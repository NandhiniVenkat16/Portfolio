// Case study text. Images are set in content/images.js.
export default {
  "label": "Case Study 01",
  "title": "3x Faster Approvals, 70% Fewer Follow-Ups: Designing Document Approvals Nobody Has to Chase",
  "description": "An enterprise document dashboard that shows who holds a file, who did what, and who is next, so approvals stop depending on chasing.",
  "meta": {
    "Role": [
      "Lead Product Designer"
    ],
    "Domain": [
      "B2B | Enterprise"
    ],
    "Team": [
      "1 Product designer, 3 developers, 1 PM, 2 QA, Stakeholders"
    ],
    "Year": [
      "2025"
    ]
  },
  "problem": {
    "text": "A home construction company ran document approvals for quotations, site maps, and drawings over WhatsApp, email, and calls. The existing web app had no structured way to organise documents or their approvals.\n\n-> And nobody could answer four simple questions:\n-> Who has the document right now?\n-> Who did what, and when?\n-> Who approved or rejected it, and why?\n-> Am I the second approver?\n\nEvery unanswered question meant a follow-up call. Every delayed review pushed the construction schedule and the estimated date, created cost variance, and left homeowners confused and losing trust"
  },
  "process": {
    "steps": [
      {
        "number": "01",
        "title": "Understand",
        "text": "Met stakeholders and mapped the sequential approval flow."
      },
      {
        "number": "02",
        "title": "Compare & Ideate",
        "text": "Reviewed how Change Request and Raise Ticket handled approvals, and found they didn't fit a multi-approver flow."
      },
      {
        "number": "03",
        "title": "Design",
        "text": "Combined document preview, actions, and comments into one timeline for multi-approver workflows."
      },
      {
        "number": "04",
        "title": "Handoff",
        "text": "Collaborated with developers to implement approval states, version history, and sharing rules."
      }
    ]
  },
  "stories": [
    {
      "title": "Naming the owner in the status",
      "context": "A document is delayed. Who do you call?",
      "problem": "Documents and approvals lived entirely in WhatsApp and email, outside the product. Nobody could see a document's status or who was holding it without asking.",
      "beforeHeading": "Before Design 01",
      "start": 0,
      "before": {
        "image": "decision-1-before",
        "caption": "Approvals ran through WhatsApp and email. Nobody could see a document's status or who was holding it without asking."
      },
      "draft1": {
        "image": "decision-1-draft1",
        "caption": "Who has it?",
        "tab": "Draft 1"
      },
      "draft2": {
        "image": "decision-1-draft2",
        "caption": "",
        "tab": "Draft 2"
      },
      "final": {
        "image": "decision-1-final",
        "caption": "",
        "tab": "Final design"
      }
    },
    {
      "title": "Telling approvers where they stand in the chain",
      "context": "Alex opens his dashboard and sees a document marked \"Pending with Tom.\" Why is it in his list at all, and is he next",
      "problem": "Admin assigns all approvers upfront, a document appears in every approver's dashboard from day one. My first attempt was a \"View Approvers\" option in each row's action menu that listed the names.",
      "beforeHeading": "Before Design 02",
      "start": 2,
      "before": {
        "image": "decision-2-before",
        "caption": "Am I the second approver?"
      },
      "draft1": {
        "image": "decision-2-draft1",
        "caption": "",
        "tab": "Draft 1"
      },
      "draft2": {
        "image": "decision-2-draft2",
        "caption": "",
        "tab": "Draft 2"
      },
      "final": {
        "image": "decision-2-final",
        "caption": "Tag shown in both the approvers list and the comment timeline",
        "tab": "Final design"
      }
    },
    {
      "title": "One Timeline for the document, the conversation, and the decision",
      "context": "When an approver rejects a document, where does the reason go",
      "problem": "The initial design here would have put the mandatory rejection reason in two places, next to a separate comments feature, and forced approvers to leave the document to act on it",
      "beforeHeading": "Before Design 03",
      "start": 2,
      "before": {
        "image": "decision-3-before",
        "caption": "A rejection reason had to be recorded in both View History and Comments. After, the document preview, the action, and the reason all sit in one timeline, with the reason directly under the rejection."
      },
      "draft1": {
        "image": "decision-3-draft1",
        "caption": "",
        "tab": "Draft 1"
      },
      "draft2": {
        "image": "decision-3-draft2",
        "caption": "",
        "tab": "Draft 2"
      },
      "final": {
        "image": "decision-3-final",
        "caption": "Rejecting opens a mandatory reason field, and the reason lands directly under the rejection as a comment (rejected at 12:00, reason at 12:01).",
        "tab": "Final design"
      }
    },
    {
      "title": "Designing for the rejection loop",
      "context": "A document comes back as v3. The approver opening it has many questions before they can decide",
      "problem": "If the homeowner rejects, the whole chain restarts from Approver 1. Each new file replaced the old one, and the earlier comments, reasons, and approvals went with it. Approvers reviewing a revised document had nothing to compare it against.",
      "beforeHeading": "Before Design 04",
      "start": 2,
      "before": {
        "image": "decision-4-before",
        "caption": "Each new file replaced the old one, and the earlier comments, reasons, and approvals went with it. Approvers reviewing a revised document had nothing to compare it against."
      },
      "draft1": {
        "image": "decision-4-draft1",
        "caption": "",
        "tab": "Draft 1"
      },
      "draft2": {
        "image": "decision-4-draft2",
        "caption": "",
        "tab": "Draft 2"
      },
      "final": {
        "image": "decision-4-final",
        "caption": "Only the current version is actionable. Older versions are read-only, so no one can approve a superseded file and the audit trail stays intact.",
        "tab": "Final design"
      }
    },
    {
      "title": "The Deadline and the Alert",
      "context": "A document is due on Saturday. It's Thursday. Does the person holding it even know it's their turn?",
      "problem": "Every document gets a due date at upload, shown beside its status in the dashboard, and each approver is notified the moment it reaches their turn. Approvals keep moving without anyone chasing.",
      "beforeHeading": "Before Design 05",
      "start": 2,
      "before": {
        "image": "decision-5-before",
        "caption": "Each approver found out by being chased, and chasing is where the delays came from."
      },
      "draft1": {
        "image": "decision-5-draft1",
        "caption": "",
        "tab": "Draft 1"
      },
      "draft2": {
        "image": "decision-5-draft2",
        "caption": "",
        "tab": "Draft 2"
      },
      "final": {
        "image": "decision-5-final",
        "caption": "Due date shown in the dashboard table.",
        "tab": "Final design"
      }
    }
  ],
  "outcomes": [
    {
      "value": "95%",
      "label": "SLA compliance",
      "detail": "Share of documents finished by the deadline"
    },
    {
      "value": "1.5 days",
      "label": "Approval cycle time",
      "detail": "Elapsed time from upload to the last sign-off"
    },
    {
      "value": "80%",
      "label": "FEWER Follow-up rate",
      "detail": "Status questions per document or per week"
    }
  ],
  "headings": {
    "process": "The Process",
    "stories": "Decision Stories",
    "outcome": "Overall Outcome",
    "storyProblem": "Problem"
  }
};
