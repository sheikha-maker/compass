export type LocalOpportunityCategory = "Clinical" | "Research" | "Shadowing" | "Leadership"

export type LocalOpportunityCard = {
  name: string
  details: string[]
  link?: string
}

export type LocalOpportunityGroup = {
  id: string
  category: LocalOpportunityCategory
  title: string
  note?: string
  cards: LocalOpportunityCard[]
}

const c = (name: string, details: string[], link?: string): LocalOpportunityCard => ({ name, details, link })

export const compiledNote =
  "Compiled December 2026. Confirm dates, pay and requirements before relying on them."

export const localOpportunityGroups: LocalOpportunityGroup[] = [
  {
    id: "clinical",
    category: "Clinical",
    title: "Clinical Experience",
    note: "Pay is approximate for the Bethlehem area.",
    cards: [
      c(
        "EMT",
        [
          "About 184-hour approved course, then the NREMT exam.",
          "Age 16 to certify; most employers require 18.",
          "About $15.86–$20+/hr.",
          "Clearances: PATCH, child abuse, FBI fingerprints; driving record for ambulance roles.",
        ],
        "https://www.cetronia.org/education/become-an-emt-or-paramedic/",
      ),
      c(
        "CNA / PCT",
        [
          "CNA: approved 80+ hour program and Credentia exam ($135). PCT: often trained on the job, or about 188 hours.",
          "Age 16 to test; most hospitals and programs require 18.",
          "About $17–$22/hr.",
          "Clearances: PATCH before class, child abuse, FBI if a PA resident under 2 years, health and drug screening.",
        ],
        "https://www.goodshepherdrehab.org/careers/certified-nursing-assistant-cna-training-program/",
      ),
      c(
        "Medical Assistant",
        [
          "No PA license required; CCMA or CMA usually preferred. Bethlehem AVTS program: 227 hours.",
          "Usually 18+ with diploma or GED.",
          "About $17.79–$19.93/hr.",
          "Clearances: PATCH, child abuse, immunizations/TB; FBI may apply.",
        ],
        "https://bethlehemavts.org/?page_id=421",
      ),
      c(
        "Hospital volunteering",
        [
          "No certification. Application, interview, references and orientation.",
          "LVHN: 16+. St. Luke's: 16–18+ by department.",
          "Unpaid. Clearances, 2 non-family references and TB testing.",
        ],
        "https://www.lvhn.org/become-a-volunteer/adult-volunteer-information",
      ),
      c("Hospice volunteering", [
        "Agency training, typically 15–30 hours. 18+.",
        "St. Luke's Hospice asks that you have had no significant personal loss in the past 12 months.",
        "Unpaid. Clearances and TB test; driving check for home visits.",
      ]),
    ],
  },
  {
    id: "research",
    category: "Research",
    title: "Research",
    cards: [
      c("Independent Research / Study", [
        "Apply by the last day of classes the semester before. Honors: by midterm (e.g. March 19, 2027 for Fall–Spring).",
        "2 or 4 credits, about 8–12 hrs/week. Junior or senior standing, GPA about 2.7–3.0 by department.",
        "Meet a faculty mentor early, then submit the approval form to the Associate Dean.",
      ]),
      c("SOAR (paid stipend)", [
        "Summer: mid-March, full time for 10 weeks. Fall and spring: apply by the end of the prior semester, 8 hrs/week.",
        "Write a 3-page proposal with a faculty mentor; email it with your statement to soar@moravian.edu and submit the cover sheet.",
      ]),
      c(
        "St. Luke's Research Volunteer (unpaid)",
        [
          "Deadlines: Feb 1, April 1, Oct 1. At least 8 hrs/week.",
          "30+ credits and 3.0+ GPA. Apply online; send letter of intent, resume, 2 signed letters and transcripts to Rachel.Birk@sluhn.org.",
        ],
        "https://www.slhn.org/research/research-volunteer-program/application",
      ),
      c(
        "LVHN Research Scholar (paid)",
        [
          "June 3 – July 30, 2027; 30 hrs/week in person.",
          "Portal opens January 2027. Check right away: deadlines have varied, and one earlier cycle closed Feb 5.",
          "Rising sophomores to seniors. Skills assessment, statement, transcript, 1 letter, top 3 projects.",
        ],
        "https://www.lvhn.org/education/college-programs/research-scholar-program",
      ),
    ],
  },
  {
    id: "shadowing",
    category: "Shadowing",
    title: "Shadowing & Observation",
    cards: [
      c("St. Luke's Observer Program + HLTR 285", [
        "Rising juniors and seniors. GPA 3.25+ (3.4+ for rising seniors, summer pre-med).",
        "Deadlines: Fall July 1, Spring Nov 1, Summer March 1.",
        "At least one morning (7–11 AM) and one afternoon shift weekly. St. Luke's minimum 60 hrs; HLTR 285 minimum 100 hrs plus weekly seminar.",
        "Enroll through the Health Professions Advisor. Send letter of intent, resume, 2 letters, transcript and availability to Volunteer Services, 801 Ostrum St.",
        "Volunteers@sluhn.org, 484-526-4673.",
      ]),
      c(
        "Alumni externships",
        [
          "All class years; no minimum GPA for short shadowing. Rolling.",
          "1 day to 1 week; for-credit internships 70, 140 or 280 hrs (2, 4 or 8 credits).",
          "Use Handshake or meet the Career Center; ask about the $2,500 alumni stipend.",
          "Christina Crawford, crawfordc02@moravian.edu; Ryan Smolko, smolkor@moravian.edu.",
        ],
        "https://moravian.joinhandshake.com/",
      ),
      c(
        "Independent shadowing",
        [
          "St. Luke's short-term (1–3 days): 16+; 1 year of pre-med college to shadow an MD/DO.",
          "Private practices and LVHN: usually 18+, immunizations and TB screening. Apply 4–8 weeks ahead.",
          "St. Luke's: 484-526-4600. Health Sciences: Dr. Danielle Costanzo, costanzod@moravian.edu.",
        ],
        "https://www.slhn.org/med-ed/programs-resources/short-term-observing",
      ),
    ],
  },
  {
    id: "leadership",
    category: "Leadership",
    title: "Leadership & Campus Involvement",
    cards: [
      c(
        "Pre-Health Club",
        ["Member 1–2 hrs/month; board 2–4 hrs/week.", "Join at club fairs; elections usually late spring."],
        "https://www.moravian.edu/health-professions/pre-health-club",
      ),
      c(
        "MEDLIFE",
        [
          "Member 1–3 hrs/week; board 3–5.",
          "Join each semester; spring and rolling elections. @moravianmedlife.",
        ],
        "https://www.instagram.com/moravianmedlife/",
      ),
      c(
        "Brain Club",
        ["Member 1–2 hrs/week; board 3–5.", "Join at club fairs; contact Dr. Fox."],
        "https://www.moravian.edu/neuroscience/student-groups",
      ),
      c(
        "Rehab Sciences Club",
        ["Member 1–2 hrs/month; board 2–3 hrs/week."],
        "https://www.moravian.edu/rehab/ph-and-hs/student-leadership",
      ),
      c("Public Health Club", [
        "Member 1–2 hrs/week; board 2–4.",
        "publichealthclub@moravian.edu, @moravian_phc.",
      ]),
      c(
        "Peer Tutor / TA",
        [
          "3–8 hrs/week. B+ in the course, 3.0+ GPA recommended, faculty nomination.",
          "PASS Leaders take a practicum their first semester. Email academicsupport@moravian.edu.",
        ],
        "https://www.moravian.edu/academic-support/become-peer-educator",
      ),
      c(
        "Resident Advisor",
        ["15–20 hrs/week, full year. 2.5+ GPA, 2 references.", "Apply mid-January to early February."],
        "https://www.moravian.edu/rlh",
      ),
      c(
        "Orientation Leader",
        ["Late April training and August orientation week.", "Applications due mid-March; 2 references."],
        "https://www.moravian.edu/orientation",
      ),
      c("America Reads", [
        "4–10 hrs/week. Requires Federal Work-Study and school clearances.",
        "Hiring in August/September and January, via Handshake.",
      ]),
      c("Community Engagement Fellowships", [
        "Mentors: late August week. Fellowships: 5–10 hrs/week.",
        "Recruiting March–April; Handshake or HUB 220.",
      ]),
    ],
  },
]
