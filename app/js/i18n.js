/* ============================================================
   DESIGN QUEST — bilingual content (EN / AR)
   Sources: Final Case Script Bible v1 (Case 001 verbatim),
   IA v1.1, Design System Foundations v1.0, approved Figma frames.
   No invented facts, quotes, metrics or statistics.
   ============================================================ */
/* global DQ_I18N */
window.DQ_I18N = {
  en: {
    meta: { title: "Design Quest — Learn through Investigation" },
    brand: { word: "DESIGN QUEST", badge: "DQ" },
    nav: {
      home: "Intro", homeLabel: "Design Quest — Test intro 1",
      caseLabel: "Design Quest — Test intro 2",
      stages: ["Entry", "Baseline", "Hypotheses", "Investigation"],
      items: { field: "THE FIELD", progress: "PROGRESS", profile: "PROFILE", sources: "SOURCES" },
      menu: "Menu",
      navLabel: "Product sections"
    },
    stages: { entry: "ENTRY", baseline: "BASELINE", hyp: "HYPOTHESES", ws: "INVESTIGATION" },
    footer: {
      status: "SYSTEM STATUS: ONLINE",
      note: "Testing build — introduction, access, The Field, Case Library, Case 001 opening",
      rtl: "LTR READY"
    },

    /* ---------- TEST INTRO 1 ---------- */
    intro: {
      steps: ["THE FIELD", "THE METHOD", "EVIDENCE", "THE MINDSET"],
      next: "Continue", back: "Back",
      s1: {
        kicker: "WELCOME TO THE FIELD",
        h1: "Learn through <em>Investigation</em>.",
        lede: "Explore real-world UX failures in digital products, collect forensic evidence, synthesize hypotheses, and make better design decisions.",
        body1: "Design Quest is a serious educational investigation tool. You step into a field where digital products are treated like cases: something behaves strangely, and your job is to find out why.",
        body2: "This is not a course that hands you answers. It is an investigative workspace where you choose a case, follow the anomaly, gather evidence, and reason your way to a decision.",
        cta: "Start the briefing",
        board: {
          card1: { meta: "USER RESEARCH", icon: "users" },
          card2: { meta: "ANALYTICS", icon: "chart" },
          card3: { meta: "SUPPORT", icon: "chat" },
          card4: { meta: "IA STRUCTURE", icon: "tree" },
          card5: { meta: "HYPOTHESIS", icon: "idea" },
          screenTag: "LIVE PRODUCT",
          flag: "UX FLAW DETECTED"
        }
      },
      s2: {
        kicker: "THE METHOD",
        h1: "One path: <em>learn by investigating</em>.",
        lede: "Every case follows the same investigative spine. You are never asked to guess an answer — you are asked to build one.",
        chainTitle: "LEARN BY INVESTIGATING",
        chain: [
          { name: "Choose a Case", hint: "A real-world UX failure becomes your assignment" },
          { name: "Investigate", hint: "Pick your sources and decide where to look first" },
          { name: "Build Evidence", hint: "Discover, judge, and collect what matters" },
          { name: "Reason", hint: "Connect evidence and form a hypothesis" },
          { name: "Make a Decision", hint: "Propose an intervention grounded in what you found" },
          { name: "Test Your Reasoning", hint: "Your chain is evaluated — not marked right or wrong" },
          { name: "Transfer It", hint: "Recognize the same pattern somewhere new" }
        ],
        evalTitle: "HOW YOUR REASONING IS EVALUATED",
        evalLede: "Design Quest never tells you that you are CORRECT or WRONG. It evaluates how well your reasoning aligns with the evidence:",
        evals: [
          { glyph: "✓", name: "STRONG", desc: "Your reasoning aligns well with the evidence." },
          { glyph: "≈", name: "MODERATE", desc: "Your reasoning has partial alignment." },
          { glyph: "!", name: "WEAK", desc: "Your reasoning has weak alignment — and that is a finding, not a failure." }
        ]
      },
      s3: {
        kicker: "WHY INVESTIGATION",
        h1: "Opinions are cheap. <em>Evidence</em> decides.",
        lede: "Anyone can say a screen “looks bad.” An investigator asks what changed for the user, where it changed, and what the evidence supports.",
        rules: [
          { icon: "compass", title: "Start from the anomaly", desc: "Cases begin with a real behavioral signal — something users do that nobody can immediately explain. The anomaly is your entry point, not a conclusion." },
          { icon: "target", title: "Don't choose the solution first", desc: "The case rule: investigate first. Collect evidence, judge its relevance, connect it — then propose a change." },
          { icon: "crd", title: "Credits constrain discovery, not reasoning", desc: "Investigation effort is limited, so you choose where to look. But thinking is never blocked: at zero credits you can still review, connect, and reason." },
          { icon: "lens", title: "Not every clue is evidence", desc: "A visual complaint may be real and still irrelevant. Learning to tell “evidence exists” from “evidence explains the behavior” is the core skill." }
        ]
      },
      s4: {
        kicker: "THE MINDSET",
        h1: "Think like an <em>investigator</em>.",
        lede: "Before your first case, the bureau expects four habits from you:",
        habits: [
          "Follow the anomaly before forming the answer.",
          "Let evidence — not instinct — change your hypothesis.",
          "Connect what you find; isolated clues explain nothing.",
          "Test your reasoning, then transfer the pattern to a new situation."
        ],
        fieldTitle: "ENTER THE FIELD",
        fieldLede: "Your space to investigate, explore, and grow. Your first case file is waiting: a checkout that loses users at the very last step.",
        caseReady: "CASE FILE READY",
        cta: "Open Case 001",
        caseNote: "Case 001 · Surprise Cost — difficulty 2 · calibration",
        access: {
          title: "CHOOSE HOW TO ENTER",
          create: "Create Account",
          login: "Log In",
          guest: "Continue as Guest",
          guestNote: "Guest access keeps your work in this browser only. It is not an account and it cannot be recovered."
        }
      }
    },

    /* ---------- TEST INTRO 2 — CASE 001 ---------- */
    case001: {
      id: "CASE #001",
      title: "Surprise Cost",
      typeBadge: "REAL EVIDENCE CASE",
      diffBadge: "DIFFICULTY 2 · CALIBRATION",
      backIntro: "Back to briefing",
      backLibrary: "Back to Case Library",
      backEntry: "Back to case entry",
      backBaseline: "Back to baseline",
      backHypo: "Back to hypotheses",
      ui: {
        yourDecision: "YOUR DECISION",
        answerLabel: "YOUR STATEMENT",
        noAnswer: "No statement selected",
        incomplete: "This stage needs the previous step.",
        addGroupFirst: "Name the group before adding it.",
        reflectionOptional: "Optional — but a short answer makes the summary yours."
      },
      reset: {
        label: "Reset case",
        confirm: "Reset Case 001? This clears your evidence, board, CRD balance, and reasoning for this case. Your account, language, and session stay as they are.",
        done: "Case 001 was reset."
      },

      entry: {
        theCase: "THE CASE",
        caseText: "You are investigating an e-commerce checkout. Overall sales are not the main concern. The anomaly appears near the end of the purchase journey: users reach the final stages of checkout, they appear ready to complete the purchase — then they leave. There is no obvious crash, no broken button, no visible technical failure. But there is a clear drop in completion near the end of the flow.",
        questionLabel: "CASE QUESTION",
        question: "Why are users abandoning the checkout when they were already close to buying?",
        role: "YOUR ROLE",
        roleText: "You are acting as a Product Experience investigator. Your job is not to decide whether the interface “looks bad.” Your job is to determine what changed for the user at the point of commitment.",
        mission: "YOUR MISSION",
        missionText: "Identify the most evidence-supported explanation for the abandonment: collect evidence, judge its relevance, connect it, form a hypothesis, propose an intervention, and evaluate whether it addresses the cause.",
        rule: "CASE RULE",
        ruleText: "Do not choose the solution first. Investigate first.",
        resourcesLabel: "AVAILABLE RESOURCES",
        resourcesLede: "These sources are available inside the case. Not every piece of evidence has equal value — you choose where to investigate.",
        resources: [
          { icon: "summary", name: "Order Summary", type: "Purchase path" },
          { icon: "analytics", name: "Analytics", type: "Behavioral data" },
          { icon: "feedback", name: "Customer Feedback", type: "User voice" }
        ],
        cta: "Begin Investigation",
        artTag: "CASE DOSSIER // E-COMMERCE",
        noSpoiler: "The case does not reveal its answer. Your evidence will decide."
      },

      baseline: {
        stage: "YOUR INITIAL READ",
        journeyTitle: "THE CHECKOUT JOURNEY",
        journey: [
          { icon: "product", name: "Product", desc: "Users browse and choose an item" },
          { icon: "cart", name: "Cart", desc: "Items are reviewed and kept" },
          { icon: "checkout", name: "Checkout", desc: "Details are entered" },
          { icon: "final", name: "Final Step", desc: "The purchase is ready to complete" }
        ],
        anomaly: "Users are reaching the final stage, but completion drops unexpectedly.",
        anomalyShort: "COMPLETION DROP",
        anomalyNote: "The interface itself offers no clear reason. No crash. No broken button. No visible technical failure.",
        thinkLabel: "Before you investigate — what do you think might be happening?",
        thinkHint: "Optional. Record what you are thinking now, then let the evidence change your mind.",
        placeholder: "I think…",
        signalsLabel: "INITIAL SIGNALS",
        signalsHint: "What stands out to you so far?",
        signals: ["Users almost finish, then leave", "No visible error", "The drop is late in the flow"],
        initialHypoLabel: "INITIAL HYPOTHESIS",
        initialHypoHint: "Optional — pick the explanation you would bet on now. Nothing is scored, and you can change your mind after the evidence.",
        initialHypoNone: "No initial hypothesis selected.",
        saveState: "Saved locally",
        saved: "Note saved.",
        cta: "Enter Investigation"
      },

      hyp: {
        stage: "YOUR INITIAL HYPOTHESES",
        title: "Which explanations are on your desk?",
        lede: "These are the candidate explanations for the abandonment. Mark the ones you want to keep in view as you investigate. Nothing is scored, nothing is revealed — the evidence will do the talking.",
        selectHint: "Select any you want to track — or none at all.",
        items: [
          { letter: "A", text: "An unexpected cost appears late." },
          { letter: "B", text: "The checkout has become too complex." },
          { letter: "C", text: "There is a trust problem." },
          { letter: "D", text: "There is a payment problem." },
          { letter: "E", text: "There is another form of late-stage friction." }
        ],
        recallLabel: "YOUR BASELINE NOTE",
        recallEmpty: "You did not record an initial thought — that's fine. Evidence will shape your thinking.",
        extraLabel: "SOMETHING ELSE?",
        extraHint: "Optional — add your own hypothesis if none of the five fit.",
        extraPlaceholder: "My own hypothesis…",
        cta: "Enter Investigation"
      },

      stages: ["ENTRY", "BASELINE", "INVESTIGATE", "SYNTHESIS", "HYPOTHESIS", "INTERVENE", "EVALUATE", "TRANSFER", "REFLECT", "COMPLETE"],
      evidenceWord: "evidence",
      source: {
        label: "SOURCE RECORD",
        unverified: "UNVERIFIED / SOURCE NEEDED",
        simulation: "CASE SIMULATION",
        verified: "VERIFIED SOURCE",
        scriptRecord: "Case Script v1 — internal project document. No external publisher, URL, sample size, or citation was supplied.",
        gapRecord: "No approved content exists for this location in Case 001. Nothing has been invented to fill the gap.",
        redRecord: "Visual observation recorded in the Case Script. It is not evidence of the behavioral cause.",
        notice: "Case 001 is labelled a Real Evidence Case, but the project contains no external citation for these records. Treat every record below as unverified case evidence — not as published research."
      },

      workspace: {
        stage: "INVESTIGATION WORKSPACE",
        title: "Where do you look first?",
        lede: "Open any source, inspect what it contains, then decide whether it is worth collecting. Discovering information is not the same as collecting evidence.",
        inventory: "EVIDENCE INVENTORY",
        inventoryEmpty: "Nothing collected yet. Inspect a source and decide what is worth keeping.",
        collectedCount: "{{n}} collected",
        crd: "{{n}}/{{total}} CRD",
        crdLabel: "{{n}} of {{total}} inspection credits left",
        crdHint: "Inspection credits. The first inspection of a source costs one. Re-inspecting that source and inspecting its objects is free.",
        crdEmptyTitle: "NO INSPECTION CREDITS LEFT",
        crdEmpty: "You have used all three inspection credits. Re-inspecting a source you already opened stays free. To open a source you have not inspected, reset the case — your session and language are kept.",
        locationsLabel: "THREE SOURCES",
        locationsHint: "Three sources are available. There is no required order. You can revisit any source and inspect the objects inside it.",
        scene: {
          simulation: "CASE SIMULATION",
          surface: "SIMULATED PRODUCT SURFACE",
          amountWithheld: "AMOUNT WITHHELD — NOT IN SOURCE",
          fixtureTag: "SIMULATION FIXTURE",
          fixtureNote: "Illustrative amounts. Not real order data.",
          inspect: "Inspect",
          inspected: "INSPECTED",
          panelTitle: "INSPECTION",
          close: "Close inspection",
          observation: "WHAT YOU FOUND",
          why: "INVESTIGATOR'S NOTE",
          limit: "LIMIT",
          provenance: "PROVENANCE",
          collect: "Collect evidence",
          collected: "✓ Evidence Collected",
          leave: "Leave it",
          left: "Left uncollected",
          reconsider: "Reconsider",
          remove: "Remove from inventory",
          onBoard: "ON EVIDENCE BOARD",
          notOnBoard: "NOT ON BOARD",
          openBoard: "Open evidence board",
          added: "Added to the evidence inventory.",
          removedMsg: "Removed from the evidence inventory.",
          noFinding: "No approved finding exists for this object. Nothing has been invented to fill the gap.",
          noCollect: "Nothing to collect here",
          total: "Total",
          step: "STEP",
          current: "CURRENT",
          done: "DONE",
          demoNote: "Simulated surface — the order cannot be placed.",
          hints: {
            cart: "Inspect the subtotal row and change a quantity. Does anything here explain a late-stage exit?",
            checkout: "Inspect the final step and the field note. One locates the drop; the other is a visual observation.",
            summary: "Inspect the cost rows. What is visible here that was not equally clear earlier?",
            pricing: "Open the pricing reference. Its records are missing — and the case does not invent them.",
            analytics: "Inspect the drop point in the funnel. Read the record, including what it does not contain.",
            feedback: "Open each ticket and read what the customer wrote.",
            store: "Start at the storefront, then move through cart, checkout and summary. Watch what the total becomes at each step."
          },
          store: {
            name: "Storefront",
            type: "Purchase path · entry",
            url: "shop.example",
            intro: "The storefront is where the purchase begins. The price shown here is the first price the user sees. Continue into the cart, the checkout, and the final summary to compare what changes.",
            brand: "SIMULATED STORE",
            cartLabel: "Cart · {{n}}",
            productA: "Selected item A",
            productB: "Selected item B",
            productMeta: "SIMULATION FIXTURE · COLOUR / SIZE",
            add: "Add to cart",
            added: "In cart",
            pathTitle: "PURCHASE PATH",
            stepCart: "Cart",
            stepCheckout: "Checkout",
            stepSummary: "Order summary",
            stepOpen: "Open step",
            productAltA: "Simulated product photograph, item A",
            productAltB: "Simulated product photograph, item B"
          },
          cart: {
            title: "Shopping cart",
            type: "Purchase path · cart",
            intro: "The cart holds the selected items and the subtotal. Compare the price shown here with what appears at the final step.",
            url: "shop.example/cart",
            itemA: "Selected item A",
            itemB: "Selected item B",
            variant: "Colour · Size",
            qty: "Qty",
            subtotal: "Subtotal",
            shipping: "Shipping",
            shippingNote: "calculated at checkout",
            checkout: "Continue to checkout",
            qtyNote: "Changing quantity updates the simulated subtotal. Nothing else changes."
          },
          checkout: {
            title: "Checkout",
            type: "Purchase path · commitment",
            intro: "The checkout is where the order is placed. Inspect the final step and the field note.",
            url: "shop.example/checkout",
            steps: ["Details", "Shipping", "Payment", "Review & pay"],
            email: "Contact",
            emailValue: "customer@example.com",
            card: "Payment",
            cardValue: "Card ending ••••",
            finalLabel: "FINAL STEP",
            finalTitle: "Review and place order",
            finalBody: "The order can be completed here. The interface shows no crash and no disabled control.",
            uiNote: "Field labels are slightly misaligned in this panel.",
            placeOrder: "Place order",
            priceTitle: "Price summary",
            itemTotal: "Item total",
            shipping: "Shipping",
            fees: "Fees"
          },
          summary: {
            title: "Order summary",
            url: "shop.example/order-summary",
            receipt: "RECEIPT",
            item: "Item",
            shipping: "Shipping",
            fees: "Fees",
            addedHere: "APPEARS AT THIS STEP",
            totalDue: "Total due today",
            earlier: "Earlier in the journey",
            earlierBody: "The item price was visible. The fee and the final total were not equally clear.",
            inspectTotal: "Inspect final total"
          },
          pricing: {
            title: "Pricing reference",
            url: "shop.example/pricing",
            doc: "COST STRUCTURE — INTERNAL REFERENCE",
            itemPrice: "Item price",
            shipping: "Shipping",
            fees: "Fees",
            tax: "Tax",
            status: "SOURCE NEEDED",
            note: "The Case Script lists Pricing as a location but supplies no distinct approved finding. The rows stay empty on purpose.",
            scan: "Inspect pricing record"
          },
          analytics: {
            title: "Checkout funnel",
            url: "analytics.example/checkout",
            stages: ["Cart", "Checkout", "Details", "Payment", "Complete"],
            structureOnly: "STRUCTURE ONLY — NO RATES SUPPLIED",
            dropLabel: "DROP POINT",
            dropTitle: "Payment → Complete",
            dropBody: "The approved record places the abandonment after the final step. No rate, sample size, or dataset is supplied.",
            otherNote: "No separate record for this stage."
          },
          feedback: {
            title: "Support tickets",
            url: "support.example/tickets",
            queue: "QUEUE",
            statusOpen: "OPEN",
            statusClosed: "CLOSED",
            ticket: "TICKET",
            record: "RECORD SUMMARY",
            meta: "No customer name, verbatim quote, or ticket timestamp is supplied.",
            open: "Open ticket",
            priceSubject: "Final price was unclear",
            typeSubject: "Typography remark",
            visualSubject: "Visual style remark"
          },
          gapArtifact: "Pricing record — content gap"
        },
        artifacts: {
          "ev-cart": "Cart contents and subtotal",
          "ev-checkout": "Final checkout step",
          "ev-summary": "Final cost total",
          "ev-analytics": "Checkout funnel drop point",
          "ev-feedback": "Ticket — final price",
          "rh-typography": "Ticket — typography",
          "rh-visual": "Ticket — visual style",
          "rh-ui": "Checkout field note"
        },
        tray: {
          title: "EVIDENCE INVENTORY",
          hint: "Collected findings stay here across every source.",
          empty: "Nothing collected yet. Inspect an object and decide what is worth keeping.",
          source: "From",
          onBoard: "ON BOARD",
          notOnBoard: "NOT PLACED",
          revisit: "Revisit source",
          place: "Place on board",
          count: "{{n}} item(s)",
          added: "Added to the evidence inventory.",
          removed: "Removed from the evidence inventory."
        },
        boardCta: "Move to Evidence Board",
        needOne: "Collect at least one piece of evidence before moving to the board.",
        inspected: "INSPECTED",
        notInspected: "NOT YET INSPECTED",
        open: "Inspect source",
        back: "Back to workspace",
        progress: "{{n}} of 3 sources inspected",
        detail: {
          finding: "WHAT YOU FOUND",
          weight: "EVIDENCE WEIGHT",
          why: "WHY IT MATTERS",
          limit: "LIMIT",
          source: "SOURCE RECORD",
          collect: "Collect evidence",
          leave: "Leave it",
          collected: "✓ Evidence Collected",
          left: "Left uncollected",
          removed: "Removed from inventory.",
          reconsider: "Reconsider",
          remove: "Remove from inventory",
          revisit: "You can reopen this location at any time.",
          gapTitle: "CONTENT GAP — NOT INVENTED",
          gapText: "The Case Script lists Pricing as an investigation location, but supplies no distinct verified finding for it. No pricing data, fee, or citation has been invented to make this location appear useful.",
          gapCta: "Return to workspace",
          redTitle: "VISUAL OBSERVATION",
          redFeedback: "This is evidence of a visual observation, but it does not explain the behavioral anomaly.",
          itemsCount: "{{n}} item(s) to inspect",
          itemsBadge: "{{n}} to inspect"
        },
        locations: [
          { id: "summary", name: "Order Summary", type: "Purchase path · final review", icon: "summary", intro: "The order summary closes the purchase journey. Inspect the cart, the checkout, and the final total. Compare what was clear earlier with what appears at commitment.", items: ["ev-cart", "ev-checkout", "ev-summary", "rh-ui"] },
          { id: "analytics", name: "Analytics", type: "Behavioral data", icon: "analytics", intro: "Behavioral data can connect a condition to a behavior. Read the record and note its limits.", items: ["ev-analytics"] },
          { id: "feedback", name: "Customer Feedback", type: "User voice", icon: "feedback", intro: "Customer tickets record what customers said. Read each one before deciding what to keep.", items: ["ev-feedback", "rh-typography", "rh-visual"] }
        ]
      },

      items: {
        "ev-cart": {
          title: "Cart shows no late-stage anomaly",
          obs: "Cart: item prices and subtotal",
          finding: "The cart presents the selected items and the price seen so far. Nothing visible here explains why users would leave later.",
          weight: "weak", weightLabel: "WEAK / NON-DEFINITIVE",
          why: "It helps rule out an early-journey failure, but it does not explain the final-step drop.",
          limit: "A weak clue is still evidence. It is just not evidence of this cause.",
          sourceType: "script"
        },
        "ev-checkout": {
          title: "Abandonment concentrates at the final step",
          obs: "Checkout: recorded exits by step",
          finding: "Users reach the last stage of checkout, then leave. The drop is located, but the interface shows no crash or broken control.",
          weight: "moderate", weightLabel: "MODERATE",
          why: "It tells you where the behavior happens. Location is not the same as cause.",
          limit: "On its own it cannot distinguish cost, trust, payment, or complexity.",
          sourceType: "script"
        },
        "ev-summary": {
          title: "The final cost includes information that was not equally clear earlier",
          obs: "Order summary: line items, shipping and fee amounts",
          finding: "At the order summary, the final cost presents cost information that was not equally clear at the start of the journey.",
          weight: "strong", weightLabel: "STRONG — SUBJECT TO SOURCE AUDIT",
          why: "This is the strongest case-specific finding: something about the total changes at the point of commitment.",
          limit: "The script does not supply the exact fee breakdown or an external citation.",
          sourceType: "script"
        },
        "ev-analytics": {
          title: "Behavioral data links late cost with abandonment",
          obs: "Analytics: step-by-step funnel and exits at each step",
          finding: "The approved script describes a relationship between the late appearance of cost and abandonment at this stage. No figures, rates, sample size, or source citation are supplied.",
          weight: "strong", weightLabel: "STRONG — NO FIGURES SUPPLIED",
          why: "It connects the timing of the cost to the behavior, not just the location of the drop.",
          limit: "Without a citation or dataset, this remains unverified case evidence.",
          sourceType: "script"
        },
        "ev-feedback": {
          title: "Some customers were unclear about the final price",
          obs: "Customer ticket: question about the final price",
          finding: "Customer feedback indicates confusion about the final price. No verbatim quote or individual customer is supplied.",
          weight: "moderate", weightLabel: "MODERATE",
          why: "It supports the cost explanation, but feedback alone does not establish causality.",
          limit: "It shows confusion, not when the confusion started.",
          sourceType: "script"
        },
        "rh-typography": {
          title: "Typography complaint",
          obs: "Customer ticket: comment about typography",
          finding: "A customer remark about typography. It is a real visual observation in the case record.",
          weight: "weak", weightLabel: "WEAK / NOT RELEVANT TO CAUSE", type: "red",
          why: "It does not explain why users abandon at the final step.",
          limit: "A valid visual opinion can still be irrelevant to this behavioral anomaly.",
          sourceType: "red"
        },
        "rh-visual": {
          title: "Visual style complaint",
          obs: "Customer ticket: comment about visual style",
          finding: "A customer remark about the visual style. It is a real visual observation in the case record.",
          weight: "weak", weightLabel: "WEAK / NOT RELEVANT TO CAUSE", type: "red",
          why: "It describes appearance, not the behavior at the commitment point.",
          limit: "Visual observations can be true without explaining abandonment.",
          sourceType: "red"
        },
        "rh-ui": {
          title: "Minor UI inconsistency",
          obs: "Checkout: small interface inconsistency noted",
          finding: "A minor inconsistency in the checkout interface. It is a real observation in the case record.",
          weight: "weak", weightLabel: "WEAK / NOT RELEVANT TO CAUSE", type: "red",
          why: "It does not account for a measurable drop at the final step.",
          limit: "Evidence exists does not mean evidence is relevant to the hypothesis.",
          sourceType: "red"
        }
      },

      board: {
        stage: "EVIDENCE BOARD",
        kicker: "SYNTHESIS",
        title: "Connect what you found",
        lede: "Collecting evidence is not explaining it. Select collected items to create connections and groups. Your board is saved as you work.",
        selected: "{{n}} selected",
        connect: "Connect selected",
        group: "Group selected",
        clear: "Clear selection",
        connectHint: "Select exactly two items to create a connection.",
        groupHint: "Select two or more items to group them.",
        groupName: "Group name",
        groupNamePh: "e.g. Cost and confusion",
        addGroup: "Add group",
        connections: "CONNECTIONS",
        noConnections: "No connections yet. A pile of evidence is not an explanation.",
        notePh: "What does this connection mean?",
        remove: "Remove",
        groups: "GROUPS",
        noGroups: "No groups yet.",
        inventory: "COLLECTED EVIDENCE",
        empty: "No evidence collected yet. Return to the investigation.",
        toHypothesis: "Continue to Hypothesis",
        needOne: "Collect at least one item before continuing.",
        thinWarning: "Your evidence base is thin. You can continue, but the evaluation will say so.",
        connReq: "To continue: connect at least two pieces of evidence and write a note explaining why they belong together.",
        connReqMet: "Requirement met: at least one connection with an explanatory note.",
        backInvestigation: "Back to investigation",
        sourceLabel: "Source",
        sourceBadge: "UNVERIFIED",
        legend: "Drag evidence from the tray onto the board. Drag a node to move it; drag from its port to another node to connect. Use Connect mode when dragging is unreliable.",
        evidenceCount: "{{n}} collected",
        connectionCount: "{{n}} connection(s)",
        groupCount: "{{n}} group(s)",
        canvasHint: "SPATIAL REASONING SURFACE",
        emptyCanvas: "The board is empty. Drag a collected finding here, or use Place on board.",
        modeMove: "Move",
        modeConnect: "Connect",
        modeGroup: "Group",
        modeHint: "Move mode: drag freely. Connect mode: click a source node, then a target. Group mode: click two or more nodes.",
        connectStart: "Source selected. Choose a second node.",
        connectDone: "Connection created.",
        placedMsg: "Evidence placed on the board.",
        connectExists: "These two nodes are already connected.",
        connectSame: "Choose a different node.",
        connectedTo: "Connected",
        groupNeed: "Select at least two nodes in Group mode.",
        groupCreated: "Group created.",
        nameGroup: "Name this group",
        createGroup: "Create group",
        groupHint2: "Group mode: click nodes to include them, then name the group.",
        removeNode: "Remove from board",
        nodeRemoved: "Removed from the board. The evidence stays in your inventory.",
        port: "Drag to connect",
        placedStatus: "ON BOARD",
        notPlacedStatus: "NOT PLACED",
        dropHere: "Drop evidence anywhere on this surface",
        revisits: "Revisit source",
        selectCount: "{{n}} selected",
        lineHint: "Connections are stored in your case state and follow the nodes when they move."
      },

      hypothesis: {
        stage: "HYPOTHESIS",
        title: "Which hypothesis is best supported by the evidence you collected?",
        lede: "Select one explanation and the collected items that support it. The case evaluates alignment — not whether you guessed a hidden answer.",
        baselineLabel: "YOUR BASELINE HYPOTHESIS",
        baselineNone: "You did not choose one at baseline.",
        nowLabel: "YOUR CURRENT HYPOTHESIS",
        supportLabel: "SUPPORTING EVIDENCE",
        supportHint: "Select the collected items that support your choice.",
        noCollected: "No evidence collected.",
        submit: "Continue to Connection Check",
        errHypo: "Choose one hypothesis.",
        needConn: "Back to the board first: connect two pieces of evidence and explain the connection before forming a hypothesis.",
        errSupport: "Select at least one supporting item.",
        compare: "BASELINE → NOW",
        unchanged: "Same as your baseline.",
        changed: "Changed since baseline.",
        back: "Back to evidence board"
      },

      check: {
        stage: "CONNECTION CHECK",
        title: "Why do these pieces of evidence belong together?",
        lede: "You have the items. Now explain the relationship. Choose the statement that best fits your evidence and your board.",
        currentHypo: "YOUR HYPOTHESIS",
        support: "YOUR SUPPORTING EVIDENCE",
        boardState: "YOUR BOARD",
        boardLine: "{{links}} connection(s) · {{groups}} group(s)",
        options: [
          { id: "chain", text: "The cost becomes clearer only at the final step; that late surprise produces price confusion and aligns with abandonment at commitment." },
          { id: "visual", text: "The typography and visual style make the checkout look less trustworthy, which explains the abandonment." },
          { id: "complex", text: "The checkout has too many steps, so users run out of patience at the end." },
          { id: "payment", text: "The payment method fails at the final step, so users leave." }
        ],
        noteLabel: "EXPLAIN IT IN YOUR OWN WORDS (OPTIONAL)",
        notePh: "The link I see is…",
        submit: "Check my reasoning",
        feedbackTitle: "REASONING FEEDBACK",
        correct: "Your statement names the late-cost chain: cost clarity changes at commitment, price confusion follows, and abandonment aligns with that point.",
        weakLinks: "Your statement fits the evidence, but your board currently has {{n}} of the 3 core links. A conclusion needs connections, not just collected items.",
        wrongVisual: "Your evidence points to timing and price clarity, not to visual style. Visual observations are real, but they do not explain the behavioral anomaly.",
        wrongComplex: "The evidence does not show that the number of steps changed or caused the drop. The strongest finding is about when the cost becomes clear.",
        wrongPayment: "No collected evidence shows a payment failure. The case states there is no visible technical failure.",
        toIntervention: "Decide on an intervention",
        back: "Back to hypothesis",
        err: "Choose a statement first."
      },

      intervention: {
        stage: "INTERVENTION",
        title: "What change could reduce the problem without changing the core task?",
        lede: "Choose one direction or describe your own, then walk a live purchase path. The evaluation compares it with your evidence and hypothesis — not with how polished it sounds.",
        contextHypo: "YOUR HYPOTHESIS",
        contextEvidence: "EVIDENCE YOU SELECTED",
        options: [
          { id: "earlier-total", label: "Show the total cost earlier and more clearly", note: "Keep the task the same; change when and how the final cost is disclosed.", effect: "Adds a full-total line from the cart onward." },
          { id: "typography", label: "Change the typography", note: "Improve the visual presentation of the checkout.", effect: "Changes styling only. The total still appears at the summary." },
          { id: "trust", label: "Add a trust badge near payment", note: "Support confidence at the commitment point.", effect: "Adds a badge near payment. The total still appears at the summary." },
          { id: "simplify", label: "Remove checkout steps", note: "Reduce effort by changing the core task.", effect: "Removes a step. The total still appears at the summary." },
          { id: "other", label: "Other — describe it below", note: "Your own intervention.", effect: "Your own change — describe it below." }
        ],
        pickLabel: "CHOOSE A DIRECTION",
        labTitle: "LIVE TEST",
        labHint: "Walk the purchase path. The simulation shows when the full total becomes visible.",
        labStepLabel: "PURCHASE PATH",
        lab: {
          store: "Store",
          cart: "Cart",
          checkout: "Checkout",
          summary: "Summary",
          prodA: "Linen overshirt",
          prodB: "Canvas tote",
          add: "Add",
          subtotal: "Subtotal",
          shipping: "Shipping",
          fees: "Fees",
          soFar: "Total so far",
          due: "Total due today",
          full: "Full total",
          fullNote: "incl. shipping & fees",
          priceOnly: "Item prices only. Shipping and fees are added later.",
          feesLater: "Fees are added at the summary.",
          secure: "Secure checkout",
          next: "Continue",
          restart: "Restart",
          done: "End of path",
          stepOf: "Step {{n}} of {{total}}",
          baseline: "Current experience — no change applied.",
          visible: "FULL TOTAL VISIBLE",
          hidden: "FULL TOTAL NOT YET VISIBLE",
          readout: "{{n}} of {{total}} steps show the full total.",
          readoutOne: "The full total appears only at the summary — the commitment step.",
          readoutAll: "The full total is visible at every step.",
          noChange: "This change does not move the total earlier.",
          otherNote: "Your own change is described below. The simulation keeps the current disclosure timing."
        },
        rationale: "WHY THIS CHANGE? (OPTIONAL)",
        rationalePh: "It should address…",
        otherLabel: "YOUR INTERVENTION",
        otherPh: "Describe the change…",
        submit: "Submit decision",
        err: "Choose an intervention.",
        errOther: "Describe your intervention.",
        errTest: "Walk the purchase path to the summary before submitting.",
        back: "Back to connection check",
        note: "The decision is recorded before the evaluation is shown."
      },

      evaluation: {
        review: {
          title: "Evidence review",
          lede: "Every finding you inspected, with what it recorded and how much it supports the cause. This is the first point in the case where classifications are shown.",
          observation: "Recorded observation",
          classification: "Classification",
          why: "Why",
          limit: "Limit",
          status: { placed: "Placed on board", collected: "Collected, not placed", left: "Inspected, left out" },
          tags: { strong: "✓", moderate: "≈", weak: "!" },
          empty: "You did not inspect any evidence in this case."
        },
        stage: "EVALUATION",
        title: "Reasoning alignment",
        lede: "This is not a correct/incorrect exam. Each dimension compares your actual work with the evidence. No points, percentages, or time estimates are used.",
        dims: { relevance: "Evidence Relevance", connection: "Evidence Connection", hypothesis: "Hypothesis Alignment", intervention: "Intervention Fit" },
        levels: { strong: "STRONG", moderate: "MODERATE", weak: "WEAK" },
        reasons: {
          relevance: {
            strong: "You collected the strong case findings and kept weak visual observations in proportion.",
            moderate: "You collected relevant findings, but the evidence base is thin or mixed with unrelated observations.",
            weak: "Your evidence is mostly weak or unrelated to the behavioral anomaly."
          },
          connection: {
            strong: "Your board links late cost, price confusion, and abandonment into a chain.",
            moderate: "Some links are in place, but the chain is incomplete.",
            weak: "Your board has few or no links between the findings."
          },
          hypothesis: {
            strong: "Your hypothesis and supporting evidence point to unexpected cost at commitment.",
            moderate: "Your hypothesis fits the case, but the supporting evidence is incomplete or mixed.",
            weak: "Your hypothesis is not supported by the evidence you selected."
          },
          intervention: {
            strong: "The intervention changes when and how the total cost is disclosed, without changing the task.",
            moderate: "The intervention is recorded, but its link to the late-cost cause is not established.",
            weak: "The intervention does not address the late cost or the commitment point."
          }
        },
        overallLabel: "OVERALL ALIGNMENT",
        overall: {
          strong: "The evidence, connection, hypothesis, and intervention point at the same cause.",
          moderate: "Parts of the reasoning align, but at least one link is incomplete. Read the weak or moderate dimension before treating the explanation as settled.",
          weak: "The reasoning is weakly aligned: the evidence, hypothesis, and intervention do not yet point at the same cause. That is a finding, not a failure."
        },
        evidenceBase: "Evidence base: {{strong}} strong · {{moderate}} moderate · {{weak}} weak/visual",
        toFeedback: "Read contextual feedback",
        back: "Back to intervention",
        incomplete: "This stage needs a submitted intervention."
      },

      feedback: {
        stage: "FEEDBACK",
        title: "What your decision implies",
        lede: "Feedback refers to the decision you actually made, not to a generic result.",
        typography: "The change may improve visual presentation, but your evidence does not connect it to the abandonment problem.",
        earlier: "The evidence connects the problem to late cost visibility. Your intervention addresses that point directly.",
        earlierThin: "Showing the total earlier matches the problem, but your collected evidence does not yet connect late cost to abandonment. An intervention cannot carry reasoning the evidence does not support.",
        trust: "A trust badge may support confidence, but your collected evidence points to the timing and clarity of the total cost, not to a trust failure.",
        simplify: "Removing checkout steps changes the core task. The evidence points to when the cost becomes clear, not to the amount of effort.",
        other: "Your intervention is recorded. Compare it with the evidence: does it change when the total cost becomes clear, or only how the interface looks?",
        gaps: "Your evidence base does not include the order summary or analytics. That limits how strongly any intervention can be tied to the cause.",
        noConn: "Your board has no connections. Without them, this is a list of observations, not an explanation.",
        strong: "Your hypothesis, supporting evidence, and intervention are aligned: late cost → price confusion → abandonment at commitment.",
        moderate: "Parts of your reasoning align, but one link is weak or missing. Check which evaluation dimension is moderate before treating the explanation as settled.",
        weak: "The reasoning is weak because evidence, hypothesis, and intervention do not point at the same cause. That is a finding, not a failure.",
        toTransfer: "Apply the reasoning elsewhere",
        back: "Back to evaluation"
      },

      transfer: {
        stage: "TRANSFER",
        badge: "TRANSFER SCENARIO — SIMULATED TEACHING EXAMPLE",
        title: "A familiar pattern, a different context",
        lede: "Walk the booking below: the resort fee appears where it appears in the real flow. This is not Case 001 evidence.",
        scenarioLabel: "THE SITUATION",
        scenario: "A hotel booking shows a nightly rate while browsing. A resort fee appears only at the final step, just before payment. Booking completion drops at that step.",
        scenarioNote: "The pattern resembles Case 001. That resemblance is a hypothesis, not proof.",
        labTitle: "LIVE BOOKING",
        labHint: "Walk the booking as a guest would, then test the change.",
        hotel: "Harbour Light Hotel",
        nightly: "per night",
        nights: "2 nights",
        roomLabel: "Room",
        roomName: "Sea-view double",
        roomLine: "Room · 2 nights",
        check: "Check availability",
        fee: "Resort fee",
        feeNote: "incl. resort fee",
        total: "Total",
        stepBrowse: "Browse",
        stepDates: "Dates",
        stepRoom: "Room",
        stepPay: "Payment",
        stepOf: "Step {{n}} of {{total}}",
        apply: "Show the full cost earlier",
        applied: "Change applied — the full cost is shown from the first screen.",
        baseline: "Current flow — the resort fee appears at payment.",
        remove: "Remove the change",
        feeLate: "The resort fee appears only at payment.",
        feeEarly: "The resort fee is visible from the first screen.",
        firstVisible: "Full cost first visible at: {{step}}",
        next: "Continue",
        restart: "Restart",
        done: "End of flow",
        payBtn: "Pay now",
        errTest: "Walk the booking to payment before submitting.",
        approachLabel: "WHAT DO YOU DO FIRST?",
        approaches: [
          { id: "investigate", label: "Investigate before deciding", note: "Look for evidence that the cost is the actual cause in this context." },
          { id: "apply", label: "Apply the same intervention automatically", note: "Show the total cost earlier because it worked before." }
        ],
        evidenceLabel: "WHAT WOULD YOU INSPECT?",
        evidenceHint: "Select the evidence that would establish the cause in this context.",
        evidenceOptions: [
          { id: "timing", label: "When the resort fee first becomes visible" },
          { id: "abandon", label: "Where booking abandonment concentrates" },
          { id: "breakdown", label: "How the final price breakdown is presented" },
          { id: "complaints", label: "Customer complaints about the fee" },
          { id: "none", label: "Nothing — apply the previous solution" }
        ],
        probeTitle: "WHAT THE SIMULATION SHOWS",
        probes: {
          timing: "The resort fee first appears at: {{step}}. Before that, only the nightly rate is shown.",
          abandon: "The scenario states that booking completion drops at the payment step. No rate, sample size, or dataset is supplied.",
          breakdown: "At payment: room {{room}} + resort fee {{fee}} = {{total}} due.",
          complaints: "No customer feedback is supplied in this simulation.",
          none: "Nothing inspected — whether the pattern holds here is still unchecked."
        },
        gateHint: "Inspect at least one piece of evidence before testing a change.",
        rationaleLabel: "WHY?",
        rationalePh: "I would…",
        submit: "Submit transfer",
        errApproach: "Choose an approach.",
        errEvidence: "Select at least one thing to inspect.",
        errNote: "Write a short explanation (at least 10 characters).",
        feedbackTitle: "TRANSFER FEEDBACK",
        strong: "You treated the pattern as a hypothesis and chose to test it against evidence. That is the reasoning this case is trying to transfer.",
        moderate: "You chose to investigate, but complaints alone are weak support. Timing and abandonment evidence would test the cost explanation more directly.",
        weak: "A familiar pattern is not evidence that the same cause exists here. This transfer checks whether you investigate before applying a solution.",
        note: "The point is not to always show the total cost earlier. The point is to test the cause in context.",
        toReflection: "Reflect on your reasoning",
        back: "Back to feedback"
      },

      reflection: {
        stage: "REFLECTION",
        title: "What changed in your thinking?",
        lede: "Compare what you thought at the start with what the evidence supports now. This is not a quiz; there are no marks here.",
        baseline: "YOUR BASELINE",
        baselineNone: "No baseline note.",
        baselineHypo: "Baseline hypothesis",
        final: "YOUR CURRENT REASONING",
        finalHypo: "Final hypothesis",
        finalEvidence: "Supporting evidence",
        intervention: "Intervention",
        questionsTitle: "FOUR QUESTIONS",
        questions: [
          "What did you notice first?",
          "Which piece of evidence changed your hypothesis?",
          "Why were the visual observations insufficient?",
          "What is the difference between having evidence and having evidence that supports an explanation?"
        ],
        placeholders: ["I first noticed…", "The item that changed my mind was…", "The visual remarks did not…", "Having evidence means…"],
        saved: "Saved locally",
        toSummary: "See case summary",
        back: "Back to transfer"
      },

      summary: {
        stage: "CASE SUMMARY",
        title: "What you learned",
        lede: "The problem was not simply that the checkout “looks bad.”",
        question: "The important question was: what changed for the user at the point of commitment?",
        chainLabel: "THE REASONING CHAIN",
        chain: ["Behavioral anomaly", "Investigation", "Evidence", "Connection", "Hypothesis", "Intervention"],
        investigated: "WHAT YOU INVESTIGATED",
        found: "WHAT YOU FOUND",
        reasoning: "YOUR REASONING",
        evaluation: "YOUR EVALUATION",
        transfer: "YOUR TRANSFER DECISION",
        takeawayLabel: "LEARNING TAKEAWAY",
        takeaway: "Late cost disclosure at the point of commitment was the evidence-supported explanation in this case — not a universal rule. The same pattern still has to be tested against evidence in each context.",
        sourceNote: "No external citation was supplied for Case 001. This summary records the case reasoning, not a verified research finding.",
        noEvidence: "No evidence collected.",
        noConnections: "No connections made.",
        transferApply: "Apply the same intervention automatically",
        transferInvestigate: "Investigate before deciding",
        toComplete: "Complete case",
        back: "Back to reflection"
      },

      complete: {
        stage: "CASE COMPLETE",
        status: "CASE STATUS: COMPLETED",
        title: "Case 001 — Surprise Cost",
        rewardLabel: "REWARD",
        reward: "EVIDENCE BOARD",
        reason: "You moved from collecting evidence to connecting it. That is the skill this case rewards.",
        metaCollected: "Evidence collected",
        metaConnections: "Connections made",
        metaOverall: "Reasoning alignment",
        reviewSummary: "Review case summary",
        reviewBoard: "Review evidence board",
        backLibrary: "Back to Case Library",
        nextLabel: "NEXT RECOMMENDED CASE",
        nextTitle: "002 — The Account Wall",
        nextNote: "Not available in this build.",
        completedOn: "Completed {{date}}",
        back: "Back to summary"
      }
    },

    /* ---------- AUTHENTICATION (local testing build) ---------- */
    auth: {
      back: "Back to the introduction",
      notice: "Testing build — this session lives in this browser only. No server account, no email, no recovery.",
      create: {
        kicker: "CREATE ACCOUNT",
        title: "Open a local investigator account",
        lede: "This stores your name and email in this browser. It is not a server account.",
        name: "Name", namePh: "Your name",
        email: "Email", emailPh: "you@example.com",
        password: "Password", passwordPh: "Your password",
        confirm: "Confirm password", confirmPh: "Repeat your password",
        submit: "Create local account",
        have: "Already have an account?", link: "Log In",
        err: {
          name: "Enter your name.",
          email: "Enter a valid email address.",
          pass: "Enter a password.",
          match: "Passwords do not match."
        }
      },
      login: {
        kicker: "LOG IN",
        title: "Return to this browser's session",
        lede: "This build has no server accounts. Log in with an account previously created in this browser.",
        email: "Email", emailPh: "you@example.com",
        password: "Password", passwordPh: "Your password",
        submit: "Log In",
        forgot: "Forgot password?",
        noAccount: "No account yet?", createLink: "Create Account",
        err: {
          email: "Enter a valid email address.",
          pass: "Enter your password.",
          none: "No local account matches this email in this browser."
        }
      },
      reset: {
        kicker: "RESET PASSWORD",
        title: "Recover access",
        lede: "Password recovery needs an email service. This testing build has none.",
        email: "Email", emailPh: "you@example.com",
        submit: "Send recovery link",
        unavailable: "Not available in this build — no recovery email can be sent.",
        back: "Back to Log In"
      }
    },

    /* ---------- THE FIELD ---------- */
    field: {
      kicker: "THE FIELD",
      title: "Your space to investigate, explore, and grow.",
      lede: "Two areas: the Case Library for investigations, and UX/UI Principles for the reference material that will support your reasoning.",
      guestLine: "Guest session — your work stays in this browser.",
      cards: {
        cases: {
          tag: "INVESTIGATIONS",
          title: "Case Library",
          lede: "Nine planned UX investigation cases. Case 001 is playable in this build; the others are listed with their approved titles and an honest status.",
          cta: "Open Case Library"
        },
        principles: {
          tag: "REFERENCE",
          title: "UX/UI Principles",
          lede: "A reference space connecting UX principles with evidence, context, and practical application.",
          badge: "COMING SOON",
          note: "Planned areas: human factors, cognitive load, mental models, usability, information architecture, forms, research, accessibility, strategy, metrics, and ethics.",
          disabled: "In preparation"
        }
      }
    },

    /* ---------- CASE LIBRARY ---------- */
    library: {
      kicker: "CASE LIBRARY",
      title: "Nine investigations",
      lede: "Case 001 is the only case implemented in this build. Every other case is listed with its approved title and a status that reflects what actually exists.",
      back: "Back to The Field",
      ready: "AVAILABLE",
      unavailable: "NOT IN THIS BUILD",
      pending: "SOURCE AUDIT PENDING",
      open: "Open Case",
      lockedNote: "Case content is not implemented in this build.",
      pendingNote: "Case content is pending the Source Audit.",
      footNote: "No case facts, evidence, or results are shown for cases that are not implemented.",
      cases: [
        { id: "001", title: "Surprise Cost", focus: "Why are users abandoning the checkout when they were already close to buying?", state: "ready" },
        { id: "002", title: "The Account Wall", state: "unavailable" },
        { id: "003", title: "The Endless Checkout", state: "unavailable" },
        { id: "004", title: "The Disappearing Label", focus: "Why do avoidable errors happen when the form technically works?", state: "pending" },
        { id: "005", title: "The Hidden Menu", focus: "Why can't users find something that already exists?", state: "unavailable" },
        { id: "006", title: "The Password Problem", focus: "How do we reduce friction without weakening legitimate security constraints?", state: "pending" },
        { id: "007", title: "The Search That Gives Up", focus: "When search fails, why can't users recover?", state: "unavailable" },
        { id: "008", title: "The Error That Arrives Too Early", focus: "When should the system intervene?", state: "pending" },
        { id: "009", title: "The Infinite Scroll Problem", focus: "When does a convenient browsing pattern become an IA problem?", state: "pending" }
      ]
    },

    /* ---------- PROGRESS ---------- */
    progress: {
      kicker: "PROGRESS",
      title: "Your local activity",
      lede: "This build records only what you do in this browser. No completion percentages, scores, or time estimates.",
      back: "Back to The Field",
      caseLabel: "Case 001 — Surprise Cost",
      rows: {
        baseline: "Baseline note",
        signals: "Initial signals",
        hypotheses: "Initial hypotheses",
        workspace: "Investigation workspace",
        evidence: "Evidence collected",
        connections: "Connections made",
        status: "Case status"
      },
      values: {
        none: "Not started",
        saved: "Saved locally",
        noneSaved: "None saved",
        selected: "{{n}} selected",
        notBuilt: "Not implemented in this build",
        investigated: "{{n}} of 6 locations",
        notStarted: "Not started",
        complete: "Completed",
        inProgress: "In progress"
      },
      openCase: "Open Case 001",
      empty: "No activity yet in this browser.",
      note: "Product-level progress is not case progress. The case stage bar shows where you are inside a case."
    },

    /* ---------- PROFILE ---------- */
    profile: {
      kicker: "PROFILE",
      title: "Local session",
      lede: "This testing build has no server accounts. Your session and your work live in this browser.",
      back: "Back to The Field",
      modeLabel: "Access",
      modeGuest: "Guest",
      modeLocal: "Local account",
      nameLabel: "Name",
      nameGuest: "Local investigator",
      emailLabel: "Email",
      emailNone: "Not provided",
      langLabel: "Language",
      storageLabel: "Stored locally",
      storageValue: "Language, session, and Case 001 notes",
      clear: "End local session",
      clearNote: "Your Case 001 notes stay on this device.",
      notice: "No passwords, payments, or personal data are transmitted anywhere."
    },

    /* ---------- SOURCES ---------- */
    sources: {
      kicker: "SOURCES",
      title: "Reference library",
      lede: "References that inform the investigative method. They are not case evidence and they do not answer any case.",
      back: "Back to The Field",
      items: [
        { title: "10 Usability Heuristics for User Interface Design", meta: "Nielsen Norman Group · 1994", note: "Ten general heuristics for evaluating interface usability." },
        { title: "The Design of Everyday Things", meta: "Donald A. Norman · revised edition, 2013", note: "A foundational account of how people use everyday objects and interfaces." },
        { title: "Web Content Accessibility Guidelines (WCAG) 2.1", meta: "W3C · 2018", note: "Accessibility success criteria for web content." }
      ],
      limitationTitle: "Limitations",
      limitation: "These are general references, not the evidence base for a specific case. Case evidence is defined inside each case script."
    }
  },

  /* ================= ARABIC ================= */
  ar: {
    meta: { title: "تصميم كويست — تعلّم من خلال التحقيق" },
    brand: { word: "DESIGN QUEST", badge: "DQ" },
    nav: {
      home: "المقدمة", homeLabel: "تصميم كويست — المقدمة",
      caseLabel: "تصميم كويست — القضية 001",
      stages: ["الدخول", "خط الأساس", "الفرضيات", "التحقيق"],
      items: { field: "الميدان", progress: "التقدم", profile: "الملف الشخصي", sources: "المصادر" },
      menu: "القائمة",
      navLabel: "أقسام المنتج"
    },
    stages: { entry: "الدخول", baseline: "خط الأساس", hyp: "الفرضيات", ws: "التحقيق" },
    footer: {
      status: "حالة النظام: متصل",
      note: "نسخة اختبار — المقدمة، الدخول، الميدان، مكتبة الحالات، افتتاح القضية 001",
      rtl: "RTL جاهز"
    },

    /* ---------- TEST INTRO 1 ---------- */
    intro: {
      steps: ["الميدان", "المنهج", "الأدلة", "العقلية"],
      next: "متابعة", back: "رجوع",
      s1: {
        kicker: "مرحبًا بك في الميدان",
        h1: "تعلّم من خلال <em>التحقيق</em>.",
        lede: "استكشف مشكلات حقيقية في المنتجات الرقمية، واجمع الأدلة، وابنِ استنتاجات، واتخذ قرارات تصميم أفضل.",
        body1: "تصميم كويست أداة تعليمية للتحقيق الجاد. تدخل ميدانًا تُعامَل فيه المنتجات الرقمية كقضايا: شيئًا ما يتصرف بشكل غريب، ومهمتك أن تعرف السبب.",
        body2: "هذه ليست دورة تمنحك الإجابات، بل مساحة تحقيق تختار فيها قضية، وتتبع الشذوذ، وتجمع الأدلة، وتستدل طريقك نحو قرار.",
        cta: "ابدأ الإحاطة",
        board: {
          card1: { meta: "أبحاث المستخدمين", icon: "users" },
          card2: { meta: "التحليلات", icon: "chart" },
          card3: { meta: "الدعم", icon: "chat" },
          card4: { meta: "بنية المعلومات", icon: "tree" },
          card5: { meta: "فرضية", icon: "idea" },
          screenTag: "منتج حي",
          flag: "تم رصد خلل في التجربة"
        }
      },
      s2: {
        kicker: "المنهج",
        h1: "طريق واحد: <em>التعلّم بالتحقيق</em>.",
        lede: "كل قضية تتبع العمود التحقيقي نفسه. لن يُطلب منك تخمين إجابة، بل بناءها.",
        chainTitle: "تعلّم بالتحقيق",
        chain: [
          { name: "اختر قضية", hint: "مشكلة تجربة مستخدم حقيقية تصبح مهمتك" },
          { name: "تحقّق", hint: "اختر مصادرك وقرر من أين تبدأ" },
          { name: "ابنِ الأدلة", hint: "اكتشف المعلومات وقُيّم أهميتها واجمع ما يهم" },
          { name: "استنتج", hint: "اربط الأدلة وكوّن فرضية" },
          { name: "اتخذ قرارًا", hint: "اقترح تدخلًا مبنيًا على ما وجدته" },
          { name: "اختبر استدلالك", hint: "يُقيَّم سلسلة استدلالك — وليست صحيحة أو خاطئة" },
          { name: "انقل ما تعلمته", hint: "تعرّف على النمط نفسه في موقف جديد" }
        ],
        evalTitle: "كيف يُقيَّم استدلالك",
        evalLede: "لا يخبرك تصميم كويست أبدًا أنك «صحيح» أو «خطأ». بل يقيّم مدى انسجام استدلالك مع الأدلة:",
        evals: [
          { glyph: "✓", name: "قوي", desc: "استدلالك منسجم جيدًا مع الأدلة." },
          { glyph: "≈", name: "متوسط", desc: "استدلالك منسجم جزئيًا." },
          { glyph: "!", name: "ضعيف", desc: "انسجام استدلالك ضعيف — وهذه نتيجة تتعلم منها، وليست فشلًا." }
        ]
      },
      s3: {
        kicker: "لماذا التحقيق",
        h1: "الآراء رخيصة. <em>الأدلة</em> هي التي تحسم.",
        lede: "أي شخص يستطيع أن يقول إن شاشة «سيئة المظهر». المحقق يسأل: ما الذي تغيّر بالنسبة للمستخدم؟ وأين تغيّر؟ وماذا تدعم الأدلة؟",
        rules: [
          { icon: "compass", title: "ابدأ من الشذوذ", desc: "تبدأ القضايا بإشارة سلوكية حقيقية — شيء يفعله المستخدمون ولا يشرحه أحد فورًا. الشذوذ هو نقطة انطلاقك، وليس نتيجة جاهزة." },
          { icon: "target", title: "لا تختار الحل أولًا", desc: "قاعدة القضية: تحقّق أولًا. اجمع الأدلة، وقِيّم أهميتها، واربطها — ثم اقترح التغيير." },
          { icon: "crd", title: "الرصيد يقيّد الاكتشاف — لا التفكير", desc: "جهد التحقيق محدود، فتختار أين تنظر. لكن التفكير لا يُسدّ أبدًا: عند نفاد الرصيد تبقى مراجعة الأدلة وربطها والاستدلال متاحة." },
          { icon: "lens", title: "ليست كل ملاحظة دليلًا", desc: "شكوى بصرية قد تكون حقيقية وغير ذات صلة. التمييز بين «الدليل موجود» و«الدليل يفسّر السلوك» هو المهارة الجوهرية." }
        ]
      },
      s4: {
        kicker: "العقلية",
        h1: "فكّر كأنك <em>محقق</em>.",
        lede: "قبل قضيتك الأولى، ينتظر المكتب منك أربع عادات:",
        habits: [
          "اتبع الشذوذ قبل تكوين الإجابة.",
          "دع الأدلة — لا الحدس — تغيّر فرضيتك.",
          "اربط ما تجده؛ الأدلة المعزولة لا تفسّر شيئًا.",
          "اختبر استدلالك، ثم انقل النمط إلى موقف جديد."
        ],
        fieldTitle: "ادخل الميدان",
        fieldLede: "مساحتك للتحقيق والاستكشاف والنمو. أول ملف قضية ينتظرك: عملية دفع تخسر المستخدمين في الخطوة الأخيرة تمامًا.",
        caseReady: "ملف القضية جاهز",
        cta: "افتح القضية 001",
        caseNote: "القضية 001 · التكلفة المفاجئة — الصعوبة 2 · تأسيسية",
        access: {
          title: "اختر طريقة الدخول",
          create: "أنشئ حسابًا",
          login: "تسجيل الدخول",
          guest: "الدخول كزائر",
          guestNote: "الدخول كزائر يحفظ عملك في هذا المتصفح فقط. ليس حسابًا ولا يمكن استعادته."
        }
      }
    },

    /* ---------- TEST INTRO 2 — CASE 001 ---------- */
    case001: {
      id: "القضية #001",
      title: "التكلفة المفاجئة",
      typeBadge: "قضية أدلة حقيقية",
      diffBadge: "الصعوبة 2 · تأسيسية",
      backIntro: "عودة إلى الإحاطة",
      backLibrary: "عودة إلى مكتبة الحالات",
      backEntry: "عودة إلى دخول القضية",
      backBaseline: "عودة إلى خط الأساس",
      backHypo: "عودة إلى الفرضيات",
      ui: {
        yourDecision: "قرارك",
        answerLabel: "عبارتك",
        noAnswer: "لم تُختر عبارة",
        incomplete: "تحتاج هذه المرحلة الخطوة السابقة.",
        addGroupFirst: "سمِّ المجموعة قبل إضافتها.",
        reflectionOptional: "اختياري — لكن إجابة قصيرة تجعل الملخص خاصًا بك."
      },
      reset: {
        label: "إعادة ضبط القضية",
        confirm: "إعادة ضبط القضية 001؟ سيؤدي هذا إلى مسح الأدلة واللوحة ورصيد CRD والتفكير الخاص بهذه القضية. يبقى حسابك ولغتك وجلستك كما هي.",
        done: "تمت إعادة ضبط القضية 001."
      },

      entry: {
        theCase: "القضية",
        caseText: "أنت تحقق في متجر إلكتروني. المبيعات ليست هي القلق العام. يظهر الشذوذ قرب نهاية رحلة الشراء: يصل المستخدمون إلى المراحل الأخيرة من الدفع، ويبدون مستعدين لإتمام الشراء — ثم يغادرون. لا يوجد انهيار واضح، ولا زر معطل، ولا مشكلة تقنية مرئية. لكن هناك انخفاض واضح في الإكمال قرب نهاية المسار.",
        questionLabel: "سؤال القضية",
        question: "لماذا يغادر المستخدمون بعد أن أصبحوا قريبين جدًا من إتمام الشراء؟",
        role: "دورك",
        roleText: "أنت تعمل كمحقق تجربة منتج. مهمتك ليست أن تقول إن التصميم «سيئ». مهمتك هي معرفة ما الذي تغيّر بالنسبة للمستخدم عند نقطة الالتزام.",
        mission: "مهمتك",
        missionText: "اكتشف السبب الأكثر دعمًا بالأدلة وراء التخلي عن الشراء: اجمع الأدلة، وقِيّم أهميتها، واربطها، وكوّن فرضية، واقترح تدخلًا، واختبر ما إذا كان يعالج السبب فعلًا.",
        rule: "قاعدة القضية",
        ruleText: "لا تختار الحل أولًا. اجمع الأدلة أولًا.",
        resourcesLabel: "المصادر المتاحة",
        resourcesLede: "هذه المصادر متاحة داخل القضية. ليست كل الأدلة بنفس القيمة — أنت تختار أين تحقق.",
        resources: [
          { icon: "summary", name: "ملخص الطلب", type: "مسار الشراء" },
          { icon: "analytics", name: "التحليلات", type: "بيانات سلوكية" },
          { icon: "feedback", name: "ملاحظات العملاء", type: "صوت المستخدم" }
        ],
        cta: "ابدأ التحقيق",
        artTag: "ملف القضية // متجر إلكتروني",
        noSpoiler: "القضية لا تكشف إجابتها. أدلتك هي التي ستقرر."
      },

      baseline: {
        stage: "قراءتك الأولية",
        journeyTitle: "رحلة الشراء",
        journey: [
          { icon: "product", name: "المنتج", desc: "يتصفح المستخدمون ويختارون" },
          { icon: "cart", name: "السلة", desc: "تُراجع العناصر وتُحفظ" },
          { icon: "checkout", name: "الدفع", desc: "تُدخل التفاصيل" },
          { icon: "final", name: "الخطوة الأخيرة", desc: "الشراء جاهز للإتمام" }
        ],
        anomaly: "يصل المستخدمون إلى المرحلة الأخيرة، لكن الإكمال ينخفض بشكل غير متوقع.",
        anomalyShort: "انخفاض الإكمال",
        anomalyNote: "الواجهة نفسها لا تقدم سببًا واضحًا. لا انهيار، ولا زر معطل، ولا مشكلة تقنية مرئية.",
        thinkLabel: "قبل أن تحقّق — ما الذي تعتقد أنه يحدث؟",
        thinkHint: "اختياري. سجّل ما تفكر فيه الآن، ثم دع الأدلة تغيّر تفكيرك.",
        placeholder: "أعتقد أن…",
        signalsLabel: "الإشارات الأولية",
        signalsHint: "ما الذي لفت انتباهك حتى الآن؟",
        signals: ["يكاد المستخدمون ينهون ثم يغادرون", "لا خطأ مرئي", "الانخفاض في نهاية المسار"],
        initialHypoLabel: "الفرضية الأولية",
        initialHypoHint: "اختياري — اختر التفسير الذي تراهن عليه الآن. لا يوجد تقييم، ويمكنك تغيير رأيك بعد الأدلة.",
        initialHypoNone: "لم تُختر فرضية أولية.",
        saveState: "محفوظ محليًا",
        saved: "تم حفظ الملاحظة.",
        cta: "ادخل التحقيق"
      },

      hyp: {
        stage: "فرضياتك الأولية",
        title: "أي التفسيرات على طاولتك؟",
        lede: "هذه هي التفسيرات المرشحة للتخلي عن الشراء. ضع علامة على ما تريد إبقاءه أمامك أثناء التحقيق. لا يوجد تقييم هنا، ولا تُكشف الإجابة — الأدلة هي من ستتكلم.",
        selectHint: "اختر ما تريد متابعته — أو لا تختار شيئًا أصلًا.",
        items: [
          { letter: "A", text: "هناك تكلفة غير متوقعة تظهر متأخرًا." },
          { letter: "B", text: "الدفع أصبح معقدًا." },
          { letter: "C", text: "هناك مشكلة ثقة." },
          { letter: "D", text: "هناك مشكلة في الدفع." },
          { letter: "E", text: "هناك احتكاك آخر في المرحلة الأخيرة." }
        ],
        recallLabel: "ملاحظة خط الأساس",
        recallEmpty: "لم تسجّل فكرة أولية — لا مشكلة. الأدلة ستشكّل تفكيرك.",
        extraLabel: "تفسير آخر؟",
        extraHint: "اختياري — أضف فرضيتك الخاصة إن لم يناسبك أحد الخمسة.",
        extraPlaceholder: "فرضيتي الخاصة…",
        cta: "ادخل التحقيق"
      },

      stages: ["الدخول", "خط الأساس", "التحقيق", "التركيب", "الفرضية", "التدخل", "التقييم", "النقل", "التأمل", "الإكمال"],
      evidenceWord: "دليل",
      source: {
        label: "سجل المصدر",
        unverified: "غير موثّق / مصدر مطلوب",
        simulation: "محاكاة قضية",
        verified: "مصدر موثّق",
        scriptRecord: "سكربت القضية v1 — مستند داخلي للمشروع. لا يوجد ناشر خارجي أو رابط أو حجم عينة أو استشهاد.",
        gapRecord: "لا يوجد محتوى معتمد لهذا الموقع في القضية 001. لم يُخترع شيء لملء الفراغ.",
        redRecord: "ملاحظة بصرية مسجلة في سكربت القضية. ليست دليلًا على السبب السلوكي.",
        notice: "القضية 001 مصنفة «قضية أدلة حقيقية»، لكن المشروع لا يحتوي على استشهاد خارجي لهذه السجلات. تعامل مع كل سجل أدناه كدليل قضية غير موثّق — وليس بحثًا منشورًا."
      },

      workspace: {
        stage: "مساحة التحقيق",
        title: "أين تنظر أولًا؟",
        lede: "افتح أي مصدر، وافحص ما يحتويه، ثم قرر هل يستحق الجمع. اكتشاف المعلومة ليس هو جمع الدليل.",
        inventory: "مخزون الأدلة",
        inventoryEmpty: "لم تجمع شيئًا بعد. افحص مصدرًا وقرر ما يستحق الاحتفاظ به.",
        collectedCount: "{{n}} مجمّعة",
        crd: "{{n}}/{{total}} رصيد",
        crdLabel: "بقي {{n}} من {{total}} من أرصدة الفحص",
        crdHint: "أرصدة الفحص. أول فحص لمصدر يكلّف رصيدًا واحدًا. إعادة فحص المصدر وفحص عناصره مجانية.",
        crdEmptyTitle: "لا توجد أرصدة فحص متبقية",
        crdEmpty: "لقد استخدمت أرصدة الفحص الثلاثة. إعادة فحص مصدر فتحته سابقًا تبقى مجانية. لفتح مصدر لم تفحصه، أعد ضبط القضية — تُحفظ جلستك ولغتك.",
        locationsLabel: "ثلاثة مصادر",
        locationsHint: "ثلاثة مصادر متاحة. لا يوجد ترتيب مطلوب. يمكنك العودة إلى أي مصدر وفحص العناصر داخله.",
        scene: {
          simulation: "محاكاة قضية",
          surface: "سطح منتج محاكى",
          amountWithheld: "المبلغ محجوب — غير موجود في المصدر",
          fixtureTag: "بيانات محاكاة",
          fixtureNote: "مبالغ توضيحية. ليست بيانات طلب حقيقية.",
          inspect: "افحص",
          inspected: "تم الفحص",
          panelTitle: "لوحة الفحص",
          close: "إغلاق الفحص",
          observation: "ما وجدته",
          why: "ملاحظة المحقق",
          limit: "الحد",
          provenance: "المصدر",
          collect: "اجمع الدليل",
          collected: "✓ تم جمع الدليل",
          leave: "اتركه",
          left: "تُرك دون جمع",
          reconsider: "أعد النظر",
          remove: "أزل من المخزون",
          onBoard: "على لوحة الأدلة",
          notOnBoard: "غير موضوع على اللوحة",
          openBoard: "افتح لوحة الأدلة",
          added: "أُضيف إلى مخزون الأدلة.",
          removedMsg: "أُزيل من مخزون الأدلة.",
          noFinding: "لا توجد نتيجة معتمدة لهذا العنصر. لم يُخترع شيء لملء الفراغ.",
          noCollect: "لا شيء لجَمعه هنا",
          total: "الإجمالي",
          step: "خطوة",
          current: "الحالية",
          done: "مكتملة",
          demoNote: "سطح محاكى — لا يمكن إتمام الطلب.",
          hints: {
            cart: "افحص صف المجموع الفرعي وغيّر كمية. هل يفسر شيء هنا مغادرة متأخرة؟",
            checkout: "افحص الخطوة الأخيرة وملاحظة الحقل. إحداهما تحدد موقع الانخفاض، والأخرى ملاحظة بصرية.",
            summary: "افحص صفوف التكلفة. ما الظاهر هنا ولم يكن واضحًا بالقدر نفسه سابقًا؟",
            pricing: "افتح مرجع التسعير. سجلاته غائبة — والقضية لا تختلقها.",
            analytics: "افحص نقطة الانخفاض في القمع. اقرأ السجل، بما في ذلك ما لا يحتويه.",
            feedback: "افتح كل تذكرة واقرأ ما كتبه العميل.",
            store: "ابدأ من واجهة المتجر، ثم انتقل إلى السلة والدفع والملخص. راقب كيف يتغير الإجمالي في كل خطوة."
          },
          store: {
            name: "واجهة المتجر",
            type: "مسار الشراء · البداية",
            url: "shop.example",
            intro: "واجهة المتجر هي حيث يبدأ الشراء. السعر الظاهر هنا هو أول سعر يراه المستخدم. تابع إلى السلة والدفع والملخص النهائي لمقارنة ما يتغير.",
            brand: "متجر محاكى",
            cartLabel: "السلة · {{n}}",
            productA: "العنصر المختار أ",
            productB: "العنصر المختار ب",
            productMeta: "بيانات محاكاة · لون / مقاس",
            add: "أضف إلى السلة",
            added: "في السلة",
            pathTitle: "مسار الشراء",
            stepCart: "السلة",
            stepCheckout: "الدفع",
            stepSummary: "ملخص الطلب",
            stepOpen: "افتح الخطوة",
            productAltA: "صورة منتج محاكاة، العنصر أ",
            productAltB: "صورة منتج محاكاة، العنصر ب"
          },
          cart: {
            title: "سلة الشراء",
            type: "مسار الشراء · السلة",
            intro: "تحتوي السلة العناصر المختارة والمجموع الفرعي. قارن السعر الظاهر هنا بما يظهر في الخطوة النهائية.",
            url: "shop.example/cart",
            itemA: "العنصر المختار أ",
            itemB: "العنصر المختار ب",
            variant: "اللون · المقاس",
            qty: "الكمية",
            subtotal: "المجموع الفرعي",
            shipping: "الشحن",
            shippingNote: "يُحسب عند الدفع",
            checkout: "تابع إلى الدفع",
            qtyNote: "تغيير الكمية يحدّث المجموع الفرعي المحاكى. لا يتغير شيء آخر."
          },
          checkout: {
            title: "الدفع",
            type: "مسار الشراء · الالتزام",
            intro: "الدفع هو حيث يتم تقديم الطلب. افحص الخطوة الأخيرة وملاحظة الحقل.",
            url: "shop.example/checkout",
            steps: ["البيانات", "الشحن", "الدفع", "المراجعة والدفع"],
            email: "التواصل",
            emailValue: "customer@example.com",
            card: "الدفع",
            cardValue: "بطاقة تنتهي بـ ••••",
            finalLabel: "الخطوة الأخيرة",
            finalTitle: "راجع وأتمم الطلب",
            finalBody: "يمكن إتمام الطلب هنا. الواجهة لا تُظهر انهيارًا ولا زرًا معطلًا.",
            uiNote: "عناوين الحقول غير محاذاة قليلًا في هذه اللوحة.",
            placeOrder: "إتمام الطلب",
            priceTitle: "ملخص السعر",
            itemTotal: "إجمالي العناصر",
            shipping: "الشحن",
            fees: "الرسوم"
          },
          summary: {
            title: "ملخص الطلب",
            url: "shop.example/order-summary",
            receipt: "إيصال",
            item: "العنصر",
            shipping: "الشحن",
            fees: "الرسوم",
            addedHere: "يظهر في هذه الخطوة",
            totalDue: "الإجمالي المستحق اليوم",
            earlier: "سابقًا في الرحلة",
            earlierBody: "كان سعر العنصر ظاهرًا. أما الرسوم والإجمالي النهائي فلم يكونا واضحين بالقدر نفسه.",
            inspectTotal: "افحص الإجمالي النهائي"
          },
          pricing: {
            title: "مرجع التسعير",
            url: "shop.example/pricing",
            doc: "بنية التكلفة — مرجع داخلي",
            itemPrice: "سعر العنصر",
            shipping: "الشحن",
            fees: "الرسوم",
            tax: "الضريبة",
            status: "مصدر مطلوب",
            note: "يسرد سكربت القضية «التسعير» كموقع، لكنه لا يقدم نتيجة معتمدة مميزة. الصفوف تبقى فارغة عمدًا.",
            scan: "افحص سجل التسعير"
          },
          analytics: {
            title: "قمع الدفع",
            url: "analytics.example/checkout",
            stages: ["السلة", "الدفع", "البيانات", "المرحلة النهائية", "الإكمال"],
            structureOnly: "البنية فقط — لا معدلات مقدمة",
            dropLabel: "نقطة الانخفاض",
            dropTitle: "المرحلة النهائية → الإكمال",
            dropBody: "يضع السجل المعتمد التخلي بعد الخطوة الأخيرة. لا توجد نسبة أو حجم عينة أو مجموعة بيانات.",
            otherNote: "لا يوجد سجل منفصل لهذه المرحلة."
          },
          feedback: {
            title: "تذاكر الدعم",
            url: "support.example/tickets",
            queue: "قائمة الانتظار",
            statusOpen: "مفتوحة",
            statusClosed: "مغلقة",
            ticket: "تذكرة",
            record: "ملخص السجل",
            meta: "لا يوجد اسم عميل أو اقتباس حرفي أو توقيت تذكرة.",
            open: "افتح التذكرة",
            priceSubject: "السعر النهائي غير واضح",
            typeSubject: "ملاحظة عن الخط",
            visualSubject: "ملاحظة عن الأسلوب البصري"
          },
          gapArtifact: "سجل التسعير — فراغ محتوى"
        },
        artifacts: {
          "ev-cart": "محتويات السلة والمجموع الفرعي",
          "ev-checkout": "الخطوة الأخيرة في الدفع",
          "ev-summary": "الإجمالي النهائي للتكلفة",
          "ev-analytics": "نقطة الانخفاض في قمع الدفع",
          "ev-feedback": "تذكرة — السعر النهائي",
          "rh-typography": "تذكرة — الخط",
          "rh-visual": "تذكرة — الأسلوب البصري",
          "rh-ui": "ملاحظة حقل الدفع"
        },
        tray: {
          title: "مخزون الأدلة",
          hint: "تبقى النتائج المجمعة هنا عبر كل المصادر.",
          empty: "لم تجمع شيئًا بعد. افحص عنصرًا وقرر ما يستحق الاحتفاظ به.",
          source: "من",
          onBoard: "على اللوحة",
          notOnBoard: "غير موضوع",
          revisit: "أعد زيارة المصدر",
          place: "ضع على اللوحة",
          count: "{{n}} عنصر",
          added: "أُضيف إلى مخزون الأدلة.",
          removed: "أُزيل من مخزون الأدلة."
        },
        boardCta: "انتقل إلى لوحة الأدلة",
        needOne: "اجمع دليلًا واحدًا على الأقل قبل الانتقال إلى اللوحة.",
        inspected: "تم فحصه",
        notInspected: "لم يُفحص بعد",
        open: "افحص المصدر",
        back: "عودة إلى المساحة",
        progress: "{{n}} من 3 مصادر تم فحصها",
        detail: {
          finding: "ما وجدته",
          weight: "وزن الدليل",
          why: "لماذا يهم",
          limit: "الحد",
          source: "سجل المصدر",
          collect: "اجمع الدليل",
          leave: "اتركه",
          collected: "✓ تم جمع الدليل",
          left: "تُرك دون جمع",
          removed: "أُزيل من المخزون.",
          reconsider: "أعد النظر",
          remove: "أزل من المخزون",
          revisit: "يمكنك إعادة فتح هذا الموقع في أي وقت.",
          gapTitle: "فراغ محتوى — لم يُخترع",
          gapText: "يسرد سكربت القضية «التسعير» كموقع تحقيق، لكنه لا يقدم نتيجة موثّقة مميزة له. لم تُخترع بيانات تسعير أو رسوم أو استشهادات لجعل الموقع يبدو مفيدًا.",
          gapCta: "عودة إلى المساحة",
          redTitle: "ملاحظة بصرية",
          redFeedback: "هذا دليل على ملاحظة بصرية، لكنه لا يفسر الشذوذ السلوكي.",
          itemsCount: "{{n}} عنصر للفحص",
          itemsBadge: "{{n}} للفحص"
        },
        locations: [
          { id: "summary", name: "ملخص الطلب", type: "مسار الشراء · المراجعة النهائية", icon: "summary", intro: "يُغلق ملخص الطلب رحلة الشراء. افحص السلة والدفع والإجمالي النهائي. قارن ما كان واضحًا سابقًا بما يظهر عند الالتزام.", items: ["ev-cart", "ev-checkout", "ev-summary", "rh-ui"] },
          { id: "analytics", name: "التحليلات", type: "بيانات سلوكية", icon: "analytics", intro: "يمكن للبيانات السلوكية أن تربط شرطًا بسلوك. اقرأ السجل ولاحظ حدوده.", items: ["ev-analytics"] },
          { id: "feedback", name: "ملاحظات العملاء", type: "صوت المستخدم", icon: "feedback", intro: "تسجّل تذاكر العملاء ما قاله العملاء. اقرأ كل تذكرة قبل أن تقرر ما تحتفظ به.", items: ["ev-feedback", "rh-typography", "rh-visual"] }
        ]
      },

      items: {
        "ev-cart": {
          title: "السلة لا تُظهر شذوذًا في المرحلة المتأخرة",
          obs: "السلة: أسعار المنتجات والإجمالي الفرعي",
          finding: "تعرض السلة العناصر المختارة والسعر المرئي حتى الآن. لا شيء ظاهر هنا يفسر لماذا يغادر المستخدمون لاحقًا.",
          weight: "weak", weightLabel: "ضعيف / غير حاسم",
          why: "يساعد على استبعاد فشل مبكر في الرحلة، لكنه لا يفسر الانخفاض في الخطوة الأخيرة.",
          limit: "الدليل الضعيف يظل دليلًا. لكنه ليس دليلًا على هذا السبب.",
          sourceType: "script"
        },
        "ev-checkout": {
          title: "التخلي يتركز في الخطوة الأخيرة",
          obs: "مسار الدفع: الخروج المسجَّل عند كل خطوة",
          finding: "يصل المستخدمون إلى المرحلة الأخيرة من الدفع ثم يغادرون. الموقع محدد، لكن الواجهة لا تُظهر انهيارًا أو زرًا معطلًا.",
          weight: "moderate", weightLabel: "متوسط",
          why: "يخبرك أين يحدث السلوك. الموقع ليس هو السبب.",
          limit: "وحده لا يستطيع التمييز بين التكلفة والثقة والدفع والتعقيد.",
          sourceType: "script"
        },
        "ev-summary": {
          title: "التكلفة النهائية تتضمن معلومات لم تكن واضحة بالقدر نفسه سابقًا",
          obs: "ملخص الطلب: بنود المنتجات والشحن والرسوم",
          finding: "في ملخص الطلب، تعرض التكلفة النهائية معلومات تكلفة لم تكن واضحة بالقدر نفسه في بداية الرحلة.",
          weight: "strong", weightLabel: "قوي — رهن تدقيق المصدر",
          why: "هذه أقوى نتيجة خاصة بالقضية: شيء ما في الإجمالي يتغير عند نقطة الالتزام.",
          limit: "لا يقدم السكربت تفصيل الرسوم الدقيق ولا استشهادًا خارجيًا.",
          sourceType: "script"
        },
        "ev-analytics": {
          title: "البيانات السلوكية تربط التكلفة المتأخرة بالتخلي",
          obs: "التحليلات: مسار الخطوات والخروج عند كل خطوة",
          finding: "يصف السكربت المعتمد علاقة بين ظهور التكلفة المتأخر والتخلي في هذه المرحلة. لا توجد أرقام أو معدلات أو حجم عينة أو استشهاد.",
          weight: "strong", weightLabel: "قوي — بلا أرقام",
          why: "يربط توقيت التكلفة بالسلوك، وليس فقط بموقع الانخفاض.",
          limit: "بدون استشهاد أو مجموعة بيانات، يبقى هذا دليل قضية غير موثّق.",
          sourceType: "script"
        },
        "ev-feedback": {
          title: "بعض العملاء لم يكونوا واضحين بشأن السعر النهائي",
          obs: "تذكرة عميل: سؤال عن السعر النهائي",
          finding: "تشير ملاحظات العملاء إلى ارتباك حول السعر النهائي. لا يوجد اقتباس حرفي ولا عميل محدد.",
          weight: "moderate", weightLabel: "متوسط",
          why: "يدعم تفسير التكلفة، لكن الملاحظات وحدها لا تثبت السببية.",
          limit: "تُظهر الارتباك، لا متى بدأ.",
          sourceType: "script"
        },
        "rh-typography": {
          title: "شكوى بشأن الخط",
          obs: "تذكرة عميل: ملاحظة عن الخط",
          finding: "ملاحظة عميل عن الخط. إنها ملاحظة بصرية حقيقية في سجل القضية.",
          weight: "weak", weightLabel: "ضعيف / غير مرتبط بالسبب", type: "red",
          why: "لا تفسر لماذا يغادر المستخدمون في الخطوة الأخيرة.",
          limit: "قد تكون الملاحظة البصرية صحيحة لكنها غير ذات صلة بهذا الشذوذ السلوكي.",
          sourceType: "red"
        },
        "rh-visual": {
          title: "شكوى بشأن الأسلوب البصري",
          obs: "تذكرة عميل: ملاحظة عن الأسلوب البصري",
          finding: "ملاحظة عميل عن الأسلوب البصري. إنها ملاحظة بصرية حقيقية في سجل القضية.",
          weight: "weak", weightLabel: "ضعيف / غير مرتبط بالسبب", type: "red",
          why: "تصف المظهر، لا السلوك عند نقطة الالتزام.",
          limit: "يمكن أن تكون الملاحظات البصرية صحيحة دون أن تفسر التخلي.",
          sourceType: "red"
        },
        "rh-ui": {
          title: "عدم اتساق بسيط في الواجهة",
          obs: "مسار الدفع: عدم اتساق بسيط في الواجهة",
          finding: "عدم اتساق بسيط في واجهة الدفع. إنه ملاحظة حقيقية في سجل القضية.",
          weight: "weak", weightLabel: "ضعيف / غير مرتبط بالسبب", type: "red",
          why: "لا يفسر انخفاضًا في الخطوة الأخيرة.",
          limit: "وجود الدليل لا يعني أنه دليل يدعم الفرضية.",
          sourceType: "red"
        }
      },

      board: {
        stage: "لوحة الأدلة",
        kicker: "التركيب",
        title: "اربط ما وجدته",
        lede: "جمع الأدلة ليس تفسيرًا لها. اختر عناصر مجمعة لإنشاء روابط ومجموعات. تُحفظ اللوحة أثناء عملك.",
        selected: "{{n}} مختارة",
        connect: "اربط المحدد",
        group: "جمّع المحدد",
        clear: "إلغاء التحديد",
        connectHint: "اختر عنصرين بالضبط لإنشاء رابط.",
        groupHint: "اختر عنصرين أو أكثر لتجميعهم.",
        groupName: "اسم المجموعة",
        groupNamePh: "مثال: التكلفة والارتباك",
        addGroup: "أضف مجموعة",
        connections: "الروابط",
        noConnections: "لا روابط بعد. كومة الأدلة ليست تفسيرًا.",
        notePh: "ماذا يعني هذا الرابط؟",
        remove: "إزالة",
        groups: "المجموعات",
        noGroups: "لا مجموعات بعد.",
        inventory: "الأدلة المجمعة",
        empty: "لم تُجمع أدلة بعد. عُد إلى التحقيق.",
        toHypothesis: "تابع إلى الفرضية",
        needOne: "اجمع عنصرًا واحدًا على الأقل قبل المتابعة.",
        thinWarning: "قاعدة أدلتك رقيقة. يمكنك المتابعة، لكن التقييم سيقول ذلك.",
        connReq: "للمتابعة: اربط بين دليلين على الأقل، واكتب ملاحظة تشرح سبب ارتباطهما.",
        connReqMet: "تم استيفاء الشرط: لديك رابط واحد على الأقل مع ملاحظة تفسيرية.",
        backInvestigation: "عودة إلى التحقيق",
        sourceLabel: "المصدر",
        sourceBadge: "غير موثّق",
        legend: "اسحب دليلًا من المخزون إلى اللوحة. اسحب العقدة لتحريكها؛ واسحب من منفذها إلى عقدة أخرى للربط. استخدم وضع الربط عندما يكون السحب غير موثوق.",
        evidenceCount: "{{n}} مجمعة",
        connectionCount: "{{n}} رابط",
        groupCount: "{{n}} مجموعة",
        canvasHint: "سطح استدلال مكاني",
        emptyCanvas: "اللوحة فارغة. اسحب دليلًا مجمعًا إلى هنا، أو استخدم «ضع على اللوحة».",
        modeMove: "تحريك",
        modeConnect: "ربط",
        modeGroup: "تجميع",
        modeHint: "وضع التحريك: اسحب بحرية. وضع الربط: انقر عقدة مصدر ثم هدفًا. وضع التجميع: انقر عقدتين أو أكثر.",
        connectStart: "تم اختيار المصدر. اختر عقدة ثانية.",
        connectDone: "تم إنشاء الرابط.",
        placedMsg: "تم وضع الدليل على اللوحة.",
        connectExists: "هاتان العقدتان مرتبطتان بالفعل.",
        connectSame: "اختر عقدة مختلفة.",
        connectedTo: "مرتبط",
        groupNeed: "اختر عقدتين على الأقل في وضع التجميع.",
        groupCreated: "تم إنشاء المجموعة.",
        nameGroup: "اسم هذه المجموعة",
        createGroup: "أنشئ مجموعة",
        groupHint2: "وضع التجميع: انقر العقد لتضمينها، ثم سمِّ المجموعة.",
        removeNode: "أزل من اللوحة",
        nodeRemoved: "أُزيلت من اللوحة. يبقى الدليل في مخزونك.",
        port: "اسحب للربط",
        placedStatus: "على اللوحة",
        notPlacedStatus: "غير موضوعة",
        dropHere: "أفلت الدليل في أي مكان على هذا السطح",
        revisits: "أعد زيارة المصدر",
        selectCount: "{{n}} محددة",
        lineHint: "الروابط محفوظة في حالة القضية وتتحرك مع العقد."
      },

      hypothesis: {
        stage: "الفرضية",
        title: "أي فرضية تدعمها الأدلة التي جمعتها؟",
        lede: "اختر تفسيرًا واحدًا والأدلة التي تدعمه. تقيّم القضية الاتساق — وليس تخمين إجابة مخفية.",
        baselineLabel: "فرضيتك في خط الأساس",
        baselineNone: "لم تختر فرضية في خط الأساس.",
        nowLabel: "فرضيتك الحالية",
        supportLabel: "الأدلة الداعمة",
        supportHint: "اختر العناصر المجمعة التي تدعم اختيارك.",
        noCollected: "لا أدلة مجمعة.",
        submit: "تابع إلى فحص الترابط",
        errHypo: "اختر فرضية واحدة.",
        needConn: "ارجع إلى اللوحة أولًا: اربط بين دليلين واكتب ملاحظة تشرح الرابط قبل صياغة الفرضية.",
        errSupport: "اختر عنصرًا داعمًا واحدًا على الأقل.",
        compare: "خط الأساس → الآن",
        unchanged: "مثل خط الأساس.",
        changed: "تغيّرت منذ خط الأساس.",
        back: "عودة إلى لوحة الأدلة"
      },

      check: {
        stage: "فحص الترابط",
        title: "لماذا تنتمي هذه الأدلة إلى بعضها؟",
        lede: "لديك العناصر. الآن اشرح العلاقة. اختر العبارة التي تناسب أدلتك ولوحتك.",
        currentHypo: "فرضيتك",
        support: "أدلتك الداعمة",
        boardState: "لوحتك",
        boardLine: "{{links}} رابط · {{groups}} مجموعة",
        options: [
          { id: "chain", text: "التكلفة تصبح أوضح فقط في الخطوة الأخيرة؛ هذه المفاجأة المتأخرة تنتج ارتباكًا في السعر وتتوافق مع التخلي عند الالتزام." },
          { id: "visual", text: "الخط والأسلوب البصري يجعلان الدفع يبدو أقل ثقة، وهذا يفسر التخلي." },
          { id: "complex", text: "الدفع فيه خطوات كثيرة، فينفد صبر المستخدمين في النهاية." },
          { id: "payment", text: "طريقة الدفع تفشل في الخطوة الأخيرة، لذلك يغادر المستخدمون." }
        ],
        noteLabel: "اشرحها بكلماتك (اختياري)",
        notePh: "الرابط الذي أراه هو…",
        submit: "افحص استدلالي",
        feedbackTitle: "تغذية راجعة على الاستدلال",
        correct: "عبارتك تسمي سلسلة التكلفة المتأخرة: وضوح التكلفة يتغير عند الالتزام، ويتبع ذلك ارتباك في السعر، ويتوافق التخلي مع تلك النقطة.",
        weakLinks: "عبارتك تناسب الأدلة، لكن لوحتك تحتوي حاليًا على {{n}} من 3 روابط أساسية. الاستنتاج يحتاج روابط، لا عناصر مجمعة فقط.",
        wrongVisual: "أدلتك تشير إلى التوقيت ووضوح السعر، لا إلى الأسلوب البصري. الملاحظات البصرية حقيقية لكنها لا تفسر الشذوذ السلوكي.",
        wrongComplex: "الأدلة لا تُظهر أن عدد الخطوات تغيّر أو سبب الانخفاض. أقوى نتيجة تتعلق بوقت وضوح التكلفة.",
        wrongPayment: "لا يوجد دليل مجمع على فشل الدفع. القضية تنص على عدم وجود فشل تقني مرئي.",
        toIntervention: "قرر تدخلًا",
        back: "عودة إلى الفرضية",
        err: "اختر عبارة أولًا."
      },

      intervention: {
        stage: "التدخل",
        title: "ما التغيير الذي يمكن أن يقلل المشكلة دون تغيير المهمة الأساسية؟",
        lede: "اختر اتجاهًا أو اكتب تدخلك، ثم امشِ مسار شراء حيًا. يقارن التقييم اختيارك بأدلتك وفرضيتك — لا بمدى أناقته.",
        contextHypo: "فرضيتك",
        contextEvidence: "الأدلة التي اخترتها",
        options: [
          { id: "earlier-total", label: "إظهار التكلفة الإجمالية في وقت أبكر وبوضوح أكبر", note: "أبقِ المهمة كما هي؛ غيّر وقت وطريقة إظهار التكلفة النهائية.", effect: "يضيف سطر الإجمالي الكامل بدءًا من السلة." },
          { id: "typography", label: "تغيير الخط", note: "تحسين العرض البصري للدفع.", effect: "يغيّر التنسيق فقط. الإجمالي يظهر في الملخص." },
          { id: "trust", label: "إضافة شارة ثقة قرب الدفع", note: "دعم الثقة عند نقطة الالتزام.", effect: "يضيف شارة قرب الدفع. الإجمالي يظهر في الملخص." },
          { id: "simplify", label: "إزالة خطوات من الدفع", note: "تقليل الجهد بتغيير المهمة الأساسية.", effect: "يحذف خطوة. الإجمالي يظهر في الملخص." },
          { id: "other", label: "أخرى — اكتبها أدناه", note: "تدخلك الخاص.", effect: "تغييرك الخاص — صفه أدناه." }
        ],
        labTitle: "اختبار حي",
        pickLabel: "اختر اتجاهًا",
        labHint: "امشِ مسار الشراء. تُظهر المحاكاة متى يصبح الإجمالي الكامل ظاهرًا.",
        labStepLabel: "مسار الشراء",
        lab: {
          store: "المتجر",
          cart: "السلة",
          checkout: "الدفع",
          summary: "الملخص",
          prodA: "قميص كتان",
          prodB: "حقيبة قماشية",
          add: "أضف",
          subtotal: "المجموع الفرعي",
          shipping: "الشحن",
          fees: "الرسوم",
          soFar: "الإجمالي حتى الآن",
          due: "الإجمالي المستحق اليوم",
          full: "الإجمالي الكامل",
          fullNote: "شامل الشحن والرسوم",
          priceOnly: "أسعار العناصر فقط. يُضاف الشحن والرسوم لاحقًا.",
          feesLater: "تُضاف الرسوم في الملخص.",
          secure: "دفع آمن",
          next: "متابعة",
          restart: "إعادة",
          done: "نهاية المسار",
          stepOf: "الخطوة {{n}} من {{total}}",
          baseline: "التجربة الحالية — دون تغيير.",
          visible: "الإجمالي الكامل ظاهر",
          hidden: "الإجمالي الكامل غير ظاهر بعد",
          readout: "{{n}} من {{total}} خطوات تُظهر الإجمالي الكامل.",
          readoutOne: "الإجمالي الكامل يظهر فقط في الملخص — خطوة الالتزام.",
          readoutAll: "الإجمالي الكامل ظاهر في كل خطوة.",
          noChange: "هذا التغيير لا ينقل الإجمالي إلى وقت أبكر.",
          otherNote: "تغييرك الخاص موصوف أدناه. تحافظ المحاكاة على توقيت الإظهار الحالي."
        },
        rationale: "لماذا هذا التغيير؟ (اختياري)",
        rationalePh: "يجب أن يعالج…",
        otherLabel: "تدخلك",
        otherPh: "صف التغيير…",
        submit: "أرسل القرار",
        err: "اختر تدخلًا.",
        errOther: "صف تدخلك.",
        errTest: "امشِ مسار الشراء حتى الملخص قبل الإرسال.",
        back: "عودة إلى فحص الترابط",
        note: "يُسجّل القرار قبل عرض التقييم."
      },

      evaluation: {
        review: {
          title: "مراجعة الأدلة",
          lede: "كل نتيجة فحصتها، مع ما سجّلته ومدى دعمها للسبب. هذه أول نقطة في القضية تظهر فيها التصنيفات.",
          observation: "الملاحظة المسجَّلة",
          classification: "التصنيف",
          why: "السبب",
          limit: "الحد",
          status: { placed: "وُضع على اللوحة", collected: "جُمع ولم يُوضع", left: "فُحص وتُرك" },
          tags: { strong: "✓", moderate: "≈", weak: "!" },
          empty: "لم تفحص أي دليل في هذه القضية."
        },
        stage: "التقييم",
        title: "اتساق الاستدلال",
        lede: "هذا ليس امتحانًا بصحيح/خطأ. كل بُعد يقارن عملك الفعلي بالأدلة. لا نقاط ولا نسب ولا تقديرات زمنية.",
        dims: { relevance: "ملاءمة الأدلة", connection: "ترابط الأدلة", hypothesis: "اتساق الفرضية", intervention: "ملاءمة التدخل" },
        levels: { strong: "قوي", moderate: "متوسط", weak: "ضعيف" },
        reasons: {
          relevance: {
            strong: "جمعت نتائج القضية القوية وأبقيت الملاحظات البصرية الضعيفة في نسبتها.",
            moderate: "جمعت نتائج ذات صلة، لكن قاعدة الأدلة رقيقة أو مختلطة بملاحظات غير ذات صلة.",
            weak: "أدلتك في معظمها ضعيفة أو غير مرتبطة بالشذوذ السلوكي."
          },
          connection: {
            strong: "لوحتك تربط التكلفة المتأخرة وارتباك السعر والتخلي في سلسلة واحدة.",
            moderate: "بعض الروابط موجودة، لكن السلسلة غير مكتملة.",
            weak: "لوحتك فيها روابط قليلة أو لا روابط بين النتائج."
          },
          hypothesis: {
            strong: "فرضيتك وأدلتك الداعمة تشيران إلى تكلفة غير متوقعة عند الالتزام.",
            moderate: "فرضيتك تناسب القضية، لكن الأدلة الداعمة غير مكتملة أو مختلطة.",
            weak: "فرضيتك غير مدعومة بالأدلة التي اخترتها."
          },
          intervention: {
            strong: "التدخل يغيّر وقت وطريقة إظهار التكلفة الإجمالية دون تغيير المهمة.",
            moderate: "التدخل مسجل، لكن صلته بسب التكلفة المتأخرة غير مثبتة.",
            weak: "التدخل لا يعالج التكلفة المتأخرة أو نقطة الالتزام."
          }
        },
        overallLabel: "الاتساق العام",
        overall: {
          strong: "الأدلة والترابط والفرضية والتدخل تشير إلى السبب نفسه.",
          moderate: "أجزاء من الاستدلال متسقة، لكن رابطًا واحدًا على الأقل غير مكتمل. اقرأ البُعد المتوسط أو الضعيف قبل اعتبار التفسير محسومًا.",
          weak: "الاستدلال ضعيف الاتساق: الأدلة والفرضية والتدخل لا تشير بعد إلى السبب نفسه. هذه نتيجة، وليست فشلًا."
        },
        evidenceBase: "قاعدة الأدلة: {{strong}} قوية · {{moderate}} متوسطة · {{weak}} ضعيفة/بصرية",
        toFeedback: "اقرأ التغذية الراجعة السياقية",
        back: "عودة إلى التدخل",
        incomplete: "هذه المرحلة تحتاج تدخلًا مرسلًا."
      },

      feedback: {
        stage: "التغذية الراجعة",
        title: "ماذا يعني قرارك",
        lede: "التغذية الراجعة تشير إلى القرار الذي اتخذته فعلًا، لا إلى نتيجة عامة.",
        typography: "قد يحسن التغيير الشكل البصري، لكن الأدلة التي جمعتها لا تربطه بمشكلة مغادرة المستخدمين.",
        earlier: "الأدلة تربط المشكلة بظهور التكلفة في مرحلة متأخرة، والتدخل الذي اخترته يعالج هذه النقطة مباشرة.",
        earlierThin: "عرض التكلفة الإجمالية مبكرًا يناسب المشكلة، لكن أدلتك المجمعة لا تربط بعد التكلفة المتأخرة بمغادرة المستخدمين. لا يمكن للتدخل أن يحمل استدلالًا لا تدعمه الأدلة.",
        trust: "قد تدعم شارة الثقة الشعور بالاطمئنان، لكن أدلتك المجمعة تشير إلى توقيت ووضوح التكلفة الإجمالية، لا إلى فشل ثقة.",
        simplify: "إزالة خطوات الدفع تغيّر المهمة الأساسية. الأدلة تشير إلى وقت وضوح التكلفة، لا إلى مقدار الجهد.",
        other: "تدخلك مسجل. قارنه بالأدلة: هل يغيّر وقت وضوح التكلفة الإجمالية، أم يغيّر المظهر فقط؟",
        gaps: "قاعدة أدلتك لا تتضمن ملخص الطلب أو التحليلات. هذا يحد من قوة ربط أي تدخل بالسبب.",
        noConn: "لوحتك بلا روابط. بدونها، هذه قائمة ملاحظات وليست تفسيرًا.",
        strong: "فرضيتك وأدلتك الداعمة وتدخلك متسقة: تكلفة متأخرة → ارتباك في السعر → تخلي عند الالتزام.",
        moderate: "أجزاء من استدلالك متسقة، لكن رابطًا واحدًا ضعيف أو مفقود. تحقق من بُعد التقييم المتوسط قبل اعتبار التفسير محسومًا.",
        weak: "الاستدلال ضعيف لأن الأدلة والفرضية والتدخل لا تشير إلى السبب نفسه. هذه نتيجة، وليست فشلًا.",
        toTransfer: "طبّق الاستدلال في موقف آخر",
        back: "عودة إلى التقييم"
      },

      transfer: {
        stage: "النقل",
        badge: "سيناريو نقل — مثال تعليمي محاكى",
        title: "نمط مألوف، سياق مختلف",
        lede: "امشِ الحجز أدناه: تظهر رسوم المنتجع حيث تظهر في المسار الفعلي. هذا ليس دليلًا من القضية 001.",
        scenarioLabel: "الموقف",
        scenario: "حجز فندقي يعرض سعر الليلة أثناء التصفح. تظهر رسوم المنتجع فقط في الخطوة الأخيرة، قبل الدفع مباشرة. ينخفض إكمال الحجز عند تلك الخطوة.",
        scenarioNote: "النمط يشبه القضية 001. هذا التشابه فرضية، وليس إثباتًا.",
        labTitle: "حجز حي",
        labHint: "امشِ الحجز كما يفعل الضيف، ثم اختبر التغيير.",
        hotel: "فندق ضوء الميناء",
        nightly: "لليلة",
        nights: "ليلتان",
        roomLabel: "الغرفة",
        roomName: "غرفة مزدوجة بإطلالة بحرية",
        roomLine: "الغرفة · ليلتان",
        check: "تحقق من التوفر",
        fee: "رسوم المنتجع",
        feeNote: "شامل رسوم المنتجع",
        total: "الإجمالي",
        stepBrowse: "التصفح",
        stepDates: "التواريخ",
        stepRoom: "الغرفة",
        stepPay: "الدفع",
        stepOf: "الخطوة {{n}} من {{total}}",
        apply: "أظهر التكلفة الكاملة مبكرًا",
        applied: "طُبّق التغيير — التكلفة الكاملة ظاهرة من الشاشة الأولى.",
        baseline: "المسار الحالي — تظهر رسوم المنتجع عند الدفع.",
        remove: "أزل التغيير",
        feeLate: "تظهر رسوم المنتجع فقط عند الدفع.",
        feeEarly: "رسوم المنتجع ظاهرة من الشاشة الأولى.",
        firstVisible: "أول ظهور للتكلفة الكاملة: {{step}}",
        next: "متابعة",
        restart: "إعادة",
        done: "نهاية المسار",
        payBtn: "ادفع الآن",
        errTest: "امشِ الحجز حتى الدفع قبل الإرسال.",
        approachLabel: "ماذا تفعل أولًا؟",
        approaches: [
          { id: "investigate", label: "أحقّق قبل أن أقرر", note: "ابحث عن دليل أن التكلفة هي السبب الفعلي في هذا السياق." },
          { id: "apply", label: "أطبّق التدخل نفسه تلقائيًا", note: "أظهر التكلفة الإجمالية مبكرًا لأنها نجحت سابقًا." }
        ],
        evidenceLabel: "ماذا ستفحص؟",
        evidenceHint: "اختر الأدلة التي تثبت السبب في هذا السياق.",
        evidenceOptions: [
          { id: "timing", label: "متى تظهر رسوم المنتجع أول مرة" },
          { id: "abandon", label: "أين يتركز التخلي عن الحجز" },
          { id: "breakdown", label: "كيف يُعرض تفصيل السعر النهائي" },
          { id: "complaints", label: "شكاوى العملاء بشأن الرسوم" },
          { id: "none", label: "لا شيء — أطبّق الحل السابق" }
        ],
        probeTitle: "ما تعرضه المحاكاة",
        probes: {
          timing: "تظهر رسوم المنتجع أول مرة عند: {{step}}. قبل ذلك يظهر سعر الليلة فقط.",
          abandon: "ينص السيناريو على أن إكمال الحجز ينخفض عند خطوة الدفع. لا يوجد معدل ولا حجم عينة ولا بيانات.",
          breakdown: "عند الدفع: الغرفة {{room}} + رسوم المنتجع {{fee}} = {{total}} مستحق.",
          complaints: "لا توجد ملاحظات عملاء في هذه المحاكاة.",
          none: "لم تفحص أي شيء — ما إذا كان النمط ينطبق هنا ما زال غير متحقَّق منه."
        },
        gateHint: "افحص دليلاً واحدًا على الأقل قبل تجربة أي تغيير.",
        rationaleLabel: "لماذا؟",
        rationalePh: "سأقوم بـ…",
        submit: "أرسل قرار النقل",
        errApproach: "اختر منهجًا.",
        errEvidence: "اختر شيئًا واحدًا على الأقل لفحصه.",
        errNote: "اكتب شرحًا قصيرًا (10 أحرف على الأقل).",
        feedbackTitle: "تغذية راجعة على النقل",
        strong: "تعاملت مع النمط كفرضية واخترت اختبارها بالأدلة. هذا هو الاستدلال الذي تحاول القضية نقله.",
        moderate: "اخترت التحقيق، لكن الشكاوى وحدها دعم ضعيف. أدلة التوقيت والتخلي تختبر تفسير التكلفة بشكل مباشر أكثر.",
        weak: "النمط المألوف ليس دليلًا على وجود السبب نفسه هنا. هذا النقل يفحص هل تحقق قبل تطبيق حل.",
        note: "الهدف ليس إظهار التكلفة الإجمالية مبكرًا دائمًا. الهدف هو اختبار السبب في السياق.",
        toReflection: "تأمل في استدلالك",
        back: "عودة إلى التغذية الراجعة"
      },

      reflection: {
        stage: "التأمل",
        title: "ما الذي تغيّر في تفكيرك؟",
        lede: "قارن ما فكرت فيه في البداية بما تدعمه الأدلة الآن. هذا ليس اختبارًا، ولا توجد درجات هنا.",
        baseline: "خط الأساس",
        baselineNone: "لا ملاحظة في خط الأساس.",
        baselineHypo: "فرضية خط الأساس",
        final: "استدلالك الحالي",
        finalHypo: "الفرضية النهائية",
        finalEvidence: "الأدلة الداعمة",
        intervention: "التدخل",
        questionsTitle: "أربعة أسئلة",
        questions: [
          "ما أول شيء لاحظته؟",
          "ما الدليل الذي غيّر فرضيتك؟",
          "لماذا لم تكن الملاحظات البصرية كافية؟",
          "ما الفرق بين وجود دليل ودليل يدعم تفسيرًا معينًا؟"
        ],
        placeholders: ["لاحظت أولًا…", "العنصر الذي غيّر رأيي هو…", "الملاحظات البصرية لم…", "وجود الدليل يعني…"],
        saved: "محفوظ محليًا",
        toSummary: "اعرض ملخص القضية",
        back: "عودة إلى النقل"
      },

      summary: {
        stage: "ملخص القضية",
        title: "ما تعلمته",
        lede: "المشكلة لم تكن ببساطة أن الدفع «يبدو سيئًا».",
        question: "السؤال المهم كان: ما الذي تغيّر بالنسبة للمستخدم عند نقطة الالتزام؟",
        chainLabel: "سلسلة الاستدلال",
        chain: ["شذوذ سلوكي", "تحقيق", "أدلة", "ترابط", "فرضية", "تدخل"],
        investigated: "ما حققت فيه",
        found: "ما وجدته",
        reasoning: "استدلالك",
        evaluation: "تقييمك",
        transfer: "قرار النقل",
        takeawayLabel: "الخلاصة التعليمية",
        takeaway: "ظهور التكلفة في مرحلة متأخرة عند نقطة الالتزام كان التفسير المدعوم بالأدلة في هذه القضية — وليس قاعدة عامة. النمط نفسه يظل بحاجة إلى اختبار بالأدلة في كل سياق.",
        sourceNote: "لم يُقدّم استشهاد خارجي للقضية 001. هذا الملخص يسجل استدلال القضية، وليس نتيجة بحث موثّقة.",
        noEvidence: "لا أدلة مجمعة.",
        noConnections: "لا روابط.",
        transferApply: "تطبيق التدخل نفسه تلقائيًا",
        transferInvestigate: "التحقيق قبل القرار",
        toComplete: "أكمل القضية",
        back: "عودة إلى التأمل"
      },

      complete: {
        stage: "إكمال القضية",
        status: "حالة القضية: مكتملة",
        title: "القضية 001 — التكلفة المفاجئة",
        rewardLabel: "المكافأة",
        reward: "لوحة الأدلة",
        reason: "انتقلت من جمع الأدلة إلى ربطها. هذه هي المهارة التي تكافئها القضية.",
        metaCollected: "الأدلة المجمعة",
        metaConnections: "الروابط المنشأة",
        metaOverall: "اتساق الاستدلال",
        reviewSummary: "مراجعة ملخص القضية",
        reviewBoard: "مراجعة لوحة الأدلة",
        backLibrary: "عودة إلى مكتبة الحالات",
        nextLabel: "القضية التالية المقترحة",
        nextTitle: "002 — حائط الحساب",
        nextNote: "غير متاحة في هذه النسخة.",
        completedOn: "اكتملت في {{date}}",
        back: "عودة إلى الملخص"
      }
    },

    /* ---------- المصادقة (نسخة اختبار محلية) ---------- */
    auth: {
      back: "عودة إلى المقدمة",
      notice: "نسخة اختبار — الجلسة محفوظة في هذا المتصفح فقط. لا يوجد حساب على خادم، ولا بريد، ولا استعادة.",
      create: {
        kicker: "إنشاء حساب",
        title: "افتح حساب محقق محلي",
        lede: "يُحفظ اسمك وبريدك في هذا المتصفح. هذا ليس حسابًا على خادم.",
        name: "الاسم", namePh: "اسمك",
        email: "البريد الإلكتروني", emailPh: "you@example.com",
        password: "كلمة المرور", passwordPh: "كلمة المرور",
        confirm: "تأكيد كلمة المرور", confirmPh: "أعد إدخال كلمة المرور",
        submit: "إنشاء حساب محلي",
        have: "لديك حساب بالفعل؟", link: "تسجيل الدخول",
        err: {
          name: "أدخل اسمك.",
          email: "أدخل بريدًا إلكترونيًا صحيحًا.",
          pass: "أدخل كلمة المرور.",
          match: "كلمتا المرور غير متطابقتين."
        }
      },
      login: {
        kicker: "تسجيل الدخول",
        title: "العودة إلى جلسة هذا المتصفح",
        lede: "لا توجد حسابات على خادم في هذه النسخة. سجّل الدخول بحساب أُنشئ سابقًا في هذا المتصفح.",
        email: "البريد الإلكتروني", emailPh: "you@example.com",
        password: "كلمة المرور", passwordPh: "كلمة المرور",
        submit: "تسجيل الدخول",
        forgot: "نسيت كلمة المرور؟",
        noAccount: "لا يوجد حساب بعد؟", createLink: "أنشئ حسابًا",
        err: {
          email: "أدخل بريدًا إلكترونيًا صحيحًا.",
          pass: "أدخل كلمة المرور.",
          none: "لا يوجد حساب محلي مطابق لهذا البريد في هذا المتصفح."
        }
      },
      reset: {
        kicker: "إعادة تعيين كلمة المرور",
        title: "استعادة الوصول",
        lede: "استعادة كلمة المرور تحتاج إلى خدمة بريد. لا توجد خدمة بريد في نسخة الاختبار هذه.",
        email: "البريد الإلكتروني", emailPh: "you@example.com",
        submit: "إرسال رابط الاستعادة",
        unavailable: "غير متاح في هذه النسخة — لا يمكن إرسال بريد استعادة.",
        back: "عودة إلى تسجيل الدخول"
      }
    },

    /* ---------- الميدان ---------- */
    field: {
      kicker: "الميدان",
      title: "مساحتك للتحقيق والاستكشاف والنمو.",
      lede: "منطقتان: مكتبة الحالات للتحقيقات، ومبادئ تجربة وواجهة المستخدم للمراجع التي ستدعم استدلالك.",
      guestLine: "جلسة زائر — عملك يبقى في هذا المتصفح.",
      cards: {
        cases: {
          tag: "التحقيقات",
          title: "مكتبة الحالات",
          lede: "تسع حالات تحقيق مخططة. القضية 001 قابلة للعب في هذه النسخة؛ والباقي معروض بعناوينه المعتمدة وحالة صادقة.",
          cta: "افتح مكتبة الحالات"
        },
        principles: {
          tag: "المراجع",
          title: "مبادئ تجربة وواجهة المستخدم",
          lede: "مساحة مرجعية تربط مبادئ تجربة المستخدم بالأدلة والسياق والتطبيق العملي.",
          badge: "قريبًا",
          note: "المجالات المخططة: العوامل البشرية، الحمل الإدراكي، النماذج الذهنية، قابلية الاستخدام، بنية المعلومات، النماذج، البحث، الوصولية، الاستراتيجية، المقاييس، والأخلاقيات.",
          disabled: "قيد الإعداد"
        }
      }
    },

    /* ---------- مكتبة الحالات ---------- */
    library: {
      kicker: "مكتبة الحالات",
      title: "تسع تحقيقات",
      lede: "القضية 001 هي الحالة المنفذة الوحيدة في هذه النسخة. كل حالة أخرى معروضة بعنوانها المعتمد وحالة تعكس ما هو موجود فعلًا.",
      back: "عودة إلى الميدان",
      ready: "متاحة",
      unavailable: "غير متاحة في هذه النسخة",
      pending: "بانتظار تدقيق المصدر",
      open: "افتح القضية",
      lockedNote: "محتوى القضية غير منفذ في هذه النسخة.",
      pendingNote: "محتوى القضية بانتظار تدقيق المصدر.",
      footNote: "لا تُعرض أي وقائع أو أدلة أو نتائج لحالات غير منفذة.",
      cases: [
        { id: "001", title: "التكلفة المفاجئة", focus: "لماذا يغادر المستخدمون بعد أن أصبحوا قريبين جدًا من إتمام الشراء؟", state: "ready" },
        { id: "002", title: "حائط الحساب", state: "unavailable" },
        { id: "003", title: "الـ Checkout الذي لا ينتهي", state: "unavailable" },
        { id: "004", title: "الملصق المختفي", focus: "لماذا تحدث أخطاء يمكن تجنبها رغم أن النموذج يعمل؟", state: "pending" },
        { id: "005", title: "القائمة المخفية", focus: "لماذا لا يجد المستخدم شيئًا موجودًا بالفعل؟", state: "unavailable" },
        { id: "006", title: "مشكلة كلمة المرور", focus: "كيف نقلل الاحتكاك دون إضعاف القيد الأمني؟", state: "pending" },
        { id: "007", title: "البحث الذي يستسلم", focus: "عندما يفشل البحث، لماذا لا يستطيع المستخدم التعافي؟", state: "unavailable" },
        { id: "008", title: "الخطأ الذي يصل مبكرًا جدًا", focus: "متى يجب أن يتدخل النظام؟", state: "pending" },
        { id: "009", title: "مشكلة التمرير اللانهائي", focus: "متى يتحول نمط تصفح مريح إلى مشكلة في بنية المعلومات؟", state: "pending" }
      ]
    },

    /* ---------- التقدم ---------- */
    progress: {
      kicker: "التقدم",
      title: "نشاطك المحلي",
      lede: "تسجل هذه النسخة ما تفعله في هذا المتصفح فقط. لا نسب إكمال، ولا درجات، ولا تقديرات زمنية.",
      back: "عودة إلى الميدان",
      caseLabel: "القضية 001 — التكلفة المفاجئة",
      rows: {
        baseline: "ملاحظة خط الأساس",
        signals: "الإشارات الأولية",
        hypotheses: "الفرضيات الأولية",
        workspace: "مساحة التحقيق",
        evidence: "الأدلة المجمعة",
        connections: "الروابط المنشأة",
        status: "حالة القضية"
      },
      values: {
        none: "لم تبدأ",
        saved: "محفوظ محليًا",
        noneSaved: "لا شيء محفوظ",
        selected: "{{n}} مختارة",
        notBuilt: "غير منفذة في هذه النسخة",
        investigated: "{{n}} من 6 مواقع",
        notStarted: "لم تبدأ",
        complete: "مكتملة",
        inProgress: "قيد التقدم"
      },
      openCase: "افتح القضية 001",
      empty: "لا يوجد نشاط بعد في هذا المتصفح.",
      note: "تقدم المنتج ليس تقدم القضية. شريط مراحل القضية يوضح موقعك داخل القضية."
    },

    /* ---------- الملف الشخصي ---------- */
    profile: {
      kicker: "الملف الشخصي",
      title: "الجلسة المحلية",
      lede: "لا توجد حسابات على خادم في نسخة الاختبار هذه. جلستك وعملك محفوظان في هذا المتصفح.",
      back: "عودة إلى الميدان",
      modeLabel: "طريقة الدخول",
      modeGuest: "زائر",
      modeLocal: "حساب محلي",
      nameLabel: "الاسم",
      nameGuest: "محقق محلي",
      emailLabel: "البريد الإلكتروني",
      emailNone: "غير مقدم",
      langLabel: "اللغة",
      storageLabel: "محفوظ محليًا",
      storageValue: "اللغة والجلسة وملاحظات القضية 001",
      clear: "إنهاء الجلسة المحلية",
      clearNote: "ملاحظات القضية 001 تبقى على هذا الجهاز.",
      notice: "لا تُرسل كلمات مرور أو مدفوعات أو بيانات شخصية إلى أي مكان."
    },

    /* ---------- المصادر ---------- */
    sources: {
      kicker: "المصادر",
      title: "مكتبة المراجع",
      lede: "مراجع تُغذي منهج التحقيق. ليست أدلة قضية ولا تجيب عن أي قضية.",
      back: "عودة إلى الميدان",
      items: [
        { title: "10 Usability Heuristics for User Interface Design", meta: "Nielsen Norman Group · 1994", note: "عشر قواعد عامة لتقييم قابلية استخدام الواجهات." },
        { title: "The Design of Everyday Things", meta: "Donald A. Norman · طبعة منقحة، 2013", note: "طرح تأسيسي لكيفية استخدام الناس للأشياء والواجهات اليومية." },
        { title: "Web Content Accessibility Guidelines (WCAG) 2.1", meta: "W3C · 2018", note: "معايير نجاح الوصولية لمحتوى الويب." }
      ],
      limitationTitle: "حدود الاستخدام",
      limitation: "هذه مراجع عامة، وليست قاعدة الأدلة لقضية بعينها. أدلة كل قضية تُحدد داخل سكربت القضية."
    }
  }
};
