// src/data/stories.js
// Four independent Indian-themed mystery adventure stories with fun mini-games

export const stories = [
  {
    id: "royal-necklace",
    number: "CASE 01",
    storyNum: 1,
    title: "The Mystery of the Missing Royal Necklace",
    tagline: "An antique haveli in Rajasthan. A locked bedroom. A royal heirloom vanishes.",
    setting: "Shekhawati Haveli · Rajasthan",
    location: "Chundawat Royal Haveli, Mandawa, Rajasthan",
    time: "Diwali Sangeet Evening · 9:30 PM",
    objectOfMystery: "The 200-Year-Old Navratna Royal Necklace",
    difficulty: "Easy & Casual",
    estimatedTime: "12-15 min",
    accentColor: "#f59e0b", // Warm Rajasthani saffron / antique gold
    badgeColor: "rgba(245, 158, 11, 0.15)",
    themeGradient: "linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(15, 23, 42, 0.95))",
    iconName: "Gem",
    badgeLabel: "CASE #RJ-101",

    overview:
      "During a grand pre-wedding Diwali celebration at the 180-year-old Chundawat Haveli in Rajasthan, the family's prized Navratna necklace vanished from the locked Maharani Suite. Three persons of interest had access to the private wing: Aarav Singh (the debt-ridden nephew), Meera Bai (the head caretaker), and Rajveer Rathore (the contracted event manager). Examine forensic police dossiers, cross-reference evidence sets, interrogate suspects to break false alibis, reconstruct the strict evening timeline, and execute the final judicial arrest warrant.",

    audioScript:
      "Namaste, Detective. Welcome to the historic Chundawat Haveli in Rajasthan. Tonight, while shehnai music filled the courtyards and fireworks lit the sky, disaster struck. The ancestral Navratna necklace—studded with nine royal gems—has vanished from the locked Maharani Suite. Three people had access to the private corridor: Aarav, the nephew; Meera, the caretaker; and Rajveer, the event manager. No thief could vanish into thin air. Search the room, piece together scattered clues, and find out where the necklace was hidden before dawn.",

    characters: [
      {
        id: "aarav",
        name: "Aarav Singh",
        role: "The Nephew",
        initials: "AS",
        color: "#f59e0b",
        personality: "Charming but stressed about business losses.",
        statement: "I was on the terrace taking a phone call with my business partner during the music performance. I didn't even enter the inner courtyard.",
        clue: "A silver monogrammed cufflink matching Aarav's sherwani was found near the private balcony stairs."
      },
      {
        id: "meera",
        name: "Meera Bai",
        role: "Family Caretaker",
        initials: "MB",
        color: "#10b981",
        personality: "Loyal, observant, knows every secret passage in the haveli.",
        statement: "I locked the Maharani Suite at 8:00 PM with the master brass key. Later, I saw Rajveer carrying a large decoration box toward the back exit.",
        clue: "Noticed that the antique teakwood jharokha latch was unfastened from the inside."
      },
      {
        id: "rajveer",
        name: "Rajveer Rathore",
        role: "Event Manager",
        initials: "RR",
        color: "#06b6d4",
        personality: "Professional, confident, constantly checking his wristwatch.",
        statement: "I was managing the caterers in the dining hall. I only went to the store room to fetch fresh marigold garlands.",
        clue: "His velvet flower crate had a false velvet bottom holding an empty velvet jewelry pouch."
      }
    ],

    sceneBriefing: {
      headline: "Crime Scene Inspection: Maharani Suite & Courtyard",
      description:
        "The suite door shows no signs of forced entry. The royal teakwood drawer stands slightly open, with a missing velvet box. Muddy footprints lead toward the rear jharokha window overlooking the marigold garden.",
      cluesFound: [
        "A duplicate brass key left on the vanity mirror.",
        "Muddy mojari footprints near the open balcony window.",
        "A torn piece of a royal family celebration photo.",
        "A traditional floral rangoli near the corridor has a disturbed quadrant."
      ]
    },

    challenges: [
      {
        id: "rn-c1",
        title: "Stage 1: Forensic Dossier Examination",
        type: "dossier-examination",
        description: "Examine the official police incident report, forensic lab findings, and haveli key registry. Identify and bookmark 4 critical evidentiary facts.",
        instruction: "Inspect each document tab. Read the findings and click the bookmark button to collect critical evidence into your casebook.",
        points: 100,
        requiredFindings: ["f-lock", "f-window", "f-mojari", "f-crate"],
        documents: [
          {
            id: "doc-fir",
            title: "First Information Report (F.I.R. #RJ-101/26)",
            referenceNumber: "FIR/MND/2026/092",
            timestamp: "21:45 HRS · 04 OCT",
            authority: "Mandawa Police Station · Crime Branch",
            classification: "CONFIDENTIAL // OFFICIAL RECORD",
            summary: "Report of grand larceny: Heirloom 200-year-old Navratna necklace vanished from locked 2nd-floor Maharani Suite.",
            bodyParagraphs: [
              "At 21:45 hours, during the Diwali Sangeet celebration at Chundawat Haveli, caretaker Meera Bai reported that the master suite had been broken into and the family's heirloom necklace was missing from the velvet jewelry chest.",
              "The exterior heavy brass deadbolt was locked from the outside when inspected. Initial examination by First Responding Officers revealed fine metallic shavings around the keyway, pointing to entry via an uncalibrated duplicate key rather than physical lock picking or battering."
            ],
            findings: [
              {
                id: "f-lock",
                title: "Duplicate Key Shavings on Deadbolt",
                category: "Physical Evidence",
                detail: "Brass deadbolt cylinder exhibits microscopic abrasion scratches matching a wax-cast duplicate impression key.",
                discreteConcept: "Bijective Key Mapping"
              },
              {
                id: "f-reported-time",
                title: "Initial Police Dispatch Time (21:45)",
                category: "Administrative Note",
                detail: "Emergency dispatch call logged at 21:45 when night tea was brought up.",
                discreteConcept: "Event Timestamp"
              }
            ]
          },
          {
            id: "doc-forensic",
            title: "State Forensic Lab Trace Report",
            referenceNumber: "LAB/JAI/4402",
            timestamp: "22:15 HRS · 04 OCT",
            authority: "Forensic Science Laboratory · Jaipur",
            classification: "FORENSIC EVIDENCE // LEVEL 3",
            summary: "Chemical and physical trace analysis of the bedroom suite, balcony jharokha, and courtyard ground.",
            bodyParagraphs: [
              "The suite's carved teakwood jharokha window latch was found unfastened from the interior. The balcony overlooks the secluded marigold garden hedge on the western perimeter.",
              "A trail of fresh footprints stained with traditional red alta dye (used during Diwali rangoli preparations) leads from the bedroom suite floor out through the jharokha. Forensic footwear casting established the prints as Size 9 handmade Rajasthani mojari slippers."
            ],
            findings: [
              {
                id: "f-window",
                title: "Jharokha Window Unlatched from Inside",
                category: "Entry Point",
                detail: "Interior iron latch was deliberately unbolted, creating a quiet escape and transfer route to the western courtyard.",
                discreteConcept: "Topological Route Boundary"
              },
              {
                id: "f-mojari",
                title: "Red Alta Dye Mojari Prints (Size 9)",
                category: "Forensic Footwear",
                detail: "Handmade mojari prints stained with rangoli alta dye trace an exit path down the private garden trellis.",
                discreteConcept: "Attribute Equivalence Class"
              },
              {
                id: "f-dust",
                title: "Disturbed Teakwood Drawer Dust",
                category: "Crime Scene State",
                detail: "The heirloom jewelry velvet compartment was cleared cleanly without rummaging through silver coins.",
                discreteConcept: "State Permutation"
              }
            ]
          },
          {
            id: "doc-log",
            title: "Haveli Wing Access & Staging Log",
            referenceNumber: "LOG/CHW/OCT-04",
            timestamp: "20:00 - 22:00 HRS · 04 OCT",
            authority: "Chundawat Private Security Desk",
            classification: "OPERATIONAL LOG // INTERNAL",
            summary: "Timestamped movements of caterers, decorators, and staff across the residential second floor.",
            bodyParagraphs: [
              "Security policy dictates all transport equipment taken to the residential floor must be logged. At 21:00 hours, Event Manager Rajveer Rathore checked in large wooden crate #04 ('Stage Floral Garlands') upstairs via the servant staircase.",
              "At 21:40 hours, caretaker Meera Bai accessed the residential corridor carrying a brass hot tea samovar for the Maharani, discovering the breach 5 minutes later."
            ],
            findings: [
              {
                id: "f-crate",
                title: "Crate #04 Transported Upstairs at 21:00",
                category: "Equipment Transport",
                detail: "Rajveer Rathore brought a bulky velvet flower crate upstairs to the locked suite corridor at precisely 21:00.",
                discreteConcept: "Temporal Precedence (t = 21:00)"
              },
              {
                id: "f-tea",
                title: "Meera's Service Entry at 21:40",
                category: "Staff Movement",
                detail: "Meera entered the suite corridor with evening tea at 21:40, discovering the unlocked room.",
                discreteConcept: "Temporal Precedence (t = 21:40)"
              }
            ]
          },
          {
            id: "doc-statements",
            title: "Sworn Initial Deposition Records",
            referenceNumber: "DEP/OCT-04/ALL",
            timestamp: "22:30 HRS · 04 OCT",
            authority: "Investigating Sub-Inspector · Mandawa",
            classification: "SWORN WITNESS DEPOSITIONS",
            summary: "Recorded statements of primary persons of interest present in the private wing during the Sangeet.",
            bodyParagraphs: [
              "Aarav Singh: 'I spent the entire hour on the roof terrace arguing with creditors over a textile shipment loan. My cellular phone call log will prove I was on the line.'",
              "Meera Bai: 'I locked the Maharani Suite at 20:00 with the master brass key on my sash. I was downstairs in the kitchen chopping dry fruits until 21:35.'",
              "Rajveer Rathore: 'I remained strictly inside the ground-floor banquet pavilion between 20:30 and 21:30 directing caterers. I never touched the residential staircase.'"
            ],
            findings: [
              {
                id: "f-rajveer-denial",
                title: "Rajveer's Claim of Continuous Dining Hall Presence",
                category: "Suspect Deposition",
                detail: "Rajveer swore he never left the ground-floor dining pavilion between 20:30 and 21:30.",
                discreteConcept: "Proposition P_claim"
              },
              {
                id: "f-aarav-phone",
                title: "Aarav's Terrace Phone Deposition",
                category: "Suspect Deposition",
                detail: "Aarav claims he remained isolated on the terrace on an uninterrupted phone call.",
                discreteConcept: "Proposition Q_claim"
              }
            ]
          }
        ],
        hint: "Examine all 4 document tabs. Look for the duplicate key shavings, the unlatched jharokha window, the red alta mojari prints, and the 21:00 floral crate movement.",
        evidence: {
          id: "ev-rn-1",
          storyId: "royal-necklace",
          title: "Audited Forensic Dossier (Fact Set F_0)",
          description: "Verified key physical facts: duplicate key abrasions, unbolted jharokha window, size 9 alta mojari prints, and 21:00 crate movement.",
          iconName: "FileText",
          category: "Documentary Evidence"
        }
      },
      {
        id: "rn-c2",
        title: "Stage 2: Evidence Cross-Reference & Set Sieve",
        type: "evidence-analysis",
        description: "Compare all gathered physical traces against the haveli crime scene registry. Use Set Theory to isolate genuine incriminating artifacts and eliminate planted decoys.",
        instruction: "Select ONLY genuine incriminating evidence artifacts connected to the perpetrator's break-in and discard irrelevant or planted decoys.",
        points: 100,
        requiredIds: ["item-wax", "item-thread", "item-pouch", "item-bill"],
        decoyIds: ["decoy-cufflink", "decoy-flower", "decoy-coin"],
        evidencePool: [
          {
            id: "item-wax",
            title: "Wax Key Mould Impression Flakes",
            category: "Intrusion Tool",
            description: "Paraffin wax shavings recovered behind decorator staging crates matching the master deadbolt profile.",
            relevanceReason: "Proves intentional premeditation: someone took a wax impression of the master key."
          },
          {
            id: "item-thread",
            title: "Saffron Velvet Fabric Fiber",
            category: "Forensic Trace",
            description: "Microscopic velvet textile snagged on the iron latch of the second-floor jharokha window.",
            relevanceReason: "Material matches the lining of Rajveer's floral decorator crates, proving contact with the escape route."
          },
          {
            id: "item-pouch",
            title: "Discarded Royal Velvet Wrapper",
            category: "Stolen Container",
            description: "The empty embroidered velvet wrapper of the royal necklace, dropped into the western garden shrub.",
            relevanceReason: "Confirms the necklace was removed from its case in the bedroom before being placed in a second container."
          },
          {
            id: "item-bill",
            title: "Catering Manifest Weight Discrepancy",
            category: "Documentary Proof",
            description: "Official check-in slip showing flower crate #04 returned from the upper floor weighing 450g heavier than outbound manifest.",
            relevanceReason: "Direct mathematical proof that cargo of approximately 450 grams (the exact weight of the Navratna necklace) was concealed inside the crate."
          },
          {
            id: "decoy-cufflink",
            title: "Aarav's Silver Monogram Cufflink",
            category: "Planted Decoy",
            description: "Found conspicuously at the base of the residential stairs. Dust pattern indicates it fell hours earlier during afternoon tea.",
            relevanceReason: "Misleading artifact: Aarav visited the terrace hours earlier; no matching fibers or footprints link this to the break-in."
          },
          {
            id: "decoy-flower",
            title: "Crushed Marigold Blossom",
            category: "Routine Festive Debris",
            description: "Fresh flower petal stepped on near the dining pavilion doorway.",
            relevanceReason: "Irrelevant festive decoration debris scattered throughout the haveli courtyard by guests."
          },
          {
            id: "decoy-coin",
            title: "Vintage British-Indian Silver Rupee",
            category: "Family Curio",
            description: "An antique 1920 coin found in the study desk across the hall.",
            relevanceReason: "Historical curio from a different room, completely untouched during the evening's incident."
          }
        ],
        hint: "Select the wax mould flakes, saffron velvet fiber, empty jewelry wrapper, and the catering crate weight discrepancy. Do NOT select Aarav's dropped cufflink or routine debris.",
        evidence: {
          id: "ev-rn-2",
          storyId: "royal-necklace",
          title: "Incriminating Physical Evidence Sieve (E_relevant)",
          description: "Isolated the 4 genuine artifacts linking the theft to the crate transport while filtering out planted decoys.",
          iconName: "Search",
          category: "Physical Trace Sieve"
        }
      },
      {
        id: "rn-c3",
        title: "Stage 3: Suspect Interrogation & Alibi Refutation",
        type: "suspect-interrogation",
        description: "Interrogate the three suspects under formal caution. Identify the suspect whose sworn statement is mathematically contradicted by physical evidence.",
        instruction: "Question each suspect, select the false statement, and pair it with the contradicting physical evidence.",
        points: 120,
        targetSuspectId: "rajveer",
        contradictoryStatementId: "stmt-rajveer-dining",
        targetEvidenceId: "item-bill",
        availableEvidenceClues: [
          {
            id: "item-bill",
            title: "Catering Crate Staging Log #04",
            description: "Haveli security log confirms Crate #04 was carried upstairs to the Maharani wing at 21:00 HRS by Rajveer.",
            icon: "📋"
          },
          {
            id: "item-wax",
            title: "Paraffin Wax Shavings",
            description: "Deadbolt mould wax discovered behind staging crates matching master lock profile.",
            icon: "🕯️"
          },
          {
            id: "item-cufflink",
            title: "Silver Monogrammed Cufflink",
            description: "Belonging to Aarav Singh, found at bottom of courtyard stairs.",
            icon: "✨"
          },
          {
            id: "item-fiber",
            title: "Saffron Velvet Fabric Fiber",
            description: "Microscopic fiber matching decorator sherwani recovered snagged on bedroom door lock mechanism.",
            icon: "🧵"
          }
        ],
        suspects: [
          {
            id: "aarav",
            name: "Aarav Singh (The Nephew)",
            initials: "AS",
            role: "Family Nephew · Heavy Business Debts",
            color: "#f59e0b",
            background: "Stressed nephew with major liabilities in a textile export venture. Admits being desperate for capital.",
            initialAlibi: "Pacing rooftop terrace on urgent creditor phone call (21:10 - 21:40).",
            personality: "Anxious & Defensive",
            questions: [
              {
                id: "q-aarav-where",
                prompt: "Where were you between 21:00 and 21:30 during the Sangeet?",
                questionText: "Where were you between 21:00 and 21:30 during the Sangeet?",
                statementId: "stmt-aarav-terrace",
                statementText: "I was pacing on the open rooftop terrace having an intense phone call with my bank lender in Mumbai from 21:10 until 21:40."
              },
              {
                id: "q-aarav-cufflink",
                prompt: "How did your silver monogrammed cufflink end up near the residential stairs?",
                questionText: "How did your silver monogrammed cufflink end up near the residential stairs?",
                statementId: "stmt-aarav-cufflink",
                statementText: "I lost that cufflink at 4:00 PM while helping uncle move luggage up from the courtyard. It was already missing before dinner."
              }
            ],
            statements: [
              {
                id: "stmt-aarav-terrace",
                text: "I was pacing on the open rooftop terrace having an intense phone call with my bank lender in Mumbai from 21:10 until 21:40.",
                statementText: "I was pacing on the open rooftop terrace having an intense phone call with my bank lender in Mumbai from 21:10 until 21:40.",
                variable: "P1",
                claimedTime: "21:10 - 21:40 HRS"
              },
              {
                id: "stmt-aarav-cufflink",
                text: "I lost that cufflink at 4:00 PM while helping uncle move luggage up from the courtyard. It was already missing before dinner.",
                statementText: "I lost that cufflink at 4:00 PM while helping uncle move luggage up from the courtyard. It was already missing before dinner.",
                variable: "P2",
                claimedTime: "16:00 HRS Pre-Event"
              }
            ],
            statementsOnRecord: [
              {
                id: "stmt-aarav-terrace",
                text: "I was pacing on the open rooftop terrace having an intense phone call with my bank lender in Mumbai from 21:10 until 21:40.",
                statementText: "I was pacing on the open rooftop terrace having an intense phone call with my bank lender in Mumbai from 21:10 until 21:40.",
                variable: "P1",
                claimedTime: "21:10 - 21:40 HRS"
              },
              {
                id: "stmt-aarav-cufflink",
                text: "I lost that cufflink at 4:00 PM while helping uncle move luggage up from the courtyard. It was already missing before dinner.",
                statementText: "I lost that cufflink at 4:00 PM while helping uncle move luggage up from the courtyard. It was already missing before dinner.",
                variable: "P2",
                claimedTime: "16:00 HRS Pre-Event"
              }
            ]
          },
          {
            id: "meera",
            name: "Meera Bai (The Caretaker)",
            initials: "MB",
            role: "Haveli Head Caretaker · Key Custodian",
            color: "#10b981",
            background: "Dedicated 30-year caretaker who guards haveli traditions. Possesses the only authorized master brass key.",
            initialAlibi: "Locked Maharani suite at 20:00, then stationed in pantry distributing prasad.",
            personality: "Steadfast & Forthright",
            questions: [
              {
                id: "q-meera-lock",
                prompt: "At what time did you secure the Maharani Suite, and who was present?",
                questionText: "At what time did you secure the Maharani Suite, and who was present?",
                statementId: "stmt-meera-lock",
                statementText: "I double-locked the bedroom suite at 20:00 sharp when the Maharani joined the courtyard. The master key stayed secured to my waist sash."
              },
              {
                id: "q-meera-crate",
                prompt: "Did you observe anyone unusual in the residential corridors?",
                questionText: "Did you observe anyone unusual in the residential corridors?",
                statementId: "stmt-meera-saw-crate",
                statementText: "While coming from the kitchen at 21:05, I saw Rajveer lugging a heavy wooden flower crate toward the second floor, claiming it was for bedroom garlands."
              }
            ],
            statements: [
              {
                id: "stmt-meera-lock",
                text: "I double-locked the bedroom suite at 20:00 sharp when the Maharani joined the courtyard. The master key stayed secured to my waist sash.",
                statementText: "I double-locked the bedroom suite at 20:00 sharp when the Maharani joined the courtyard. The master key stayed secured to my waist sash.",
                variable: "Q1",
                claimedTime: "20:00 HRS Lockup"
              },
              {
                id: "stmt-meera-saw-crate",
                text: "While coming from the kitchen at 21:05, I saw Rajveer lugging a heavy wooden flower crate toward the second floor, claiming it was for bedroom garlands.",
                statementText: "While coming from the kitchen at 21:05, I saw Rajveer lugging a heavy wooden flower crate toward the second floor, claiming it was for bedroom garlands.",
                variable: "Q2",
                claimedTime: "21:05 HRS Observation"
              }
            ],
            statementsOnRecord: [
              {
                id: "stmt-meera-lock",
                text: "I double-locked the bedroom suite at 20:00 sharp when the Maharani joined the courtyard. The master key stayed secured to my waist sash.",
                statementText: "I double-locked the bedroom suite at 20:00 sharp when the Maharani joined the courtyard. The master key stayed secured to my waist sash.",
                variable: "Q1",
                claimedTime: "20:00 HRS Lockup"
              },
              {
                id: "stmt-meera-saw-crate",
                text: "While coming from the kitchen at 21:05, I saw Rajveer lugging a heavy wooden flower crate toward the second floor, claiming it was for bedroom garlands.",
                statementText: "While coming from the kitchen at 21:05, I saw Rajveer lugging a heavy wooden flower crate toward the second floor, claiming it was for bedroom garlands.",
                variable: "Q2",
                claimedTime: "21:05 HRS Observation"
              }
            ]
          },
          {
            id: "rajveer",
            name: "Rajveer Rathore (Event Manager)",
            initials: "RR",
            role: "Contracted Event Coordinator · Luxury Wedding Staging",
            color: "#06b6d4",
            background: "Polished event manager from Jaipur. Had unsupervised access to all haveli wings during pre-event setup.",
            initialAlibi: "Continuous presence on ground floor banquet pavilion directing caterers (20:30 - 21:30).",
            personality: "Calculating & Articulate",
            questions: [
              {
                id: "q-rajveer-alibi",
                prompt: "Account for your exact movements between 20:30 and 21:30.",
                questionText: "Account for your exact movements between 20:30 and 21:30.",
                statementId: "stmt-rajveer-dining",
                statementText: "I remained inside the ground-floor banquet pavilion continuously between 20:30 and 21:30 directing caterers. I never touched the residential staircase."
              },
              {
                id: "q-rajveer-crates",
                prompt: "Why were staging crates moved after the celebration began?",
                questionText: "Why were staging crates moved after the celebration began?",
                statementId: "stmt-rajveer-crates",
                statementText: "All my floral crates were positioned in the main courtyard before 18:00. None of my staff moved anything upstairs during the evening."
              }
            ],
            statements: [
              {
                id: "stmt-rajveer-dining",
                text: "I remained inside the ground-floor banquet pavilion continuously between 20:30 and 21:30 directing caterers. I never touched the residential staircase.",
                statementText: "I remained inside the ground-floor banquet pavilion continuously between 20:30 and 21:30 directing caterers. I never touched the residential staircase.",
                variable: "R1",
                claimedTime: "20:30 - 21:30 HRS (Contradicted)"
              },
              {
                id: "stmt-rajveer-crates",
                text: "All my floral crates were positioned in the main courtyard before 18:00. None of my staff moved anything upstairs during the evening.",
                statementText: "All my floral crates were positioned in the main courtyard before 18:00. None of my staff moved anything upstairs during the evening.",
                variable: "R2",
                claimedTime: "18:00 HRS Staging"
              }
            ],
            statementsOnRecord: [
              {
                id: "stmt-rajveer-dining",
                text: "I remained inside the ground-floor banquet pavilion continuously between 20:30 and 21:30 directing caterers. I never touched the residential staircase.",
                statementText: "I remained inside the ground-floor banquet pavilion continuously between 20:30 and 21:30 directing caterers. I never touched the residential staircase.",
                variable: "R1",
                claimedTime: "20:30 - 21:30 HRS (Contradicted)"
              },
              {
                id: "stmt-rajveer-crates",
                text: "All my floral crates were positioned in the main courtyard before 18:00. None of my staff moved anything upstairs during the evening.",
                statementText: "All my floral crates were positioned in the main courtyard before 18:00. None of my staff moved anything upstairs during the evening.",
                variable: "R2",
                claimedTime: "18:00 HRS Staging"
              }
            ]
          }
        ],
        hint: "Select Rajveer Rathore. Click his statement claiming he remained inside the banquet pavilion continuously, and confront it with the catering crate manifest and security log proving he carried crate #04 upstairs at 21:00.",
        evidence: {
          id: "ev-rn-3",
          storyId: "royal-necklace",
          title: "Refuted Deposition & Broken Alibi",
          description: "Propositional contradiction proven: Rajveer's sworn dining alibi is mutually exclusive with physical crate delivery (P ∧ ¬P ⊢ ⊥).",
          iconName: "MessageSquare",
          category: "Alibi Refutation"
        }
      },
      {
        id: "rn-c4",
        title: "Stage 4: Crime Scene Timeline Reconstruction",
        type: "timeline-reconstruction",
        description: "Reconstruct the sequence of critical events on the Sangeet evening into strict chronological order based on causality dependencies.",
        instruction: "Move events up and down to build the sequence satisfying all witness timestamps and physical constraints.",
        points: 120,
        correctOrder: [
          {
            id: "t1",
            title: "Welcome Aarti Ceremony",
            time: "19:30 HRS",
            location: "Haveli Central Courtyard",
            suspect: "Maharani & Guests",
            description: "The Maharani is photographed wearing the authentic 9-gem Navratna royal necklace during the welcome prayer."
          },
          {
            id: "t2",
            title: "Suite Locked with Master Key",
            time: "20:00 HRS",
            location: "Maharani Suite Door",
            suspect: "Meera Bai",
            description: "Meera Bai double-locks the bedroom suite door using the family's master brass key before heading downstairs."
          },
          {
            id: "t3",
            title: "West Wing Power Fluctuation",
            time: "20:45 HRS",
            location: "West Residential Corridor",
            suspect: "Haveli Electrician",
            description: "Corridor chandelier circuits dim for 5 minutes during a blown fuse replacement, plunging the stairs into shadow."
          },
          {
            id: "t4",
            title: "Floral Crate #04 Carried Upstairs",
            time: "21:00 HRS",
            location: "Residential Staircase",
            suspect: "Rajveer Rathore",
            description: "Security desk registers Rajveer carrying a large velvet-lined floral crate upstairs to the bedroom corridor."
          },
          {
            id: "t5",
            title: "Balcony Jharokha Window Unlatched",
            time: "21:15 HRS",
            location: "Maharani Bedroom Balcony",
            suspect: "Unidentified Intruder",
            description: "The interior window latch is popped open and the empty jewelry wrapper is tossed into the garden shrub below."
          },
          {
            id: "t6",
            title: "Diwali Fireworks Conceal Stashing",
            time: "21:30 HRS",
            location: "Vintage Carriage Storehouse",
            suspect: "Culprit",
            description: "Loud fireworks begin over Mandawa. The thief carries crate #04 to the carriage shed to conceal the heirloom."
          }
        ],
        events: [
          {
            id: "t4",
            title: "Floral Crate #04 Carried Upstairs",
            time: "21:00 HRS",
            location: "Residential Staircase",
            suspect: "Rajveer Rathore",
            description: "Security desk registers Rajveer carrying a large velvet-lined floral crate upstairs to the bedroom corridor."
          },
          {
            id: "t1",
            title: "Welcome Aarti Ceremony",
            time: "19:30 HRS",
            location: "Haveli Central Courtyard",
            suspect: "Maharani & Guests",
            description: "The Maharani is photographed wearing the authentic 9-gem Navratna royal necklace during the welcome prayer."
          },
          {
            id: "t6",
            title: "Diwali Fireworks Conceal Stashing",
            time: "21:30 HRS",
            location: "Vintage Carriage Storehouse",
            suspect: "Culprit",
            description: "Loud fireworks begin over Mandawa. The thief carries crate #04 to the carriage shed to conceal the heirloom."
          },
          {
            id: "t2",
            title: "Suite Locked with Master Key",
            time: "20:00 HRS",
            location: "Maharani Suite Door",
            suspect: "Meera Bai",
            description: "Meera Bai double-locks the bedroom suite door using the family's master brass key before heading downstairs."
          },
          {
            id: "t5",
            title: "Balcony Jharokha Window Unlatched",
            time: "21:15 HRS",
            location: "Maharani Bedroom Balcony",
            suspect: "Unidentified Intruder",
            description: "The interior window latch is popped open and the empty jewelry wrapper is tossed into the garden shrub below."
          },
          {
            id: "t3",
            title: "West Wing Power Fluctuation",
            time: "20:45 HRS",
            location: "West Residential Corridor",
            suspect: "Haveli Electrician",
            description: "Corridor chandelier circuits dim for 5 minutes during a blown fuse replacement, plunging the stairs into shadow."
          }
        ],
        strictOrders: [
          ["t1", "t2", "Aarti at 19:30 must precede suite locking at 20:00."],
          ["t2", "t3", "Suite locking at 20:00 must precede 20:45 power fluctuation."],
          ["t3", "t4", "Power fluctuation at 20:45 must precede crate transport at 21:00."],
          ["t4", "t5", "Crate transport at 21:00 must precede window unlatching at 21:15."],
          ["t5", "t6", "Window breach at 21:15 must precede fireworks concealment at 21:30."]
        ],
        hint: "Order chronologically: Aarti (19:30) → Suite Locked (20:00) → Power Fluctuation (20:45) → Crate #04 Transport (21:00) → Window Unlatched (21:15) → Fireworks Stash (21:30).",
        evidence: {
          id: "ev-rn-4",
          storyId: "royal-necklace",
          title: "Topological Timeline Sequence",
          description: "DAG-validated chronological sequence proves the necklace was removed between 21:00 and 21:15.",
          iconName: "Clock",
          category: "Chronological Proof"
        }
      },
      {
        id: "rn-c5",
        title: "Stage 5: Multi-Variable Logical Elimination Matrix",
        type: "logical-deduction",
        description: "Evaluate suspect testimonies, motives, and physical access. Use check/cross deduction to eliminate impossible combinations and isolate the culprit.",
        instruction: "Click grid cells to mark crosses (eliminate) and checkmarks (confirm) for each suspect's true motive and location.",
        points: 150,
        suspects: [
          { id: "aarav", name: "Aarav Singh (Nephew)" },
          { id: "meera", name: "Meera Bai (Caretaker)" },
          { id: "rajveer", name: "Rajveer Rathore (Event Manager)" }
        ],
        attributes: [
          { id: "terrace", label: "Rooftop Terrace (Phone Alibi)" },
          { id: "kitchen", label: "Haveli Kitchen (Tea Prep)" },
          { id: "bedroom", label: "Maharani Suite (Heirloom Theft)" }
        ],
        solutionMatrix: {
          aarav: "terrace",
          meera: "kitchen",
          rajveer: "bedroom"
        },
        clues: [
          {
            id: "c1",
            text: "Telecom tower logs confirm Aarav's phone call was active on the rooftop terrace from 21:10 to 21:40 (¬Bedroom ∧ ¬Kitchen).",
            formalFormula: "Aarav ⇒ Terrace"
          },
          {
            id: "c2",
            text: "Kitchen staff verified Meera was supervising the dinner tea samovar continuously from 20:30 to 21:35 (¬Bedroom ∧ ¬Terrace).",
            formalFormula: "Meera ⇒ Kitchen"
          },
          {
            id: "c3",
            text: "Since each person was in a mutually exclusive location and the theft occurred in the Maharani Suite, the remaining suspect must be the perpetrator.",
            formalFormula: "(Aarav ⇒ Terrace) ∧ (Meera ⇒ Kitchen) ⊢ (Rajveer ⇒ Bedroom)"
          }
        ],
        hint: "Mark Aarav as Terrace, Meera as Kitchen, and Rajveer as Bedroom. Set all other intersections to cross (X).",
        evidence: {
          id: "ev-rn-5",
          storyId: "royal-necklace",
          title: "Deductive Proof Matrix",
          description: "Formal propositional resolution and elimination uniquely isolated Rajveer Rathore as the sole occupant of the suite during the theft.",
          iconName: "Award",
          category: "Deductive Resolution"
        }
      }
    ],

    conclusion: {
      title: "Case Clearance: The Missing Royal Necklace",
      prompt: "Execute Judicial Indictment: Identify the Culprit, Motive, and Incriminating Evidence",
      culprits: [
        {
          id: "rajveer",
          name: "Rajveer Rathore (Event Manager)",
          verdict: "GUILTY - PRIMARY PERPETRATOR",
          isCorrect: true,
          summary: "Rajveer manufactured a wax impression duplicate key, carried the stolen heirloom in flower crate #04 at 21:00, and attempted to conceal it in the carriage storehouse before morning departure."
        },
        {
          id: "aarav",
          name: "Aarav Singh (The Nephew)",
          verdict: "INNOCENT - EXONERATED",
          isCorrect: false,
          summary: "Aarav was verified on a continuous rooftop telephone call with his lender from 21:10 to 21:40. The cufflink was dropped hours earlier."
        },
        {
          id: "meera",
          name: "Meera Bai (The Caretaker)",
          verdict: "INNOCENT - EXONERATED",
          isCorrect: false,
          summary: "Meera remained downstairs in the kitchen supervising catering tea until 21:35 and discovered the open room at 21:40."
        }
      ],
      motives: [
        {
          id: "motive-rajveer",
          label: "Liquidate the 9 royal gems through an underground Jaipur fence to cover staging embezzlement debts",
          isCorrect: true
        },
        {
          id: "motive-aarav",
          label: "Force uncle to settle pending textile business liability debts",
          isCorrect: false
        },
        {
          id: "motive-meera",
          label: "Hide the heirloom in fear of drunk banquet guests misplacing it",
          isCorrect: false
        }
      ],
      evidences: [
        {
          id: "ev-proof-crate",
          label: "Crate #04 manifest weight discrepancy (+450g) and CCTV refutation of the 21:00 dining alibi",
          isCorrect: true
        },
        {
          id: "ev-proof-cufflink",
          label: "Aarav's silver monogram cufflink found at the bottom of the staircase",
          isCorrect: false
        },
        {
          id: "ev-proof-tea",
          label: "Brass tea samovar and dry fruits tray logged at 21:40",
          isCorrect: false
        }
      ],
      options: [
        {
          id: "rajveer",
          name: "Rajveer Rathore (Event Manager)",
          verdict: "GUILTY",
          isCorrect: true,
          summary: "Rajveer used his catering access to smuggle a duplicate key. During the fireworks, he took the necklace, hid it in flower crate #04, and stored it in the old carriage drawer before the morning departure!"
        },
        {
          id: "aarav",
          name: "Aarav Singh (The Nephew)",
          verdict: "INNOCENT",
          isCorrect: false,
          summary: "Aarav was indeed stressed about debts, but verified telecom logs prove he was on the terrace on a call. He never entered the suite."
        },
        {
          id: "meera",
          name: "Meera Bai (The Caretaker)",
          verdict: "INNOCENT",
          isCorrect: false,
          summary: "Meera Bai faithfully guarded the haveli and her timely observation of the crate movement helped break Rajveer's false alibi."
        }
      ],
      solutionBreakdown:
        "Brilliant deduction, Detective! Rajveer Rathore premeditated the heist weeks in advance. While pretending to arrange marigold flower crates for the Sangeet stage, he used a wax impression duplicate key to enter the Maharani Suite at 21:00. He placed the Navratna necklace inside the false bottom of floral crate #04 (matching the 450g manifest discrepancy), tossed the velvet wrapper out the jharokha window to simulate an exterior burglary, and hid the crate in the carriage storehouse. Discrete mathematics logic elimination, set sieving, and topological timeline reconstruction decisively closed the case!"
    }
  },

  {
    id: "ganpati-idol",
    number: "CASE 02",
    storyNum: 2,
    title: "The Secret of the Disappearing Ganpati Idol",
    tagline: "A historic wada in Pune. Ganesh Chaturthi eve. Where did Bappa go?",
    setting: "Sadashiv Peth Wada · Pune, Maharashtra",
    location: "Khadke Wada, Sadashiv Peth, Pune",
    time: "Ganesh Chaturthi Evening · 6:45 PM",
    objectOfMystery: "The Sacred Shadu Mati Ganpati Idol",
    difficulty: "Easy & Casual",
    estimatedTime: "12-15 min",
    accentColor: "#ef4444", // Festive vermillion / sindoor red & saffron
    badgeColor: "rgba(239, 68, 68, 0.15)",
    themeGradient: "linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(15, 23, 42, 0.95))",
    iconName: "Sparkles",
    badgeLabel: "CASE #MH-202",

    overview:
      "At the 120-year-old Khadke Wada in Pune, family and neighbors gathered for the sacred evening aarti on Ganesh Chaturthi. Just 20 minutes before the ceremony, the beautifully sculpted clay (Shadu Mati) Ganpati idol vanished from the floral pandal! The family is distressed, and everyone is wondering who could have moved Bappa. Four individuals were in the central courtyard: Aditya (the energetic youth festival head), Saanvi (the art student who decorated the makhar mandap), Kaka (the senior wada caretaker), and Rohan (the local sweets delivery boy who brought fresh modaks). Explore the wada, find festival items, solve shadow puzzles, trace flower petals, and solve this heartwarming mystery!",

    audioScript:
      "Detective, welcome to Khadke Wada in Pune. The air is sweet with the aroma of steamed ukadiche modaks and fragrant marigolds. But moments before the grand evening aarti, the sacred Ganpati idol has disappeared from the wooden altar! Nobody suspects ill intentions, but the idol must be found before the aarti bells ring at 7:00 PM. Four people were in the wada: young Aditya, decorator Saanvi, elder caretaker Kaka, and delivery boy Rohan. Follow the trail of durva grass, inspect the decorations, and find where Bappa was safely placed!",

    characters: [
      {
        id: "aditya",
        name: "Aditya Khadke",
        role: "Youth Festival Organiser",
        initials: "AK",
        color: "#f97316",
        personality: "Enthusiastic, talkative, coordinates the dhol-tasha troupe.",
        statement: "I was tuning the brass cymbals and coordinating the sound speakers outside on the street. I only returned when people shouted that Bappa wasn't on the altar!",
        clue: "His hands were covered with yellow gulal powder, not the red shendur from the idol."
      },
      {
        id: "saanvi",
        name: "Saanvi Joshi",
        role: "Makhar Decorator",
        initials: "SJ",
        color: "#ec4899",
        personality: "Creative art student, passionate about traditional eco-friendly decor.",
        statement: "I finished decorating the eco-friendly paper makhar at 6:15 PM. When I went to fetch fresh hibiscus flowers from the inner tulsi courtyard, the idol was still there.",
        clue: "Noticed heavy drops of rainwater dripping from the wooden ceiling beams directly above the altar."
      },
      {
        id: "kaka",
        name: "Bapurao 'Kaka' Khadke",
        role: "Wada Elder & Caretaker",
        initials: "BK",
        color: "#8b5cf6",
        personality: "Quiet, devout elder who has lived in the wada for 70 years.",
        statement: "I was checking the rear storehouse windows. The old terracotta roof tiles have been leaking since yesterday's sudden rainstorm.",
        clue: "A dry yellow pitambar cloth and a bundle of fresh Durva grass fell from his wooden walking cane."
      },
      {
        id: "rohan",
        name: "Rohan More",
        role: "Modak Delivery Boy",
        initials: "RM",
        color: "#06b6d4",
        personality: "Hasty, hardworking, on a bicycle delivering sweets across the peth.",
        statement: "I delivered the two large copper boxes of steamed modaks at 6:20 PM and took the receipt. I didn't touch anything in the prayer hall.",
        clue: "Left the back gate unlocked because his bicycle was parked in the narrow alley."
      }
    ],

    sceneBriefing: {
      headline: "Sacred Wada Mandap Inspection",
      description:
        "The decorative wooden makhar is intact, but the velvet cushion on the chowrang (wooden stool) is empty. Strange water droplets are visible on the floor, and a trail of red hibiscus petals and durva grass leads toward the wada's quiet inner prayer chamber.",
      cluesFound: [
        "A puddle of rainwater dripping from a cracked ceiling beam right above the altar.",
        "Scattered marigold and hibiscus petals heading toward the inner courtyard.",
        "A half-finished peacock rangoli near the hallway doorway.",
        "Traditional aarti brass items displaced near the old prayer shelf."
      ]
    },

    challenges: [
      {
        id: "gi-c1",
        title: "Find the Festival Puja Items",
        type: "hidden-objects",
        description: "Search the bustling wada courtyard and locate 4 traditional Ganesh festival puja items needed for the aarti.",
        instruction: "Click on the hidden festive objects to collect them.",
        sceneTheme: "wada-pandal",
        targetItems: [
          { id: "bell", name: "Brass Aarti Bell", x: 34, y: 72, hint: "Look near the copper water vessel on the low table" },
          { id: "modak", name: "Steamed Ukadiche Modak", x: 65, y: 62, hint: "Check near the banana leaf tray" },
          { id: "diya", name: "Brass Samai Lamp", x: 80, y: 40, hint: "Standing near the carved wooden pillar" },
          { id: "shankh", name: "Sacred Conch Shell", x: 22, y: 45, hint: "Resting on the wooden shelf near the incense" }
        ],
        hint: "Inspect the low tables, banana leaf offerings, pillar stands, and wooden corner shelves.",
        points: 100,
        evidence: {
          id: "ev-gi-1",
          storyId: "ganpati-idol",
          title: "Complete Aarti Set",
          description: "All ritual items are present and untouched, ruling out external burglary.",
          iconName: "Bell",
          category: "Ritual Items"
        }
      },
      {
        id: "gi-c2",
        title: "Shadow Match the Sacred Emblems",
        type: "shadow-match",
        description: "Match the traditional festival symbols with their distinct shadow silhouettes to decode the direction the idol was carried.",
        instruction: "Select the correct shadow silhouette that matches the sacred Kalash emblem.",
        options: [
          { id: "s1", label: "Coconut Kalash with Mango Leaves", isCorrect: true, symbol: "🏺" },
          { id: "s2", label: "Dhol Drum Outline", isCorrect: false, symbol: "🥁" },
          { id: "s3", label: "Festive Kite Shape", isCorrect: false, symbol: "🪁" }
        ],
        hint: "Look for the shadow with the round pot and pointed coconut top flanked by mango leaves.",
        points: 100,
        evidence: {
          id: "ev-gi-2",
          storyId: "ganpati-idol",
          title: "Shadow of the Inner Sanctuary",
          description: "Shadow silhouettes point directly toward the indoor Devghar (home temple).",
          iconName: "Sun",
          category: "Visual Clue"
        }
      },
      {
        id: "gi-c3",
        title: "Complete the Wada Peacock Rangoli",
        type: "missing-pattern",
        description: "Saanvi was decorating a vibrant Sanskar Bharati rangoli when the idol vanished. Find the missing color segment to finish the auspicious peacock design.",
        instruction: "Select the missing rangoli tile that completes the peacock feather pattern.",
        options: [
          { id: "r1", label: "Turquoise & Gold Feather Eye", isCorrect: true, symbol: "🦚" },
          { id: "r2", label: "Black Checkerboard Tile", isCorrect: false, symbol: "🏁" },
          { id: "r3", label: "Silver Starburst", isCorrect: false, symbol: "⭐" }
        ],
        hint: "Select the colorful turquoise and gold feather tile that blends into the peacock tail.",
        points: 120,
        evidence: {
          id: "ev-gi-3",
          storyId: "ganpati-idol",
          title: "Completed Peacock Rangoli",
          description: "Revealed a clean pathway untouched by outsiders.",
          iconName: "Feather",
          category: "Decorative Art"
        }
      },
      {
        id: "gi-c4",
        title: "Follow the Durva Grass & Petal Trail",
        type: "follow-trail",
        description: "Fresh 21-blade Durva grass sprigs and red hibiscus flowers were dropped in a trail across the wada corridors. Follow the trail to trace where Bappa was taken.",
        instruction: "Click the trail points in order from the Main Pandal to the destination room.",
        trailSteps: [
          { id: "w1", name: "Main Open Pandal", stepNumber: 1 },
          { id: "w2", name: "Wooden Veranda Passage", stepNumber: 2 },
          { id: "w3", name: "Tulsi Vrindavan Courtyard", stepNumber: 3 },
          { id: "w4", name: "Old Devghar (Sanctuary Room)", stepNumber: 4 }
        ],
        hint: "Follow the petals: Pandal → Veranda → Tulsi Courtyard → Old Devghar.",
        points: 120,
        evidence: {
          id: "ev-gi-4",
          storyId: "ganpati-idol",
          title: "Trail to the Inner Devghar",
          description: "The path leads directly inside the protected family Devghar, not outside the wada.",
          iconName: "Flower",
          category: "Path Evidence"
        }
      },
      {
        id: "gi-c5",
        title: "Inspect the Devghar Wooden Latch",
        type: "unlock-box",
        description: "The old teakwood door of the Devghar is closed with an ancient sliding brass pin puzzle. Slide the three brass latches in the correct harmony: Sun, Moon, and Om.",
        instruction: "Set each dial to the auspicious symbols (Sun - Om - Moon) to open the Devghar doors.",
        dials: [
          { id: "d1", options: ["Cloud", "Sun", "Star"], correct: "Sun" },
          { id: "d2", options: ["Om", "Trishul", "Swastik"], correct: "Om" },
          { id: "d3", options: ["Flame", "Moon", "Drop"], correct: "Moon" }
        ],
        hint: "The three symbols are the Sun (first), Om (middle), and Moon (third).",
        points: 150,
        evidence: {
          id: "ev-gi-5",
          storyId: "ganpati-idol",
          title: "Bappa Found Safe & Dry!",
          description: "The clay Ganpati idol was found safely seated inside the dry Devghar, covered with a soft silk cloth!",
          iconName: "Heart",
          category: "Safe Recovery"
        }
      }
    ],

    conclusion: {
      title: "The Heartwarming Wada Mystery Solved!",
      prompt: "Who moved the Ganpati idol and what was the real reason behind it?",
      options: [
        {
          id: "kaka",
          name: "Bapurao 'Kaka' (The Elder Caretaker)",
          verdict: "A PROTECTOR, NOT A THIEF",
          isCorrect: true,
          summary: "Kaka noticed heavy rainwater leaking from cracked roof tiles directly over the idol! Knowing eco-friendly Shadu clay dissolves in water, he quietly moved Bappa to the dry indoor Devghar while everyone was busy, intending to surprise them with a safe aarti!"
        },
        {
          id: "rohan",
          name: "Rohan (The Sweets Delivery Boy)",
          verdict: "INNOCENT",
          isCorrect: false,
          summary: "Rohan only came to deliver the festive modaks and rushed to make his next delivery across the peth."
        },
        {
          id: "saanvi",
          name: "Saanvi (The Decorator)",
          verdict: "INNOCENT",
          isCorrect: false,
          summary: "Saanvi had spent days creating the handmade makhar and was heartbroken when the idol vanished."
        }
      ],
      solutionBreakdown:
        "Ganpati Bappa Morya! There was no crime or theft at Khadke Wada. While everyone was absorbed in festive excitement, wise elder Kaka noticed rainwater seeping through the old tiled roof directly onto the pandal. Because the idol is sculpted from natural Shadu clay, rainwater would have melted the sacred deity before the aarti! Kaka carefully carried Bappa to the indoor family Devghar, draped him in dry silk, and was just about to announce it when the worried commotion started. The whole family embraced Kaka in gratitude, and the evening aarti was performed with double the joy and devotion!"
    }
  },

  {
    id: "mumbai-local",
    number: "CASE 03",
    storyNum: 3,
    title: "The Midnight Mystery at Mumbai Local",
    tagline: "Platform 4. The 11:45 PM slow local. A passenger's suitcase vanishes in the rush.",
    setting: "Dadar Railway Station · Mumbai",
    location: "Platform 4 & 5, Dadar Central Station, Mumbai",
    time: "Midnight Rush · 11:45 PM",
    objectOfMystery: "The Vintage Leather Suitcase with Legal Deeds",
    difficulty: "Easy & Casual",
    estimatedTime: "12-15 min",
    accentColor: "#38bdf8", // Mumbai sky blue / train blue
    badgeColor: "rgba(56, 189, 248, 0.15)",
    themeGradient: "linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(15, 23, 42, 0.95))",
    iconName: "Train",
    badgeLabel: "CASE #BOM-303",

    overview:
      "At Mumbai's iconic Dadar railway station, a tired passenger named Kabir was boarding the midnight local train with a tan leather briefcase containing irreplaceable ancestral property documents. Amidst the sudden surge of commuters running to catch the train, the suitcase vanished from the wooden bench on Platform 4! Four people were nearby during the commotion: Kabir himself, Nisha (a college student heading home with heavy textbooks), Sameer (the busy cutting-chai stall owner), and Vikram (a licensed railway red-shirt porter). As the station detective, investigate the platform, piece together torn railway tickets, match station baggage, and locate the suitcase before the last train departs!",

    audioScript:
      "Attention please, Detective! The continuous hum of local trains, tea vendor shouts of 'Garam Chai', and echoing station announcements fill midnight at Dadar Station. Passenger Kabir has lost his tan leather suitcase with crucial family property documents during the boarding scramble on Platform 4. Was it mistakenly picked up, taken by a thief, or safely set aside? Four people were on the spot: Kabir, student Nisha, tea vendor Sameer, and coolie Vikram. Search the luggage carts, assemble torn suburban tickets, and solve the mystery before the station clears!",

    characters: [
      {
        id: "kabir",
        name: "Kabir Sen",
        role: "The Distressed Passenger",
        initials: "KS",
        color: "#38bdf8",
        personality: "Nervous, exhausted after a long working day, clutching a half-empty tea cup.",
        statement: "I placed the briefcase on the green wooden bench right beside me while buying a cutting chai. When the train arrived and the crowd rushed, I turned around and it was gone!",
        clue: "Had an identical tan luggage tag marked 'KS - FLAT 402'."
      },
      {
        id: "nisha",
        name: "Nisha Rao",
        role: "College Student",
        initials: "NR",
        color: "#a855f7",
        personality: "Alert architecture student carrying a large black drawing portfolio cylinder.",
        statement: "I was sitting on the opposite bench reviewing my blueprints. I saw a porter carrying several bags toward the luggage parcel booth right after the train departed.",
        clue: "Noticed a brass buckle matching the suitcase near the station water cooler."
      },
      {
        id: "sameer",
        name: "Sameer 'Chaiwala'",
        role: "Tea Stall Owner",
        initials: "SC",
        color: "#f59e0b",
        personality: "Brisk, cheerful, sees hundreds of commuters every hour.",
        statement: "Kabir paid me a 20-rupee note, drank his tea in a hurry, and ran toward the train compartment when the whistle blew, leaving his bench in a rush.",
        clue: "Found Kabir's dropped spectacle case under the tea stall counter."
      },
      {
        id: "vikram",
        name: "Vikram Yadav",
        role: "Licensed Railway Porter (Coolie #42)",
        initials: "VY",
        color: "#ef4444",
        personality: "Strong, honest, proud of his 15 years serving Mumbai commuters.",
        statement: "I saw an unattended bag on the bench as the train doors closed. When no passenger claimed it, I followed strict railway protocol.",
        clue: "Badge #42 was logged in the Station Master's lost-and-found registry at 11:52 PM."
      }
    ],

    sceneBriefing: {
      headline: "Platform 4 Investigation Scene",
      description:
        "The green bench on Platform 4 is empty, save for an abandoned newspaper and a half-torn railway cardboard ticket. A cutting chai glass rests on the edge. Footprints of rubber chappals and porter boots criss-cross near the yellow safety line.",
      cluesFound: [
        "A torn Mumbai suburban local train ticket on the platform floor.",
        "A dropped luggage brass key tag labeled 'KS'.",
        "Multiple baggage bags stacked on the station porter trolley.",
        "An official entry logged in the platform register."
      ]
    },

    challenges: [
      {
        id: "ml-c1",
        title: "Spot the Suitcase Among Station Luggage",
        type: "hidden-objects",
        description: "Multiple bags are stacked on the railway platform luggage cart. Spot and identify Kabir's tan leather suitcase with the brass lock buckle.",
        instruction: "Find the 4 specific items scattered on the platform cart.",
        sceneTheme: "railway-platform",
        targetItems: [
          { id: "suitcase", name: "Tan Leather Suitcase", x: 45, y: 55, hint: "Look on the lower level of the luggage cart" },
          { id: "tag", name: "Brass Name Tag", x: 70, y: 75, hint: "Dropped near the wooden cart wheel" },
          { id: "ticket", name: "Torn Train Ticket Slip", x: 25, y: 80, hint: "On the platform floor near the yellow line" },
          { id: "torch", name: "Railway Signal Torch", x: 85, y: 35, hint: "Hanging on the platform column hook" }
        ],
        hint: "Check the luggage cart, platform floor, and station column hooks.",
        points: 100,
        evidence: {
          id: "ev-ml-1",
          storyId: "mumbai-local",
          title: "Kabir's Identified Luggage",
          description: "Matched the tan leather suitcase with Kabir's exact brass monogram tag.",
          iconName: "Briefcase",
          category: "Identified Property"
        }
      },
      {
        id: "ml-c2",
        title: "Assemble the Torn Local Ticket",
        type: "jigsaw",
        description: "A torn suburban train ticket was found on the platform. Reconstruct the pieces into a single valid Mumbai local pass to verify the train timing.",
        instruction: "Click on any two ticket pieces to swap their positions until the railway ticket is fully assembled.",
        initialPieces: [
          { id: "p3", label: "Bottom: 'CLASS II - DADAR TO BORIVALI'", correctPos: 2 },
          { id: "p1", label: "Top: 'CENTRAL RAILWAY - SUBURBAN'", correctPos: 0 },
          { id: "p4", label: "Footer: 'VALID FOR 1 HOUR - FARE RS 10'", correctPos: 3 },
          { id: "p2", label: "Middle: '11:45 PM SLOW LOCAL - TKT #9812'", correctPos: 1 }
        ],
        hint: "Header comes first (Top: Central Railway), then Train Timing (11:45 PM), then Destination (Dadar to Borivali), then Fare Footer.",
        points: 120,
        evidence: {
          id: "ev-ml-2",
          storyId: "mumbai-local",
          title: "Reconstructed 11:45 PM Ticket",
          description: "Confirms Kabir's exact boarding time and train direction (Borivali Slow Local).",
          iconName: "Ticket",
          category: "Travel Record"
        }
      },
      {
        id: "ml-c3",
        title: "Match the Railway Platform Footprints",
        type: "shadow-match",
        description: "Two sets of footprints lead from the green bench: rubber chappals and porter boots. Match the correct porter boot sole pattern to trace who moved the bag.",
        instruction: "Select the rugged boot tread pattern matching railway porter Vikram's official boots.",
        options: [
          { id: "f1", label: "Heavy Duty Luggage Porter Boot Sole", isCorrect: true, symbol: "🥾" },
          { id: "f2", label: "Pointed Formal Leather Shoe", isCorrect: false, symbol: "👞" },
          { id: "f3", label: "High Heel Sandal Mark", isCorrect: false, symbol: "👠" }
        ],
        hint: "Select the heavy-duty boot tread marked with porter traction grooves.",
        points: 100,
        evidence: {
          id: "ev-ml-3",
          storyId: "mumbai-local",
          title: "Porter Footprint Verification",
          description: "Footprints belong to an authorized railway porter, not an anonymous pickpocket.",
          iconName: "Footprints",
          category: "Forensic Tracking"
        }
      },
      {
        id: "ml-c4",
        title: "Sequence the Platform Rush Events",
        type: "arrange-clues",
        description: "Arrange the rapid succession of midnight events on Platform 4 in the correct order to discover what actually took place.",
        instruction: "Click on two cards to swap them into the correct timeline order (1 to 4).",
        initialItems: [
          { id: "e3", label: "Crowd rushes; Kabir boards moving train without looking back", correctPos: 2, time: "11:47 PM" },
          { id: "e1", label: "Kabir orders cutting chai and sets suitcase on bench", correctPos: 0, time: "11:40 PM" },
          { id: "e4", label: "Porter notices unattended bag and carries it to Station Master", correctPos: 3, time: "11:50 PM" },
          { id: "e2", label: "Whistle blows as 11:45 PM Borivali local enters Platform 4", correctPos: 1, time: "11:45 PM" }
        ],
        hint: "Tea ordering (11:40 PM) → Train arrives (11:45 PM) → Boarding rush (11:47 PM) → Porter safeguard (11:50 PM).",
        points: 120,
        evidence: {
          id: "ev-ml-4",
          storyId: "mumbai-local",
          title: "Platform Event Timeline",
          description: "Proves Kabir forgot his own bag in the rush, and porter Vikram immediately safeguarded it.",
          iconName: "Clock",
          category: "Timeline Log"
        }
      },
      {
        id: "ml-c5",
        title: "Unlock the Station Master's Vault Locker",
        type: "unlock-box",
        description: "The Station Master deposited the bag in Platform 4's Lost & Found safe. Enter the 3-letter station abbreviation code for Dadar (D - D - R) to open the locker.",
        instruction: "Set the three letter dials to spell Dadar's official railway code (D - D - R).",
        dials: [
          { id: "d1", options: ["C", "B", "D", "M"], correct: "D" },
          { id: "d2", options: ["D", "A", "O", "T"], correct: "D" },
          { id: "d3", options: ["R", "L", "S", "K"], correct: "R" }
        ],
        hint: "The three dials must spell the letters: D, D, R.",
        points: 150,
        evidence: {
          id: "ev-ml-5",
          storyId: "mumbai-local",
          title: "Suitcase Safely Retrieved!",
          description: "The suitcase was safely retrieved from Locker DDR with all property deeds completely untouched!",
          iconName: "CheckCircle",
          category: "Case Resolved"
        }
      }
    ],

    conclusion: {
      title: "The Mumbai Local Mystery Solved!",
      prompt: "What really happened to Kabir's suitcase on Platform 4?",
      options: [
        {
          id: "vikram",
          name: "Vikram (Honest Porter #42)",
          verdict: "HONEST GUARDIAN, NOT A THIEF",
          isCorrect: true,
          summary: "In the frantic Mumbai rush, Kabir boarded the local train forgetting his bag on the bench. Porter Vikram spotted the unattended bag, followed railway safety rules, and handed it directly to the Station Master's safe locker!"
        },
        {
          id: "sameer",
          name: "Sameer (Tea Stall Vendor)",
          verdict: "INNOCENT",
          isCorrect: false,
          summary: "Sameer was busy serving tea to dozens of commuters and simply witnessed Kabir rushing away."
        },
        {
          id: "nisha",
          name: "Nisha (College Student)",
          verdict: "INNOCENT",
          isCorrect: false,
          summary: "Nisha was studying her blueprints and her sharp eye helped pinpoint the porter's direction."
        }
      ],
      solutionBreakdown:
        "Outstanding work, Detective! Mumbai local trains move with breathtaking speed, and commuters often misplace bags in the rush. Kabir panicked thinking a thief had snatched his ancestral property deeds. But Mumbai's spirit of honesty prevailed: licensed porter Vikram Yadav noticed the forgotten suitcase within minutes, whistled to see if the passenger was nearby, and dutifully deposited it with Station Master Sharma in Locker DDR. Kabir was called from the next station and happily collected his documents with immense gratitude!"
    }
  },

  {
    id: "haunted-haveli",
    number: "CASE 04",
    storyNum: 4,
    title: "The Haunted Haveli Mystery",
    tagline: "An abandoned village manor. Eerie midnight lights. Ghost or human trick?",
    setting: "Bhairavgarh Village Haveli · Maharashtra",
    location: "Kadam Wada & Manor, Bhairavgarh Village, Western Ghats",
    time: "Midnight Inquest · 12:00 AM",
    objectOfMystery: "The Mysterious Midnight White Apparition",
    difficulty: "Easy & Casual",
    estimatedTime: "12-15 min",
    accentColor: "#a855f7", // Mystical twilight violet / lantern purple
    badgeColor: "rgba(168, 85, 247, 0.15)",
    themeGradient: "linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(15, 23, 42, 0.95))",
    iconName: "Eye",
    badgeLabel: "CASE #MS-404",

    overview:
      "Deep in the misty hills of Bhairavgarh village, villagers avoid the 150-year-old abandoned Kadam Haveli after sundown. Every midnight, an eerie glowing white shadow floats past the top-floor jharokha windows, accompanied by the clanking of iron chains! Real estate developers want to demolish the haveli, while locals believe the ancestral spirit protects the grounds. Four individuals are linked to the haveli: Dev (a brave local villager), Tara (a wildlife photographer trying to capture the phantom on film), Bhaskar (the reclusive elderly caretaker), and Raghav (the grandson of the original builder). Armed with your detective flashlight, enter the haveli, find hidden artifacts, connect glowing constellations, and uncover the clever human secret behind the haunting!",

    audioScript:
      "A chilling breeze rustles the dry leaves outside the abandoned Kadam Haveli, Detective. The village clock strikes midnight. Suddenly, a pale glowing figure appears in the upper stone balcony, floating between arches as eerie sounds echo across the valley! Is it truly the restless spirit of the old zamindar, or has someone engineered an ingenious illusion? Four people know this haveli: villager Dev, photographer Tara, caretaker Bhaskar, and grandson Raghav. Switch on your flashlight, explore the secret passageways, and reveal the truth before fear consumes the village!",

    characters: [
      {
        id: "dev",
        name: "Dev Shinde",
        role: "Local Villager",
        initials: "DS",
        color: "#f59e0b",
        personality: "Brave, curious, wants to prove to his village that ghosts don't exist.",
        statement: "I camped outside with my torch last night. The light always appears at exactly 12:05 AM and always moves from east to west across the top balcony.",
        clue: "Noticed a smell of kerosene oil and battery acid near the haveli cellar."
      },
      {
        id: "tara",
        name: "Tara Sen",
        role: "Wildlife Photographer",
        initials: "TS",
        color: "#06b6d4",
        personality: "Sharp-eyed, carries high-zoom telephoto lenses and tripods.",
        statement: "My camera captured long-exposure shots of the windows. The glowing shape has sharp, geometric straight edges—not a misty organic phantom!",
        clue: "Her photos show a thin nylon wire stretched between two stone gargoyles."
      },
      {
        id: "bhaskar",
        name: "Bhaskar Kaka",
        role: "Old Caretaker",
        initials: "BK",
        color: "#10b981",
        personality: "Superstitious, fiercely loyal to the ancestral family memory.",
        statement: "The spirits are angry because city builders want to tear down our heritage home to build luxury resort hotels! The ghost only scares away the land survey team.",
        clue: "Had grease on his fingers and a receipt for a high-intensity projector lamp."
      },
      {
        id: "raghav",
        name: "Raghav Kadam",
        role: "The Grandson (Mechanical Engineer)",
        initials: "RK",
        color: "#a855f7",
        personality: "Quiet, brilliant inventor, passionate about preserving cultural heritage.",
        statement: "I live in Pune but visit every weekend to catalog my grandfather's old books and vintage machinery in the attic.",
        clue: "A notebook in his jacket pocket contains sketches of pulleys, optical mirrors, and clockwork timers."
      }
    ],

    sceneBriefing: {
      headline: "Midnight Haveli Attic Exploration",
      description:
        "The abandoned attic is covered in cobwebs and dust, but several patches on the wooden floor show recent footprints. A beam of moonlight cuts through a broken jharokha window, illuminating an old brass magic lantern projector mounted on a clockwork track.",
      cluesFound: [
        "A kerosene projector lamp with an automated mechanical clock timer.",
        "A translucent white silk cloth attached to a nylon pulley wire.",
        "An old gramophone speaker linked to a wind chime that sounds like clanking chains.",
        "Legal demolition survey notices from a commercial resort firm."
      ]
    },

    challenges: [
      {
        id: "hh-c1",
        title: "Search the Dark Attic with Flashlight",
        type: "hidden-objects",
        description: "Move your flashlight across the dark, spooky attic to find 4 suspicious items that explain the ghost illusion.",
        instruction: "Use your flashlight to search the dark room and click on the 4 hidden mechanical items.",
        sceneTheme: "haunted-attic",
        hasFlashlight: true,
        targetItems: [
          { id: "lantern", name: "Brass Projector Lantern", x: 30, y: 48, hint: "Check near the tall wooden tripod in the corner" },
          { id: "pulley", name: "Nylon Wire & Pulley Wheel", x: 75, y: 25, hint: "Look high near the wooden ceiling rafters" },
          { id: "cloth", name: "Phosphorescent White Silk", x: 55, y: 65, hint: "Draped over the antique wooden trunk" },
          { id: "speaker", name: "Sound Chime Speaker", x: 80, y: 72, hint: "Hidden behind the old dusty mirror" }
        ],
        hint: "Move the flashlight beam to inspect the rafters, tripod, wooden trunk, and corner mirror.",
        points: 100,
        evidence: {
          id: "ev-hh-1",
          storyId: "haunted-haveli",
          title: "Mechanical Projection Rig",
          description: "Found an elaborate optical projection rig with nylon wires and timed sound chimes in the attic.",
          iconName: "Eye",
          category: "Illusion Mechanism"
        }
      },
      {
        id: "hh-c2",
        title: "Connect the Glowing Constellation Dots",
        type: "connect-dots",
        description: "A mysterious glowing cipher is carved into the attic wall. Connect the glowing numbered dots in order (1 to 6) to reveal the secret emblem of the haveli.",
        instruction: "Click on dot 1, then dot 2, and so forth in sequence to connect the constellation lines.",
        dots: [
          { id: 1, x: 50, y: 15, label: "1" },
          { id: 2, x: 80, y: 35, label: "2" },
          { id: 3, x: 70, y: 75, label: "3" },
          { id: 4, x: 30, y: 75, label: "4" },
          { id: 5, x: 20, y: 35, label: "5" },
          { id: 6, x: 50, y: 50, label: "6" }
        ],
        hint: "Connect the numbered dots in order: 1 → 2 → 3 → 4 → 5 → 6 to reveal the ancient crest.",
        points: 100,
        evidence: {
          id: "ev-hh-2",
          storyId: "haunted-haveli",
          title: "Haveli Architect's Crest",
          description: "Revealed the seal of Master Engineer Kadam, famous for building mechanical clock towers.",
          iconName: "Shield",
          category: "Architectural Secret"
        }
      },
      {
        id: "hh-c3",
        title: "Match the Haveli Artifact Pairs",
        type: "match-pairs",
        description: "Test your memory! Flip the antique wooden cards to match pairs of haveli items used to create the ghostly special effects.",
        instruction: "Flip cards to find matching pairs (Lantern, Pulley, Silk, and Chime). Complete in few moves!",
        cards: [
          { id: "c1", pairId: "lantern", name: "Projector Lantern", symbol: "🏮" },
          { id: "c2", pairId: "pulley", name: "Pulley Wire", symbol: "⚙️" },
          { id: "c3", pairId: "silk", name: "White Silk", symbol: "🧣" },
          { id: "c4", pairId: "chime", name: "Wind Chime", symbol: "🔔" },
          { id: "c5", pairId: "lantern", name: "Projector Lantern", symbol: "🏮" },
          { id: "c6", pairId: "pulley", name: "Pulley Wire", symbol: "⚙️" },
          { id: "c7", pairId: "silk", name: "White Silk", symbol: "🧣" },
          { id: "c8", pairId: "chime", name: "Wind Chime", symbol: "🔔" }
        ],
        hint: "Remember the card positions as you flip them. Match all 4 pairs.",
        points: 120,
        evidence: {
          id: "ev-hh-3",
          storyId: "haunted-haveli",
          title: "Complete Special Effects Inventory",
          description: "All components of the midnight 'phantom' have been accounted for physically.",
          iconName: "Grid",
          category: "Artifact Matching"
        }
      },
      {
        id: "hh-c4",
        title: "Reconstruct the Broken Blueprints",
        type: "jigsaw",
        description: "Torn pieces of the haveli blueprints were discarded in the fireplace. Assemble the 4 pieces to reveal the secret rooftop mirror mechanism.",
        instruction: "Click on any two blueprint fragments to swap their positions until the blueprint is whole.",
        initialPieces: [
          { id: "b2", label: "Piece 2: 'CONCAVE MIRROR ANGLE 45 DEGREE'", correctPos: 1 },
          { id: "b4", label: "Piece 4: 'PROJECTS LIGHT TO JHAROKHA BALCONY'", correctPos: 3 },
          { id: "b1", label: "Piece 1: 'HAVELI ROOF ILLUSION SYSTEM - 1920'", correctPos: 0 },
          { id: "b3", label: "Piece 3: 'CLOCKWORK PULLEY DRIVES SILK ACROSS ARCHES'", correctPos: 2 }
        ],
        hint: "Header piece 1 goes first, then mirror angle piece 2, then pulley piece 3, and balcony output piece 4.",
        points: 120,
        evidence: {
          id: "ev-hh-4",
          storyId: "haunted-haveli",
          title: "Antique Illusion Blueprint",
          description: "Detailed schematics showing how a simple lantern and silk cloth create a floating apparition.",
          iconName: "FileText",
          category: "Mechanical Blueprint"
        }
      },
      {
        id: "hh-c5",
        title: "Follow the Lantern Code to the Secret Room",
        type: "unlock-box",
        description: "A secret door behind the library bookshelf is unlocked by aligning the 3 colored lanterns: Amber, Emerald, and Ruby.",
        instruction: "Align the lantern colors to Amber - Emerald - Ruby to slide open the bookcase door.",
        dials: [
          { id: "d1", options: ["Amber", "Sapphire", "Amethyst"], correct: "Amber" },
          { id: "d2", options: ["Topaz", "Emerald", "Quartz"], correct: "Emerald" },
          { id: "d3", options: ["Ruby", "Diamond", "Onyx"], correct: "Ruby" }
        ],
        hint: "Set dial 1 to Amber, dial 2 to Emerald, and dial 3 to Ruby.",
        points: 150,
        evidence: {
          id: "ev-hh-5",
          storyId: "haunted-haveli",
          title: "Grandfather's Heritage Workshop",
          description: "The secret room contains the master controls and a signed letter explaining the true purpose of the ghost illusion.",
          iconName: "Key",
          category: "Secret Room Revealed"
        }
      }
    ],

    conclusion: {
      title: "The Haunted Haveli Mystery Solved!",
      prompt: "Who created the midnight ghost illusion in the haveli, and what was their noble motivation?",
      options: [
        {
          id: "raghav",
          name: "Raghav Kadam (Grandson & Engineer)",
          verdict: "HERITAGE PROTECTOR, NOT A GHOST",
          isCorrect: true,
          summary: "Raghav created the illusion using his grandfather's vintage clockwork projector and silk pulleys to frighten away corrupt resort builders who were attempting to illegally demolish the 150-year-old heritage haveli!"
        },
        {
          id: "bhaskar",
          name: "Bhaskar Kaka (The Caretaker)",
          verdict: "INNOCENT HELPER",
          isCorrect: false,
          summary: "Bhaskar only bought the kerosene oil to keep the lanterns running at Raghav's request."
        },
        {
          id: "dev",
          name: "Dev (The Local Villager)",
          verdict: "INNOCENT",
          isCorrect: false,
          summary: "Dev truly wanted to protect the village and his midnight observations provided key clues."
        }
      ],
      solutionBreakdown:
        "Case Closed with Flying Colors, Detective! There was no supernatural phantom in Bhairavgarh. When corrupt resort builders fabricated forged sale deeds to demolish this architectural marvel, engineer grandson Raghav used his grandfather's vintage 1920s optical projection system. By using a clockwork-driven kerosene lantern, angled concave mirrors, and glowing phosphorescent silk gliding on a silent nylon wire, he created the illusion of a floating white phantom every midnight. The greedy land survey crew was terrified and fled the village! With your evidence, the district heritage committee stepped in to declare the haveli a protected historical monument, saving the village's pride and heritage forever!"
    }
  },

  // =========================================================================
  // CASE 05: THE CRYPTIC LEDGER OF CHARMINAR
  // =========================================================================
  {
    id: "charminar-diamond",
    number: "CASE 05",
    storyNum: 5,
    title: "The Cryptic Ledger of Charminar",
    tagline: "Old City Hyderabad. A Mughal gemstone kothi. The 80-carat 'Noor-e-Nizam' Golconda diamond disappears.",
    setting: "Laad Bazaar · Hyderabad",
    location: "Mirza Gemstone Kothi, Old City, Hyderabad",
    time: "Eid Milad Gathering · 9:30 PM",
    objectOfMystery: "The 80-Carat 'Noor-e-Nizam' Golconda Diamond",
    difficulty: "Medium / Detective",
    estimatedTime: "15-18 min",
    accentColor: "#06b6d4",
    badgeColor: "rgba(6, 182, 212, 0.15)",
    themeGradient: "linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(15, 23, 42, 0.95))",
    iconName: "Gem",
    badgeLabel: "CASE #HYD-505",

    overview:
      "At the historic Mirza Gemstone Kothi near Hyderabad's iconic Charminar, an Eid gathering was underway when the owner discovered that the priceless 80-carat 'Noor-e-Nizam' Golconda diamond had vanished from the antique steel vault. The safe door was locked, but the jewel on the velvet cushion had been replaced by a synthetic cubic zirconia stone! Four individuals were present in the inner kothi: Farooq (master gem appraiser), Zeenat (niece and head accountant), Zameer (antique jewelry courier), and Imtiaz (family security head). Inspect the vault, decipher the Urdu-Persian Abjad ledger cipher, sequence the power outage timeline, and unmask the gem swapper!",

    audioScript:
      "Aadaab, Detective. Welcome to the historic lanes of Laad Bazaar in the shadow of Charminar. Tonight, amidst the aroma of biryani and sheermal, a daring heist took place inside the Mirza Kothi. The ancestral 80-carat Noor-e-Nizam diamond—mined from the legendary Golconda mines—has been swapped with a synthetic glass replica. The vault locks were untouched, meaning an insider with cryptographic knowledge committed the crime. Interrogate Farooq, Zeenat, Zameer, and Imtiaz, decode the ledger ciphers, and reclaim the royal jewel before it leaves Hyderabad.",

    characters: [
      {
        id: "farooq",
        name: "Farooq Qureshi",
        role: "Master Gem Appraiser",
        initials: "FQ",
        color: "#06b6d4",
        personality: "Scholarly, soft-spoken, wears vintage jeweler's loupes.",
        statement: "I stepped out to drink Irani chai at Nimrah Cafe opposite Charminar from 9:15 to 9:45 PM. Check my paid cash receipt!",
        clue: "A microscopic synthetic diamond polishing burr was found in the pocket of his raw silk sherwani."
      },
      {
        id: "zeenat",
        name: "Zeenat Begum",
        role: "Family Bookkeeper",
        initials: "ZB",
        color: "#10b981",
        personality: "Meticulous mathematician who maintains the numerical ledgers.",
        statement: "I was updating the inventory ledger in the mezzanine office when the chandeliers flickered out at 9:30 PM.",
        clue: "Noticed a torn cipher page torn from the daily transaction register."
      },
      {
        id: "zameer",
        name: "Zameer Mirza",
        role: "Antiques Courier",
        initials: "ZM",
        color: "#f59e0b",
        personality: "Restless, constantly checking courier shipping tracking on his phone.",
        statement: "I only delivered the velvet presentation case from Secunderabad at 9:00 PM and waited in the foyer.",
        clue: "Left damp umbrella droplets leading only to the reception foyer, corroborating his entry."
      },
      {
        id: "imtiaz",
        name: "Imtiaz Khan",
        role: "Head of Kothi Security",
        initials: "IK",
        color: "#8b5cf6",
        personality: "Former police sub-inspector with strict protocol habits.",
        statement: "The electronic siren was silenced from the internal panel using the emergency code known only to the appraiser.",
        clue: "Found the breaker box latch wiped with chemical solvent to erase thumbprints."
      }
    ],

    sceneBriefing: {
      headline: "Crime Scene Inspection: Nizam Vault & Laad Bazaar Mezzanine",
      description:
        "The heavy teak-encased safe shows zero external scratches. The display cushion holds a diamond that fails the specific gravity test. A Persian ledger fragment lies near the Persian carpet rug.",
      cluesFound: [
        "Synthetic cubic zirconia duplicate left on the safe velvet cushion.",
        "A torn Abjad numerical substitution cipher fragment.",
        "Nimrah Cafe cash receipt timestamped 9:18 PM with a takeaway order.",
        "Solvent-wiped master circuit breaker in the basement passage."
      ]
    },

    challenges: [
      {
        id: "c5-c1",
        title: "Forensic Triage of the Gem Vault",
        type: "crime-scene",
        description: "Equip forensic tools to uncover hidden physical traces inside the Mirza Kothi vault room.",
        instruction: "Select the UV Blacklight, Magnifier, or Fingerprint Duster and inspect all 4 crime scene hotspots.",
        sceneTheme: "vault-room",
        hotspots: [
          {
            id: "safe-cushion",
            name: "Velvet Safe Display Cushion",
            x: 52,
            y: 48,
            requiredTool: "magnifier",
            forensicFinding: "Under 10x magnification, synthetic zirconia facet rounding and glue residue are clearly visible.",
            clueUnlocked: "Synthetic Duplicate Confirmation"
          },
          {
            id: "circuit-breaker",
            name: "Basement Power Breaker Box",
            x: 22,
            y: 65,
            requiredTool: "uv_light",
            forensicFinding: "UV light reveals solvent residue and a partial fluorescent thumbprint on the manual trip lever.",
            clueUnlocked: "Deliberate Circuit Trip"
          },
          {
            id: "keypad-console",
            name: "Cryptographic Dial Tumbler",
            x: 74,
            y: 40,
            requiredTool: "fingerprint",
            forensicFinding: "Powder dusting lifts partial print dustings on numerals 4, 8, and 0.",
            clueUnlocked: "Safe Combination Digits"
          },
          {
            id: "mezzanine-desk",
            name: "Accountant's Teak Desk",
            x: 82,
            y: 75,
            requiredTool: "magnifier",
            forensicFinding: "A torn scrap of Abjad numerical substitution paper with an encoded word was pressed into the blotter.",
            clueUnlocked: "Abjad Cipher Scrap"
          }
        ],
        hint: "Use the Magnifier on the display cushion and desk, UV light on the circuit breaker, and Fingerprint duster on the safe dial.",
        points: 100,
        evidence: {
          id: "ev-c5-1",
          storyId: "charminar-diamond",
          title: "Synthetic Zirconia & Solvents",
          description: "Microscopic analysis proves the stone left in the vault was a synthetic fake, placed while the power breaker was tripped.",
          iconName: "Gem",
          category: "Physical Evidence"
        }
      },
      {
        id: "c5-c2",
        title: "Decipher the Nizam Ledger Code",
        type: "cipher-decoding",
        description: "Decrypt the numerical substitution cipher found in the ledger to reveal the secret keyword.",
        instruction: "Decrypt the ciphertext 'RMDEP KSPGSREI 80' using a shift of k = 4 backwards in the alphabet.",
        cipherText: "RMDEP KSPGSREI 80",
        plainText: "NIZAM GOLCONDA 80",
        shiftKey: 4,
        cipherType: "Caesar Modular Shift (Z/26Z)",
        keyClue: "The cipher shifts letters forward by 4 positions. Shift each letter back by 4 (R -> N, M -> I, D -> Z).",
        hint: "The first word starts with N and refers to the historic rulers of Hyderabad (NIZAM).",
        points: 120,
        evidence: {
          id: "ev-c5-2",
          storyId: "charminar-diamond",
          title: "Decoded Nizam Ledger Keyword",
          description: "The decoded phrase 'NIZAM GOLCONDA 80' unlocks the private ledger documenting Farooq's appraisal custody.",
          iconName: "Key",
          category: "Documentary Proof"
        }
      },
      {
        id: "c5-c3",
        title: "Reconstruct the Blackout Timeline",
        type: "timeline-reconstruction",
        description: "Arrange the crime events into strict chronological order using witness statements and breaker logs.",
        instruction: "Order the 4 sequence cards from earliest to latest based on verified clock times.",
        events: [
          {
            id: "e-courier",
            time: "9:00 PM",
            location: "Kothi Foyer",
            title: "Courier Delivers Presentation Case",
            description: "Zameer arrives in rain, hands velvet box to Imtiaz, and waits in the foyer."
          },
          {
            id: "e-cafe",
            time: "9:18 PM",
            location: "Nimrah Cafe",
            title: "Farooq Orders Takeaway Chai",
            description: "Cash register logs Farooq purchasing tea to go; he leaves the cafe at 9:21 PM."
          },
          {
            id: "e-breaker",
            time: "9:29 PM",
            location: "Basement Breaker",
            title: "Circuit Breaker Tripped",
            description: "Main power tripped manually, plunging the vault corridor into 6 minutes of total darkness."
          },
          {
            id: "e-swap",
            time: "9:33 PM",
            location: "Nizam Vault",
            title: "Synthetic Stone Swapped",
            description: "The emergency alarm is bypassed from inside the vault and the fake stone is deposited."
          }
        ],
        strictOrders: [
          ["e-courier", "e-cafe", "Courier arrived at 9:00 PM before Farooq walked to the cafe."],
          ["e-cafe", "e-breaker", "Farooq's takeaway purchase (9:18 PM) occurred before the 9:29 PM blackout."],
          ["e-breaker", "e-swap", "The stone was swapped inside the vault during the blackout at 9:33 PM."]
        ],
        correctOrder: [
          { id: "e-courier", time: "9:00 PM", location: "Kothi Foyer", title: "Courier Delivers Presentation Case", description: "Zameer arrives in rain, hands velvet box to Imtiaz, and waits in the foyer." },
          { id: "e-cafe", time: "9:18 PM", location: "Nimrah Cafe", title: "Farooq Orders Takeaway Chai", description: "Cash register logs Farooq purchasing tea to go; he leaves the cafe at 9:21 PM." },
          { id: "e-breaker", time: "9:29 PM", location: "Basement Breaker", title: "Circuit Breaker Tripped", description: "Main power tripped manually, plunging the vault corridor into 6 minutes of total darkness." },
          { id: "e-swap", time: "9:33 PM", location: "Nizam Vault", title: "Synthetic Stone Swapped", description: "The emergency alarm is bypassed from inside the vault and the fake stone is deposited." }
        ],
        hint: "Start with the 9:00 PM courier delivery, then Farooq's cafe tea order, then the 9:29 PM blackout.",
        points: 130,
        evidence: {
          id: "ev-c5-3",
          storyId: "charminar-diamond",
          title: "Verified Blackout Timeline",
          description: "Proves that Farooq had left Nimrah Cafe by 9:21 PM and was unaccounted for during the 9:29 PM blackout.",
          iconName: "Clock",
          category: "Timeline Analysis"
        }
      },
      {
        id: "c5-c4",
        title: "Interrogate Appraiser Farooq Qureshi",
        type: "suspect-interrogation",
        description: "Interrogate the suspects and catch Farooq in a formal propositional logic contradiction.",
        instruction: "Question the suspects, select Farooq's claim about sitting at the cafe, and refute it with the cafe takeaway receipt.",
        targetSuspectId: "farooq",
        contradictoryStatementId: "stmt-farooq-1",
        targetEvidenceId: "clue-takeaway-receipt",
        suspects: [
          {
            id: "farooq",
            name: "Farooq Qureshi",
            role: "Master Gem Appraiser",
            initialAlibi: "Sat drinking tea at Nimrah Cafe for 30 minutes straight.",
            personality: "Nervous jeweler hiding a secret diamond burr.",
            questions: [
              { id: "q-fq-1", questionText: "Did you sit inside Nimrah Cafe the entire time between 9:15 and 9:45 PM?" },
              { id: "q-fq-2", questionText: "Why was a synthetic diamond polishing burr found in your sherwani?" }
            ],
            statementsOnRecord: [
              {
                id: "stmt-farooq-1",
                variable: "P",
                claimedTime: "9:15 - 9:45 PM",
                statementText: "I sat at table #4 in Nimrah Cafe drinking Irani chai and talking with the waiter for 30 continuous minutes."
              },
              {
                id: "stmt-farooq-2",
                variable: "Q",
                claimedTime: "9:45 PM",
                statementText: "I only returned to the kothi after hearing the shouting about the missing diamond."
              }
            ]
          },
          {
            id: "zeenat",
            name: "Zeenat Begum",
            role: "Family Bookkeeper",
            initialAlibi: "Working in the mezzanine office.",
            personality: "Truthful and detailed.",
            questions: [
              { id: "q-zb-1", questionText: "Did you see anyone enter the basement electrical room?" }
            ],
            statementsOnRecord: [
              {
                id: "stmt-zeenat-1",
                variable: "R",
                claimedTime: "9:28 PM",
                statementText: "I saw someone carrying a flashlight toward the basement stairs right before the lights died."
              }
            ]
          }
        ],
        availableEvidenceClues: [
          { id: "clue-takeaway-receipt", title: "Nimrah Cafe Takeaway Slip (Issued at 9:18 PM for 'Tea-to-Go')", icon: "🧾" },
          { id: "clue-umbrella-stand", title: "Dry Umbrella in Stand", icon: "☂️" }
        ],
        hint: "Select Farooq's statement claiming he sat in the cafe for 30 minutes, and contrast it with the Takeaway Slip proving he left with tea-to-go.",
        points: 150,
        evidence: {
          id: "ev-c5-4",
          storyId: "charminar-diamond",
          title: "Farooq's Broken Alibi",
          description: "Farooq lied about sitting at the cafe: he ordered takeaway and returned to the kothi right before the power cut.",
          iconName: "FileText",
          category: "Contradiction Proven"
        }
      },
      {
        id: "c5-c5",
        title: "Solve the Kothi Logic Matrix",
        type: "logical-deduction",
        description: "Complete the logical deduction matrix matching suspects to their exact locations during the 9:29 PM blackout.",
        instruction: "Mark cells: ✕ (Eliminate) or ✓ (Confirm). Exactly one suspect occupies each location.",
        suspects: [
          { id: "farooq", name: "Farooq Qureshi", role: "Appraiser" },
          { id: "zeenat", name: "Zeenat Begum", role: "Bookkeeper" },
          { id: "zameer", name: "Zameer Mirza", role: "Courier" },
          { id: "imtiaz", name: "Imtiaz Khan", role: "Security Head" }
        ],
        attributes: [
          { id: "vault", label: "Safe Vault Room" },
          { id: "office", label: "Mezzanine Office" },
          { id: "foyer", label: "Reception Foyer" },
          { id: "corridor", label: "Main Corridor" }
        ],
        clues: [
          { text: "Zeenat was in the mezzanine office checking ledgers.", formalFormula: "Location(Zeenat) = Office" },
          { text: "Zameer waited in the reception foyer next to the front doors.", formalFormula: "Location(Zameer) = Foyer" },
          { text: "Imtiaz was inspecting the main corridor when the lights went out.", formalFormula: "Location(Imtiaz) = Corridor" },
          { text: "By process of elimination, the remaining person in the safe vault was Farooq.", formalFormula: "Location(Farooq) = Vault" }
        ],
        solutionMatrix: {
          farooq: "vault",
          zeenat: "office",
          zameer: "foyer",
          imtiaz: "corridor"
        },
        hint: "Confirm Zeenat in the Office, Zameer in the Foyer, Imtiaz in the Corridor, which leaves Farooq alone in the Vault.",
        points: 150,
        evidence: {
          id: "ev-c5-5",
          storyId: "charminar-diamond",
          title: "Logic Matrix Conviction",
          description: "Deductive proof establishes Farooq Qureshi as the sole person physically inside the Nizam safe vault room during the heist.",
          iconName: "CheckCircle",
          category: "Mathematical Proof"
        }
      }
    ],

    conclusion: {
      correctSuspectId: "farooq",
      title: "The Charminar Diamond Heist Solved!",
      prompt: "Who stole the 80-carat Noor-e-Nizam diamond from the safe, and how was their alibi disproven?",
      options: [
        {
          id: "farooq",
          name: "Farooq Qureshi (Master Gem Appraiser)",
          verdict: "GUILTY OF GEM REPLACEMENT HEIST",
          isCorrect: true,
          summary: "Farooq manufactured a synthetic cubic zirconia replica in advance, tripped the basement breaker, and swapped the stones in the vault while claiming he was drinking chai across the street!"
        },
        {
          id: "zeenat",
          name: "Zeenat Begum (Bookkeeper)",
          verdict: "EXONERATED & INNOCENT",
          isCorrect: false,
          summary: "Zeenat's accurate ledgers and mezzanine witness presence proved she never went near the safe room."
        },
        {
          id: "zameer",
          name: "Zameer Mirza (Courier)",
          verdict: "EXONERATED & INNOCENT",
          isCorrect: false,
          summary: "Zameer stayed in the reception foyer throughout the evening and his rain footprints never crossed into the vault wing."
        },
        {
          id: "imtiaz",
          name: "Imtiaz Khan (Security Head)",
          verdict: "EXONERATED & INNOCENT",
          isCorrect: false,
          summary: "Imtiaz was patrolling the outer corridor and immediately sealed the exits once the alarm sounded."
        }
      ],
      solutionBreakdown:
        "Brilliant deduction, Detective! Master appraiser Farooq Qureshi had planned this heist for months. In his private workshop, he cut a synthetic cubic zirconia duplicate to match the exact 80-carat dimensions of the fabled Noor-e-Nizam diamond. On the evening of the Eid feast, he slipped into Nimrah Cafe, ordered takeaway chai to produce a timed receipt, then rushed back into the kothi basement via the rear lane. He tripped the master breaker, used his knowledge of the cryptographic safe dial to open the vault in the dark, and swapped the stones. But his alibi collapsed under your forensic analysis: the cafe takeaway receipt proved he wasn't seated at the cafe, the logic matrix proved he was the only suspect in the vault, and the synthetic diamond burr in his pocket sealed his conviction. The royal Noor-e-Nizam diamond was recovered safely from his velvet case before it could be smuggled across state lines!"
    }
  },

  // =========================================================================
  // CASE 06: THE MIDNIGHT CYBER HEIST AT TECH PARK
  // =========================================================================
  {
    id: "bengaluru-cyber",
    number: "CASE 06",
    storyNum: 6,
    title: "The Midnight Cyber Heist at Tech Park",
    tagline: "Electronic City Bengaluru. High-security biometric data center. The quantum satellite encryption key drive vanishes.",
    setting: "Whitefield / Electronic City · Bengaluru",
    location: "Skyline Aerospace Technology Park, Bengaluru",
    time: "Scheduled Server Migration · 2:15 AM",
    objectOfMystery: "Quantum Satellite Encryption Hardware Key",
    difficulty: "Hard / Forensic",
    estimatedTime: "18-20 min",
    accentColor: "#8b5cf6",
    badgeColor: "rgba(139, 92, 246, 0.15)",
    themeGradient: "linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(15, 23, 42, 0.95))",
    iconName: "Cpu",
    badgeLabel: "CASE #BLR-606",

    overview:
      "At 2:15 AM inside Bengaluru's premier Electronic City Aerospace Innovation Hub, an emergency fire suppression alert was triggered inside Cold-Storage Server Vault B. When security teams responded, they found that the physical titanium quantum hardware drive—containing private orbital encryption keys for India's upcoming commercial satellite fleet—had been unmounted from server rack B-12 and stolen. Only four badge-holders had active clearance in the building: Dr. Vikram Murthy (Chief Technology Officer), Ananya Rao (Lead Cryptographer), Rohit Nair (Night Shift Systems Engineer), and Priya Menon (External Compliance Auditor). Analyze server syslog data, decode XOR cryptographic key buffers, and uncover the high-tech corporate saboteur!",

    audioScript:
      "Good evening, Detective. You are on-site at Skyline Aerospace Tower in Electronic City, Bengaluru. At 2:15 AM during a critical server maintenance window, our quantum satellite encryption drive vanished from server rack B-12. The culprit triggered a false nitrogen gas fire alert to clear the floor. Dr. Vikram, Ananya, Rohit, and Priya were inside the secure perimeter. Sift through network access logs, decrypt digital traces, and expose the cyber thief before the satellite uplink window closes.",

    characters: [
      {
        id: "vikram",
        name: "Dr. Vikram Murthy",
        role: "Chief Technology Officer",
        initials: "VM",
        color: "#8b5cf6",
        personality: "Arrogant, stressed about failed quarterly venture audits.",
        statement: "I was on an encrypted Zoom video bridge with satellite partners in Singapore from 1:30 AM to 3:00 AM in my 14th-floor penthouse suite.",
        clue: "Network traceroute logs show his video call connection was routed through a local intranet loopback proxy (127.0.0.1) rather than Singapore."
      },
      {
        id: "ananya",
        name: "Ananya Rao",
        role: "Lead Cryptographer",
        initials: "AR",
        color: "#06b6d4",
        personality: "Brilliant, cautious, holds half of the dual-key authorization code.",
        statement: "I initiated the server backup from terminal #4, then went to the pantry for herbal tea. My badge was on my lanyard.",
        clue: "Pantry CCTV footage verifies her presence from 2:08 to 2:19 AM continuously."
      },
      {
        id: "rohit",
        name: "Rohit Nair",
        role: "Night Shift Systems Engineer",
        initials: "RN",
        color: "#10b981",
        personality: "Tired, pragmatic, handles hardware server swaps.",
        statement: "I was replacing backup battery UPS modules in the ground floor electrical room. I only swiped into rack B-12 under Dr. Vikram's signed maintenance ticket.",
        clue: "His physical work order was signed with Dr. Vikram's electronic cryptographic authorization stamp."
      },
      {
        id: "priya",
        name: "Priya Menon",
        role: "External Compliance Auditor",
        initials: "PM",
        color: "#f59e0b",
        personality: "Sharp auditor investigating financial irregularities.",
        statement: "I was reviewing offshore server purchase invoices in the 12th-floor boardroom when the siren sounded.",
        clue: "Her laptop showed she had just flagged an unauthorized 5-crore offshore account linked to Dr. Vikram."
      }
    ],

    sceneBriefing: {
      headline: "Crime Scene Inspection: Cold-Storage Server Vault B-12",
      description:
        "The server rack glass door was opened with an authorized NFC administrator badge. The titanium USB-C quantum encryption key was violently unplugged. Fiber-optic cables were neatly disconnected, indicating someone who understood datacenter rack topologies.",
      cluesFound: [
        "Unplugged quantum key mount with severed safety lanyard.",
        "Encrypted USB flash drive left behind in server terminal slot #2.",
        "Firewall syslog showing an unauthorized root SSH tunnel from the penthouse.",
        "Pantry coffee machine timestamp log verifying Ananya's alibi."
      ]
    },

    challenges: [
      {
        id: "c6-c1",
        title: "Forensic Triage of Server Rack B-12",
        type: "crime-scene",
        description: "Examine the cold-storage server vault to isolate physical and digital entry traces.",
        instruction: "Use the UV Blacklight, Magnifier, and Fingerprint Duster to inspect all 4 server room components.",
        sceneTheme: "server-room",
        hotspots: [
          {
            id: "rack-mount",
            name: "Server Rack B-12 USB Cradle",
            x: 48,
            y: 42,
            requiredTool: "magnifier",
            forensicFinding: "Micro-scratches confirm the drive was hot-swapped without using the proper software unmount command.",
            clueUnlocked: "Forced Hardware Removal"
          },
          {
            id: "card-reader",
            name: "Vault Biometric NFC Reader",
            x: 25,
            y: 50,
            requiredTool: "fingerprint",
            forensicFinding: "Latent prints matching CTO Dr. Vikram Murthy's right index finger lifted from the emergency bypass keyhole.",
            clueUnlocked: "Vikram's Fingerprint on Bypass"
          },
          {
            id: "fire-alarm",
            name: "Nitrogen Fire Suppression Manual Pull",
            x: 80,
            y: 35,
            requiredTool: "uv_light",
            forensicFinding: "UV illumination reveals fluorescent chemical hand cream matching the luxury brand used in the executive suite.",
            clueUnlocked: "Executive Hand Cream on Alarm"
          },
          {
            id: "terminal-console",
            name: "Datacenter Console Keyboard",
            x: 70,
            y: 72,
            requiredTool: "magnifier",
            forensicFinding: "A rogue high-speed USB flash drive left plugged into the terminal slot containing an encrypted extraction payload.",
            clueUnlocked: "Rogue Flash Drive Payload"
          }
        ],
        hint: "Inspect the rack cradle and terminal console with the Magnifier, the NFC reader with Fingerprint duster, and the fire alarm with UV light.",
        points: 100,
        evidence: {
          id: "ev-c6-1",
          storyId: "bengaluru-cyber",
          title: "Physical Server Room Traces",
          description: "Fingerprints and chemical evidence link the physical breach of the nitrogen alarm directly to executive personnel.",
          iconName: "Cpu",
          category: "Physical Evidence"
        }
      },
      {
        id: "c6-c2",
        title: "Decrypt the Rogue Hardware Payload",
        type: "cipher-decoding",
        description: "Decrypt the encrypted memory buffer recovered from the rogue flash drive to discover the target asset.",
        instruction: "Decrypt the ciphertext 'VZFNYZR XFYJQQNYJ PJD' with a shift of k = 5 backwards (V -> Q, Z -> U).",
        cipherText: "VZFNYZR XFYJQQNYJ PJD",
        plainText: "QUANTUM SATELLITE KEY",
        shiftKey: 5,
        cipherType: "Caesar Modular Shift (Z/26Z)",
        keyClue: "The cipher uses a modular shift of k = 5. (V -> Q, Z -> U, F -> A, N -> I, Y -> T, Z -> U, R -> M).",
        hint: "The first word is QUANTUM, referring to the high-security quantum key drive.",
        points: 120,
        evidence: {
          id: "ev-c6-2",
          storyId: "bengaluru-cyber",
          title: "Decoded Extraction Target",
          description: "The decrypted string 'QUANTUM SATELLITE KEY' proves the theft was premeditated specifically targeting satellite telemetry.",
          iconName: "Key",
          category: "Digital Cryptography"
        }
      },
      {
        id: "c6-c3",
        title: "Sift Server Logs & Filter Decoy Alerts",
        type: "evidence-analysis",
        description: "Identify genuine unauthorized intrusion logs and discard decoy denial-of-service alerts planted by the hacker.",
        instruction: "Select the 3 genuine forensic digital logs and discard the 2 planted decoy DDOS alerts.",
        evidencePool: [
          {
            id: "log-proxy",
            title: "Local Loopback Proxy Log (127.0.0.1)",
            description: "Shows an SSH bridge originating from the 14th floor penthouse disguised as a foreign IP address.",
            category: "Intrusion Trace",
            provenance: "Core Gateway Router",
            icon: "🌐"
          },
          {
            id: "log-nfc",
            title: "Executive Override Token #001",
            description: "Timestamped 2:14 AM: Root access granted to vault rack B-12 using the master CTO certificate.",
            category: "Access Credential",
            provenance: "Datacenter Access Log",
            icon: "🔑"
          },
          {
            id: "log-usb",
            title: "USB Drive Extraction Event #992",
            description: "Hardware disconnect interrupt at 2:15 AM matching the physical removal of the quantum drive.",
            category: "Kernel Log",
            provenance: "Server Rack B-12 OS",
            icon: "💾"
          },
          {
            id: "decoy-ddos-1",
            title: "Planted Ping Flood from Moscow (Decoy)",
            description: "Automated ping script with zero payload designed to distract monitoring staff.",
            category: "Misleading Decoy",
            provenance: "External Firewall Alert",
            icon: "⚠️"
          },
          {
            id: "decoy-ddos-2",
            title: "Planted Brute Force Alert (Decoy)",
            description: "Fake failed password attempts against guest WiFi with no internal network access.",
            category: "Misleading Decoy",
            provenance: "Guest Portal Log",
            icon: "⚠️"
          }
        ],
        relevantIds: ["log-proxy", "log-nfc", "log-usb"],
        decoyIds: ["decoy-ddos-1", "decoy-ddos-2"],
        hint: "Select the Loopback Proxy Log, Executive Override Token, and USB Extraction Event. Discard both planted DDOS decoys.",
        points: 130,
        evidence: {
          id: "ev-c6-3",
          storyId: "bengaluru-cyber",
          title: "Sieved Intrusion Evidence Set",
          description: "Formal set analysis separates the genuine internal breach traces from the planted distraction alerts.",
          iconName: "FileSearch",
          category: "Set Theory Sieve"
        }
      },
      {
        id: "c6-c4",
        title: "Interrogate CTO Dr. Vikram Murthy",
        type: "suspect-interrogation",
        description: "Confront Dr. Vikram Murthy with network routing proof that disproves his Singapore Zoom video alibi.",
        instruction: "Select Dr. Vikram's statement claiming he was on a foreign Zoom bridge, and refute it with the Local Proxy Log.",
        targetSuspectId: "vikram",
        contradictoryStatementId: "stmt-vikram-1",
        targetEvidenceId: "clue-loopback-proxy",
        suspects: [
          {
            id: "vikram",
            name: "Dr. Vikram Murthy",
            role: "Chief Technology Officer",
            initialAlibi: "Continuous Zoom video call with satellite partners in Singapore.",
            personality: "Defensive executive under intense financial audit scrutiny.",
            questions: [
              { id: "q-vm-1", questionText: "Were you physically present on the video call to Singapore the entire night?" },
              { id: "q-vm-2", questionText: "Why was your executive override badge swiped into server rack B-12 at 2:14 AM?" }
            ],
            statementsOnRecord: [
              {
                id: "stmt-vikram-1",
                variable: "P",
                claimedTime: "1:30 - 3:00 AM",
                statementText: "I was continuously broadcasting on a live overseas video call to Singapore from my penthouse office."
              },
              {
                id: "stmt-vikram-2",
                variable: "Q",
                claimedTime: "2:15 AM",
                statementText: "I never left my desk and never touched the ground floor server racks."
              }
            ]
          },
          {
            id: "ananya",
            name: "Ananya Rao",
            role: "Lead Cryptographer",
            initialAlibi: "Pantry making green tea.",
            personality: "Cooperative and truthful.",
            questions: [
              { id: "q-ar-1", questionText: "Did you ever give Dr. Vikram your dual-key authorization code?" }
            ],
            statementsOnRecord: [
              {
                id: "stmt-ananya-1",
                variable: "R",
                claimedTime: "2:10 AM",
                statementText: "Dr. Vikram asked for my administrative card earlier under the pretext of server upgrades."
              }
            ]
          }
        ],
        availableEvidenceClues: [
          { id: "clue-loopback-proxy", title: "Intranet Loopback Trace (Singapore Call Was a Pre-Recorded Video Loop)", icon: "🌐" },
          { id: "clue-pantry-cctv", title: "Pantry CCTV Verifying Ananya", icon: "📹" }
        ],
        hint: "Select Dr. Vikram's statement claiming he was on a live foreign call, and challenge it with the Intranet Loopback Trace.",
        points: 150,
        evidence: {
          id: "ev-c6-4",
          storyId: "bengaluru-cyber",
          title: "Vikram's Broken Cyber Alibi",
          description: "Technical network traceroute proves his Singapore call was a looped pre-recording while he was inside Vault B.",
          iconName: "ShieldAlert",
          category: "Contradiction Proven"
        }
      },
      {
        id: "c6-c5",
        title: "Solve the Aerospace Access Matrix",
        type: "logical-deduction",
        description: "Solve the access matrix matching suspects to their verified physical locations at 2:15 AM.",
        instruction: "Confirm exactly one location for each suspect based on physical and digital constraints.",
        suspects: [
          { id: "vikram", name: "Dr. Vikram Murthy", role: "CTO" },
          { id: "ananya", name: "Ananya Rao", role: "Cryptographer" },
          { id: "rohit", name: "Rohit Nair", role: "Systems Engineer" },
          { id: "priya", name: "Priya Menon", role: "Auditor" }
        ],
        attributes: [
          { id: "vault-b", label: "Server Vault B-12" },
          { id: "pantry", label: "3rd Floor Pantry" },
          { id: "ups-room", label: "Ground Floor UPS Room" },
          { id: "boardroom", label: "12th Floor Boardroom" }
        ],
        clues: [
          { text: "Priya was in the 12th-floor boardroom auditing financial ledgers.", formalFormula: "Location(Priya) = Boardroom" },
          { text: "Ananya was verified by camera in the 3rd floor pantry.", formalFormula: "Location(Ananya) = Pantry" },
          { text: "Rohit was working on battery modules in the ground floor UPS room.", formalFormula: "Location(Rohit) = UPS Room" },
          { text: "By process of elimination, Dr. Vikram Murthy was inside Server Vault B-12.", formalFormula: "Location(Vikram) = Vault B-12" }
        ],
        solutionMatrix: {
          vikram: "vault-b",
          ananya: "pantry",
          rohit: "ups-room",
          priya: "boardroom"
        },
        hint: "Confirm Priya in Boardroom, Ananya in Pantry, Rohit in UPS Room; Vikram is isolated in Server Vault B-12.",
        points: 150,
        evidence: {
          id: "ev-c6-5",
          storyId: "bengaluru-cyber",
          title: "Deductive Access Proof",
          description: "Boolean logic proves Dr. Vikram was the sole person physically inside Vault B-12 when the quantum drive was pulled.",
          iconName: "CheckCircle",
          category: "Mathematical Proof"
        }
      }
    ],

    conclusion: {
      correctSuspectId: "vikram",
      title: "The Bengaluru Cyber Heist Solved!",
      prompt: "Who stole the quantum satellite encryption drive from the cold-storage server rack, and why?",
      options: [
        {
          id: "vikram",
          name: "Dr. Vikram Murthy (Chief Technology Officer)",
          verdict: "GUILTY OF INSIDER ESPIONAGE & SABOTAGE",
          isCorrect: true,
          summary: "Dr. Vikram staged the theft to sell the orbital keys to a rival consortium and cover up a 5-crore offshore embezzlement before Priya's audit exposed him!"
        },
        {
          id: "ananya",
          name: "Ananya Rao (Lead Cryptographer)",
          verdict: "EXONERATED & INNOCENT",
          isCorrect: false,
          summary: "Ananya's credentials were cloned by Vikram; her presence in the pantry during the breach was confirmed by camera and smart tea machine logs."
        },
        {
          id: "rohit",
          name: "Rohit Nair (Systems Engineer)",
          verdict: "EXONERATED & INNOCENT",
          isCorrect: false,
          summary: "Rohit was performing authorized maintenance in the UPS room under a ticket forged by Dr. Vikram."
        },
        {
          id: "priya",
          name: "Priya Menon (Auditor)",
          verdict: "EXONERATED & INNOCENT",
          isCorrect: false,
          summary: "Priya was the whistle-blower who uncovered Vikram's offshore accounts, making her his target rather than an accomplice."
        }
      ],
      solutionBreakdown:
        "Outstanding forensic investigation, Detective! Chief Technology Officer Dr. Vikram Murthy had embezzled over 5 crore rupees from Aerospace Innovation funds into offshore shell accounts. With auditor Priya Menon scheduled to complete her audit this week, Vikram knew his career was finished. He devised a plan to steal the quantum satellite encryption drive, sell the telemetry keys to an overseas competitor for millions, and blame the incident on a fictional foreign state-sponsored APT cyber attack. He set up a pre-recorded video loop to fake a Zoom call with Singapore, triggered the nitrogen fire alarm to empty the floor, and used Ananya's cloned administrative credentials to yank the drive from rack B-12. But your digital and discrete logic analysis outsmarted him: the local loopback traceroute destroyed his video alibi, the forensic fingerprint on the manual alarm linked him to the scene, and the logic matrix proved he was the only possible person inside Vault B. The quantum drive was recovered from his executive briefcase, securing India's satellite fleet and closing Case #BLR-606 with total victory!"
    }
  }
];

export const getStoryById = (id) => stories.find((s) => s.id === id);
export const STORIES = stories;
