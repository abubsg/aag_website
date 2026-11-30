/**
 * ============================================================================
 * Association of ABU Geoscientists (AAG) — Editable Content Store
 * ============================================================================
 * Non-developers: Edit text, people, partners, events, or photos right here!
 * Every page on the site reads automatically from window.AAG_DATA.
 *
 * Tips:
 * - Keep quotes ("...") and commas (,) intact when editing entries.
 * - Items marked [PLACEHOLDER] should be reviewed and updated with final details.
 * - Drop Board/Exco headshots into /assets/images/board/ and update `photo`
 *   below (e.g. "assets/images/board/al-amin.jpg"). Leave `photo: ""` to show
 *   the built-in geology silhouette placeholder.
 * ============================================================================
 */

window.AAG_DATA = {
  association: {
    name: "Association of ABU Geoscientists",
    shortName: "AAG",
    tagline: "Bridging Industry, Alumni and the Department",
    inaugurationDate: "25 November 2026",
    inaugurationVenue: "Terra Bridge Hall, Tectonics Engineering Building, Jahi, Abuja",
    department: "Department of Geology, Ahmadu Bello University (ABU), Zaria",
    copyright: "© 2026 Association of ABU Geoscientists",
    heroImage: "assets/images/optimized/inaug-outdoor-plaque.jpg",
    heroAlt: "Large outdoor group of ABU Geology alumni, students, and guests gathered before the Association of ABU Geoscientists banner holding a commemorative award plaque in Abuja",
    logoLightBg: "assets/images/optimized/aag-logo-green.png",
    logoDarkBg: "assets/images/optimized/aag-logo.png"
  },

  highlights: [
    {
      number: "4",
      label: "Signature Milestones",
      description: "From our December 2025 reunion picnic to the official Abuja unveiling in November 2026."
    },
    {
      number: "Est. 1967",
      label: "Rooted in ABU Geology",
      description: "Supporting the Department of Geology, Ahmadu Bello University, Zaria to keep producing industry-ready graduates."
    },
    {
      number: "9+",
      label: "Industry & Institutional Partners",
      description: "Active collaboration across energy, mining, geotechnical engineering, and professional regulatory bodies."
    },
    {
      number: "25 Nov 2026",
      label: "Official Inauguration",
      description: "Unveiled at Terra Bridge Hall, Tectonics Engineering Building, Jahi, Abuja."
    }
  ],

  about: {
    homeSnippet:
      "The Association of ABU Geoscientists (AAG) unites graduates of the Department of Geology, Ahmadu Bello University, Zaria with leaders across Nigeria’s energy, mining, and geotechnical sectors. Officially inaugurated in Abuja on 25 November 2026, AAG champions mentorship, career readiness, and lasting support for the next generation of ABU geoscientists.",
    mission:
      "[PLACEHOLDER] To build a vibrant, supportive bridge between alumni, geoscience industry leaders, and the Department of Geology at Ahmadu Bello University, Zaria—equipping students and young graduates with practical skills, mentorship, and career pathways.",
    vision:
      "[PLACEHOLDER] To see every graduate of the Department of Geology, ABU Zaria enter the global geoscience and engineering workforce confident, ethical, and industry-ready.",
    whatWeDo: [
      {
        title: "Career & Entrepreneurship Workshops",
        description: "[PLACEHOLDER] Hosting practical workshops, technical talks, and laboratory tours that expose students and early-career alumni to mining, energy, and geotechnical practice."
      },
      {
        title: "Mentorship & Symposia",
        description: "[PLACEHOLDER] Connecting final-year students with experienced alumni for guidance on postgraduate scholarships, professional certifications, and career transitions."
      },
      {
        title: "Departmental Support",
        description: "[PLACEHOLDER] Partnering with the Department of Geology, ABU Zaria on student recognition, field-readiness initiatives, and academic-industry collaboration."
      }
    ],
    originStory: [
      "[PLACEHOLDER] The idea for the Association of ABU Geoscientists grew organically out of conversations among ABU Geology alumni who saw firsthand how much stronger students become when academia and industry walk hand in hand.",
      "What began as an informal alumni picnic in late 2025 quickly gained momentum—leading to sponsored departmental engagements in Zaria in March 2026, an online career symposium for graduating students in October 2026, and culminating in our formal unveiling and Career & Entrepreneurship Workshop at Terra Bridge Hall, Jahi, Abuja on 25 November 2026."
    ]
  },

  /* Projects & Events ordered newest first */
  projects: [
    {
      id: "inauguration-nov-2026",
      category: "inauguration",
      title: "Career and Entrepreneurship Workshop & Official Inauguration of AAG",
      date: "25 November 2026",
      venue: "Terra Bridge Hall, Tectonics Engineering Building, Jahi, Abuja",
      summary:
        "The landmark official unveiling of the Association of ABU Geoscientists, uniting senior geoscientists, academic elders, regulators, industry executives, and students for a full day of workshops, awards, laboratory tours, and fellowship.",
      highlights: [
        "Chaired by Mr. Alex Nachi Tarka, FNMGS (CEO, Lacustrine Energy).",
        "Legacy Award presented to Prof. Ibrahim Garba in honour of his enduring service and mentorship.",
        "Distinguished attendance including Head of Department Prof. Ibrahim Hamidu, Prof. Byami Jolly, and Prof. Shehu Magaji.",
        "Presence of the Presidents of the Geological Society of Nigeria (GSN), Nigerian Mining and Geosciences Society (NMGS), and NAEGE, alongside the Registrar of COMEG.",
        "Interactive industry sessions led by Kimberlite Africa, Steron Mining, and Zirconex Mining and Labs.",
        "Sponsored and co-organized with vital support from Jas Minerals Nigeria Limited, Datong Minerals, and Anjas Nigeria Limited.",
        "Recognition and appreciation of supportive alumni, graciously hosted by Engr. (Mrs.) Aisha Kawu Gombe, PhD, FNSEAE of Tectonics Engineering Group."
      ],
      cover: "assets/images/optimized/inaug-hero-group.jpg",
      photos: [
        "assets/images/optimized/inaug-hero-group.jpg",
        "assets/images/optimized/inaug-outdoor-plaque.jpg",
        "assets/images/optimized/inaug-hod-podium.jpg",
        "assets/images/optimized/inaug-tarka-award.jpg",
        "assets/images/optimized/inaug-hamidu-award.jpg",
        "assets/images/optimized/inaug-kawu-award.jpg",
        "assets/images/optimized/inaug-lab-tour.jpg",
        "assets/images/optimized/inaug-audience-hall.jpg",
        "assets/images/optimized/inaug-teg-group.jpg"
      ]
    },
    {
      id: "careers-symposium-oct-2026",
      category: "symposium",
      title: "Career Options Symposium for Final Year Students",
      date: "3 October 2026 (2:00 PM – 4:00 PM)",
      venue: "Virtual Session via Microsoft Teams",
      summary:
        "Themed \"Leveraging Your BSc in Geology: Navigating Careers, Scholarships and Opportunities After Graduation\", this interactive virtual symposium prepared final-year ABU Geology students for life after university. [PLACEHOLDER: Add additional session takeaways or attendance numbers if desired.]",
      highlights: [
        "Hosted by Prof. Ibrahim Hamidu (Head of Department, Geology, ABU Zaria).",
        "Moderated by Abubakar Garba & Fadila Adam",
        "Featured guest speakers Umar Salim, Rabi Zanna Kaloma, and Abdulhamid Omuya.",
        "Covered geoscience career tracks, mining and upstream opportunities, and postgraduate scholarship strategies."
      ],
      cover: "assets/images/optimized/symposium-flier.jpg",
      photos: [
        "assets/images/optimized/symposium-flier.jpg",
        "assets/images/optimized/symposium-teams-1.jpg",
        "assets/images/optimized/symposium-teams-2.jpg",
        "assets/images/optimized/symposium-teams-3.jpg",
        "assets/images/optimized/symposium-teams-4.jpg"
      ]
    },
    {
      id: "dept-event-mar-2026",
      category: "dept-event",
      title: "Sponsored Event at the Department of Geology, ABU Zaria",
      date: "14 March 2026 [PLACEHOLDER: Confirm exact early-2026 programme title]",
      venue: "Department of Geology, Ahmadu Bello University, Zaria",
      summary:
        "An alumni-backed departmental gathering in Zaria featuring faculty remarks, student participation certificates, and an Award of Recognition presented to Prof. Umar Abdullahi Danbatta. [PLACEHOLDER: Add programme title, sponsors, and key outcomes.]",
      highlights: [
        "Opening remarks and engagement led by Head of Department Prof. Ibrahim Hamidu.",
        //"Presentation of Award of Recognition to Prof. Umar Abdullahi Danbatta (dated 14 March 2026).",
        "Certificates presented to participating students and alumni mentors."
      ],
      cover: "assets/images/optimized/dept-group-certificates.jpg",
      photos: [
        "assets/images/optimized/dept-group-certificates.jpg",
        "assets/images/optimized/dept-guests-lineup.jpg",
        "assets/images/optimized/dept-certificate-award.jpg",
        "assets/images/optimized/dept-hod-remarks.jpg",
        "assets/images/optimized/dept-lecture-hall.jpg"
      ]
    },
    {
      id: "alumni-picnic-dec-2025",
      category: "picnic",
      title: "AAG Alumni & Student Picnic",
      date: "December 2025 (Photos captured 13 December 2025)",
      venue: "Millelium Park, Maitama District, Abuja",
      summary:
        "An informal outdoor reunion bringing ABU Geology alumni and students together for fellowship, shared meals, and early conversations that helped shape the Association of ABU Geoscientists. [PLACEHOLDER: Add picnic highlights and attendee count.]",
      highlights: [
        "Informal networking between graduating cohorts and working alumni. [PLACEHOLDER]",
        "Community games, group photography, and founding discussions for AAG. [PLACEHOLDER]"
      ],
      cover: "assets/images/optimized/picnic-grand-group.jpg",
      photos: [
        "assets/images/optimized/picnic-grand-group.jpg",
        "assets/images/optimized/picnic-standing-group.jpg",
        "assets/images/optimized/picnic-lawn-gathering.jpg",
        "assets/images/optimized/picnic-trio.jpg",
        "assets/images/optimized/picnic-quartet.jpg",
        "assets/images/optimized/picnic-duo.jpg"
      ]
    }
  ],

  galleryFilters: [
    { id: "all", label: "All Events" },
    { id: "inauguration", label: "Inauguration & Workshop (Nov 2026)" },
    { id: "symposium", label: "Careers Symposium (Oct 2026)" },
    { id: "dept-event", label: "Department Event (Mar 2026)" },
    { id: "picnic", label: "Alumni Picnic (Dec 2025)" }
  ],

  /* Gallery items: add or reorder entries here; each entry links to an optimized image */
  gallery: [
    {
      src: "assets/images/optimized/inaug-hero-group.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Alumni, students, and Prof. Ibrahim Hamidu gathered before the AAG & ABU Geology banner at Terra Bridge Hall, Abuja.",
      alt: "Group of ABU geoscientists and Prof. Ibrahim Hamidu standing outdoors before the Association of ABU Geoscientists inauguration banner"
    },
    {
      src: "assets/images/optimized/inaug-outdoor-plaque.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Celebrating the official launch of AAG outdoors with attendees holding a commemorative plaque.",
      alt: "Large outdoor group portrait of attendees holding an award plaque in front of the AAG banner in Abuja"
    },
    {
      src: "assets/images/optimized/inaug-hod-podium.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Prof. Ibrahim Hamidu, Head of the Department of Geology, ABU Zaria, delivering remarks at the podium.",
      alt: "Prof. Ibrahim Hamidu speaking into a microphone at the podium with rock and core samples on a shelf behind him"
    },
    {
      src: "assets/images/optimized/inaug-tarka-award.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Mr. Alex Nachi Tarka, FNMGS (CEO, Lacustrine Energy) and Prof. Ibrahim Hamidu during the award presentation.",
      alt: "Mr. Alex Nachi Tarka and Prof. Ibrahim Hamidu presenting a red-velvet framed plaque on stage"
    },
    {
      src: "assets/images/optimized/inaug-hamidu-award.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Presentation of the Award of Excellence in Academic Leadership to Prof. Ibrahim Hamidu.",
      alt: "Prof. Ibrahim Hamidu receiving the Award of Excellence in Academic Leadership plaque from Mr. Alex Nachi Tarka"
    },
    {
      src: "assets/images/optimized/inaug-kawu-award.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Engr. (Mrs.) Aisha Kawu Gombe, PhD, FNSEAE receiving an Award of Appreciation for hosting the event.",
      alt: "Engr. Aisha Kawu Gombe and Prof. Ibrahim Hamidu holding a framed Award of Appreciation plaque"
    },
    {
      src: "assets/images/optimized/inaug-al-amin-award.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Plaque presentation alongside Prof. Ibrahim Hamidu in front of the official launch screen.",
      alt: "Two AAG leaders holding an open award plaque case in front of the official launch backdrop"
    },
    {
      src: "assets/images/optimized/inaug-lab-tour.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Engr. Aisha Kawu leading guests through the geotechnical testing laboratory at Tectonics Engineering Group.",
      alt: "Engr. Aisha Kawu explaining geotechnical testing equipment during a laboratory tour with guests"
    },
    {
      src: "assets/images/optimized/inaug-nmgs-speaker.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Ms. Rose Chundung Ndong, FNMGS (NMGS President) addressing participants during the interactive session.",
      alt: "Guest speaker wearing glasses and red attire speaking with a microphone during the workshop"
    },
    {
      src: "assets/images/optimized/inaug-audience-hall.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "A packed Terra Bridge Hall bringing together alumni, regulators, faculty, and students.",
      alt: "Full conference hall of attendees seated in rows listening to presentations at Terra Bridge Hall"
    },
    {
      src: "assets/images/optimized/inaug-dignitaries.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Senior guests and hosts seated in the front row during the inauguration proceedings.",
      alt: "Dignitaries including Engr. Aisha Kawu seated in leather armchairs in the front row of the hall"
    },
    {
      src: "assets/images/optimized/inaug-guests-seated.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Chairman of the Occasion Mr. Alex Nachi Tarka seated beside senior geoscience leaders.",
      alt: "Two senior geoscience leaders seated side by side wearing traditional caps and lanyards"
    },
    {
      src: "assets/images/optimized/inaug-teg-group.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Group photograph outside Tectonics Engineering Group headquarters in Jahi, Abuja.",
      alt: "Male alumni and students posing in a wide line in front of the Tectonics Engineering Group sign"
    },
    {
      src: "assets/images/optimized/inaug-banner-group-1.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Organizers, guest speakers, and alumni posing indoors beneath the AAG banner.",
      alt: "Group of speakers and organizers standing together in front of the AAG inauguration banner indoors"
    },
    {
      src: "assets/images/optimized/inaug-banner-group-2.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Thumbs-up celebration with Prof. Ibrahim Hamidu, Engr. Aisha Kawu, and alumni members.",
      alt: "Smiling group of alumni, speakers, and students giving thumbs up indoors beside the AAG banner"
    },
    {
      src: "assets/images/optimized/inaug-young-geos.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Young ABU geoscientists and students engaged during the career & entrepreneurship talks.",
      alt: "Students and young geoscientists wearing conference lanyards listening intently in the hall"
    },
    {
      src: "assets/images/optimized/inaug-breakout.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Organizing committee members coordinating logistics and session materials behind the scenes.",
      alt: "Three organizing team members reviewing notes on a laptop and phones during the workshop"
    },
    {
      src: "assets/images/optimized/inaug-panel-qna.jpg",
      category: "inauguration",
      eventLabel: "Inauguration & Workshop • Nov 2026",
      caption: "Interactive audience Q&A connecting students directly with industry speakers.",
      alt: "Participant standing with a microphone asking a question while seated guests applaud"
    },

    /* Career Options Symposium */
    {
      src: "assets/images/optimized/symposium-flier.jpg",
      category: "symposium",
      eventLabel: "Careers Symposium • Oct 2026",
      caption: "Official flier for the AAG Students Symposium held on 3 October 2026 via Microsoft Teams.",
      alt: "Official green and white event flier for AAG Students Symposium featuring Prof. Ibrahim Hamidu and speakers Umar Salim, Rabi Zanna Kaloma, and Abdulhamid Omuya"
    },
    {
      src: "assets/images/optimized/symposium-teams-1.jpg",
      category: "symposium",
      eventLabel: "Careers Symposium • Oct 2026",
      caption: "Opening speaker session during the virtual Microsoft Teams symposium.",
      alt: "Screenshot of Microsoft Teams video call showing speakers and participants attending the symposium"
    },
    {
      src: "assets/images/optimized/symposium-teams-2.jpg",
      category: "symposium",
      eventLabel: "Careers Symposium • Oct 2026",
      caption: "Slide presentation on postgraduate scholarships and career opportunities.",
      alt: "Screenshot of virtual presentation slide covering scholarships and postgraduate opportunities"
    },
    {
      src: "assets/images/optimized/symposium-teams-3.jpg",
      category: "symposium",
      eventLabel: "Careers Symposium • Oct 2026",
      caption: "Industry value-chain overview shared with final-year geology students.",
      alt: "Screenshot of virtual session slide detailing geoscience roles across the industry value chain"
    },
    {
      src: "assets/images/optimized/symposium-teams-4.jpg",
      category: "symposium",
      eventLabel: "Careers Symposium • Oct 2026",
      caption: "Live Q&A and closing discussion with speakers and the Head of Department.",
      alt: "Screenshot of Microsoft Teams gallery view with speakers and Prof. Ibrahim Hamidu on video"
    },

    /* Sponsored Department Event */
    {
      src: "assets/images/optimized/dept-group-certificates.jpg",
      category: "dept-event",
      eventLabel: "Department Event • Mar 2026",
      caption: "Faculty, alumni, and students displaying certificates inside the Department of Geology, ABU Zaria.",
      alt: "Group photo of students holding certificates alongside Prof. Ibrahim Hamidu and faculty members in a decorated hall"
    },
    {
      src: "assets/images/optimized/dept-guests-lineup.jpg",
      category: "dept-event",
      eventLabel: "Department Event • Mar 2026",
      caption: "Visiting alumni and departmental leadership standing together on stage in Zaria.",
      alt: "Lineup of six faculty and alumni speakers standing in front of red and white stage drapes"
    },
    {
      src: "assets/images/optimized/dept-certificate-award.jpg",
      category: "dept-event",
      eventLabel: "Department Event • Mar 2026",
      caption: "Presentation of the Award of Recognition to Prof. Umar Abdullahi Danbatta (14 March 2026).",
      alt: "Prof. Ibrahim Hamidu and colleagues holding a framed Award of Recognition for Prof. Umar Abdullahi Danbatta"
    },
    {
      src: "assets/images/optimized/dept-hod-remarks.jpg",
      category: "dept-event",
      eventLabel: "Department Event • Mar 2026",
      caption: "Prof. Ibrahim Hamidu delivering the Head of Department’s remarks to students.",
      alt: "Prof. Ibrahim Hamidu speaking at a wooden lectern beside a projector screen displaying HOD's Remarks"
    },
    {
      src: "assets/images/optimized/dept-lecture-hall.jpg",
      category: "dept-event",
      eventLabel: "Department Event • Mar 2026",
      caption: "High table and student audience inside the lecture theatre at ABU Zaria.",
      alt: "Guests seated at the front table with students filling the tiered lecture theatre behind them"
    },

    /* Alumni Picnic */
    {
      src: "assets/images/optimized/picnic-grand-group.jpg",
      category: "picnic",
      eventLabel: "Alumni Picnic • Dec 2025",
      caption: "Full group portrait of alumni and students gathered beneath shade trees at the December 2025 picnic.",
      alt: "Large outdoor group of smiling ABU geoscience alumni and students standing and kneeling on green grass under trees"
    },
    {
      src: "assets/images/optimized/picnic-standing-group.jpg",
      category: "picnic",
      eventLabel: "Alumni Picnic • Dec 2025",
      caption: "Alumni catching up in warm afternoon light during the outdoor get-together.",
      alt: "Row of fourteen smiling alumni standing together on a grassy field at golden hour"
    },
    {
      src: "assets/images/optimized/picnic-lawn-gathering.jpg",
      category: "picnic",
      eventLabel: "Alumni Picnic • Dec 2025",
      caption: "Shared conversation and laughter on the picnic lawn.",
      alt: "Alumni seated and standing together on the lawn beneath large canopy trees"
    },
    {
      src: "assets/images/optimized/picnic-trio.jpg",
      category: "picnic",
      eventLabel: "Alumni Picnic • Dec 2025",
      caption: "Three alumni posing together on the grounds.",
      alt: "Three male alumni standing side by side outdoors in traditional attire"
    },
    {
      src: "assets/images/optimized/picnic-quartet.jpg",
      category: "picnic",
      eventLabel: "Alumni Picnic • Dec 2025",
      caption: "Friends and classmates reconnecting outdoors.",
      alt: "Four smiling alumni standing together under green trees at the picnic"
    },
    {
      src: "assets/images/optimized/picnic-duo.jpg",
      category: "picnic",
      eventLabel: "Alumni Picnic • Dec 2025",
      caption: "Portraits from an afternoon of community building.",
      alt: "Two smiling alumni standing outdoors on the lawn in front of distant trees"
    }
  ],

  boardIntro:
    "The newly inaugurated Board of Trustees provides strategic stewardship, governance oversight, and institutional continuity—ensuring the Association of ABU Geoscientists stays anchored to its founding mandate of supporting the Department of Geology and empowering young geoscientists.",

  /* Drop real portraits into /assets/images/board/ and update `photo` when ready */
  boardOfTrustees: [
    {
      name: "Name Surname",
      role: "Chair, Board of Trustees",
      bio: "[PLACEHOLDER] Distinguished ABU Geology alumnus and industry leader guiding strategic governance.",
      photo: "",
      isPlaceholder: true
    },
    {
      name: "Name Surname",
      role: "Trustee",
      bio: "[PLACEHOLDER] Senior geoscience executive championing alumni-industry collaboration.",
      photo: "",
      isPlaceholder: true
    },
    {
      name: "Name Surname",
      role: "Trustee",
      bio: "[PLACEHOLDER] Academic and professional advisor supporting departmental excellence.",
      photo: "",
      isPlaceholder: true
    },
    {
      name: "Name Surname",
      role: "Trustee",
      bio: "[PLACEHOLDER] Steward of student mentorship, ethics, and long-term endowment initiatives.",
      photo: "",
      isPlaceholder: true
    },
    {
      name: "Name Surname",
      role: "Trustee & Secretary to the Board",
      bio: "[PLACEHOLDER] Coordinating board governance, records, and institutional partnerships.",
      photo: "",
      isPlaceholder: true
    }
  ],

  executivesIntro:
    "The Executive Committee leads the day-to-day programmes, workshops, alumni outreach, and departmental partnerships of the Association of ABU Geoscientists.",

  executives: [
    {
      name: "Al Amin Garba Touru",
      role: "President",
      featured: true,
      bio: "[PLACEHOLDER] Leading the Executive Committee of the Association of ABU Geoscientists to strengthen collaboration between alumni, industry partners, and the Department of Geology, ABU Zaria.",
      photo: "",
      isPlaceholder: false
    },
    {
      name: "Name Surname",
      role: "Vice President",
      bio: "[PLACEHOLDER] Supporting executive coordination, industry outreach, and chapter programmes.",
      photo: "",
      isPlaceholder: true
    },
    {
      name: "Name Surname",
      role: "General Secretary",
      bio: "[PLACEHOLDER] Managing association communications, meeting records, and member registry.",
      photo: "",
      isPlaceholder: true
    },
    {
      name: "Name Surname",
      role: "Treasurer",
      bio: "[PLACEHOLDER] Overseeing financial stewardship, membership dues, and project sponsorships.",
      photo: "",
      isPlaceholder: true
    },
    {
      name: "Name Surname",
      role: "Public Relations Officer (PRO)",
      bio: "[PLACEHOLDER] Leading media visibility, event publicity, and alumni storytelling.",
      photo: "",
      isPlaceholder: true
    },
    {
      name: "Name Surname",
      role: "Student & Departmental Liaison",
      bio: "[PLACEHOLDER] Coordinating campus symposia, workshops, and mentorship with ABU Zaria.",
      photo: "",
      isPlaceholder: true
    }
  ],

  partners: [
    {
      name: "Lacustrine Energy",
      kind: "Industry Partner & Launch Chair",
      logo: "",
      logoAlt: ""
    },
    {
      name: "Tectonics Engineering Group",
      kind: "Host Partner • Terra Bridge Hall",
      logo: "assets/images/optimized/sponsor-tectonics.png",
      logoAlt: "Tectonics Engineering Group (TEG) logo"
    },
    {
      name: "Kimberlite Africa",
      kind: "Interactive Workshop Partner",
      logo: "",
      logoAlt: ""
    },
    {
      name: "Steron Mining",
      kind: "Interactive Workshop & SIWES Partner",
      logo: "assets/images/optimized/sponsor-steron.png",
      logoAlt: "Steron Mining Co. logo"
    },
    {
      name: "Zirconex Mining and Labs",
      kind: "Interactive Workshop & SIWES Partner",
      logo: "assets/images/optimized/sponsor-zirconex.png",
      logoAlt: "Zirconex Mining and Labs logo"
    },
    {
      name: "Jas Minerals Nigeria Limited",
      kind: "Sponsor & Event Co-Organizer",
      logo: "assets/images/optimized/sponsor-jas-minerals.png",
      logoAlt: "Jas Minerals Nigeria Limited logo"
    },
    {
      name: "Datong Minerals",
      kind: "Sponsor & Event Co-Organizer",
      logo: "assets/images/optimized/sponsor-datong.png",
      logoAlt: "Datong Industries Company Limited logo"
    },
    {
      name: "Anjas Nigeria Limited",
      kind: "Sponsor & Event Co-Organizer",
      logo: "",
      logoAlt: ""
    },
    {
      name: "Department of Geology, ABU Zaria",
      kind: "Founding Academic Home",
      logo: "assets/images/optimized/sponsor-geology-dept.png",
      logoAlt: "Department of Geology, Ahmadu Bello University Zaria crest"
    }
  ],

  /* ==========================================================================
     Our Impact on the Younger Geoscientists (SIWES & Future NYSC Placements)
     Update `studentsPlacedCount` and cohort highlights here anytime.
     ========================================================================== */
  impact: {
    studentsPlacedCount: "[PLACEHOLDER: Insert Total Number]",
    studentsPlacedLabel: "300-Level Students Placed via SIWES",
    studentsPlacedNote:
      "Undergraduates from the Department of Geology, ABU Zaria connected with hands-on industrial training (IT) placements across partner organizations.",
    stats: [
      {
        number: "300 Level",
        label: "SIWES Industrial Training",
        description: "Giving undergraduates structured industry and field experience before graduation."
      },
      {
        number: "4+",
        label: "Active Host Organizations",
        description: "Placements with Steron Mining, Zirconex Mining and Labs, NGSA, and Tectonics Engineering."
      },
      {
        number: "Next: NYSC",
        label: "Expanding to Service Year",
        description: "Broadening our placement pipeline beyond SIWES to support fresh graduates during NYSC."
      }
    ],
    siwesOverview:
      "SIWES (Students Industrial Work Experience Scheme) is a vital industrial training programme designed to give 300-level undergraduates practical industry exposure before they graduate. Through AAG’s alumni and partner network, students step directly into active mining sites, analytical laboratories, and national geological agencies—turning classroom theory into real-world competence.",
    placementHosts: [
      {
        name: "Steron Mining",
        type: "Mining & Exploration",
        logo: "assets/images/optimized/sponsor-steron.png",
        logoAlt: "Steron Mining Co. logo",
        description:
          "Providing 300-level ABU Geology IT students with direct exposure to mineral exploration workflows, field mapping, and mining operations."
      },
      {
        name: "Zirconex Mining and Labs",
        type: "Mining & Analytical Laboratories",
        logo: "assets/images/optimized/sponsor-zirconex.png",
        logoAlt: "Zirconex Mining and Labs logo",
        description:
          "Training SIWES interns in sample preparation, mineral analysis, laboratory quality procedures, and commercial geoscience testing."
      },
      {
        name: "Nigerian Geological Survey Agency (NGSA)",
        type: "National Geoscience Institution",
        logo: "",
        logoAlt: "",
        description:
          "Exposing undergraduates to national geological mapping, mineral resource documentation, geodata management, and public-sector geoscience."
      },
      {
        name: "Tectonics Engineering Group",
        type: "Construction, Engineering & Geotechnics",
        logo: "assets/images/optimized/sponsor-tectonics.png",
        logoAlt: "",
        description:
          "Growing network of alumni-led and partner organizations opening industrial training desks for emerging ABU geoscientists. [PLACEHOLDER: Add named organizations as placements expand.]"
      }
    ],
    impactsList: [
      "Secured structured SIWES / IT placement slots for 300-level ABU Geology undergraduates who previously struggled to find relevant geoscience hosts.",
      "Paired interns with practicing alumni and technical supervisors in mining, analytical laboratories, and geological survey work.",
      "Bridged the gap between academic fieldwork in Zaria and commercial industry standards ahead of final-year research and graduation.",
      "[PLACEHOLDER] Add specific cohort year breakdowns, student testimonials, or notable project outcomes here."
    ],
    nyscRoadmap: {
      title: "Looking Ahead: Expanding to NYSC Placements",
      summary:
        "While our initial focus has been 300-level SIWES industrial training placements, AAG is actively expanding this pipeline to support National Youth Service Corps (NYSC) placements for fresh ABU Geology graduates—helping young geoscientists gain meaningful PPA experience and transition smoothly into full-time careers.",
      highlights: [
        "Connecting graduating cohorts with geoscience-aligned NYSC Primary Assignment (PPA) opportunities across Nigeria.",
        "Pairing corps members with alumni mentors for professional registration (COMEG / NMGS) readiness.",
        "Inviting mining, energy, environmental, and engineering employers to pledge annual SIWES and NYSC slots."
      ]
    }
  },

  contact: {
    email: "associationofabugeoscientists@gmail.com", // [PLACEHOLDER] Replace with official AAG email address
    //emailIsPlaceholder: true,
    phone: "+234 800 000 0000", // [PLACEHOLDER] Replace with official contact phone
    //phoneIsPlaceholder: true,
    location: "Abuja & Zaria, Nigeria",
    linkedin: "https://www.linkedin.com/company/association-of-abu-geoscientists/", // [PLACEHOLDER] Replace with AAG LinkedIn page URL
    //xTwitter: "https://x.com/", // [PLACEHOLDER] Replace with AAG X/Twitter URL
    //instagram: "https://www.instagram.com/" // [PLACEHOLDER] Replace with AAG Instagram URL
  }
};
