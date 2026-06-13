import foundingEssayText from "./founding-essay.md?raw";

const analyses = {
  platforms: [
    ["Google", "The world can be made legible through ranking.", "Information · Search · 12 min"],
    ["YouTube", "Every curiosity deserves a broadcast infrastructure.", "Attention · Creators · 14 min"],
    ["TikTok", "Interest is a stronger organizing force than identity.", "Algorithms · Culture · 16 min"],
    ["WhatsApp", "The phone number is the most durable social graph.", "Trust · Messaging · 11 min"],
    ["Wikipedia", "Knowledge improves when authority remains contestable.", "Commons · Knowledge · 18 min"],
    ["ChatGPT", "The interface to knowledge should feel like dialogue.", "AI · Interface · 17 min"],
    ["Amazon", "Choice becomes useful only after logistics makes it credible.", "Commerce · Logistics · 15 min"],
    ["Reddit", "Context is produced by communities, not universal feeds.", "Community · Identity · 13 min"],
    ["Instagram", "The self can be organized as a visual publication.", "Identity · Status · 12 min"],
    ["Facebook", "Real-world identity is sufficient infrastructure for the internet.", "Networks · Advertising · 18 min"],
    ["X", "Public relevance emerges from compressed, continuous argument.", "Media · Power · 15 min"],
  ],
  business: [
    ["Apple", "Taste is infrastructure when technology becomes intimate.", "Design · Ecosystem · 18 min"],
    ["Dangote", "Scale is a substitute for missing industrial coordination.", "Industry · Africa · 20 min"],
    ["Louis Vuitton", "Value can grow as access becomes more selective.", "Luxury · Culture · 14 min"],
    ["MTN", "Connectivity is not a feature; it is a national operating layer.", "Telecoms · Infrastructure · 17 min"],
    ["Tesla", "The future arrives faster when it becomes an object of desire.", "Mobility · Narrative · 16 min"],
    ["Jumia", "E-commerce in fragmented markets is fundamentally a logistics thesis.", "Commerce · Africa · 19 min"],
    ["Microsoft", "The most durable position is beneath everyone else's work.", "Software · Enterprise · 18 min"],
    ["Amazon", "Customer obsession compounds into market infrastructure.", "Commerce · Scale · 21 min"],
    ["Flutterwave", "African commerce expands when payments lose their borders.", "Fintech · Networks · 15 min"],
  ],
  failure: [
    ["BlackBerry", "When the keyboard stopped being the philosophy.", "Product · Deviation · 13 min"],
    ["Kodak", "A company that invented the future but protected the past.", "Incentives · Cannibalisation · 18 min"],
    ["WeWork", "Community language could not resolve real-estate economics.", "Narrative · Capital · 15 min"],
    ["Nokia", "Distribution strength became a reason to misread interface change.", "Mobile · Institutions · 17 min"],
    ["Yahoo", "A portal philosophy in a world reorganized by intention.", "Internet · Strategy · 14 min"],
    ["Quibi", "Prestige television misunderstood the situation of the phone.", "Media · Behaviour · 12 min"],
    ["Concorde", "Technical superiority without an expandable economic stack.", "Aviation · Economics · 16 min"],
  ],
  acquisition: [
    ["Future-stack acquisition", "Why incumbents buy the assumption that might replace them.", "Strategy · Foresight · 17 min"],
    ["Capability without culture", "When the purchased technology survives but its philosophy does not.", "Integration · Culture · 15 min"],
    ["Meta / Instagram", "Buying the visual social graph before it became the default.", "Networks · Defence · 18 min"],
    ["Microsoft / GitHub", "Acquiring credibility with the people who build the future.", "Developers · Trust · 16 min"],
    ["Google / YouTube", "When search acquired an answer format it did not invent.", "Media · Expansion · 14 min"],
    ["The African roll-up", "What consolidation means in markets where institutions are fragmented.", "Africa · Markets · 19 min"],
  ],
  innovation: [
    ["The coordination gap", "Products for markets where demand exists but systems do not.", "Emerging markets · 17 min"],
    ["Beyond attention", "What social products look like when time spent is not the goal.", "Social · Wellbeing · 14 min"],
    ["Institutional interfaces", "Making public systems understandable enough to trust.", "Civic design · 16 min"],
    ["Commerce after the feed", "Discovery systems built around intention, not interruption.", "Retail · Media · 13 min"],
    ["Small-language AI", "Designing intelligence for communities global models flatten.", "AI · Language · 19 min"],
    ["Portable reputation", "A trust layer users can carry between fragmented markets.", "Identity · Trust · 18 min"],
  ],
  africa: [
    ["The Nigerian open market", "A sophisticated trust system hiding in plain sight.", "Trade · Nigeria · 20 min"],
    ["Fintech after payments", "The next stack is coordination, not transaction processing.", "Fintech · Africa · 18 min"],
    ["The law as a product", "What Nigerian legal systems assume about access and time.", "Law · Institutions · 21 min"],
    ["Informality is infrastructure", "Why African systems should be studied before they are 'fixed'.", "Systems · Africa · 17 min"],
    ["The logistics imagination", "Building for addresses that describe relationships, not coordinates.", "Logistics · Place · 14 min"],
    ["WAEC and the meaning of knowledge", "What an examination system believes education is for.", "Education · Nigeria · 19 min"],
    ["Political organisation", "The hidden design logic of patronage and proximity.", "Power · Governance · 22 min"],
    ["Apprenticeship networks", "A commercial education model built around embedded trust.", "Learning · Trade · 16 min"],
  ],
  essays: [
    ["Every Product Is a Philosophy That Became Useful", "The founding essay of The Philosophy Stack.", "Founding manifesto · Strategy · 28 min"],
    ["The Downstream of Thought", "How philosophy descends into the world — and how the world climbs back into thought.", "Founding essay · Philosophy · 18 min"],
    ["Every interface is a theory of permission", "Design does not merely make actions possible. It decides which actions feel legitimate.", "Essay · Design · 9 min"],
    ["The institution is what it repeatedly rewards", "Values stated in public matter less than behaviours protected in private.", "Essay · Power · 11 min"],
    ["Convenience transfers complexity", "Every seamless experience has decided who must absorb the friction.", "Essay · Labour · 8 min"],
    ["A market is an answer to a moral question", "Before markets determine price, they determine what can be priced.", "Essay · Markets · 12 min"],
    ["The future has a theory of the human", "Every technological forecast quietly chooses which parts of us will matter.", "Essay · Technology · 10 min"],
    ["Against imported inevitability", "African systems are not delayed copies of someone else's modernity.", "Essay · Africa · 13 min"],
  ],
};

const framework = [
  ["Human Assumption", "Who does the system believe people are: rational agents, status seekers, citizens, creators, risks, or something else?"],
  ["Problem Assumption", "Which problem becomes important, who defines it, and whose experience remains outside the frame?"],
  ["Behaviour Assumption", "What must participants repeatedly do for the system to function, and which behaviours does it reward?"],
  ["Market Assumption", "What can be exchanged, coordinated, standardized, or made scarce enough to organize a market?"],
  ["Design Assumption", "How do beliefs become interface, workflow, language, rules, and architecture?"],
  ["Monetisation Assumption", "Who pays, who performs the labour, who absorbs the risk, and what must become extractable?"],
  ["Expansion Assumption", "Does the system grow through scale, networks, standardisation, acquisition, regulation, or dependency?"],
  ["Deviation Risk", "Where do operating incentives pull the system away from the beliefs that once made it coherent?"],
  ["Innovation Opening", "What becomes possible when a competing system begins from a more useful belief?"],
];

const deskProfiles = {
  Google: {
    thesis: "The world can be made useful by making its information legible, rankable, and immediately retrievable.",
    layers: [
      ["Human Assumption", "People are intentional but cognitively limited. They can state a need, yet require an intelligent intermediary to navigate abundance."],
      ["Problem Assumption", "The internet contains more information than any person can evaluate; relevance, not access alone, is the scarce resource."],
      ["Behaviour Assumption", "Users will express intention through short queries and transfer judgment to the quality of ranked results."],
      ["Value Assumption", "People value speed, relevance, comprehensiveness, and the feeling that a complex world can be answered simply."],
      ["Trust Assumption", "Consistently useful ranking will become a stronger source of authority than any individual publisher or directory."],
      ["Design Assumption", "The interface should disappear behind the query: one field, minimal distraction, immediate ranked answers."],
      ["Market Assumption", "Commercial intent gathers around information-seeking moments, making expressed intention unusually valuable to advertisers."],
      ["Monetisation Assumption", "Free utility can be monetised by auctioning visibility beside high-intent queries without charging the searcher."],
      ["Expansion Assumption", "Every information format and decision surface adjacent to search becomes a natural territory: maps, video, shopping, travel, and AI answers."],
      ["Control Assumption", "Control the gateway through which people discover information, and increasingly the infrastructure on which that information is produced."],
      ["Deviation Risk", "Google weakens its founding logic when commercial inventory, owned products, or AI summaries reduce the neutrality and usefulness of ranking."],
      ["Innovation Opening", "Build trusted discovery for domains where context, local knowledge, provenance, or human judgment matters more than universal ranking."],
    ],
    consequence: "Google's sparse design, PageRank logic, advertising auction, Android strategy, and acquisitions of YouTube, DoubleClick, and Waze all follow from a desire to own high-intent gateways. Its central weakness is that becoming the answer can undermine the open information ecosystem that made search valuable.",
    threats: "Conversational AI, vertical search, closed content ecosystems, declining publisher trust, and regulation of gateway power.",
  },
  YouTube: {
    thesis: "Every curiosity, identity, and expertise deserves a global broadcast and discovery infrastructure.",
    layers: [
      ["Human Assumption", "People are both spectators and potential broadcasters; ordinary individuals will create when distribution becomes accessible."],
      ["Problem Assumption", "Traditional media constrains who may publish, what may be watched, and when audiences may watch it."],
      ["Behaviour Assumption", "Creators will publish repeatedly for attention and income; viewers will move from intention into recommendation-led consumption."],
      ["Value Assumption", "Viewers value infinite specificity and creators value reach, recognition, community, and economic possibility."],
      ["Trust Assumption", "Visible creators, social proof, recommendation quality, and repeated viewing relationships can substitute for institutional commissioning."],
      ["Design Assumption", "A universal player, subscriptions, comments, thumbnails, and recommendations should turn every video into an entry point to more video."],
      ["Market Assumption", "Attention will fragment away from television and gather around creators, niche interests, and on-demand viewing."],
      ["Monetisation Assumption", "Aggregate fragmented attention, sell it to advertisers, and share enough revenue to sustain the creator supply."],
      ["Expansion Assumption", "Move from amateur clips into every video category: music, education, television, podcasts, live events, and short-form media."],
      ["Control Assumption", "Control discovery, monetisation, rights enforcement, and the creator-audience relationship."],
      ["Deviation Risk", "Optimising watch time can turn a plural broadcast commons into an addictive recommendation machine that rewards extremity and sameness."],
      ["Innovation Opening", "Create creator systems built around durable audience ownership, trusted expertise, deliberate viewing, and locally viable monetisation."],
    ],
    consequence: "The product's recommendation engine, creator tools, advertising model, and Google acquisition all express a belief that distribution is the decisive layer of media. Its strength is unmatched breadth; its weakness is that creators build communities on infrastructure they do not control.",
    threats: "TikTok's interest graph, creator-owned communities, premium specialist media, content regulation, and synthetic media abundance.",
  },
  Facebook: {
    thesis: "Real-world identity and relationships can become the organizing infrastructure of digital life.",
    layers: [
      ["Human Assumption", "People are social, status-aware, relational, and strongly motivated to observe and be observed by people they know."],
      ["Problem Assumption", "The internet lacks a persistent map of real identity and relationships through which social life can be coordinated."],
      ["Behaviour Assumption", "People will disclose identity, connect with known others, publish personal updates, and return for social feedback."],
      ["Value Assumption", "Connection, recognition, belonging, memory, and ambient awareness of one's social world are enduring forms of value."],
      ["Trust Assumption", "Real-name identity and visible mutual relationships create enough accountability for meaningful participation."],
      ["Design Assumption", "Profiles, friend graphs, feeds, reactions, groups, and notifications should make social information continuous and reciprocal."],
      ["Market Assumption", "Attention attached to rich identity and relationship data will be extraordinarily valuable to advertisers."],
      ["Monetisation Assumption", "Offer social infrastructure freely, then sell precise access to the attention and inferred interests produced within it."],
      ["Expansion Assumption", "Extend from identity into messaging, photos, communities, marketplaces, payments, and immersive social presence."],
      ["Control Assumption", "Control the social graph, identity layer, feed distribution, and advertiser access to people."],
      ["Deviation Risk", "The shift from relationship utility to engagement optimisation turns connection into performance, outrage, and algorithmic manipulation."],
      ["Innovation Opening", "Build smaller, trusted, context-specific social systems where members govern norms and retain their relationships."],
    ],
    consequence: "Facebook's feed, advertising engine, developer platform, and acquisitions of Instagram and WhatsApp follow from the belief that the social graph is foundational infrastructure. Its expansion protected attention, but also exposed the contradiction between intimate connection and industrial-scale behavioural advertising.",
    threats: "Private messaging, interest-led networks, youth disengagement, regulation, privacy-preserving advertising, and community-owned social infrastructure.",
  },
  ChatGPT: {
    thesis: "The most natural interface to knowledge and computation is a conversation with an intelligence.",
    layers: [
      ["Human Assumption", "People know more about what they want than how to express it in specialist syntax; dialogue can reveal and refine intention."],
      ["Problem Assumption", "Knowledge and computational capability are trapped behind fragmented tools, expertise, and interfaces."],
      ["Behaviour Assumption", "Users will delegate drafting, synthesis, analysis, and increasingly action through iterative natural-language instructions."],
      ["Value Assumption", "People value cognitive leverage: faster understanding, reduced blank-page anxiety, and access to capabilities previously requiring specialists."],
      ["Trust Assumption", "Fluency, responsiveness, transparent uncertainty, tool use, and repeated usefulness can establish practical trust in probabilistic output."],
      ["Design Assumption", "A blank conversational field should become a universal interface, with complexity progressively revealed through tools and context."],
      ["Market Assumption", "Intelligence will become a horizontal utility embedded across knowledge work, software, education, and consumer life."],
      ["Monetisation Assumption", "Charge for superior models, capacity, tools, enterprise controls, and API access to intelligence."],
      ["Expansion Assumption", "Move from answering into remembering, creating, searching, coding, operating tools, and completing multi-step work."],
      ["Control Assumption", "Control the primary interface between human intention and digital action, plus the model and developer ecosystem beneath it."],
      ["Deviation Risk", "A universal assistant can become overconfident, flatten expertise, obscure provenance, or prioritise platform dependency over user agency."],
      ["Innovation Opening", "Build trusted, domain-specific, locally grounded intelligence with verifiable sources, accountable workflows, and institutional context."],
    ],
    consequence: "ChatGPT's conversational interface, subscription tiers, API platform, model partnerships, and movement toward agents all flow from the ambition to become the interface to digital capability. Its power is generality; its weakness is that high-stakes contexts demand provenance, accountability, and local knowledge that general fluency cannot guarantee.",
    threats: "Open models, device-level assistants, specialist AI, copyright and safety regulation, model commoditisation, and loss of user trust.",
  },
  Amazon: {
    thesis: "Customer trust compounds when selection, price, and fulfilment become one coordinated system.",
    layers: [
      ["Human Assumption", "Customers are convenience-seeking, price-aware, risk-sensitive, and willing to trade local relationships for reliable outcomes."],
      ["Problem Assumption", "Commerce is constrained by limited selection, uncertain prices, weak information, and unreliable fulfilment."],
      ["Behaviour Assumption", "Customers will begin more purchasing journeys with Amazon when repeat transactions continually reduce friction."],
      ["Value Assumption", "Selection, low prices, speed, reliability, and effortless recovery from failure create durable customer loyalty."],
      ["Trust Assumption", "Reviews, guarantees, fulfilment standards, transparent tracking, and consistent service can make unfamiliar sellers credible."],
      ["Design Assumption", "Search, comparison, recommendation, one-click purchase, Prime, and delivery visibility should compress the distance from desire to receipt."],
      ["Market Assumption", "Retail demand will migrate toward the operator that can aggregate selection while lowering transaction and fulfilment costs."],
      ["Monetisation Assumption", "Capture value through retail margins, marketplace fees, advertising, subscriptions, logistics, and infrastructure services."],
      ["Expansion Assumption", "Turn every internal capability built for scale into an external service, then enter adjacent high-frequency needs."],
      ["Control Assumption", "Control the customer relationship, fulfilment network, marketplace rules, demand data, and increasingly the seller's route to market."],
      ["Deviation Risk", "Customer obsession becomes contradictory when advertising, private labels, seller dependence, and marketplace complexity compromise trust."],
      ["Innovation Opening", "Build commerce around seller agency, local trust, specialized curation, resilient fulfilment, and transparent market governance."],
    ],
    consequence: "Amazon's interface, Prime flywheel, marketplace, fulfilment network, AWS, and acquisitions such as Whole Foods all follow from a philosophy of compounding convenience through infrastructure. Its weakness is the tension between being a trusted market operator and a powerful participant inside that market.",
    threats: "Vertical commerce, social discovery, antitrust action, seller-owned channels, logistics challengers, and declining marketplace trust.",
  },
};

const routes = {
  "/": homePage,
  "/about": aboutPage,
  "/methodology": methodologyPage,
  "/analysis-desk": analysisDeskPage,
  "/platform-stacks": () => directoryPage("Platform Stacks", "The interfaces that quietly organize modern life.", "Platforms convert beliefs about people into repeatable behaviour. We read the interface as evidence.", "01", analyses.platforms),
  "/business-stacks": () => directoryPage("Business Stacks", "Companies are philosophies with balance sheets.", "A business model is never merely financial. It is a view of value, coordination, trust, labour, and time.", "02", analyses.business),
  "/failure-stacks": () => directoryPage("Failure Stacks", "Failure begins when the world changes but the stack does not.", "We study strategic collapse as a breakdown between foundational belief, operating reality, and economic logic.", "03", analyses.failure),
  "/acquisition-logic": () => directoryPage("Acquisition Logic", "A company often buys what its philosophy cannot produce.", "Acquisitions reveal missing assumptions, defensive fears, market extensions, and competing visions of the future.", "04", analyses.acquisition),
  "/innovation-openings": () => directoryPage("Innovation Openings", "Contradiction is a map of what to build next.", "When systems deviate from their useful beliefs, they create space for a competitor with a more coherent stack.", "05", analyses.innovation),
  "/african-applications": () => directoryPage("African Applications", "Systems that deserve to be understood on their own terms.", "African markets are not incomplete versions of global systems. They contain original philosophies of trust, trade, and coordination.", "06", analyses.africa),
  "/essays": () => directoryPage("Essays", "Notes toward a deeper theory of systems.", "Long-form reflections on the relationship between belief, design, markets, institutions, and power.", "07", analyses.essays),
  "/essays/every-product-is-a-philosophy": foundingManifestoPage,
  "/essays/downstream-of-thought": downstreamEssayPage,
  "/contact": contactPage,
};

function layout(content, currentPath) {
  return `
    <div class="site-shell">
      <header class="masthead">
        <a class="brand" href="/" data-link aria-label="The Philosophy Stack home">
          <span class="brand-mark"><i></i><i></i><i></i></span>
          <span>The Philosophy Stack</span>
        </a>
        <nav class="primary-nav" id="primary-nav">
          ${navLink("/platform-stacks", "Stacks", currentPath)}
          ${navLink("/methodology", "Method", currentPath)}
          ${navLink("/analysis-desk", "Analyse", currentPath)}
          ${navLink("/african-applications", "Africa", currentPath)}
          ${navLink("/essays", "Essays", currentPath)}
          ${navLink("/about", "About", currentPath)}
          ${navLink("/contact", "Advisory", currentPath)}
        </nav>
        <div class="nav-actions">
          <span class="issue-label">Strategy desk · Vol. 01</span>
          <button class="menu-button" id="menu-button" aria-label="Open navigation">≡</button>
        </div>
      </header>
      <main>${content}</main>
      ${footer()}
    </div>
  `;
}

function navLink(path, label, currentPath) {
  return `<a href="${path}" data-link class="${currentPath === path ? "active" : ""}">${label}</a>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="footer-top">
        <h2 class="footer-title">Think beneath the visible system.</h2>
        <div class="footer-form">
          <form class="email-field" data-newsletter>
            <input type="email" aria-label="Email address" placeholder="Your email for the field notes" required />
            <button type="submit" aria-label="Subscribe">→</button>
          </form>
        </div>
      </div>
      <div class="footer-directory">
        <a href="/platform-stacks" data-link>Platform Stacks</a>
        <a href="/business-stacks" data-link>Business Stacks</a>
        <a href="/failure-stacks" data-link>Failure Stacks</a>
        <a href="/acquisition-logic" data-link>Acquisition Logic</a>
        <a href="/innovation-openings" data-link>Innovation Openings</a>
        <a href="/analysis-desk" data-link>Analysis Desk</a>
        <a href="/african-applications" data-link>African Applications</a>
        <a href="/essays" data-link>Essays</a>
        <a href="/contact" data-link>Contact / Advisory</a>
      </div>
      <div class="footer-bottom">
        <span>© 2026 The Philosophy Stack</span>
        <span>Systems · Strategy · Power · Africa</span>
        <a href="/contact" data-link>Advisory enquiries →</a>
      </div>
    </footer>
  `;
}

function homePage() {
  return `
    <div class="page">
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">Independent strategy & ideas desk</span>
          <h1 class="display">Read the system.<br /><em>Find the belief.</em></h1>
          <div class="hero-bottom">
            <p class="hero-deck">The hidden assumptions behind products, platforms, businesses, and power.</p>
            <p class="hero-thesis">Every durable product is the downstream expression of a hidden philosophy. We make that philosophy visible, test its coherence, and find what it makes possible next.</p>
          </div>
        </div>
        <div class="hero-visual">
          <div class="visual-note"><span>A system, read from outcome to origin</span><span>TPS / 001</span></div>
          <div class="stack-figure">
            ${["Innovation opening", "Expansion", "Monetisation", "Design", "Behaviour", "Human assumption"].map((item, index) => `
              <div class="stack-layer"><span>0${6 - index}</span><strong>${item}</strong><span>${index === 5 ? "Root" : "↓"}</span></div>
            `).join("")}
          </div>
          <div class="visual-note"><span>Visible choices are evidence.<br />Foundational beliefs are the subject.</span><span>Scroll ↓</span></div>
        </div>
      </section>
      ${ticker()}
      <section class="section">
        <div class="container">
          ${sectionHead("01 / Current thinking", "Featured analysis", "Close readings of the systems shaping how we work, choose, trust, and understand the world.")}
          <div class="article-grid">
            ${articleCard(analyses.essays[0], 1, true, "/essays/every-product-is-a-philosophy")}
            ${articleCard(analyses.africa[0], 2, true)}
            ${articleCard(analyses.platforms[5], 3)}
            ${articleCard(analyses.business[1], 4)}
            ${articleCard(analyses.failure[1], 5)}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          ${sectionHead("02 / The method", "Nine layers. One system.", "We move from the deepest human belief to the strategic opportunity created when that belief stops holding.")}
          <div class="method-grid">
            <div class="method-intro">
              <span class="eyebrow">The Philosophy Stack framework</span>
              <p class="large-quote">A product is a belief made operational.</p>
              <p>Our method follows the chain from assumption to consequence. It separates declared philosophy from designed, operating, and emergent philosophy.</p>
            </div>
            <div class="method-list">
              ${framework.map((item, i) => methodRow(item, i)).join("")}
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          ${sectionHead("03 / Research desks", "Systems, across scale", "The same method can read a button, a billion-dollar company, a failed institution, an acquisition, or a national market.")}
          <div class="field-grid">
            ${fieldCard("P", "Platform stacks", "The behavioural and economic beliefs encoded in digital interfaces.", "/platform-stacks")}
            ${fieldCard("B", "Business stacks", "How companies turn theories of value into durable advantage.", "/business-stacks")}
            ${fieldCard("F", "Failure stacks", "Where old beliefs, new worlds, and internal incentives collide.", "/failure-stacks")}
            ${fieldCard("M", "Acquisition logic", "Why companies buy assumptions, market extensions, and defensive futures.", "/acquisition-logic")}
            ${fieldCard("I", "Innovation openings", "Opportunities created by philosophical deviation and unmet markets.", "/innovation-openings")}
            ${fieldCard("A", "African applications", "Original systems of trust, trade, power, and coordination.", "/african-applications")}
            ${fieldCard("E", "Essays", "Strategic reflections on belief, design, markets, and power.", "/essays")}
            ${fieldCard("D", "Analysis desk", "Run a complete twelve-layer reading of a major platform.", "/analysis-desk")}
            ${fieldCard("C", "Contact / Advisory", "Strategy sessions, institutional reviews, and product philosophy audits.", "/contact")}
          </div>
        </div>
      </section>
      <section class="section dark-section">
        <div class="container">
          ${sectionHead("04 / Comparative reading", "Two systems. Two theories of trust.", "Comparison reveals choices that disappear when a system is studied alone.")}
          <div class="comparison">
            <div class="comparison-side">
              <span class="kicker">Commercial banking</span>
              <h3>Trust becomes institutional history.</h3>
              <p>Identity is documented. Risk is scored. Credibility is stored centrally and extended through formal products.</p>
            </div>
            <div class="comparison-vs">versus</div>
            <div class="comparison-side">
              <span class="kicker">Rotating savings groups</span>
              <h3>Trust becomes social consequence.</h3>
              <p>Identity is embedded. Risk is interpreted relationally. Credibility is maintained by repeated obligation.</p>
            </div>
          </div>
        </div>
      </section>
      ${closingPanel("What does your system have to believe?", "Strategy begins before the strategy document. We help founders and institutions examine the assumptions already making their decisions.", "/contact", "Explore advisory")}
    </div>
  `;
}

function ticker() {
  const text = ["Human assumption", "Value", "Behaviour", "Trust", "Design", "Monetisation", "Expansion", "Power", "Innovation opening"];
  return `<div class="ticker"><div class="ticker-track">${[...text, ...text].map(item => `<span>${item}</span>`).join("")}</div></div>`;
}

function sectionHead(index, title, description) {
  return `<div class="section-head"><span class="section-index">${index}</span><h2>${title}</h2><p>${description}</p></div>`;
}

function articleCard(item, index, feature = false, path = "/essays") {
  return `
    <a href="${path}" data-link class="article-card ${feature ? "feature" : ""}">
      <div class="meta"><span>${item[2].split(" · ").slice(0, 2).join(" · ")}</span><span>${item[2].split(" · ").at(-1)}</span></div>
      <h3>${item[0]}: ${item[1]}</h3>
      <p>${feature ? "A Philosophy Stack analysis of the beliefs, behaviours, and strategic openings beneath the visible system." : "Reading the hidden philosophy through design, incentives, and the behaviours it makes normal."}</p>
      <span class="number">0${index}</span><span class="arrow-link">↗</span>
    </a>
  `;
}

function methodRow(item, i) {
  return `<div class="method-row"><span>0${i + 1}</span><strong>${item[0]}</strong><p>${item[1]}</p></div>`;
}

function fieldCard(symbol, title, text, path) {
  return `<a class="field-card" href="${path}" data-link><span class="symbol">${symbol}</span><h3>${title}</h3><p>${text}</p></a>`;
}

function closingPanel(title, text, path, button) {
  return `
    <section class="closing-panel">
      <div class="closing-copy"><span class="eyebrow">The strategic question</span><h2>${title}</h2></div>
      <div class="closing-action"><p>${text}</p><a class="button" href="${path}" data-link>${button}<span>→</span></a></div>
    </section>
  `;
}

function pageHero(title, headline, deck, number, note) {
  return `
    <section class="page-hero">
      <div class="page-hero-main">
        <span class="eyebrow">${title}</span>
        <h1>${headline}</h1>
        <div class="page-hero-deck">
          <p>${deck}</p>
          <span class="meta">The Philosophy Stack<br />Independent strategy & ideas desk</span>
        </div>
      </div>
      <aside class="page-hero-aside">
        <span class="kicker">Field note / ${number}</span>
        <span class="big-number">${number}</span>
        <p>${note}</p>
      </aside>
    </section>
  `;
}

function aboutPage() {
  return `
    <div class="page">
      ${pageHero("About the project", "The world is full of <em>unstated arguments.</em>", "The Philosophy Stack is a research and strategy platform for making those arguments visible.", "A", "To understand a system, begin with the assumptions its choices require.")}
      <section class="section">
        <div class="container body-grid">
          <aside class="body-aside">
            <p class="meta">Premise / 001</p>
            <p>Every system is an argument about people, value, trust, coordination, and power.</p>
            <a class="button" href="/methodology" data-link>Read the method <span>→</span></a>
          </aside>
          <article class="prose">
            <p class="lead">A marketplace is an argument about trust. A school is an argument about knowledge. A constitution is an argument about power. A social network is an argument about attention and identity.</p>
            <p>These arguments rarely arrive as manifestos. They appear through interfaces, incentives, policies, pricing models, organizational structures, and decisions about who receives value. The Philosophy Stack exists to read those choices as evidence.</p>
            <div class="thesis-block">Every durable product is the downstream expression of a hidden philosophy.</div>
            <h2>A founder's perspective</h2>
            <p>The project begins from the perspective of a strategic thinker studying the assumptions beneath systems: not only what works, but what must be believed for a particular way of working to appear inevitable.</p>
            <p>That perspective is deliberately interdisciplinary. It brings philosophy into conversation with product design, business strategy, political economy, law, technology, and African institutional life. The aim is neither detached criticism nor corporate prescription. It is sharper sight.</p>
            <h2>What the work is for</h2>
            <p>We want to give founders, investors, policymakers, designers, and citizens a deeper language for evaluating systems. The best analysis should explain what exists, reveal where it has become contradictory, and clarify what someone might build differently.</p>
          </article>
        </div>
      </section>
      <section class="section">
        <div class="container quote-grid">
          <div class="quote-card"><span class="kicker">Editorial principle</span><blockquote>Do not ask only whether a system works.</blockquote><cite>The visible question</cite></div>
          <div class="quote-card"><span class="kicker">Strategic principle</span><blockquote>Ask what kind of world its success creates.</blockquote><cite>The consequential question</cite></div>
        </div>
      </section>
      ${closingPanel("Read from belief to consequence.", "Start with the nine-layer method that structures every Philosophy Stack analysis.", "/methodology", "Explore the method")}
    </div>
  `;
}

function methodologyPage() {
  return `
    <div class="page">
      ${pageHero("Methodology", "From hidden belief to <em>visible consequence.</em>", "A disciplined method for understanding how assumptions become products, institutions, power, and opportunity.", "9", "Nine layers connect a system's deepest human belief to the innovation opening at its edge.")}
      <section class="section">
        <div class="container">
          ${sectionHead("The analytical framework", "Nine layers of the stack", "Each layer is studied through evidence, interpretation, contradiction, consequence, and alternative.")}
          <div class="framework-grid">
            ${framework.map((item, i) => `<div class="framework-card"><span class="num">0${i + 1}</span><h3>${item[0]}</h3><p>${item[1]}</p></div>`).join("")}
          </div>
        </div>
      </section>
      <section class="section dark-section">
        <div class="container">
          ${sectionHead("Four distinct stacks", "What is said is not always what is built.", "The most revealing analysis often lives in the distance between declared purpose and operating incentive.")}
          <div class="directory">
            ${[
              ["Declared philosophy", "What the organization says it believes and the purpose it publicly claims."],
              ["Designed philosophy", "What the product, policies, interfaces, and defaults assume about participants."],
              ["Operating philosophy", "What incentives, resource allocation, and repeated decisions reveal."],
              ["Emergent philosophy", "What the system becomes as markets, users, institutions, and power reshape it."],
            ].map((item, i) => directoryRow(item, i, true)).join("")}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container body-grid">
          <aside class="body-aside"><p class="meta">Analytical standard</p><p>Interpretation becomes useful when it remains answerable to observable evidence.</p></aside>
          <article class="prose">
            <p class="lead">A Philosophy Stack analysis is not a clever story placed on top of a company. It is a testable interpretation of the relationship between choices.</p>
            <h2>Evidence before elegance</h2>
            <p>We begin with observable features, policies, incentives, economics, and outcomes. We then identify the beliefs that appear to explain those observations, name contradictions between layers, and trace their consequences.</p>
            <h2>Alternatives as strategy</h2>
            <p>The final task is generative. What would a competing system believe differently? The answer converts diagnosis into an innovation thesis.</p>
          </article>
        </div>
      </section>
    </div>
  `;
}

function directoryPage(title, headline, deck, number, items) {
  return `
    <div class="page">
      ${pageHero(title, headline, deck, number, `${items.length} current and forthcoming analyses organized through the Philosophy Stack method.`)}
      <section class="section">
        <div class="container">
          <div class="directory">
            ${items.map((item, i) => directoryRow(item, i)).join("")}
          </div>
        </div>
      </section>
      ${closingPanel("A system becomes legible when its choices are read together.", "Our advisory work applies this analysis to live strategic decisions, products, and institutions.", "/contact", "Work with the desk")}
    </div>
  `;
}

function directoryRow(item, i, dark = false) {
  const title = item[0];
  const text = item[1];
  const meta = item[2] || "Philosophy · Systems · Forthcoming";
  return `
    <a class="directory-row" href="${title === "Every Product Is a Philosophy That Became Useful" ? "/essays/every-product-is-a-philosophy" : title === "The Downstream of Thought" ? "/essays/downstream-of-thought" : "/essays"}" data-link>
      <span class="num">${String(i + 1).padStart(2, "0")}</span>
      <h3>${title}</h3>
      <p>${text}<br /><span class="meta" style="color:${dark ? "var(--acid)" : "var(--oxide)"}; display:inline-block; margin-top:10px">${meta}</span></p>
      <span class="arrow">↗</span>
    </a>
  `;
}

function foundingManifestoPage() {
  const essay = parseFoundingEssay(foundingEssayText);
  return `
    <div class="page manifesto-page">
      <header class="manifesto-hero">
        <div class="manifesto-hero-copy">
          <span class="eyebrow">The founding manifesto / The Philosophy Stack</span>
          <h1>${essay.title}</h1>
          <p>${essay.subtitle}</p>
        </div>
        <div class="manifesto-byline">
          <div><span>Written by</span><strong>[Founder name]</strong></div>
          <div><span>Published</span><strong>[Date]</strong></div>
          <div><span>Reading time</span><strong>28 minutes</strong></div>
          <div><span>Essay</span><strong>No. 001</strong></div>
        </div>
      </header>
      <div class="manifesto-layout">
        <aside class="manifesto-rail">
          <span class="meta">In this essay</span>
          <nav>${essay.sections.map((section, i) => `<a href="#${section.id}"><span>${String(i).padStart(2, "0")}</span>${section.title}</a>`).join("")}</nav>
          <p>Every product is a philosophy that became useful.</p>
        </aside>
        <article class="manifesto-article">
          ${essay.sections.map((section, i) => renderManifestoSection(section, i)).join("")}
          <footer class="manifesto-coda">
            <span class="eyebrow">The founding thesis</span>
            <blockquote>To understand a product, study its assumptions.<br><em>To build beyond it, find the assumption it has forgotten.</em></blockquote>
          </footer>
        </article>
      </div>
      <section class="related-reading">
        <span class="eyebrow">Related articles</span>
        <h2>Continue reading beneath the visible system.</h2>
        <div class="related-grid">
          <a href="/essays/downstream-of-thought" data-link><span>Founding essay / 002</span><h3>The Downstream of Thought</h3><p>How philosophy descends into the world — and how the world climbs back into thought.</p><i>↗</i></a>
          <a href="/methodology" data-link><span>The framework</span><h3>The Twelve Layers</h3><p>A disciplined method for moving from hidden belief to strategic consequence.</p><i>↗</i></a>
          <a href="/analysis-desk" data-link><span>Analysis desk</span><h3>Read a Platform</h3><p>Apply The Philosophy Stack to Google, YouTube, Facebook, ChatGPT, Amazon, or another system.</p><i>↗</i></a>
        </div>
      </section>
    </div>
  `;
}

function parseFoundingEssay(source) {
  const clean = source
    .replaceAll("â€™", "’").replaceAll("â€œ", "“").replaceAll("â€", "”")
    .replaceAll("â€”", "—").replaceAll("â€“", "–").replaceAll("Â", "");
  const lines = clean.split(/\r?\n/);
  const title = lines.find(line => line.startsWith("# "))?.slice(2).trim() || "Every Product Is a Philosophy That Became Useful";
  const subtitleIndex = lines.findIndex(line => line.startsWith("## "));
  const subtitle = lines[subtitleIndex]?.slice(3).trim() || "The founding essay of The Philosophy Stack";
  const sections = [];
  let current = { title: "Introduction", id: "introduction", paragraphs: [] };
  let buffer = [];

  const flush = () => {
    if (buffer.length) {
      current.paragraphs.push(buffer.join(" ").trim());
      buffer = [];
    }
  };

  lines.slice(subtitleIndex + 1).forEach(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) {
      flush();
      sections.push(current);
      const heading = trimmed.slice(3).trim();
      current = { title: heading, id: slugify(heading), paragraphs: [] };
    } else if (!trimmed) {
      flush();
    } else {
      buffer.push(trimmed);
    }
  });
  flush();
  sections.push(current);
  return { title, subtitle, sections: sections.filter(section => section.paragraphs.length) };
}

function renderManifestoSection(section, index) {
  const pulls = new Set([
    "A product is born when philosophy becomes useful.",
    "Technology only gives the assumption a machine.",
    "The real product is organized trust.",
    "An acquisition is often a confession.",
    "The future often enters through the crack between a system’s promise and its present behaviour.",
    "They are the architecture beneath the architecture.",
    "Its purpose is to train perception.",
  ]);
  return `
    <section class="manifesto-section ${index === 0 ? "manifesto-introduction" : ""}" id="${section.id}">
      ${index === 0 ? "" : `<header><span>${String(index).padStart(2, "0")}</span><h2>${escapeHtml(section.title)}</h2></header>`}
      ${section.paragraphs.map(paragraph => {
        const safe = escapeHtml(paragraph);
        return `<p>${safe}</p>${pulls.has(paragraph) ? `<blockquote>${safe}</blockquote>` : ""}`;
      }).join("")}
    </section>
  `;
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const downstreamSections = [
  {
    id: "upstream-river",
    number: "I",
    title: "The Upstream River",
    paragraphs: [
      "Philosophy is the upstream of organized life.",
      "Before a society builds, it imagines. Before it legislates, it judges. Before it raises institutions, it decides — often without deliberating — what is sacred, what is shameful, what is profitable, what is normal, and what is forbidden.",
      "A nation may never quote Plato. A family may never read Aristotle. A party may never study Locke or Fanon or Achebe. Yet each of them lives by some philosophy. Some live by survival, some by conquest, some by inheritance, some by stewardship. The doctrine may be written or unwritten, chosen or inherited. But it is there.",
      "And where it is never examined, it does not vanish.",
      "It rules in silence.",
    ],
    pull: "Where philosophy is never examined, it does not vanish. It rules in silence.",
  },
  {
    id: "thought-language",
    number: "II",
    title: "Thought Becomes Language",
    paragraphs: [
      "The first descent of thought is into language.",
      "Before a thought can build anything, it must find words. This is why naming is power. To name a thing is to rescue it from vagueness. A private pain becomes a sentence. A social pattern becomes a category. A confusion becomes a concept that can be argued with.",
      "Say that some fathers compete with the dreams of their children.",
      "That sentence has not yet built a therapy, a policy, or a reform. But something has already happened. A wound that thousands carried wordlessly has entered language — and what enters language can be discussed, challenged, taught, and one day transformed.",
      "This is the first duty of the thinker: to give speech to what people have been suffering without it.",
    ],
  },
  {
    id: "language-diagnosis",
    number: "III",
    title: "Language Becomes Diagnosis",
    paragraphs: [
      "After language comes diagnosis.",
      "Once a thing is named, we can ask what it truly is. Is this merely family conflict, or dream-rivalry? Merely romantic disappointment, or love misread as cheapness? Merely politics, or the long quarrel between belonging by blood and belonging by contribution?",
      "Here philosophy stops being decorative and becomes diagnostic. It begins to interpret.",
      "A society without diagnosis treats symptoms as if they were the disease. It builds committees without understanding the wound and writes policy without naming the human problem beneath the statistics. Diagnosis asks the harder question: what idea is governing this behaviour?",
      "Because behind every repeated behaviour is a hidden doctrine. Behind corruption, a doctrine of entitlement. Behind misrule, a doctrine of office without stewardship. Behind educational failure, a doctrine of schooling without formation.",
      "This is the moment philosophy enters the world as intelligence.",
    ],
  },
  {
    id: "framework",
    number: "IV",
    title: "Diagnosis Becomes Framework",
    paragraphs: [
      "The next descent is into framework.",
      "A framework is a thought made reusable — no longer an insight for one moment, but a lens that travels across many.",
      "<em>Belonging as debt rather than bloodline</em> becomes a way to think about citizenship, indigeneity, and inclusion at once.",
      "<em>Love as judgment</em> becomes a way to understand why people sometimes despise the affection they did not have to earn.",
      "A framework is more than an essay and less than an institution. It is a portable structure of meaning. It can teach, organize, and reproduce itself in lectures, proposals, manifestos, and curricula. Here thought acquires engineering power.",
      "And here, too, the danger begins.",
      "For everything downstream of this point depends on a crossing that is never clean.",
    ],
  },
  {
    id: "crossing",
    number: "V",
    title: "The Crossing",
    paragraphs: [
      "This is the section the river metaphor tempts us to skip, and it is the most important one.",
      "We are inclined to believe that quality is conserved as thought descends — that a noble idea yields a noble institution, that a poisoned source yields a poisoned end, as if virtue passed downstream like water finding its level.",
      "It does not.",
      "The descent is lossy, and worse than lossy: it can invert the sign of what it carries.",
      "<em>Liberté</em> travelled downstream and, in one terrible passage, became entangled with the Terror. The dream of the classless society, translated through party machinery and coercive certainty, found one of its darkest embodiments in the camp. Nearly every tyranny has tried to baptize itself in some beautiful language about justice, order, equality, destiny, purity, security, or human flourishing. The corruption does not always begin in the upstream. Often, it happens in the crossing — in the move from idea to instrument, from conviction to machinery, from the thinker who meant it to the functionary who merely enforces it.",
      "So the source matters, but it does not decide the outcome.",
      "A shallow thought can still become a destructive institution; a humane thought can still be conscripted into cruelty. Between the idea and its embodiment stands a gap where meaning is gained and lost, where a doctrine is simplified into a slogan, a slogan into an order, an order into a habit no one remembers choosing.",
      "This is why the thinker must care not only about the purity of the spring, but about the integrity of the channel.",
      "It is not enough to think well. One must ask how the thought will behave once it is out of one’s hands — once it is held by people who did not pay the price of its formation, in conditions one did not design, under pressures one did not anticipate.",
      "Most of the real work, and nearly all of the real danger, lives here.",
    ],
    pull: "It is not enough to think well. One must ask how the thought will behave once it is out of one’s hands.",
  },
  {
    id: "application",
    number: "VI",
    title: "Framework Becomes Application — and the Thought That Refuses To",
    paragraphs: [
      "Philosophy can grow too pleased with itself. It can become a cathedral of sentences, admired and unused. So every framework must eventually face the question: what does this become?",
      "<span class=\"essay-litany\">An essay?<br>A doctrine?<br>A policy?<br>A curriculum?<br>A company?<br>A law?<br>A movement?<br>An institution?</span>",
      "This is the downstream test, and it is a true one.",
      "But it must be held with a second truth, or it curdles into something narrow.",
      "Not every thought owes the world a building.",
      "Some thought is contemplative and terminal — valuable precisely because it refuses to be useful. A people who measure every idea by what it can be made to produce have not escaped the shallow philosophy they meant to leave behind; they have only inverted it. The first vice loves the idea too much to use it. The second uses the idea too quickly to have understood it.",
      "And there is an order between the two questions that must never be reversed.",
      "<em>Is this true?</em> comes before <em>what is this trying to become?</em>",
      "A truth may be built upon; a useful falsehood builds only ruins with good foundations. Application is the reward of a thought that is first sound. It is not a substitute for soundness.",
    ],
    pull: "Not every thought owes the world a building.",
  },
  {
    id: "institution",
    number: "VII",
    title: "Application Becomes Institution",
    paragraphs: [
      "An institution is a thought organized well enough to outlive the thinker.",
      "This is the deepest descent.",
      "A school is a philosophy of formation made permanent. A court is a philosophy of justice given procedure. A university is a philosophy of knowledge given buildings, ranks, and ceremony. A party is a philosophy of power given membership and machinery. A media platform is a philosophy of public attention given rhythm and reach.",
      "Civilization itself is philosophy made durable — which is exactly why thought is never innocent.",
      "Ideas descend, take form, and harden into systems. A careless thought, given enough architecture and enough years, becomes a careless world.",
    ],
    pull: "An institution is a thought organized well enough to outlive the thinker.",
  },
  {
    id: "watershed",
    number: "VIII",
    title: "The Watershed, Not the River",
    paragraphs: [
      "Now return to the thought we were asked to hold.",
      "The descent — insight to language to diagnosis to framework to application to institution — is real, but it is only half the motion.",
      "A river runs one way.",
      "Thought does not.",
      "Institutions do not merely receive philosophy; they manufacture it. The university produced the idea of the university. The common law was practice long before it was doctrine — judges deciding particular quarrels, and only later the theorists arriving to explain what the judges had been doing all along. Markets ran for centuries before economics existed to describe them.",
      "Burke understood this better than the rationalists he is too easily filed beside: a great deal of a people’s wisdom is not designed upstream by any single mind, but carried tacitly in inherited institutions that no one author wrote.",
      "So the true shape is not a river but a watershed.",
      "Thought descends into the world as structure. Structure dries back into culture as assumption. And the next generation breathes that assumption as its own untaught “common sense” — its raw insight, the unexamined air from which its new thinking begins.",
      "What falls as institution rises again as the unquestioned starting point of the thinkers who come after.",
      "This is why the upstream is never wholly clean and never wholly ours. Every thinker drinks from water that yesterday’s institutions evaporated upward. To examine one’s own first principles is, in part, to identify which buildings one is unknowingly living inside.",
    ],
    pull: "A river runs one way. Thought does not.",
  },
  {
    id: "upstream-chamber",
    number: "IX",
    title: "The Upstream Chamber",
    paragraphs: [
      "Somewhere in this cycle there must be a room where the raw is refined deliberately rather than by accident — where observation is turned into language, language into doctrine, doctrine into framework, and framework into the seed of something that can be built.",
      "A platform of reflection can be such a room.",
      "Not a place for essays alone, but an upstream chamber: one reflection becoming a lecture, another a chapter, another a legal service, another a civic doctrine, another a movement still waiting for its hour.",
      "This is why the thinker should not despise his fragments.",
      "A fragment today may be a framework next year and an institution in ten. A sentence, properly understood, can be a civilization’s seed.",
      "But the chamber is also where the discipline of the crossing must be practised — where one asks, before sending a thought downstream, not only whether it is beautiful and true, but how it will behave when it is no longer in one’s hands.",
    ],
  },
  {
    id: "final-question",
    number: "X",
    title: "The Final Question",
    paragraphs: [
      "The mature thinker holds two questions at once, in their right order.",
      "First: <em>Is this true?</em>",
      "Then: <em>What does this truth want to become — and what might it become against my intention, once it is out of my keeping?</em>",
      "Because thought has a downstream, and the downstream eventually reveals the quality of its source — but not faithfully, not automatically, and never alone. Between the spring and the city lies the channel, where meaning is kept or lost. And above the spring lies the rain, which fell from cities built by the dead.",
      "Philosophy is not the opposite of application.",
      "It is the hidden beginning of application — and, just as often, its forgotten inheritance.",
      "The task, then, is not only to think beautifully.",
      "It is to think in such a way that beauty can descend without being deformed on the way down — and to remember that the water one is drinking has already been somewhere.",
    ],
  },
];

function downstreamEssayPage() {
  return `
    <div class="page journal-page">
      <header class="journal-hero">
        <div class="journal-hero-main">
          <span class="eyebrow">Founding essay / Philosophy & institutions</span>
          <h1>The Downstream<br>of Thought</h1>
          <p class="journal-subtitle">How philosophy descends into the world — and how the world climbs back into thought</p>
        </div>
        <div class="journal-meta">
          <div><span>Author</span><strong>[Author name]</strong></div>
          <div><span>Published</span><strong>[Date]</strong></div>
          <div><span>Reading time</span><strong>18 minutes</strong></div>
          <div><span>Filed under</span><strong>Thought · Institution · Application</strong></div>
        </div>
      </header>
      <div class="journal-layout">
        <aside class="journal-toc">
          <span class="meta">Contents</span>
          <nav>
            <a href="#opening">Opening</a>
            ${downstreamSections.map(section => `<a href="#${section.id}"><span>${section.number}</span>${section.title}</a>`).join("")}
          </nav>
        </aside>
        <article class="journal-article">
          <section class="journal-opening" id="opening">
            <p>There is a mistake we make with thinking.</p>
            <p>We treat it as though it ends in thinking.</p>
            <p>We picture philosophy in an upper room of the mind — abstract, perhaps noble, but far from the dust of roads and courts and markets and elections and families.</p>
            <p>This is not true.</p>
            <p>Every institution is a philosophy that has found architecture — whether a mind designed it or a people grew it without ever naming it. Every law is a thought armed with authority. Every curriculum is a philosophy of what a human being should know. Every business is a philosophy of value made operational. Every family is a philosophy of love, duty, and inheritance, whether anyone wrote it down or not.</p>
            <p>So the question was never whether thought has a downstream.</p>
            <p>The question is whether that downstream is deliberate or accidental — and whether the river runs only one way.</p>
            <p>It does not.</p>
            <p>That is the whole matter.</p>
            <p>Hold the thought; we will return to it.</p>
          </section>
          ${downstreamSections.map(section => `
            <div class="section-glyph" aria-hidden="true">§</div>
            <section class="journal-section" id="${section.id}">
              <header><span>${section.number}</span><h2>${section.title}</h2></header>
              ${section.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join("")}
              ${section.pull ? `<blockquote>${section.pull}</blockquote>` : ""}
            </section>
          `).join("")}
        </article>
      </div>
      <section class="continue-inquiry">
        <span class="eyebrow">Continue the inquiry</span>
        <h2>Follow the thought through its transformations.</h2>
        <div class="inquiry-links">
          <a href="#framework"><span>01 / The Model</span><strong>When diagnosis becomes a portable structure of meaning.</strong><i>↑</i></a>
          <a href="#crossing"><span>02 / The Crossing</span><strong>Where ideas are preserved, diminished, or inverted.</strong><i>↑</i></a>
          <a href="#watershed"><span>03 / The Watershed</span><strong>How institutions climb back into thought.</strong><i>↑</i></a>
        </div>
      </section>
    </div>
  `;
}

function analysisDeskPage() {
  return `
    <div class="page">
      ${pageHero("Analysis Desk", "Read the platform beneath the <em>product.</em>", "Choose a major platform or name another system. The desk will map its hidden philosophy across twelve strategic layers.", "12", "A structured analytical instrument for moving from foundational belief to design, business model, deviation, and opportunity.")}
      <section class="analysis-workspace">
        <aside class="analysis-controls">
          <span class="eyebrow">Run an analysis</span>
          <h2>What system should we read?</h2>
          <form id="analysis-form">
            <div class="form-field desk-field">
              <label for="platform-name">Platform or system</label>
              <input id="platform-name" name="platform" value="Google" autocomplete="off" />
            </div>
            <div class="platform-chips">
              ${Object.keys(deskProfiles).map(name => `<button type="button" data-platform="${name}" class="${name === "Google" ? "selected" : ""}">${name}</button>`).join("")}
            </div>
            <button class="button desk-button" type="submit">Analyse system <span>→</span></button>
          </form>
          <div class="desk-prompt">
            <span class="meta">Research prompt</span>
            <p>Identify the hidden assumptions, then explain how they produced product design, market behaviour, business model, acquisitions, weaknesses, future threats, and lessons for African builders.</p>
          </div>
        </aside>
        <div class="analysis-output">
          <section class="prompt-instrument">
            <div class="prompt-instrument-head">
              <div>
                <span class="eyebrow">Individual website analysis prompt</span>
                <h2>A repeatable brief for reading any platform.</h2>
              </div>
              <button type="button" class="button prompt-copy" id="copy-analysis-prompt">Copy prompt <span>↗</span></button>
            </div>
            <pre id="analysis-prompt">${escapeHtml(individualAnalysisPrompt("Google"))}</pre>
            <p class="copy-status" id="copy-status" aria-live="polite"></p>
          </section>
          <div id="analysis-output">${renderDeskAnalysis("Google")}</div>
        </div>
      </section>
    </div>
  `;
}

function individualAnalysisPrompt(name) {
  return `Analyse ${name} using The Philosophy Stack method.

Identify its:

Human Assumption
Problem Assumption
Behaviour Assumption
Value Assumption
Trust Assumption
Design Assumption
Market Assumption
Monetisation Assumption
Expansion Assumption
Control Assumption
Deviation Risk
Innovation Opening

Then explain how the hidden philosophy of ${name} produced its product design, market behaviour, business model, acquisitions, weaknesses, and future threats.

End with lessons for African founders, Nigerian businesses, legal innovators, media builders, and institutional designers.`;
}

function renderDeskAnalysis(name) {
  const profile = deskProfiles[name] || customDeskProfile(name);
  return `
    <article class="desk-report">
      <header class="desk-report-head">
        <span class="meta">Philosophy Stack analysis / ${escapeHtml(name)}</span>
        <h2>${escapeHtml(profile.thesis)}</h2>
        <div class="report-facts"><span>12 layers</span><span>Strategic synthesis</span><span>African applications</span></div>
      </header>
      <div class="desk-layers">
        ${profile.layers.map((layer, i) => `
          <section class="desk-layer">
            <span class="desk-layer-num">${String(i + 1).padStart(2, "0")}</span>
            <h3>${layer[0]}</h3>
            <p>${layer[1]}</p>
          </section>
        `).join("")}
      </div>
      <section class="desk-synthesis">
        <span class="eyebrow">From philosophy to consequence</span>
        <h3>How the hidden philosophy shaped the visible system</h3>
        <p>${profile.consequence}</p>
        <div class="threat-line"><strong>Future threats</strong><span>${profile.threats}</span></div>
      </section>
      ${builderLessons(name, profile)}
    </article>
  `;
}

function customDeskProfile(name) {
  const safeName = name || "This system";
  return {
    thesis: `A research canvas for discovering the hidden philosophy beneath ${safeName}.`,
    layers: ["Human Assumption", "Problem Assumption", "Behaviour Assumption", "Value Assumption", "Trust Assumption", "Design Assumption", "Market Assumption"].map(label => [label, `What observable choices reveal ${safeName}'s ${label.toLowerCase()}? Gather evidence from its interface, policies, incentives, economics, and repeated decisions.`]).concat([
      ["Monetisation Assumption", `Who pays ${safeName}, what becomes monetisable, and how does revenue reshape the system's priorities?`],
      ["Expansion Assumption", `Which adjacent market, behaviour, or infrastructure does ${safeName}'s existing advantage make natural to enter next?`],
      ["Control Assumption", `Which relationship, standard, data layer, or distribution channel must ${safeName} control to preserve strategic power?`],
      ["Deviation Risk", `Where do ${safeName}'s current incentives contradict the philosophy that originally made it useful or legitimate?`],
      ["Innovation Opening", `What could a competing system build by beginning from a more accurate, aligned, or locally useful belief?`],
    ]),
    consequence: `This custom canvas is the beginning of the analysis rather than its conclusion. Test each inferred belief against concrete evidence: defaults, design hierarchy, pricing, acquisitions, complaints, expansion decisions, and the behaviours the system repeatedly rewards.`,
    threats: "A changed human assumption, a better trust model, a new distribution layer, regulatory intervention, or a competitor whose economics remain aligned with participant value.",
  };
}

function builderLessons(name, profile) {
  const opening = profile.layers[11][1];
  return `
    <section class="builder-lessons">
      <span class="eyebrow">Lessons from ${escapeHtml(name)}</span>
      <h3>Implications for builders and institutional designers</h3>
      <div class="lesson-grid">
        ${[
          ["African founders", `Do not import ${escapeHtml(name)}'s assumptions as universal. Begin with local infrastructure, trust, language, and behaviour. ${opening}`],
          ["Nigerian businesses", "Treat fragmented systems as a design condition and strategic advantage: reliability, coordination, and credible recovery often matter more than feature abundance."],
          ["Legal innovators", "Translate institutional complexity into usable interfaces without concealing rights, provenance, accountability, or the limits of automated judgment."],
          ["Media builders", "Own a direct relationship with the audience. Build for trust and durable participation before optimising reach, frequency, or algorithmic visibility."],
          ["Institutional designers", "Examine what the institution repeatedly rewards. Redesign incentives and access pathways, not merely its public language or digital front door."],
        ].map((lesson, i) => `<div class="lesson-card"><span>0${i + 1}</span><h4>${lesson[0]}</h4><p>${lesson[1]}</p></div>`).join("")}
      </div>
    </section>
  `;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function contactPage() {
  return `
    <div class="page">
      ${pageHero("Contact / Advisory", "Examine the beliefs already making your <em>decisions.</em>", "Strategic sessions, founder analysis, institutional review, and product philosophy audits.", "C", "For leaders building systems that need to remain coherent as they grow.")}
      <section class="section">
        <div class="container contact-grid">
          <div>
            <span class="eyebrow">Advisory formats</span>
            <h2 style="font: 400 clamp(42px,5vw,74px)/1 var(--serif); letter-spacing:-.05em; margin:24px 0 54px">Make the hidden logic discussable.</h2>
            <div class="services">
              ${[
                ["Strategy session", "A focused working conversation on the assumptions shaping a live decision."],
                ["Founder analysis", "A structured articulation of the founder's worldview and its product implications."],
                ["Product philosophy audit", "A layer-by-layer examination of belief, design, monetisation, and deviation risk."],
                ["Institutional review", "Analysis of the gap between declared purpose, operating incentive, and emergent behaviour."],
              ].map((item, i) => `<div class="service-row"><span>0${i + 1}</span><div><h3>${item[0]}</h3><p>${item[1]}</p></div></div>`).join("")}
            </div>
          </div>
          <form class="contact-form" id="contact-form">
            <h2>Begin an enquiry.</h2>
            <div class="form-field"><label for="name">Name</label><input id="name" name="name" required /></div>
            <div class="form-field"><label for="email">Email</label><input id="email" name="email" type="email" required /></div>
            <div class="form-field"><label for="type">Area of interest</label><select id="type" name="type"><option>Product philosophy audit</option><option>Founder analysis</option><option>Institutional review</option><option>Strategy session</option></select></div>
            <div class="form-field"><label for="message">What system are you trying to understand?</label><textarea id="message" name="message" required></textarea></div>
            <button class="button" type="submit">Send enquiry <span>→</span></button>
            <div class="form-status" id="form-status"></div>
          </form>
        </div>
      </section>
    </div>
  `;
}

function render() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const page = routes[path] || routes["/"];
  document.querySelector("#app").innerHTML = layout(page(), path);
  document.title = path === "/" ? "The Philosophy Stack" : `${titleFromPath(path)} — The Philosophy Stack`;
  bindInteractions();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function titleFromPath(path) {
  return path.slice(1).split("-").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
}

function bindInteractions() {
  document.querySelectorAll("[data-link]").forEach(link => {
    link.addEventListener("click", event => {
      const url = new URL(link.href);
      if (url.origin === window.location.origin) {
        event.preventDefault();
        history.pushState({}, "", url.pathname);
        render();
      }
    });
  });

  const menu = document.querySelector("#menu-button");
  menu?.addEventListener("click", () => document.querySelector("#primary-nav")?.classList.toggle("open"));

  document.querySelectorAll("[data-newsletter]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const input = form.querySelector("input");
      input.value = "";
      input.placeholder = "You are on the reading list.";
    });
  });

  document.querySelector("#contact-form")?.addEventListener("submit", event => {
    event.preventDefault();
    document.querySelector("#form-status").textContent = "Thank you. Your enquiry has been prepared for the strategy desk.";
    event.target.reset();
  });

  document.querySelectorAll("[data-platform]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-platform]").forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
      document.querySelector("#platform-name").value = button.dataset.platform;
      document.querySelector("#analysis-prompt").textContent = individualAnalysisPrompt(button.dataset.platform);
      document.querySelector("#analysis-output").innerHTML = renderDeskAnalysis(button.dataset.platform);
    });
  });

  document.querySelector("#analysis-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.querySelector("#platform-name").value.trim() || "Unnamed system";
    document.querySelectorAll("[data-platform]").forEach(item => item.classList.toggle("selected", item.dataset.platform.toLowerCase() === name.toLowerCase()));
    const exactName = Object.keys(deskProfiles).find(item => item.toLowerCase() === name.toLowerCase()) || name;
    document.querySelector("#analysis-prompt").textContent = individualAnalysisPrompt(exactName);
    document.querySelector("#analysis-output").innerHTML = renderDeskAnalysis(exactName);
    document.querySelector("#analysis-output").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.querySelector("#copy-analysis-prompt")?.addEventListener("click", async () => {
    const prompt = document.querySelector("#analysis-prompt").textContent;
    const status = document.querySelector("#copy-status");
    try {
      await navigator.clipboard.writeText(prompt);
      status.textContent = "Prompt copied to clipboard.";
    } catch {
      status.textContent = "Select the prompt text to copy it.";
    }
  });
}

window.addEventListener("popstate", render);
render();
