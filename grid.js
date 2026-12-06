// Native, the letterhead: the whole site in one cloth colour, laid out on a
// letterhead's columns. Every tone comes from that one colour; the words are
// a lighter tone of it (darker on the pale cloths).
(() => {
  // The address's ?query as the page opened: the clean addresses rewrite the
  // address bar without it, so the preview settings (?promo, ?place, ...) are read from here.
  const SEARCH = location.search;
  // The visitor's place by name when it's more specific than its region's (see PART_NAMES).
  let placeName = '';
  // A case marked hidden is kept in the list but left off the site for now.
  const WORK = JSON.parse(document.getElementById('work').textContent).filter((p) => !p.hidden);
  const WRITING = JSON.parse(document.getElementById('writing').textContent);
  // The sentences written into the stage, one at a time, as the page scrolls.
  // (A word between asterisks is set in italics.)
  const LINES = [
    // The first, held at the top again as the case studies come up.
    'Native is a writing & design studio that helps technology companies articulate what they believe and find their believers.',
    'A founder’s job is to clearly articulate what the world should look like and bring it to life through every medium necessary.',
    'Our work takes two forms.',
    'We write with teams, helping them communicate what they believe and why it matters. This means cultivating great ideas, sharpening positioning and copy, and creating beautiful and effective published work.',
    // The design form says what design can mean in the same breath.
    'We also help teams bring those beliefs to life through design. That can mean a new brand identity, websites and microsites, making a magazine, ongoing brand marketing, or developing a new creative campaign.',
    'We only work with companies with strong convictions on what the future *should* become.',
    'Philosophy is the final moat. We help you bring that philosophy to life.',
  ];
  const plain = (t) => t.replace(/\*/g, '');
  const emph = (html) => html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // The two forms the work takes: under "Our work takes two forms." (which
  // stays, with its shape), writing comes in below on the left and then
  // design on the right, each a shape with its sentence, so the two sit side
  // by side; with the next sentence they go and it's one shape again.
  const FORMS = [3, 4], FORMS_AT = FORMS[0] - 1;
  // flow=para (or para-tree): the sentences as one paragraph instead.
  const paraFlow = () => state.flow === 'para' || state.flow === 'para-tree';
  const formsIn = (key) => (!paraFlow() && key.startsWith('line:') ? FORMS.filter((f) => +key.slice(5) >= f && +key.slice(5) <= FORMS.at(-1)) : []);

  // The cloth palette, as supplied, read off the swatches.
  const PALETTE = [
    ['Mustard', '#c99f1d'], ['Navy', '#0f2d4c'], ['Sea green', '#4f8c7b'], ['Aubergine', '#2c0a21'],
    ['Black brown', '#1f0c0d'], ['Blue grey', '#7b8b97'], ['Cream', '#f3e9cc'], ['Mauve', '#8c6584'],
    ['Crimson', '#8c1c26'], ['Terracotta', '#c96a50'], ['Cerulean', '#1f8ab4'], ['Brick', '#984733'],
    // More, after indigo-dyed and other plant-dyed cloths.
    ['Indigo', '#1e2347'], ['Persimmon', '#8a5a3b'], ['Matcha', '#6d7346'], ['Sumi', '#2a2a2c'],
    ['Hanada blue', '#3b6c8c'], ['Plum', '#6b2d43'], ['Forest', '#24382c'], ['Sand', '#c9b48e'],
    // Darks: the palette's own hues taken down to the depth of black brown.
    ['Dark navy', '#0c1e31'], ['Dark cerulean', '#0c2731'], ['Dark hanada', '#12212b'], ['Dark blue grey', '#1b1f22'],
    ['Dark sea green', '#162722'], ['Dark matcha', '#242617'], ['Dark mustard', '#31280c'], ['Dark terracotta', '#2f150e'],
    ['Oxblood', '#310c10'], ['Dark plum', '#2b121b'], ['Dark mauve', '#241a22'],
    ['Olive', '#424021'],
    // A third value gives the words their own hue: light, and greener than
    // the cloth.
    ['Dark olive', '#2c2b16', 88],
  ];
  // Work that is an essay rather than pictures: a title and its text, shown
  // in the work cell like a piece of writing. Placeholder text until it's written.
  const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';
  const ESSAYS = { basis: {"title": "A coding agent isn’t enough – you need dedicated AI teammates", "url": "https://www.getbasis.ai/blogs/a-coding-agent-isnt-enough-you-need-dedicated-ai-teammates", "body": ["Basis’s Atlas team formed last year with <a href=\"https://www.getbasis.ai/blogs/building-a-company-for-the-agi-era\" target=\"_blank\" rel=\"noopener\">the sole mandate</a> of making everyone at Basis 100x more productive.", "Our first mission was to build a core internal AI platform all our agents could use. This includes a <a href=\"https://www.getbasis.ai/blogs/your-team-needs-a-unified-mcp-heres-a-recipe\" target=\"_blank\" rel=\"noopener\">unified MCP layer</a>, shared skill library, self-healing trace analysis, and a memory system. It has been instrumental in enabling Basis to operate as an AI-native company.", "While this platform enables agents to automate more work, for the first half of 2026, most tasks were still initiated by humans. But with the release of GPT 5.6 in July, AI suddenly became smart enough to manage itself. The idea of a true “AI teammate” became possible.", "Over the last quarter, we’ve come to believe that AI teammates are the highest leverage step toward building an AI-native organization. Making individual tasks more efficient does not, by itself, free up attention. That shift only happens when a team can entrust an ongoing responsibility to AI and then turn that reclaimed human attention toward newwork.", "We’ve since built AI teammates for engineering, sales, marketing, deployed intelligence, and onboarding. We wanted to outline a few learnings that led to our conclusion that dedicated AI teammates are the only way to fundamentally transform your team’s productivity.", {"h": "Agents vs. teammates"}, "Before diving into what we learned, let’s first define the difference between an AI agent and an AI teammate.", "AI agents, like Claude Code or Codex, do work for humans on-demand. For example, you might ask it to build a feature and it’ll go off and build that feature. Or you could ask it to create a slide deck and it’ll create a slide deck with whatever relevant context it can gather based on your prompt.", "AI teammates, on the other hand, own responsibilities. In our case, that might mean maintaining and upgrading our internal tools or keeping our CRM up to date. To fulfill their responsibility, a teammate will do a series of tasks, but they’ve moved up a layer of abstraction.", "While the term “AI teammate” has been around for a while, we are in the very early innings of seeing them actually work within organizations.", {"h": "Electra, our first AI teammate"}, "Once it became clear AI teammates were possible, we decided the best place to start was to build an AI teammate for ourselves.", "Atlas is a team of 5 people supporting a company of roughly 180. While we spend most of our time developing new products, one of our responsibilities is to maintain the tools and agents we’ve already built. This internal maintenance seemed like the perfect place for us to experiment with an AI teammate. If we could truly offload this responsibility to AI we’d easily free up 20% of our time for future-facing bets, allowing us to continue pushing the frontier of what it means to be an AI-native organization.", "So we built Electra, our first AI teammate.", {"img": [{"src": "assets/work/basis-slack.webp", "w": 1421, "h": 568}], "cap": "Electra lives in Slack so she can communicate with her human teammates"}, "Electra’s mandate is to maintain and improve the tools and agents owned by Atlas. She monitors our products, determines what to work on, writes up requirements docs, and manages her own ticket board in Notion. Once a ticket is written, she kicks off a Devin session, spins up a preview environment, and tests the code. When it’s ready to go live, she ships it to production and alerts relevant teammates in Slack.", {"img": [{"src": "assets/work/basis-board.webp", "w": 2000, "h": 979}], "cap": "Electra’s ticket board which she manages herself like a human software engineer"}, "The amazing thing about Electra is that, like a human teammate, she will unblock herself when she gets stuck. For example, she was working on a Salesforce integration when she realized she couldn’t continue without a Salesforce API key. Instead of stopping like a coding agent would, she searched our company directory, found our Salesforce admin, and messaged them on Slack to securely request the key. Once she obtained it, she continued with her work.", "Electra even reviews traces of other internal agents, fixing tool call failures and system prompt discrepancies.", "In other words, Electra does the full end-to-end job of a software engineer responsible for maintaining internal products. As long as Electra is working on an internal product, and not something that impacts external customers, she can deploy completely independently.", "Today, that includes maintaining our:", "company wiki<br>internal directory<br><a href=\"https://www.getbasis.ai/blogs/clueso-how-we-built-an-agent-that-autonomously-resolves-78-of-bugs\" target=\"_blank\" rel=\"noopener\">bug investigation agent</a><br>AI teammate platform (a bit meta)", "She also develops features for <a href=\"https://www.getbasis.ai/blogs/your-team-needs-a-unified-mcp-heres-a-recipe\" target=\"_blank\" rel=\"noopener\">Satellite, our platform for shared MCPs and skills</a>, and handles our internal support queue. Electra is able to do all of this on her own.", {"h": "Teammates use agents, too"}, "So how is this different from coding agents like Devin, which we also use at Basis?", "Electra isn’t a competitor to Devin, she is a user of it. Just like a human engineer, Electra spins up a coding agent to write code and focuses her time on everything else. We don’t see any value in rebuilding the efforts of multi-billion dollar companies like Devin and Anthropic. Instead, our effort goes toward enabling Electra to take on responsibility for the work around coding that turns a request into a maintained product.", "Without Electra, a human normally has to prompt a coding agent, wait for a PR, test the changes, coordinate deployment, and tell the team when it’s live. Those handoffs require human attention.", "Electra owns the ongoing responsibility of maintaining products end to end. We judge her success by whether we can trust her with that responsibility and spend our limited time on other problems.", {"h": "Learning to trust an AI teammate"}, "One of the surprises of turning maintenance responsibility over to Electra was that internal support requests actually went up. At first we didn’t know if employees would stop asking for help knowing that AI was going to answer them in Slack. Instead, once our team saw their requests being handled faster by Electra they started requesting more. Many of those “nice to have” type features that typically never make it into internal tools exist for us because our non-engineers are fully empowered to direct Electra.", "Of course, all of the freedom Electra has was not given on day one. Like a new hire, you don’t simply hand them a laptop and walk away.", "In the early days, we reviewed every one of Electra’s traces. We used what we found to iterate on her harness. Once we were broadly happy with her decisions and output, we tracked the share of bugs and feature requests she handled end-to-end without human intervention, changes in the health scores of the products she maintained, and how often we had to undo a change she made to an agent.", "As she proved reliable on those measures, we began managing her more like an engineering teammate. Of course, we’ll still monitor the numbers and read her traces each week, but the larger questions are whether she is owning her responsibilities well and whether she is ready to take on more.", {"h": "The reward for good work is more work"}, "For Atlas, the recovered capacity has enabled us to spend time building new teammates and deploying AI into more parts of the org like recruiting and sales. We’ve begun asking ourselves, what else can we trust Electra and other AI teammates to take over? What new work does this newfound attention unlock?", "It is not enough to use AI, no matter how many tokens you’re burning. Becoming an AI-native company requires building an organization that can entrust coherent responsibilities to AI teammates and reliably turn the attention they return toward new work. That gives us more room to tackle problems that need human ownership, judgment, and exploration.", "Alongside Electra, we have:", "Jah for Deployed Intelligence,<br>Topi for Sales,<br>Elara for new employee onboarding, and<br>Nike for Marketing", "With more AI teammates to come for our other teams like Finance and Recruiting. Across Basis, we estimate we’ve delegated 40–60% of all work to agents. We’ll share more on these efforts soon."]}, aivc: {"title": "What should The Company become?", "url": "https://aivc.com/perspectives/what-should-the-company-become", "body": [{"h": "The Company Is the Atomic Unit of Capitalism, and It Was Not Designed for Compute"}, "The company is where intelligence meets reality. It is the structure through which ideas become products and where the economy generates most of its value. Whatever you believe about the trajectory of AI, the company, as opposed to the research lab or the government, is the place where that future will either be built or squandered.", "Adam Smith's most famous insight was the power of division of labor. Fragment work into narrow, repeatable tasks, he said, and you’ll multiply output. For two and a half centuries, every major organizational structure has followed from that premise, and underneath it sits a single assumption: that human capacity is the binding constraint on what an organization can do.", "These structures made sense when coordination was expensive and cognition was scarce. AI collapsed both conditions at once.", "Right now, most organizations punish that collapse. If you double your output and the company responds by cutting your team in half, you will never touch AI again. As such, enterprise AI spending produces failure rates that would be treated as scandalous in any other category of investment. For example, a RAND study noted that 80% of enterprise AI initiatives fail against their stated goals, twice the rate of ordinary IT projects. Likewise, Gallup's February 2026 survey of 23,717 U.S. employees found that 65% of workers in AI-adopting organizations say AI has improved their productivity, but only about 10% strongly agree that AI has changed how work gets done across the organization.", "The gains are real at the level of the task and absent at the level of the organization. Some workers have found leverage. The company has not yet redesigned itself around that leverage, because the organization was never designed for compute.", {"h": "Compression Is a Means, Not the Goal"}, "Compression is the reduction of time and effort that routine work demands, achieved through AI augmentation. Automation implies replacement. Compression implies concentration. When you compress a file, the information does not disappear; it occupies less space. When you compress human work, the routine recedes and what remains is the judgment, the relationships, and the creative decisions that the routine was consuming time and attention away from.", "Compression is where our work begins. Left alone, it produces a smaller version of the same job, which is why so many AI deployments stall after the first efficiency gain. But the point of compression is to clear room for everything that has to happen next. What workflows will get redesigned? What operating models must change? The person doing the work is now freed up to do more human work, the work that matters more. Compression that opens into redesign is how an organization reinvents itself.", "Someone who figures out how to do their work in half the time should be handed harder problems, not a layoff notice.", "Consider a recruiter who can now manage 600 hires instead of 300. The structure that fragmented her work gets rebuilt around evaluating candidates and building relationships with hiring managers. AI handles the screening, the scheduling, and the data entry, and she keeps the parts of the job that require her to be a person. Her output doubles, and the work itself gets more interesting.", "Or consider a nurse freed from end-of-shift charting who spends those hours at the bedside instead of in front of a screen. Or a building superintendent whose tacit knowledge of a property gets captured in a system can finally take a week off without the building falling apart, because the institution no longer depends on what lives only in his head. Each person becomes more valuable the moment AI removes the low-value work that was crowding out their judgment and care.", "Of course, maybe this work that we’re compressing wasn’t perceived as “low value” to begin with. Rapid advancements in LLMs over the last few years have forced us to reconsider what work humans should do in an age of abundant, raw intelligence.", "Alex Imas, Director of AGI Economics at Google DeepMind, has argued that as AI compresses routine production, spending migrates toward goods and services where human involvement is itself part of the value. Drawing on a 2021 Econometrica paper by Comin, Lashkari, and Mestieri, Imas notes that income effects, not price effects, account for more than 75% of historical patterns of sectoral reallocation. This means that when people get richer, they do not simply buy more of the same things at lower prices. A larger share of their spending moves toward goods where the identity of the producer matters: education, healthcare, hospitality, craftsmanship, anything where you are buying the story and the humanity behind the product and not only its function.", "AI pushes the economy toward a post-commodity shape. A growing share of expenditure flows to goods and services whose value is inseparable from the human who provided them.", {"h": "The Silicon Valley Story Is the Wrong Story"}, "This is why the “one-person billion-dollar company” that Silicon Valley has fascinated itself with is the wrong ambition. A single person has a hard ceiling on judgment and context, and a truly AI-native organization would need more humans in order to grow and succeed.", "What happens when every person in an organization operates at a hundred times their current output? The organization becomes more powerful with each person you add. Each marginal member of the team brings judgment and relationships that AI cannot replicate, and compression makes all of it more valuable.", "Another dominant account of AI and work runs in a straight line: AI produces productivity, productivity produces layoffs, and the leverage concentrates in the hands of a small elite who command the machines, forming a “permanent underclass.” Some actors have promised abundance so large that the transition costs stop mattering. Others warn of mass displacement to be managed through taxation and redistribution. In both of these stories, AI happens to people. The economy is a system to be steered from the outside, in a very Seeing Like a State-esque fashion.", "AIVC tells a different story. AI compresses the routine, the routine compression opens into organizational redesign, the redesign produces expansion, and the expansion creates new work, new companies, and new opportunity. The first story ends with fewer people doing the same work for less. Our belief is that the story continues with more people doing better work than they could before. This is only possible if someone redesigns the organization so that the people inside it receive the upside of the compression.", "Our core belief is that the view from inside the company is the most important.", "The AI industry recognized this gap and decided to enter as a vendor. So far, the assumption has held that building the model was the hard part and everything downstream is distribution. Of course, the labs then ran into a deployment bottleneck, so in May 2026, the leading labs launched deployment companies and structured around forward-deployed engineers who embed inside portfolio companies.", "The incentives of this approach are all wrong. These ventures are built so that the real revenue engine is the explosion of API calls and inference that follows each deployment. The consulting is the customer acquisition cost and the tokens are the margin.", "Nobody in that chain is asking the question that matters: what should this organization become, and what do the people inside it need to align around compression?", {"h": "Compression Is Already Working"}, "Compression-driven flourishing sounds great in theory, but is it actually happening in the real world?", "Healthcare seems to be the best example so far. A JAMA study of ambient AI scribes across five academic medical centers found that they cut documentation time by 16 minutes per clinician per day and were associated with 0.49 more visits per week. Mass General Brigham saw burnout prevalence fall by 21.2 percent after 84 days. Obviously, efficiency is the headline here. But the deeper story is that clinical attention moves back toward the patient and the practice can spend recovered capacity on follow-up and services it previously could not justify staffing. The human becomes more available for real care.", "The same is true beyond medicine. In a field experiment across 5,172 support agents, Erik Brynjolfsson, Danielle Li, and Lindsey Raymond found that a generative AI assistant raised issues resolved per hour by about 15%. The best customer service is the right routing of human attention, and compression lets the function stop spending people on repeated friction and reserve them for the moments where a customer needs a person.", "These examples are early, and they do not prove that AI automatically produces better companies. The good outcome appears only where the routine layer is compressed and the organization knows what to do with the capacity that comes back. AI can make human work more valuable, but only if the company is redesigned so the human gets the upside of the compression.", {"h": "The Knowledge Inside Companies Cannot Be Accessed From Outside"}, "We believe that we should be seeing many more examples like the above, though. The technology has not unlocked the abundance we were promised. This is because companies contain decades of accumulated context: tacit knowledge embedded in workflows and relationships and workarounds and institutional memory that is poorly documented.", "The CFO's spreadsheet contradicts the ERP and everyone knows which one to trust. The scheduling coordinator memorizes every clinician's preference because the system never captured them. Three downstream reports depend on a field corrupted in a 2019 data migration, and one person knows why. The senior account manager has a relationship with the client's procurement lead that has saved three contracts over a decade.", "No API call retrieves any of this. No model trained on public data contains it. The people who carry this knowledge are the documentation, and they will not hand it to a vendor whose incentive is to automate them out of a job.", "Timothy Williamson, in Knowledge and Its Limits, argues that knowing is a fundamental state rather than a composite that can be assembled from more basic ingredients like belief plus justification. You are not always in a position to know whether you are in a state of knowing. A condition can fully obtain while remaining invisible to the person standing closest to it, and no outside observer can reliably recover what has not been made legible. The knowledge inside a company behaves this way. Intelligence is not the same thing as usable context. A model can reason over what it can see, but the facts that matter most inside a company stay invisible until trust and proximity and operational contact make them available. Context is a living account of how work actually gets done.", "There is a reason the labs started with code: code has cheap, open verifiers in compilers and test suites, so you can tell whether the output is correct. Business operations have no public equivalent, and the verification environment is the company itself. Parachuting engineers in for ninety days, deploying a model, and leaving won’t work. An outside team optimizing for inference revenue on a short clock has no way to earn what the work requires.", "All of these observations make the firm more important. If cognition gets cheaper, the scarce asset is trusted access to the context that makes an answer useful and the accountability to own what happens after the answer becomes systematic action. The company is the container for the tacit knowledge, institutional memory, liability, and human judgment that turn intelligence into value.", "The knowledge that makes a company work lives in the people who do the work, and unlocking it requires earning their trust. That means being on their side. It means designing the compression so that the person who reveals how the work actually gets done is rewarded with a better role, not a termination meeting. The traditional consulting model cannot do this because the vendor's incentive is perpendicular to the employee's interest.", {"h": "The Company's Side of the Table"}, "Every institution entering this space has a business model that points away from the company's interest:", "Labs earn on token consumption.<br>Consulting firms earn on billable hours.<br>Platform vendors earn on adoption metrics.", "This would never pass in other industries. A commission-based advisor earns more when you trade more, while a fee-only fiduciary's return is tied to your outcome. Every firm in this space today is structurally a commission-based advisor: it earns more when you consume more compute, cut more cost, or exit at a higher multiple. We believe that return should only be tied to the company itself getting better over years.", "The companies that most need to evolve, the ones with deep institutional knowledge and real workforces and genuine room for compression, will not hand the keys to a partner whose incentive is to maximize consumption on someone else's exit timeline.", "Transformation of this kind requires trust, and trust requires that your return depend on the company's outcome.", {"h": "AIVC: Rebuilding the Company From the Inside"}, "AIVC rebuilds companies so that every person inside them does the most valuable work of their career.", "AIVC partners with a company, redesigns its organizational architecture so that compression is rewarded and the work on the other side is better, and ties its own return to whether the transformation actually works. Advice alone is fee-for-service, the same incentive structure as everyone else.", "Our transformation work generates knowledge about the market. The upside is captured in the company's own outcome. One loop.", "Three structural features make this work.", "Economically unaffiliated. AIVC has no inference revenue to protect, no model ecosystem to feed, and no platform to lock anyone into. It has strong views about how the work should change, but it is economically non-aligned with any vendor, which means that if the right answer for a company is less compute and better organizational design, that is the answer AIVC gives.", "Accountability through real downside. Consultants get paid to advise, and the lab-backed ventures guarantee returns to their financial sponsors rather than to the companies being transformed. AIVC's position is structured so that its own return depends on the company getting better over years. When the transformation fails, AIVC absorbs the consequence.", "A compounding world model for work. Every company AIVC goes inside becomes a structured data point in a continuously updated model of how organizations actually create value: where the constraints sit, what changes when you redesign around compression, what breaks, and what the downstream effects look like over months and years. Better models help, but the accumulated understanding of how companies actually change, and where the design has to flex and where it has to hold, is what widens the gap between AIVC and anyone who starts later. The world model for work is an evolving understanding of the relationship between organizational architecture and human capacity, built one company at a time.", {"h": "What the Company Becomes"}, "The corporation was designed by the logic of the division of labor. For two and a half centuries the human at work was a unit of capacity slotted into a process, and the corporation's job was to coordinate those units efficiently. That relationship has been fraying for decades. The shift from lifetime employment to gig work, from institutional loyalty to personal brand, from office to remote, all signals the same movement: people compressing their dependence on any single organization. Work is already compressing, but the corporation has not caught up as a form capable of capturing that energy.", "AI accelerates the transition by compressing the routine, the repetitive, and the administratively burdensome all at once. A company designed around that compression accelerates everyone who walks in the door rather than shrinking its workforce. The AIVC response to someone automating half their job is harder problems and broader scope, more human than what came before.", "The labs proved intelligence is abundant. The deployment ventures proved the gap between model capability and enterprise adoption is real. Neither is asking the question that matters: what does a company look like when its people actually want to compress themselves? Answering it requires being inside the company, redesigning how work is structured, giving people a reason to embrace compression, and owning the results.", "The company is the atomic unit of capitalism.", "If cognition is cheap, what should the company become?", "The answer will not come from a lab or a platform or a financial sponsor. It will come from the companies that figure out how to make every person inside them do the most valuable work of their career. AIVC exists to build those companies from the inside."]}, fuser: { title: 'Building the Tools for Creative Evolution', url: 'https://fuser.studio/blog/building-the-tools-for-creative-evolution', body: ["“Design is being commoditized.”<br>“Great design is the last remaining moat.”<br>“The only differentiator is your personal taste.”", "We (Dalena &amp; Hirad) have been working as professional creatives, across mediums and industries, for over a dozen years. It’s clear to us that the nature of creative work is changing. AI makes it easier than ever to produce something, but simply producing things was never the core of creative work. Speed, reps, quantity – these have always been a means to an end other than just output.", "At the heart of creative work is the process. More and more, the process – the sketches, references, and unexpected discoveries – gets treated as inefficiency. But for people doing this work seriously, that’s the part that matters most.", {"h": "The Problem of “Slop” and Why Process Matters"}, "Many critiques of AI boil down to the idea that it creates “slop,” that is, low-effort, mass-generated content. But slop didn’t start with AI. Even before AI, content had been stagnant for years: endless superhero sequels, safe bets, no risk. “One-shot” AI tools just accelerated that phenomenon by allowing us to make slop at much faster and cheaper rates.", "AI slop is the product of a certain kind of process. When you’re locked into single-prompt workflows, you end up reacting to a stream of guesses by AI rather than building something intentional at each step. You prompt, tweak, regenerate, and save the outputs that look promising. But in the process, you end up ceding a lot of creative control.", "Creative work actually happens in the shaping of an idea – the decisions, iterations, and reasoning that lead to the final form. That’s how your taste emerges. But most generative tools skip over this entirely, flooding you with outputs without structure.", "There’s nothing wrong with speed. But when speed short-circuits the process, you lose the ability to say what you’re actually trying to say.", "The good news? The same tools that produce slop in one-shot workflows can be used to push creative boundaries when you have the right processes and constraints. And this is where Fuser comes in.", {"img": [{"src": "assets/work/fuser-essay-1.webp", "w": 2400, "h": 1800}], "cap": ""}, "Fuser is a workspace for evolving ideas. We aim to strike a balance between pure generation and granular control, maintaining accessibility without sacrificing creativity.", "We empower creatives to use frontier technology while actively avoiding the one-shot processes that lead to slop. Because the messy middle – the process of creativity – is where the magic happens.", {"h": "What Is Fuser?"}, "Fuser is a workspace built to support the part of the creative process where you’re thinking, exploring, and evolving your ideas.", "More concretely, Fuser is a node-based interface where you can connect different generative models from various providers and build workflows with your own prompts, references, styles, and assets. As your workflows take shape, they become “recipes” that you can reuse, remix, and share with others.", "Rather than locking you into one format or one tool, Fuser lets you work fluidly across image, video, 3D, sound, and various AI models, all in a single, structured environment.", "With Fuser, you can explore different directions without starting over, swap in new models or styles without rebuilding everything, and reuse earlier outputs as inputs in a system you control.", "Fuser opens new windows for exploration. Not about input and output, but also discovery, refinement, and going down rabbit holes in a systematic way.", "It’s because we come from the creative world that we know that you need control in order to get work done.", {"h": "Who Is Fuser for?"}, "Fuser is built for creative professionals who want to work with generative tools without losing the styles and standards that make their work their own. It’s for people who have to ship without sacrificing quality.", "Our users are creatively ambitious and unafraid of new technology. With Fuser, they leverage the same AI models that others are using to produce slop. But instead of slop, they create net-new work, net-new aesthetics, and net-new processes.", "Fuser is for people who are curious about how AI can fit into their workflow and how their workflow can evolve with AI. These are creatives who understand that new technology pushes creative boundaries and who want to be at the frontier of creative work. After all, being on the frontier forces you to be more creative.", {"img": [{"src": "assets/work/fuser-essay-2.webp", "w": 1970, "h": 1449}, {"src": "assets/work/fuser-essay-3.webp", "w": 2048, "h": 1453}], "cap": "The traditional flow of creative work (left) vs the creative process with Fuser (right)"}, {"h": "Staying at the Frontier"}, "We’ve always been interested in innovation and invention. Speaking your voice has always meant fighting for it.", "Hirad was one of the first artists to use game engines to make award-winning music videos. Dalena made one of the first controllable music videos with generative AI by combining video techniques that weren’t meant to work together. It is only through testing new tools and capabilities that our practice has persisted.", "We’ve always asked: How can we hack or leverage this in service of expression? How can we use it to speak to the times, to be in conversation with our tools and with ourselves? What are this tool’s limitations and affordances, and how can we use them in ways only this tool could allow?", "But the frontier will always move, and so will Fuser. We’ve built a modular, node-based product to allow for the most cutting-edge models and workflows. We want to be pulling in emerging interactions, trends, and technologies and put them into the hands of creative professionals in controlled and thoughtful ways.", "A lot of people ask, with the advent of LLMs and diffusion models, “What’s left for us?” With Fuser, we believe there’s still so much more to discover about what can be made and communicated. The process is just different now.", {"h": "Where Are We Headed?"}, "We believe that if Fuser works, the creative process becomes something you can see, share, and build on.", "Ideas will have a clear lineage, from the first spark to the final product. Moodboards will evolve into living systems of references, styles, and experiments. Outputs will be traceable, so you can revisit decisions, remix past work, or hand off a process that others can build from.", {"img": [{"src": "assets/work/fuser-essay-4.webp", "w": 2275, "h": 2261}], "cap": ""}, "“Recipes” will replace one-off prompts – shared, forked, and refined like open-source code. Designers will move across image, motion, 3D, and sound without leaving their creative environment or giving up control. Designing how you design will become a core skill for creatives.", "This shift toward structured creative processes will restore something that’s been missing. The best work often comes from building on others’ foundations – from having lineage you can trace and context you can share.", "More importantly, people will be able to make the most of their ideas without losing their voice in the process. Instead, Fuser will be the place you hone your unique taste.", "The frontier of creative work is still unwritten.", "Start your own process with Fuser — and show us what the future of making looks like."] }, falcon: { title: 'Design is Worth Fighting For', url: 'https://falcon.so/blog/design-is-worth-fighting-for', body: ["Every decade a new application comes along, unlocking new possibilities for designers. Photoshop’s mind-bending features like the magic wand, clone-stamp, and liquify tool minted a whole new generation of digital designers. Sketch took the baton by shipping a radically simple tool for the purpose of designing user interfaces that helped us become focused UI/UX designers. Figma took the world by storm by compounding design with the power of real-time collaboration.", "Many people say it’s the skill, not the tool, that makes a designer – and they’re right. But what a designer can become can either be accelerated or throttled by their tool of choice. Tools shape thought. \"The medium is the message,\" as they say. Now we find ourselves standing at another inflection point where design wishes to evolve but is lacking the tools to do so thoughtfully.", {"h": "From Toronto, with Conviction"}, "A new and exciting school of design thinking is being born in Toronto. Not in Silicon Valley. Not in New York. Here. Today, Falcon – a product of The Design Compute Company Inc. – announces its Alpha launch alongside a $1.5M USD pre-seed funding round co-led by BDC, White Star Capital, and MaRS IAF. Canadian capital is backing a Canadian vision that will be exported to the world.", "It took me a long time to earn the grit, point-of-view, and tenacity to start a company. I wanted it to be the product of my philosophy on work and life, and while I've felt that philosophy for a long time, I wasn’t able to articulate it until now.", "I set out to build a new genre of software – to reimagine the very foundations of how we think about design tools. I wanted to draw from different pools of inspiration and come up with something new. Something strange. Something you've never seen or felt before.", {"h": "A New Philosophy of Design"}, "The first issue I realized was that the primitives in design tools are all wrong. We design products and software, but our tools have no understanding of such concepts. When you design, there is data, business logic, products, features, states. In today's tools, there are projects, pages, and layers. The mismatch represents a deep epistemological problem. The rift isn't simply between design and code, but between the concepts that exist within design tools and the concepts that exist in real-world software.", "In my search for answers, I looked to dev tools. Back in 2015, my dear friend and co-founder of Shepherd Mohammed El-Mahallawy taught me front-end, and I realized my experience with dev tools had been superior to design tools: IDEs that lint your code for syntax errors, hot reload so you see changes in real-time, terminal commands that automate tasks. Having an idea, building it, and seeing it play out in real time was euphoric. It brought me back to using Kid Pix all those years ago. In hindsight, that's where my philosophy really began to mature. I knew that code and command lines – computing in the purest sense – would have a critical role in the future of design.", "Many have observed that something about Falcon is fundamentally different. It's because we question everything. From design to operations to finance to legal, we leave no stone unturned. We set out to lay new primitives and pioneer our own philosophy on how to think about design.", {"h": "Design is Worth Fighting For"}, "Design is not simply what exists or what could be. Design is what should be.", "Today's design landscape is far too passive, treating design solely as decoration or optimization. Design is not simply \"aura.\" If design is to fulfill its potential as a force for change, it must reclaim its active, aggressive stance toward shaping reality.", "The best designers have always known what should exist. They can see it, articulate it, defend it. They need the ability to execute that vision without compromise. I continuously return a quote by Paolo Antonelli: “Good design is a renaissance attitude that combines technology, cognitive science, human need, and beauty to produce something that the world didn’t know it was missing.”", "Design engineering represents the next evolution, moving design from the world of thinking to the world of doing. Design engineers are opinionated, intellectual, and possess a clear point of view. They understand that true design power comes from controlling the entire creative stack, from concept to production-ready code, refusing to surrender agency at the moment of implementation.", "Despite the clear need for this evolution, today's design landscape actively prevents the emergence of the design engineer.", "Design today is isolated. It sits apart from other disciplines. That isolation creates low-context design: design that looks good but doesn't understand the system it lives in. \"AI-native\" design tools let designers move faster, but they fail to put the designer on the pedestal they deserve. Most tools chase \"simplicity,\" but what they really mean is reduction. They offer one-shot prompts and magic boxes – gimmicks that chase short-term attention rather than long-term mastery. They hide complexity instead of teaching you to shape it.", "Designers work in one environment, engineers in another, with handoffs that lose fidelity, intention, and precious time. You spend weeks perfecting an interaction only to watch it dissolve in translation. By the time feedback cycles complete, the original vision has been negotiated away, death by a thousand compromises.", "The fragmentation of tools mirrors a fragmentation of identity, leaving designers without full agency and engineers without full context. Designers are neutered at the moment their work matters most: when it becomes real.", "We need a new guard of people, new designers, completely new products, and new brands that reflect this integrated vision. This new guard is emerging from Toronto: a city building its own philosophy, on its own terms. What starts here will be exported to the world. The role can't exist if the environment doesn't support it.", {"h": "Compound Design: The Future Ahead"}, "Design becomes powerful when it has high context, when it can see into other disciplines. We imagine a world where you can design a piece of software, edit the code, work on the motion elements, add sound, and tune the motion all in the same place. We call this compound design. When design stops being a narrow skill and becomes a full way of working, new possibilities start to appear.", "Design has always been trapped inside its own box. Falcon opens that box. Compound design is what happens when all creative disciplines sit side by side. You can move between them freely. You can build something that feels alive. Falcon merges disciplines until the boundaries disappear.", "The future is one place to craft ideas. A place where design, data, motion, and code come together. Falcon makes design engineers.", "Falcon is not about ease. It's about literacy. The more you use Falcon, the more you learn to think in systems, not mockups.", "\"People want godlike results without godlike effort.\" We've watched a wave of products chase gimmicks. We're not playing that game. We know where the dead bodies are. We know what people say they want and what they actually use. Falcon is a long-term bet. We expect to be wrong in the short term. That's fine. But excellence is the capacity to take pain. The way we handle that pain will decide our outcome. We'll build what we believe in, stay patient, and let time do its work.", "Falcon engineers serendipity. We build systems that make creativity inevitable. Not through magic prompts or one-click solutions, but through tools that respect your capacity to grow, to master complexity, to become world-class.", "Design is what should be.", "And Falcon will be the tool to pioneer that change."] } };
  // The questions the opening sentences answer, for the band at the very top:
  // each with the sentence it starts at ('case' for the work).
  // The opening sentences are on white, the words and shapes in Dark olive;
  // the white takes on the faintest green with each sentence.
  const LIGHTS = ['#fefefc', '#fdfdfb', '#fbfcf8', '#f9faf5', '#f7f8f2', '#f5f6ef', '#f3f4ec', '#f1f2e9', '#eff0e6', '#edeee3'];
  let INK = '#0c0e11', INK_SOFT = '#3a4353';
  let STILL_BG = '#e7eaf3';
  // Each case study's own colour from the palette: picking one, the whole
  // site fades slowly into it, and back to the chosen colour when it's closed.
  // Each case study's colour: a dark version of its own brand colour.
  // HF0 charcoal; Spellbook's midnight; The Toronto Society's brown (its dark
  // home page); Falcon a deep green; Rubric Labs a deep blue from its sky-blue
  // accent; Fuser a deep indigo from its periwinkle.
  const CASE_COLOURS = { hf0: '#1d1d1f', spellbook: '#121c26', 'toronto-society': '#2b1812', falcon: '#16261d', 'rubric-labs': '#0e2233', fuser: '#1d1c3a', aivc: '#1c1c1b', basis: '#1a1a18', behold: 'Dark plum' };
  const DEFAULTS = { color: '32', emblem: '', sel: '', page: '', hero: '', work: '', flow: '', bg: '' };

  // The page is the address's path: /about, /writing, /writing/<name> (the
  // piece's text is read from articles/<name>.html); any setting that differs
  // from the defaults follows a #. An older link's #page= still opens its page.
  function pageFromPath(path) {
    const m = path.match(/^\/(about|writing|contact)(?:\/([a-z0-9-]+?)(?:\.html)?)?\/?$/);
    if (!m) return '';
    if (!m[2]) return m[1];
    return m[1] === 'writing' ? `writing:articles/${m[2]}.html` : '';
  }
  const slugOf = (href) => href.replace(/^.*\//, '').replace(/\.html$/, '');
  const pathOf = (page) => (page === 'about' || page === 'writing' || page === 'contact' ? '/' + page : page.startsWith('writing:') ? '/writing/' + slugOf(page.slice(8)) : '/');
  function readURL() {
    const h = new URLSearchParams(location.hash.slice(1));
    const s = { ...DEFAULTS, ...Object.fromEntries([...h].filter(([k]) => k in DEFAULTS)) };
    if (!h.has('page')) s.page = pageFromPath(location.pathname);
    return s;
  }
  const state = readURL();
  // Moving to another page is a step in the browser's history (so Back
  // returns); a change on the same page only rewrites the address.
  let urlReady = false;
  function writeURL() {
    const rest = new URLSearchParams(Object.entries(state).filter(([k, v]) => k !== 'page' && k in DEFAULTS && v !== DEFAULTS[k] && !(k === 'work' && phone.matches)));
    const path = pathOf(state.page), url = path + (String(rest) ? '#' + rest : '');
    if (url !== location.pathname + location.hash) history[urlReady && path !== location.pathname ? 'pushState' : 'replaceState'](null, '', url);
    urlReady = true;
  }
  // On a phone the work is only ever shown as the index.
  const phone = matchMedia('(max-width: 700px)');
  if (phone.matches) state.work = 'index';
  if (!PALETTE[+state.color]) state.color = DEFAULTS.color;

  // Colour --------------------------------------------------------------
  const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  function rgbToHsl([r, g, b]) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    if (max === min) return [0, 0, l * 100];
    const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s * 100, l * 100];
  }
  function hslToRgb(h, s, l) {
    s /= 100; l /= 100;
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    return [0, 8, 4].map((n) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))));
  }
  const css = (rgb) => `rgb(${rgb.join(' ')})`;
  const lum = (rgb) => {
    const c = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

  function tones(hex, inkHue) {
    const base = hexToRgb(hex);
    const [h, s, l] = rgbToHsl(base);
    // Dark words or light ones, whichever stands out more on this colour.
    const darkT = hslToRgb(h, s * 0.55, Math.max(6, Math.min(30, l - 60))), lightT = hslToRgb(h, s * 0.5, Math.min(97, Math.max(l + 42, 86)));
    const pale = contrast(darkT, base) > contrast(lightT, base);
    // The grid lines: a few steps darker than the cloth.
    const lo = hslToRgb(h, s, Math.max(0, l - (l < 20 ? Math.max(3, l * 0.45) : 9)));
    // Words: a lighter tone of the same colour, a little less saturated.
    const tl = pale ? Math.max(6, Math.min(30, l - 60)) : Math.min(97, Math.max(l + 42, 86));
    const ih = inkHue ?? h, is = inkHue == null ? s : Math.max(s, 40);
    const text = hslToRgb(ih, is * (pale ? 0.55 : 0.5), tl);
    const soft = hslToRgb(ih, is * (pale ? 0.45 : 0.55), pale ? tl + (l - tl) * 0.3 : l + (tl - l) * 0.74);
    // An accent: the cloth's own hue, brighter and fuller, for outlines and
    // glows that should read as the colour rather than as white.
    const accent = hslToRgb(h, Math.min(70, Math.max(38, s * 1.5)), pale ? 38 : 58);
    return { base, lo, text, soft, accent };
  }

  // Pieces --------------------------------------------------------------
  const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  // (lazy: a picture further along a case's row loads only as it nears the view)
  function media(x, lazy = false) {
    if (x.video) return `<video src="${x.video}" poster="${x.poster}" width="${x.w}" height="${x.h}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(x.alt)}"></video>`;
    return `<img src="${x.src}" width="${x.w}" height="${x.h}" alt="${esc(x.alt)}" decoding="async"${lazy ? ' loading="lazy"' : ''}>`;
  }
  function well(p, x) {
    if (x) return `<div class="well">${media(x)}</div>`;
    // No pictures yet: the client's own logo, or its name.
    if (p.logo) return `<div class="well"><span class="stamp mark" role="img" aria-label="${esc(p.name)}" style="--mask: url(${p.logo.src}); aspect-ratio: ${p.logo.w} / ${p.logo.h}"></span></div>`;
    return `<div class="well"><span class="mark-name">${esc(p.name)}</span></div>`;
  }

  // The home page: the tree and the first sentence held in the middle of the
  // screen. As the page scrolls, the tree changes into one shape of nature
  // after another and each sentence gives way to the next, written in where
  // the last one was. The last sentence stays, the tree back above it, while
  // the case studies float past on either side; whichever is across the
  // middle turns the site its colour. Steps: line:i each sentence, case:slug
  // each case study.
  let step = 'line:0', arrived = true, steps, heading = '';
  // A sentence as letters, each fading in a moment after the one before, so
  // it reads as being written; or already there, after a redraw.
  const chars = (t, write) => { let em = false, i = 0; return [...t].map((c) => { if (c === '*') { em = !em; return ''; } return `<span${em ? ' class="em"' : ''}${write ? ` style="--c: ${i++}"` : ''}>${c === ' ' ? ' ' : esc(c)}</span>`; }).join(''); };
  const line = (t, write, extra = '') => `<p class="lp-line${extra}${write ? ' writing' : ''}">${chars(t, write)}</p>`;
  // What the middle says on a step: once the sentences are done and the work
  // comes up (workDone), and through the case studies, the first sentence.
  const heroKey = (key) => (key.startsWith('case:') || (workDone && key === `line:${LINES.length - 1}`) ? 'line:0' : key);
  // flow=para: the paragraph keeps every sentence through the case studies.
  const paraKey = (key) => (key.startsWith('case:') ? LINES.length - 1 : +key.slice(5));
  const heroHTML = (key, write) => line(LINES[+key.slice(5)], write);
  // A case study opened: all its pictures together, or, for written work,
  // its title and text.
  function caseHTML(p) {
    const essay = ESSAYS[p.slug];
    if (essay) return `<article class="lp-shown lp-essay" tabindex="0"><h2>${esc(essay.title)}</h2>${essay.body.map((t) => (t.h ? `<h3>${esc(t.h)}</h3>` : t.img ? `<figure class="lp-essay-fig"><span class="lp-essay-figs">${t.img.map((x) => `<img src="${x.src}" width="${x.w}" height="${x.h}" alt="${esc(t.cap || '')}" loading="lazy">`).join('')}</span>${t.cap ? `<figcaption>${esc(t.cap)}</figcaption>` : ''}</figure>` : `<p>${t}</p>`)).join('')}${essay.url ? `<p class="lp-essay-source"><a href="${essay.url}" target="_blank" rel="noopener">Read it on ${new URL(essay.url).hostname}</a></p>` : ''}</article>`;
    if (!p.pics.length) return `<div class="lp-shown" tabindex="0" aria-label="${esc(p.name)}">${well(p)}</div>`;
    // The pictures in one row, large, side by side, to swipe or scroll
    // through; under them, in the middle, the name and its line.
    return `<div class="lp-shown lp-works" tabindex="0" aria-label="${esc(p.name)}">
      <div class="lp-gallery">${p.pics.map((x, i) => `<figure style="--r: ${(x.w / x.h).toFixed(4)}">${media(x, i >= 3)}</figure>`).join('')}</div>
      <div class="lp-works-info"><h2>${esc(p.name)}</h2>${p.line ? `<p>${esc(p.line)}</p>` : ''}${p.url ? `<p><a class="lp-visit" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.urlLabel || 'Visit the site')}</a></p>` : ''}</div></div>`;
  }
  // What the middle says: through the two forms it keeps "two forms".
  const sayKey = (key) => (formsIn(key).length ? `line:${FORMS_AT}` : heroKey(key));
  // Each form's shape grows in from its core (or shrinks back into it), then
  // its sentence is written under it.
  const formOn = [];
  function forms(on) {
    const hero = main.querySelector('.lp-hero');
    if (!hero) return;
    hero.classList.toggle('forms', on.length > 0);
    main.querySelectorAll('.lp-form').forEach((el, f) => {
      const want = on.includes(FORMS[f]);
      if (!!formOn[f] === want) return;
      formOn[f] = want;
      el.classList.toggle('on', want);
      const cv = el.querySelector('canvas'), say = el.querySelector('.lp-form-say'), t0 = performance.now(), ms = want ? 1600 : 900;
      clearTimeout(el.t);
      const tick = (now) => {
        if (formOn[f] !== want || !cv.isConnected || !fields) return;
        const u = Math.min(1, Math.max(0, now - t0) / ms), g = want ? u : 1 - u;
        drawEmblem(cv, shapeFor(FORMS[f], LINES.length), g * g * (3 - 2 * g));
        if (u < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      if (want) { say.innerHTML = ''; el.t = setTimeout(() => { say.innerHTML = line(LINES[FORMS[f]], true); }, 600); }
      else el.t = setTimeout(() => { if (!formOn[f]) say.innerHTML = ''; }, 500);
    });
  }
  function show(key, again) {
    const say = main.querySelector('.lp-say');
    if (!say || (key === step && !again)) return;
    const was = sayKey(step);
    step = key;
    markStepper();
    paint();
    main.querySelectorAll('[data-step]').forEach((el) => el.toggleAttribute('data-here', el.dataset.step === step));
    root.classList.toggle('at-work', step.startsWith('case:'));
    forms(formsIn(step));
    if (paraFlow()) { para(paraKey(step)); return; }
    // From one case study to the next the sentence stays as it is, and so
    // does "two forms" while the forms come in under it.
    if (sayKey(step) === was && !again) return;
    say.classList.add('out');
    clearTimeout(show.t);
    show.t = setTimeout(() => {
      say.innerHTML = heroHTML(sayKey(step), true);
      requestAnimationFrame(() => say.classList.remove('out'));
    }, 450);
  }
  // To compare (flow=para): the sentences as one paragraph, small as the
  // pages along the top, with no tree. Each fades in where the last left off
  // with a small shape growing in after it; the ones before grey out but
  // stay, so the paragraph builds up with only the newest in full.
  function para(v) {
    const say = main.querySelector('.lp-say');
    if (!say) return;
    let p = say.querySelector('.lp-para');
    if (!p) { say.innerHTML = '<p class="lp-para"></p>'; p = say.firstChild; }
    [...p.children].slice(v + 1).forEach((el) => el.remove());
    for (let i = p.children.length; i <= v; i++) {
      const el = document.createElement('span');
      el.className = 'pl';
      // flow=para-tree: no shape after each sentence; the one shape above
      // the paragraph changes instead, as the tree did.
      el.innerHTML = state.flow === 'para-tree' ? `${chars(LINES[i], true)} ` : `${chars(LINES[i], true)} <canvas class="pl-mark" aria-hidden="true"></canvas> `;
      p.append(el);
      if (state.flow !== 'para-tree') growIn(el.querySelector('canvas'), mainShape(i, LINES.length), LINES[i].length * 11);
    }
    requestAnimationFrame(() => [...p.children].forEach((el, i) => el.classList.toggle('now', i === v)));
    // At the very end the earlier sentences fade away and the last one glides
    // from where it was written to the middle; going back, they return.
    const end = v === LINES.length - 1;
    clearTimeout(para.t);
    if (!end) { p.classList.remove('ending', 'ended'); p.style.transform = ''; return; }
    if (p.classList.contains('ending')) return;
    p.classList.add('ending');
    para.t = setTimeout(() => {
      const last = p.lastElementChild, a = last.getBoundingClientRect();
      p.classList.add('ended');
      const b = last.getBoundingClientRect();
      p.style.transition = 'none';
      p.style.transform = `translate(${a.left - b.left}px, ${a.top - b.top}px)`;
      requestAnimationFrame(() => requestAnimationFrame(() => { p.style.transition = ''; p.style.transform = ''; }));
    }, 1200);
  }
  // A shape growing in from its core, after a wait (for its sentence to be written).
  function growIn(cv, shape, wait) {
    makeFields().then(() => {
      const t0 = performance.now() + wait;
      const tick = (now) => {
        if (!cv.isConnected) return;
        const g = Math.min(1, Math.max(0, now - t0) / 1400);
        drawMorph(cv, shape, shape, 0, g * g * (3 - 2 * g));
        if (g < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }
  // A glyph that keeps turning from one shape into the next, holding each a
  // moment, drawn sharp; it runs only while its canvas is on screen (the
  // foot's tree).
  const GLYPH_HOLD = 1900, GLYPH_MORPH = 1500;
  function cycleGlyph(cv, colour, start = 0, list = null, S = 2.6) {
    if (!cv || cv.cycling) return;
    cv.cycling = true;
    let seen = false, raf = 0, t0 = 0;
    const tick = (now) => {
      if (!cv.isConnected || !seen || !fields) { raf = 0; return; }
      const C = list || cycle(), per = GLYPH_HOLD + GLYPH_MORPH, u = Math.max(0, now - t0), n = start + Math.floor(u / per), k = C[n % C.length], w = (u % per) - GLYPH_HOLD;
      const t = w > 0 ? w / GLYPH_MORPH : 0;
      if (t > 0 || cv.k !== k) { if (!fields[k] || !fields[C[(n + 1) % C.length]]) ensureFields([k, C[(n + 1) % C.length]]); drawMorphHi(cv, k, C[(n + 1) % C.length], t, typeof colour === 'function' ? colour() : colour, S); cv.k = t > 0 ? -1 : k; cv.afterDraw?.(); }
      const cur = t > 0 ? -1 : k;
      if (cur !== cv.lastShown) { cv.lastShown = cur; cv.onShape?.(cur, C[(n + 1) % C.length]); }
      raf = requestAnimationFrame(tick);
    };
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !raf) makeFields().then(() => { if (!t0) t0 = performance.now(); raf = requestAnimationFrame(tick); });
    }).observe(cv);
  }
  // In the footer, when the visitor's place is known, the name of each of
  // its glyphs shows above the changing glyph; clicking the glyph or its
  // name opens a line about it.
  function watchFoot() {
    const cv = main.querySelector('.lp-foot-tree'), info = main.querySelector('.lp-glyph-info');
    if (cv && info) {
      // What the snapshot says: the glyph showing, a line about it, and why
      // the visitor is seeing it; before the place is known, how to see them.
      let held = -1, hide = 0;
      const fill = () => {
        const key = KEY_OF[held];
        if (!PLACE) {
          info.innerHTML = '<h3>Glyphs from where you are</h3><p>Let the site read your time zone and this glyph becomes the plants and creatures native to your part of the world.</p><button type="button" class="lp-glyph-go" data-ask-place>See them</button>';
        } else if (held > 0 && NOTES[key]) {
          info.innerHTML = `<h3>${esc(plantName(key))}</h3><p>${esc(NOTES[key])}</p><p class="lp-glyph-why">You’re seeing it because it’s native to ${esc(placeName || REGIONS[placeKey][0])}, where you are.</p>`;
        } else {
          info.innerHTML = `<h3>The Native tree</h3><p>Between the glyphs native to ${esc(placeName || REGIONS[placeKey][0])}, where you are, the studio’s own tree comes round again.</p>`;
        }
      };
      // The name of each glyph, in one place centred above it: as the glyph
      // starts to change, the new name is written in over the same moment.
      const label = main.querySelector('.lp-foot-name');
      const write = (k) => {
        const key = KEY_OF[k];
        if (!PLACE || !NOTES[key]) { label.classList.remove('on'); label.dataset.k = ''; return; }
        if (label.dataset.k === String(k)) return;
        label.dataset.k = k;
        label.innerHTML = `<span class="lp-foot-name-in">${chars(plantName(key), true)}</span>`;
        label.classList.remove('on'); void label.offsetWidth; label.classList.add('on');
      };
      // The glyph stays in one place, always: the canvas is set once (and
      // again only if the window is resized) so that where most glyphs end,
      // near the foot of their frame, sits on the foot of the wordmark.
      const word = main.querySelector('.lp-foot-word');
      let placed = false;
      const place = () => {
        if (!word || !cv.isConnected) return;
        cv.style.translate = '0 0';
        const r = cv.getBoundingClientRect(), w = word.getBoundingClientRect(); if (!r.height) return;
        // (The wordmark's image has a thin clear strip under its letters.)
        const lift = (w.bottom - w.height * 0.028) - (r.top + 0.965 * r.height);
        cv.style.translate = `0 ${Math.round(lift)}px`; placed = true;
      };
      cv.afterDraw = () => { if (!placed) place(); };
      addEventListener('resize', place);
      cv.onShape = (k, next) => {
        held = k === -1 ? next : k;
        if (!label) return;
        if (k === -1) write(next);
        else write(k);
      };
      info.hidden = true;
      // Clicked, the glyph opens its specimen card.
      cv.style.cursor = 'pointer';
      cv.addEventListener('click', () => openSpecimen(held));
      // So does its name above it.
      if (label) { label.setAttribute('role', 'button'); label.tabIndex = 0; label.addEventListener('click', () => openSpecimen(held)); label.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSpecimen(held); } }); }
    }
    // The glyph at the foot is inked like the word beside it: solid in the
    // word's colour (its speckle comes from the same --fleck print as the word).
    const footCv = main.querySelector('.lp-foot-tree');
    if (footCv) footCv.dataset.plain = '1';
    // Drawn at a size matched to how large it shows (and the screen's
    // sharpness), not larger: every pixel is redrawn through each change, so a
    // canvas bigger than it needs makes the morph slow and stuttery on a phone.
    const footS = footCv ? Math.min(2.6, Math.max(1, (footCv.getBoundingClientRect().width || 120) * Math.min(2, devicePixelRatio || 1) / ER)) : 2.6;
    cycleGlyph(footCv, () => getComputedStyle(root).getPropertyValue('--e-nav').trim() || INK, 0, null, footS);
  }
  // The specimen card: the glyph large in the wordmark's ink, then its family,
  // scientific, common and local names in a row, and its note.
  function openSpecimen(k) {
    const key = KEY_OF[k];
    if (!key || !SPECIMEN[key]) return;
    closeSpecimen();
    const note = NOTES[key] || '', m = /^([^:]+):\s*(.*)$/.exec(note);
    const sci = SPECIMEN_SCI[key] || (m ? m[1].replace(/\s*\([^)]*\)\s*$/, '').trim() : '');
    const rest = SPECIMEN_DESC[key] || (m ? m[2] : note), line = rest.charAt(0).toUpperCase() + rest.slice(1);
    const cells = [['Family', SPECIMEN[key]], ['Scientific name', sci], ['Common name', plantName(key)]];
    if (SPECIMEN_LOCAL[key]) cells.push(['Local name', SPECIMEN_LOCAL[key]]);
    const box = document.createElement('div');
    box.className = 'lp-specimen';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', plantName(key));
    box.innerHTML = `<div class="spec-in"><button type="button" class="lp-close spec-x" aria-label="Close"><span class="x-g" aria-hidden="true"></span></button><canvas class="spec-g" data-plain="1" aria-hidden="true"></canvas><dl class="spec-row" style="--n: ${cells.length}">${cells.map(([h, v]) => `<div><dt>${h}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><p class="spec-note">${esc(line)}</p></div>`;
    document.body.append(box);
    const cv = box.querySelector('.spec-g');
    makeFields().then(() => { ensureFields([k]); drawMorphHi(cv, k, k, 0, getComputedStyle(root).getPropertyValue('--e-nav').trim() || INK, 2.6); });
    requestAnimationFrame(() => box.classList.add('on'));
    box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.spec-x')) closeSpecimen(); });
    box.querySelector('.spec-x').focus({ preventScroll: true });
  }
  function closeSpecimen() { const b = document.querySelector('.lp-specimen'); if (!b) return; b.classList.remove('on'); setTimeout(() => b.remove(), 450); }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSpecimen(); });
  let footInfoShut = null;
  document.addEventListener('click', (e) => { if (footInfoShut && !e.target.closest('.lp-glyph-info, .lp-foot-tree')) footInfoShut(); });

  // How far the work has come up under the words: 0 until the first case
  // study enters the bottom of the screen, 1 once it reaches the top, and
  // back down as the last one leaves. Eased toward each frame so a wheel
  // jump still reads as a glide.
  let riseAt = 0, riseTo = 0, riseRaf = 0, leaveAt = 0, leaveTo = 0, workIn = false, workDone = false;
  // Once the work has been reached, the opening sentences fold away behind
  // it, so scrolling back up stops at the work; the first sentence and a
  // "Read from the start" link sit above it to play them again. Skip, along
  // the bottom during the sentences, folds them and goes straight to the work.
  // Case study pictures fade in as each one arrives (grid.css hides them until
  // then); ones already loaded show at once.
  const PIC_SEL = '.lp-gallery img, .lp-essay-figs img';
  // (each is decoded before it fades, so the first frames of the fade never
  // wait on decoding a large picture)
  const picShow = (img) => { if (img.classList.contains('in') || img.dataset.showing) return; img.dataset.showing = 1; (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).then(() => requestAnimationFrame(() => img.classList.add('in'))); };
  const picIn = (img) => { if (img.complete && img.naturalWidth) picShow(img); };
  const picDone = (e) => { if (e.target.tagName === 'IMG' && e.target.matches(PIC_SEL)) picShow(e.target); };
  document.addEventListener('load', picDone, true); document.addEventListener('error', picDone, true);
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) (n.matches(PIC_SEL) ? [n] : n.querySelectorAll(PIC_SEL)).forEach(picIn); }))).observe(document.body, { childList: true, subtree: true });
  document.querySelectorAll(PIC_SEL).forEach(picIn);
  let folded = false, markBelievers = null;
  function fold() {
    if (folded) return;
    // hold the first piece of work still, not its box (whose padding changes)
    const box = main.querySelector('.st-cols, .lp-float, .lp-index'), fl = box ? box.querySelector('.lp-row, .st-item') || box : null, before = fl ? fl.getBoundingClientRect().top : 0;
    folded = true;
    root.classList.add('folded');
    requestAnimationFrame(() => markBelievers?.());
    drawFoldTree();
    step = `line:${LINES.length - 1}`;
    if (fl) window.scrollTo(0, window.scrollY + fl.getBoundingClientRect().top - before);
    // Hold the first piece of work still once everything the fold changes has
    // settled (just before the next frame is drawn): scroll by the difference,
    // and at the very top, where the page can't scroll up that far, keep it
    // where it was and let it glide into place (a move, not a jump).
    if (fl) requestAnimationFrame(() => {
      window.scrollTo(0, window.scrollY + fl.getBoundingClientRect().top - before);
      const left = before - fl.getBoundingClientRect().top;
      if (!box || Math.abs(left) <= 1 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      box.style.transition = 'none'; box.style.translate = `0 ${left}px`;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        box.style.transition = 'translate 0.9s cubic-bezier(0.2, 0.7, 0.2, 1)'; box.style.translate = '0 0';
        const done = () => { box.style.transition = ''; box.style.translate = ''; };
        const end = (e) => { if (e.target === box && e.propertyName === 'translate') { box.removeEventListener('transitionend', end); done(); } };
        box.addEventListener('transitionend', end); setTimeout(done, 1200);
      }));
    });
    readLine();
  }
  // The tree above the first sentence where the opening folded away.
  function drawFoldTree() {
    const cv = main.querySelector('.lp-fold-tree');
    if (cv) makeFields().then(() => { if (cv.isConnected) drawMorph(cv, 0, 0, 0, 1); });
  }
  function unfold() {
    folded = false;
    root.classList.remove('folded');
    window.scrollTo(0, 0);
    show('line:0', true);
    rise();
    readLine();
  }
  function rise() {
    const fl = main.querySelectorAll('.st-cols, .lp-float, .lp-index');
    if (state.page || !fl.length) { riseTo = 0; workIn = false; } else {
      const vh = innerHeight, a = fl[0].getBoundingClientRect();
      const c = (x) => Math.min(1, Math.max(0, x));
      const up = c((vh - a.top) / (vh * 0.75));
      // Skip and its arrows go before the first piece of work comes up under them.
      const first = fl[0].querySelector('.lp-row, .st-item');
      workIn = !!first && first.getBoundingClientRect().top < vh * 1.15;
      if (!folded && a.top <= vh * 0.25 && !root.classList.contains('gliding')) { fold(); return rise(); }
      // Once the work has come, the opening wash stays gone to the end.
      const u = up;
      riseTo = u * u * (3 - 2 * u);
      // With the first row of work up, the last sentence gives way to the
      // first, held at the top over the case studies.
      const done = !folded && riseTo > 0.5;
      if (done !== workDone) { workDone = done; if (step === `line:${LINES.length - 1}`) show(step, true); }
      // The tree and the sentence fade out as "Companies we've worked with"
      // comes up through the lower half of the screen.
      const cl = main.querySelector('.lp-clients');
      const v = cl ? c((vh * 0.95 - cl.getBoundingClientRect().top) / (vh * 0.45)) : 0;
      leaveTo = v * v * (3 - 2 * v);
    }
    if (state.page) leaveTo = 0;
    // Over the white foot the pages along the top turn dark green.
    const ft = main.querySelector('.lp-footer');
    root.classList.toggle('at-foot', !!ft && !state.page && (ft.getBoundingClientRect().top < 40 || ft.getBoundingClientRect().bottom < innerHeight + 4));
    // Over the dark of the client band (light mode only; dark mode has no
    // band), the pages along the top turn a glowing white.
    const hx = !state.page && main.querySelector('.lp-hex');
    let navDark = false;
    // How far into the band the ground under the top bar is, 0 to 1, following
    // the band's own fade, so the bar's ground changes with the page as it
    // scrolls rather than catching up after.
    let band = 0;
    if (hx) { const r = hx.getBoundingClientRect(), off = 20 - r.top, fade = innerHeight * (phone.matches ? 0.58 : 1); band = Math.max(0, Math.min(1, off / fade, (r.height - off) / fade)); navDark = band > 0.5; }
    root.style.setProperty('--band', band.toFixed(3));
    root.classList.toggle('nav-dark', navDark);
    if (workIn) root.classList.remove('can-skip');
    if (!riseRaf) riseRaf = requestAnimationFrame(function go() {
      riseAt += (riseTo - riseAt) * 0.12;
      if (Math.abs(riseTo - riseAt) < 0.001) riseAt = riseTo;
      leaveAt += (leaveTo - leaveAt) * 0.12;
      if (Math.abs(leaveTo - leaveAt) < 0.001) leaveAt = leaveTo;
      root.style.setProperty('--rise', riseAt.toFixed(4));
      root.style.setProperty('--leave', leaveAt.toFixed(4));
      root.classList.toggle('work-near', riseAt > 0.5 && leaveAt < 0.5);
      root.classList.toggle('can-skip', !state.page && !folded && riseAt < 0.5 && !workIn);
      riseRaf = riseAt === riseTo && leaveAt === leaveTo ? 0 : requestAnimationFrame(go);
    });
  }
  window.addEventListener('scroll', rise, { passive: true });
  // The line under the top bar shows how far down the page the visitor is:
  // it draws in from the left, the way the line under the email does.
  // It eases toward the scroll each frame (no CSS transition restarting on
  // every scroll event), so it glides rather than twitching.
  let readAt = 0, readGoal = 0, readFrame = 0;
  const readStep = () => {
    readAt += (readGoal - readAt) * 0.14;
    if (Math.abs(readGoal - readAt) < 0.0005) readAt = readGoal;
    root.style.setProperty('--read', readAt.toFixed(4));
    readFrame = readAt === readGoal ? 0 : requestAnimationFrame(readStep);
  };
  const readLine = () => {
    // Only through the opening sentences: from the top to where the work
    // begins. On the other pages, and once the work is reached, it rests.
    const work = !state.page && !folded && main.querySelector('.st-cols, .lp-float, .lp-index');
    const end = work ? work.getBoundingClientRect().top + scrollY - innerHeight * 0.5 : 0;
    readGoal = end > 0 && scrollY < end ? Math.min(1, Math.max(0, scrollY / end)) : 0;
    if (!readFrame) readFrame = requestAnimationFrame(readStep);
  };
  // On a phone (no hover), a picture shows its true colour while it is in
  // view: the case studies' slides, the columns, written cases, Writing.
  const noHover = matchMedia('(hover: none)');
  const trueColour = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('in-view', e.isIntersecting && e.intersectionRatio >= 0.6)), { threshold: [0, 0.6, 1] });
  const watchTrueColour = () => { if (!noHover.matches) return; document.querySelectorAll('.lp-gallery figure, .st-pic, .lp-block .lp-pic, .lp-essay-figs, .wr-body .tint, .lp-index .lp-pic').forEach((el) => { if (!el.dataset.tc) { el.dataset.tc = 1; trueColour.observe(el); } }); };
  new MutationObserver(() => requestAnimationFrame(watchTrueColour)).observe(document.body, { childList: true, subtree: true });
  requestAnimationFrame(watchTrueColour);
  window.addEventListener('scroll', readLine, { passive: true });
  window.addEventListener('resize', readLine);
  requestAnimationFrame(readLine);
  window.addEventListener('resize', rise);
  // Each case's logo sits over the middle of its words: the lines wrap
  // short of the column, so the logo is moved to the centre of the widest.
  function centreMarks() {
    main.querySelectorAll('.lp-cap').forEach((cap) => {
      const mark = cap.querySelector('.lp-mark'), line = cap.querySelector('.line');
      if (!mark) return;
      if (!line || !root.classList.contains('hero-top') || root.classList.contains('work-cols') || root.classList.contains('work-split')) { mark.style.removeProperty('--shift'); return; }
      const r = document.createRange(); r.selectNodeContents(line);
      let l = Infinity, rt = -Infinity;
      for (const b of r.getClientRects()) { if (b.width) { l = Math.min(l, b.left); rt = Math.max(rt, b.right); } }
      if (!isFinite(l)) return;
      const c = cap.getBoundingClientRect();
      mark.style.setProperty('--shift', `${((l + rt) / 2 - (c.left + c.width / 2)).toFixed(1)}px`);
    });
  }
  window.addEventListener('resize', centreMarks);
  document.fonts?.ready.then(centreMarks);
  // Each case study marked once it has come into view, for those that fade in.
  let floats;
  function watchFloats() {
    floats?.disconnect();
    floats = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('seen')), { threshold: 0.12 });
    main.querySelectorAll('.lp-float, .st-item').forEach((el) => floats.observe(el));
    rise();
    requestAnimationFrame(centreMarks);
  }
  // Whichever step crosses the middle of the screen.
  function watchSteps() {
    steps?.disconnect();
    steps = new IntersectionObserver((entries) => {
      const e = entries.find((x) => x.isIntersecting);
      if (!e) return;
      const key = e.target.dataset.step;
      // On the way to a case study picked by name, pass the others by.
      if (heading) { if (key !== heading) return; heading = ''; }
      show(key);
    }, { rootMargin: '-50% 0px -50% 0px' });
    main.querySelectorAll('[data-step]').forEach((el) => steps.observe(el));
    const head = main.querySelector('.lp-head');
    root.style.setProperty('--head-h', `${head ? head.offsetHeight : 0}px`);
  }
  function syncPicked() {
    main.querySelectorAll('[data-show]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.show === state.sel));
    writeURL();
  }

  // Emblems of nature, drawn as the tree in the logo is: solid silhouettes
  // with a ragged, leafy edge. Each is drawn on a 100 × 100 square, made a
  // distance field (how far each point is from its edge), and the shape on
  // screen is the blend of two neighbouring fields, so as the page scrolls
  // the tree's outline changes into a sprout's, a leaf's, and on.
  // Organic outlines: a wobbly oval (radius swayed by a few slow waves), a
  // pointed leaf, and a stem drawn as a soft curve.
  function blob(c, cx, cy, rx, ry, rot, seed, wob = 0.12) {
    c.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = i / 64 * Math.PI * 2;
      const k = 1 + wob * (Math.sin(a * 2 + seed) * 0.6 + Math.sin(a * 3 + seed * 1.7) * 0.3 + Math.sin(a * 5 + seed * 2.3) * 0.15);
      const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
      c.lineTo(cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot));
    }
    c.fill();
  }
  // Drawn as a brush would lay it: one side fuller near the base, the
  // other near the tip, and the point flicked a little past the line.
  function leaf(c, x, y, len, w, ang, bend = 0.15) {
    const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, b = len * bend;
    const tx = x + ux * len + nx * b * 0.35, ty = y + uy * len + ny * b * 0.35;
    const P = (f, side, k) => [x + ux * len * f + nx * (b * Math.sin(Math.PI * f) + side * w * k), y + uy * len * f + ny * (b * Math.sin(Math.PI * f) + side * w * k)];
    const a1 = P(0.22, 1, 0.78), a2 = P(0.66, 1, 0.52), b2 = P(0.7, -1, 0.74), b1 = P(0.3, -1, 0.5);
    c.beginPath(); c.moveTo(x, y);
    c.bezierCurveTo(a1[0], a1[1], a2[0], a2[1], tx, ty);
    c.bezierCurveTo(b2[0], b2[1], b1[0], b1[1], x, y);
    c.fill();
  }
  // A stem drawn as a pen would: it swells through its middle and thins
  // toward its ends, finishing in a small teardrop, as in Art Nouveau
  // lettering. (Cut into a shape, as a vein, it only tapers.)
  function stem(c, pts, width) {
    c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#000';
    const pieces = [], P = pts;
    let cur = P[0];
    for (let i = 1; i < P.length - 1; i++) { const end = [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; pieces.push([cur, P[i], end]); cur = end; }
    pieces.push([cur, null, P[P.length - 1]]);
    const at = ([a, k, b], t) => (k ? [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * k[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * k[1] + t * t * b[1]] : [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    const dots = [];
    pieces.forEach((pc) => { const len = Math.hypot(pc[2][0] - pc[0][0], pc[2][1] - pc[0][1]) + (pc[1] ? Math.hypot(pc[1][0] - pc[0][0], pc[1][1] - pc[0][1]) * 0.3 : 0), n = Math.max(2, Math.ceil(len / 0.35)); for (let j = 0; j < n; j++) dots.push(at(pc, j / n)); });
    dots.push(P[P.length - 1]);
    const cutting = c.globalCompositeOperation === 'destination-out', R = width / 2, N = dots.length - 1;
    c.beginPath();
    dots.forEach(([x, y], j) => { const t = N ? j / N : 0, r = Math.max(0.45, R * (0.3 + 0.95 * Math.pow(Math.sin(Math.PI * (0.06 + t * 0.8)), 0.65))); c.moveTo(x + r, y); c.arc(x, y, r, 0, Math.PI * 2); });
    c.fill();
    if (!cutting && width >= 1.5) { const [x, y] = P[P.length - 1], [px, py] = dots[Math.max(0, N - 3)], a = Math.atan2(y - py, x - px); blob(c, x + Math.cos(a) * R * 0.3, y + Math.sin(a) * R * 0.3, R * 0.95, R * 0.72, a, 1, 0); }
  }
  // A point a fraction t along a quadratic curve, and the curve's direction there.
  const along = (p0, p1, p2, t) => [
    (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
    Math.atan2(2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]), 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])),
  ];
  const EMBLEMS = [
    (c, logo) => c.drawImage(logo, 0, 0, 144, 142, 14, 13, 72, 71),
    (c) => {   // an olive branch
      const P = [[16, 90], [40, 40], [86, 14]];
      stem(c, P, 2.6);
      for (let i = 1; i < 10; i++) {
        const [x, y, a] = along(...P, i / 10), side = i % 2 ? 1 : -1;
        leaf(c, x, y, 20 - i * 0.8, 5, a + side * (0.75 + (i % 3) * 0.1), side * 0.12);
      }
      blob(c, 58, 44, 4.5, 6, 0.4, 2, 0.05); blob(c, 34, 66, 4, 5.5, -0.3, 5, 0.05);
    },
    (c) => {   // a fern frond
      const P = [[50, 96], [44, 50], [70, 8]];
      stem(c, P, 2.4);
      for (let i = 1; i < 16; i++) {
        const t = i / 16, [x, y, a] = along(...P, t), size = 18 * (1 - t * 0.75);
        leaf(c, x, y, size, 3.4 * (1 - t * 0.5), a - 1.25, -0.25);
        leaf(c, x, y, size, 3.4 * (1 - t * 0.5), a + 1.25, 0.25);
      }
    },
    (c) => {   // mushrooms
      stem(c, [[44, 94], [40, 70], [46, 46]], 11);
      blob(c, 46, 40, 30, 15, -0.12, 1, 0.08);
      c.fillRect(14, 40, 64, 4);
      stem(c, [[74, 94], [76, 82], [72, 70]], 6);
      blob(c, 72, 67, 13, 7, 0.2, 4, 0.1);
      blob(c, 56, 95, 30, 3.5, 0, 3, 0.2);
    },
    (c) => {   // a pair of maple seeds
      blob(c, 50, 70, 7, 6, 0, 1, 0.1);
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(50 + s * 3, 66);
        c.bezierCurveTo(50 + s * 10, 46, 50 + s * 30, 18, 50 + s * 40, 14);
        c.bezierCurveTo(50 + s * 44, 24, 50 + s * 34, 44, 50 + s * 6, 74);
        c.fill();
      }
      stem(c, [[50, 76], [52, 86], [48, 96]], 1.8);
    },
    (c) => {   // a pinecone: rows of pointed scales, widest a third of the way down
      stem(c, [[50, 16], [52, 9], [57, 4]], 3);
      blob(c, 50, 52, 19, 32, 0, 3, 0.04);
      for (let row = 0; row < 10; row++) {
        const y = 22 + row * 7, w = Math.sin((row + 1.2) / 11.5 * Math.PI) * 22 + 4;
        for (let k = -2; k <= 2; k++) {
          const x = 50 + k * w * 0.45 + (row % 2 ? 3 : -3);
          leaf(c, x, y - 3, 9 + w * 0.12, 3.6, Math.PI / 2 + k * 0.32, k * 0.05);
        }
      }
    },
    (c) => {   // a dandelion clock
      stem(c, [[50, 96], [54, 70], [50, 46]], 2.4);
      for (let i = 0; i < 30; i++) {
        const a = i / 30 * Math.PI * 2 + Math.sin(i * 7) * 0.05, r = 26 + Math.sin(i * 3.1) * 2;
        stem(c, [[50, 32], [50 + Math.cos(a) * r, 32 + Math.sin(a) * r]], 1.4);
        blob(c, 50 + Math.cos(a) * (r + 3), 32 + Math.sin(a) * (r + 3), 3.4, 2.2, a, i, 0.2);
      }
      blob(c, 50, 32, 6, 6, 0, 0, 0.1);
      leaf(c, 51, 84, 22, 6, -0.5, -0.2); leaf(c, 51, 90, 18, 5, Math.PI + 0.4, 0.2);
    },
    (c) => {   // a stack of river stones
      blob(c, 50, 82, 32, 12, 0.04, 1, 0.08);
      blob(c, 46, 60, 23, 10, -0.1, 3, 0.1);
      blob(c, 54, 41, 16, 8, 0.12, 5, 0.12);
      blob(c, 49, 27, 9, 6, -0.05, 7, 0.12);
    },
    (c) => {   // a poppy seed head
      stem(c, [[52, 96], [46, 72], [50, 50]], 3);
      blob(c, 50, 38, 17, 15, 0, 2, 0.06);
      for (let i = 0; i < 7; i++) leaf(c, 50, 24, 9, 2.6, -Math.PI / 2 + (i - 3) * 0.42, 0);
      leaf(c, 49, 80, 24, 7, Math.PI + 0.55, 0.25);
    },
    (c) => {   // a rosette: soft rounded pads, each on its own curving stalk, turning about a centre
      const cx = 50, cy = 51;
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2 - 1.2 + Math.sin(i * 2.3) * 0.12, r = 23 + Math.sin(i * 1.7) * 2.5;
        const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r, bend = a - 0.55;
        stem(c, [[cx, cy], [cx + Math.cos(bend) * r * 0.45, cy + Math.sin(bend) * r * 0.45], [px, py]], 3.6);
        blob(c, cx + Math.cos(a) * (r + 6), cy + Math.sin(a) * (r + 6), 13 + Math.sin(i * 3.1) * 1.4, 10, a, i * 1.3, 0.1);
      }
      blob(c, cx, cy, 5, 5, 0, 2, 0.1);
    },
    (c) => {   // a spiral star: a soft coil at the heart, its arms drawn out to tapering points
      for (let i = 0; i < 5; i++) {
        const a = i / 5 * Math.PI * 2 - Math.PI / 2 + 0.3 + Math.sin(i * 1.9) * 0.15;
        leaf(c, 50 + Math.cos(a) * 6, 52 + Math.sin(a) * 6, 32 + Math.sin(i * 2.7) * 4, 13, a, 0.3);
      }
      blob(c, 50, 52, 16, 15, 0.3, 4, 0.06);
      c.save(); c.globalCompositeOperation = 'destination-out';
      c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath();
      for (let t = 0; t <= 1; t += 0.01) { const a = t * Math.PI * 5.2, r = 1.5 + t * 11; c.lineTo(50 + Math.cos(a) * r, 52 + Math.sin(a) * r); }
      c.stroke(); c.restore();
    },
    (c) => {   // a disc cut through with curving slits, like rings and a branch drawn into it
      blob(c, 50, 50, 42, 42, 0, 1, 0.025);
      c.save(); c.globalCompositeOperation = 'destination-out';
      c.lineCap = 'round'; c.lineWidth = 3.2;
      const arc = (r, a0, a1) => { c.beginPath(); for (let t = 0; t <= 1; t += 0.04) { const a = a0 + (a1 - a0) * t, rr = r + Math.sin(a * 3 + r) * 0.8; c.lineTo(50 + Math.cos(a) * rr, 50 + Math.sin(a) * rr); } c.stroke(); };
      [[35, 0.3, 1.5], [35, 1.9, 2.9], [35, 3.3, 4.2], [35, 4.6, 5.9], [26, -0.4, 0.9], [26, 1.4, 2.4], [26, 3.0, 4.6], [17, 0.6, 2.2], [17, 3.4, 5.1]].forEach(([r, a0, a1]) => arc(r, a0, a1));
      c.lineWidth = 2.8;
      stem(c, [[31, 70], [44, 50], [66, 28]], 2.8); stem(c, [[47, 46], [56, 44], [63, 49]], 2.6); stem(c, [[56, 37], [55, 29], [50, 24]], 2.4);
      c.beginPath(); c.arc(50, 50, 1.8, 0, Math.PI * 2); c.fill();
      c.restore();
    },
    (c) => {   // a daisy: a ring of soft long petals about a round heart
      for (let i = 0; i < 13; i++) { const a = i / 13 * Math.PI * 2 + Math.sin(i * 2.1) * 0.06; blob(c, 50 + Math.cos(a) * 24, 50 + Math.sin(a) * 24, 15 + Math.sin(i * 1.3) * 1.5, 5.2, a, i, 0.12); }
      blob(c, 50, 50, 11, 11, 0, 3, 0.08);
    },
    (c) => {   // a tulip: a cupped flower of three petals on a leaning stem, one long leaf
      stem(c, [[50, 96], [47, 76], [50, 52]], 3.2);
      leaf(c, 49, 92, 34, 8, -1.15, -0.3);
      blob(c, 50, 38, 15, 18, 0, 2, 0.06);
      leaf(c, 50, 54, 32, 9, -Math.PI / 2 - 0.42, -0.15); leaf(c, 50, 54, 32, 9, -Math.PI / 2 + 0.42, 0.15);
      leaf(c, 50, 52, 30, 7, -Math.PI / 2, 0);
    },
    (c) => {   // a four-leaf clover: heart-shaped leaves about a short curling stem
      for (let i = 0; i < 4; i++) {
        const a = i / 4 * Math.PI * 2 + Math.PI / 4, ax = Math.cos(a), ay = Math.sin(a), nx = -ay, ny = ax;
        blob(c, 50 + ax * 15 + nx * 6, 46 + ay * 15 + ny * 6, 10, 9, a, i, 0.08);
        blob(c, 50 + ax * 15 - nx * 6, 46 + ay * 15 - ny * 6, 10, 9, a, i + 5, 0.08);
        leaf(c, 50, 46, 21, 7, a, 0);
      }
      stem(c, [[50, 48], [54, 72], [62, 92]], 3);
    },
    (c) => {   // a sprig of berries: a bowed stem, round fruit along it, two leaves
      const P = [[20, 88], [44, 44], [84, 22]];
      stem(c, P, 2.6);
      for (let i = 1; i < 8; i++) { const [x, y, a] = along(...P, i / 8.5), s2 = i % 2 ? 1 : -1; blob(c, x + Math.cos(a + s2 * 1.57) * 8, y + Math.sin(a + s2 * 1.57) * 8, 6.2 - i * 0.3, 6.2 - i * 0.3, 0, i, 0.06); }
      leaf(c, 28, 76, 22, 7, -2.6, 0.2); leaf(c, 70, 30, 20, 6, -0.4, -0.2);
    },
    (c) => {   // a quatrefoil: four soft lobes about an open heart
      for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; blob(c, 50 + Math.cos(a) * 17, 50 + Math.sin(a) * 17, 19, 19, a, i, 0.04); }
      c.save(); c.globalCompositeOperation = 'destination-out'; blob(c, 50, 50, 8, 8, 0, 2, 0.05); c.restore();
    },
    (c) => {   // a sun: a round heart with soft, rounded rays
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; blob(c, 50 + Math.cos(a) * 31, 50 + Math.sin(a) * 31, 9, 4.6, a, i, 0.1); }
      blob(c, 50, 50, 20, 20, 0, 4, 0.04);
    },
    (c) => {   // a ring of seeds: a soft annulus, a heart, and a circle of dots
      blob(c, 50, 50, 26, 26, 0, 1, 0.03);
      c.save(); c.globalCompositeOperation = 'destination-out'; blob(c, 50, 50, 17, 17, 0, 3, 0.03); c.restore();
      blob(c, 50, 50, 8, 8, 0, 5, 0.05);
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + 0.31; blob(c, 50 + Math.cos(a) * 40, 50 + Math.sin(a) * 40, 4.4, 4.4, 0, i, 0.08); }
    },
  ];
  // Plants that grow wild in one part of the world or another, drawn in the
  // same soft hand as the shapes above (on a 100 by 100 square).
  const cut = (c, f) => { c.save(); c.globalCompositeOperation = 'destination-out'; f(); c.restore(); };
  // A petal with a thin gap cut round it first, so petals laid over one
  // another still read apart.
  const petal = (c, x, y, len, w, ang, bend = 0, gap = 2.2) => { cut(c, () => leaf(c, x, y, len + gap, w + gap, ang, bend)); leaf(c, x, y, len, w, ang, bend); };
  const PLANTS = {
    trillium(c) {   // three broad petals, three narrow sepals between them
      for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + Math.PI / 3 + i * Math.PI * 2 / 3; leaf(c, 50, 54, 30, 4.5, a, 0.05); }
      for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 3; leaf(c, 50, 54, 40, 17, a, 0); }
      cut(c, () => blob(c, 50, 54, 6, 6, 0, 1, 0.1));
      blob(c, 50, 54, 3.4, 3.4, 0, 2, 0.1);
    },
    mapleLeaf(c) {   // five pointed lobes, the top three long, a toothed edge
      const lobe = (len, w, a) => { leaf(c, 50, 62, len, w, a, 0); const tx = 50 + Math.cos(a) * len * 0.62, ty = 62 + Math.sin(a) * len * 0.62; leaf(c, tx, ty, len * 0.3, 3.2, a - 0.75, 0); leaf(c, tx, ty, len * 0.3, 3.2, a + 0.75, 0); };
      lobe(52, 15, -Math.PI / 2); lobe(42, 13, -Math.PI / 2 - 0.95); lobe(42, 13, -Math.PI / 2 + 0.95);
      lobe(22, 8, -Math.PI / 2 - 1.95); lobe(22, 8, -Math.PI / 2 + 1.95);
      blob(c, 50, 56, 13, 12, 0, 2, 0.05);
      stem(c, [[50, 62], [50, 80], [53, 96]], 2.6);
    },
    oak(c) {   // a lobed oak leaf on a short stalk, an acorn beside it
      const P = [[34, 92], [36, 56], [44, 12]];
      leaf(c, 35, 84, 74, 12, -1.53, 0.02);
      for (let i = 0; i < 4; i++) { const [x, y, a] = along(...P, 0.3 + i * 0.17), w = 11 - Math.abs(i - 1.3) * 1.6; for (const s of [-1, 1]) blob(c, x + Math.cos(a + s * 1.57) * (w + 2), y + Math.sin(a + s * 1.57) * (w + 2), w, w * 0.78, a + s * 0.5, i + s, 0.08); }
      cut(c, () => stem(c, [[35, 86], [37, 50], [43, 18]], 1.4));
      stem(c, [[35, 84], [34, 92], [32, 98]], 2.4);
      blob(c, 74, 76, 8.5, 10.5, 0.15, 2, 0.04); blob(c, 72.5, 65, 11, 6.2, 0.15, 4, 0.12); stem(c, [[72, 60], [71, 54], [66, 51]], 2);
    },
    dogwood(c) {   // four broad bracts, each with a notch at its tip
      for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; blob(c, 50 + Math.cos(a) * 20, 50 + Math.sin(a) * 20, 19, 14, a, i, 0.06); }
      cut(c, () => { for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; blob(c, 50 + Math.cos(a) * 39, 50 + Math.sin(a) * 39, 4.5, 4.5, 0, i, 0.1); } blob(c, 50, 50, 10, 10, 0, 2, 0.05); });
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; blob(c, 50 + Math.cos(a) * 4.5, 50 + Math.sin(a) * 4.5, 2.6, 2.6, 0, i, 0.1); }
    },
    saguaro(c) {   // a tall column with two raised arms
      stem(c, [[50, 92], [50, 50], [50, 14]], 16);
      stem(c, [[44, 64], [26, 64], [27, 34]], 11);
      stem(c, [[56, 52], [74, 52], [73, 28]], 10);
      cut(c, () => { c.lineWidth = 1.3; [[46, 20, 46, 86], [54, 20, 54, 86]].forEach(([a, b, x, y]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke(); }); });
      blob(c, 50, 94, 30, 3.5, 0, 3, 0.2);
    },
    agave(c) {   // a rosette of long pointed leaves fanning up from the ground
      const n = 9;
      for (let i = 0; i < n; i++) { const u = i / (n - 1), a = -Math.PI + 0.3 + u * (Math.PI - 0.6), len = 30 + Math.sin(u * Math.PI) * 18; petal(c, 50, 86, len, 6.5, a, (u - 0.5) * 0.25, 1.6); }
      for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + (i - 1.5) * 0.4; petal(c, 50, 86, 26, 5.5, a, 0, 1.6); }
      blob(c, 50, 88, 26, 4, 0, 3, 0.2);
    },
    pricklyPear(c) {   // flat round pads on pads, fruit along their tops
      blob(c, 50, 74, 15, 20, 0, 1, 0.05);
      cut(c, () => { blob(c, 35, 44, 14, 18, -0.45, 2, 0.05); blob(c, 65, 42, 14, 18.5, 0.42, 3, 0.05); });
      blob(c, 35, 44, 12.5, 16.5, -0.45, 2, 0.05); blob(c, 65, 42, 12.5, 17, 0.42, 3, 0.05);
      blob(c, 28, 26, 4.6, 5.4, -0.4, 4, 0.05); blob(c, 40, 26, 4.2, 5, 0.1, 5, 0.05); blob(c, 70, 23, 4.6, 5.4, 0.3, 6, 0.05);
      cut(c, () => [[50, 66], [45, 80], [55, 82], [34, 40], [38, 52], [62, 36], [68, 48]].forEach(([x, y]) => blob(c, x, y, 1.4, 1.4, 0, 1, 0)));
    },
    calPoppy(c) {   // a wide open cup of four silky petals over feathery leaves
      stem(c, [[50, 96], [49, 76], [50, 58]], 2.8);
      for (const s of [-1, 1]) { stem(c, [[50, 88], [50 + s * 14, 82], [50 + s * 26, 70]], 1.6); leaf(c, 50 + s * 14, 82, 12, 2.4, -Math.PI / 2 + s * 0.4, 0); leaf(c, 50 + s * 22, 76, 10, 2.2, -Math.PI / 2 + s * 0.6, 0); }
      for (const a of [-1.15, 1.15]) blob(c, 50 + Math.sin(a) * 15, 40 - Math.cos(a) * 9, 15, 19, a * 0.8, 2, 0.08);
      for (const a of [-0.38, 0.38]) { cut(c, () => blob(c, 50 + Math.sin(a) * 12, 36, 15, 21, a, 3, 0.08)); blob(c, 50 + Math.sin(a) * 12, 36, 13.5, 19.5, a, 3, 0.08); }
      blob(c, 50, 58, 7, 5, 0, 1, 0.05);
    },
    monstera(c) {   // a heart-shaped leaf split along its sides and holed beside its rib
      blob(c, 50, 46, 39, 34, 0, 1, 0.02);
      cut(c, () => {
        blob(c, 50, 11, 6, 6, 0, 1, 0);
        c.lineWidth = 3.6; c.lineCap = 'round';
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + s * (0.55 + i * 0.55); c.beginPath(); c.moveTo(50 + Math.cos(a) * 42, 48 + Math.sin(a) * 38); c.lineTo(50 + Math.cos(a) * 21, 48 + Math.sin(a) * 19); c.stroke(); }
        for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + s * (0.85 + i * 0.6); blob(c, 50 + Math.cos(a) * 13, 48 + Math.sin(a) * 12, 3, 2.2, a, i, 0.1); }
      });
      stem(c, [[50, 76], [52, 88], [56, 98]], 3.4);
    },
    hibiscus(c) {   // five broad ruffled petals and a long column out of the middle
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2 + 0.3; cut(c, () => blob(c, 46 + Math.cos(a) * 19, 54 + Math.sin(a) * 19, 21, 17, a, i, 0.14)); blob(c, 46 + Math.cos(a) * 19, 54 + Math.sin(a) * 19, 19.5, 15.5, a, i, 0.14); }
      cut(c, () => { blob(c, 46, 54, 5, 5, 0, 1, 0); c.lineWidth = 5.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(46, 54); c.lineTo(74, 22); c.stroke(); });
      stem(c, [[46, 54], [60, 40], [72, 24]], 2.2);
      for (let i = 0; i < 6; i++) { const a = -Math.PI / 4 + (i - 2.5) * 0.45; blob(c, 74 + Math.cos(a) * 5, 22 + Math.sin(a) * 5, 1.9, 1.9, 0, i, 0); }
    },
    palm(c) {   // a leaning trunk and a crown of arching fronds
      stem(c, [[42, 98], [36, 66], [52, 34]], 5.5);
      for (let i = 0; i < 8; i++) { const a = -Math.PI + 0.15 + i / 7 * (Math.PI - 0.3) + Math.sin(i * 2.1) * 0.06, len = 34 + Math.sin(i * 1.7) * 5; leaf(c, 52, 32, len, 6, a + (a < -Math.PI / 2 ? -0.35 : 0.35) * 0.6, a < -Math.PI / 2 ? 0.35 : -0.35); }
      blob(c, 52, 36, 4, 4, 0, 1, 0); blob(c, 47, 38, 3.6, 3.6, 0, 2, 0); blob(c, 57, 38, 3.6, 3.6, 0, 3, 0);
    },
    passionflower(c) {   // a ring of petals, a fringe of fine threads, a crown at the centre
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; blob(c, 50 + Math.cos(a) * 28, 50 + Math.sin(a) * 28, 14, 6.5, a, i, 0.08); }
      cut(c, () => blob(c, 50, 50, 22, 22, 0, 1, 0));
      for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2 + 0.05, r = 18 + Math.sin(i * 2.7) * 1.5; stem(c, [[50 + Math.cos(a) * 7, 50 + Math.sin(a) * 7], [50 + Math.cos(a) * r, 50 + Math.sin(a) * r]], 1.2); }
      blob(c, 50, 50, 6, 6, 0, 1, 0.05);
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; leaf(c, 50, 50, 11, 2.6, a, 0); }
    },
    thistle(c) {   // a round prickled head under a tuft of spines, a jagged leaf below
      for (let i = 0; i < 17; i++) { const a = -Math.PI / 2 + (i - 8) * 0.1; stem(c, [[50, 46], [50 + Math.cos(a) * 26, 46 + Math.sin(a) * 26]], 2); }
      blob(c, 50, 52, 13, 11, 0, 1, 0.05);
      cut(c, () => { for (let r = 0; r < 3; r++) for (let k = -2; k <= 2; k++) blob(c, 50 + k * 5 + (r % 2) * 2.5, 48 + r * 5, 1.1, 1.1, 0, 1, 0); });
      stem(c, [[50, 62], [51, 80], [50, 98]], 3);
      for (const s of [-1, 1]) { leaf(c, 50, 82, 26, 6, -Math.PI / 2 + s * 1.05, s * 0.1); for (let k = 1; k <= 3; k++) leaf(c, 50 + s * k * 6, 82 - k * 3.5, 8, 2, -Math.PI / 2 + s * 0.35, 0); }
    },
    lavender(c) {   // three slender spikes of small florets
      [[[50, 96], [44, 56], [34, 12]], [[50, 96], [50, 54], [52, 8]], [[50, 96], [58, 58], [70, 16]]].forEach((P) => {
        stem(c, P, 1.8);
        for (let i = 0; i < 9; i++) { const t = 0.52 + i * 0.055, [x, y, a] = along(...P, Math.min(1, t)); for (const s of [-1, 1]) blob(c, x + Math.cos(a + s * 1.57) * 2.4, y + Math.sin(a + s * 1.57) * 2.4, 2.8 - i * 0.1, 2.2, a, i, 0.1); }
      });
      leaf(c, 50, 92, 22, 2.6, -Math.PI / 2 - 0.9, -0.1); leaf(c, 50, 92, 22, 2.6, -Math.PI / 2 + 0.9, 0.1);
    },
    pomegranate(c) {   // a round fruit with a crown at its top, a leaf on its stem
      blob(c, 50, 60, 29, 28, 0, 1, 0.03);
      for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.32; leaf(c, 50, 36, 13, 3.6, a, 0); }
      blob(c, 50, 34, 7, 4, 0, 2, 0.05);
      stem(c, [[44, 33], [38, 22], [30, 18]], 2); leaf(c, 36, 22, 22, 6, -2.7, 0.2);
    },
    rose(c) {   // a round bloom of wrapped petals on a short stem with two leaves
      stem(c, [[50, 96], [48, 80], [50, 66]], 2.8);
      leaf(c, 49, 84, 22, 7, -2.6, 0.25); leaf(c, 50, 78, 22, 7, -0.5, -0.25);
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + 0.6; blob(c, 50 + Math.cos(a) * 14, 42 + Math.sin(a) * 14, 15, 13, a, i, 0.08); }
      cut(c, () => { c.lineWidth = 2.2; c.lineCap = 'round'; c.beginPath(); for (let t = 0; t <= 1; t += 0.01) { const a = t * Math.PI * 4.4 + 1, r = 2 + t * 20; c.lineTo(50 + Math.cos(a) * r, 42 + Math.sin(a) * r * 0.9); } c.stroke(); });
    },
    jasmine(c) {   // small five-petalled stars, buds, and a pair of leaves
      const star = (x, y, s, r0) => { for (let i = 0; i < 5; i++) { const a = r0 + i / 5 * Math.PI * 2; leaf(c, x, y, 13 * s, 5 * s, a, 0.12); } cut(c, () => blob(c, x, y, 2 * s, 2 * s, 0, 1, 0)); };
      stem(c, [[50, 96], [46, 70], [40, 42]], 2); stem(c, [[47, 72], [58, 60], [64, 50]], 1.8); stem(c, [[47, 76], [42, 64], [30, 66]], 1.6);
      star(40, 36, 1.15, 0.2); star(65, 45, 1, 0.6); star(28, 63, 0.85, 0.1);
      leaf(c, 70, 18, 14, 3.4, -1.2, 0); leaf(c, 56, 22, 13, 3.2, -1.9, 0); stem(c, [[44, 40], [56, 30], [56, 24]], 1.4); stem(c, [[44, 40], [62, 30], [68, 20]], 1.4);
      leaf(c, 49, 84, 20, 6, -0.25, -0.2); leaf(c, 48, 88, 18, 5.5, Math.PI + 0.3, 0.2);
    },
    lotus(c) {   // tiers of pointed petals opening over the water
      blob(c, 50, 82, 40, 3.5, 0, 3, 0.15);
      [[1.35, 30, 10], [0.95, 36, 11], [0.5, 40, 12], [0, 44, 13]].forEach(([s, len, w]) => { for (const k of s ? [-1, 1] : [0]) petal(c, 50, 76, len, w, -Math.PI / 2 + k * s, -k * 0.12, 2); });
    },
    peepal(c) {   // a heart-shaped leaf drawn out into a long tip
      c.beginPath(); c.moveTo(50, 22);
      c.bezierCurveTo(28, 6, 6, 34, 24, 58); c.bezierCurveTo(34, 70, 46, 76, 51, 95);
      c.bezierCurveTo(55, 76, 66, 70, 76, 58); c.bezierCurveTo(94, 34, 72, 6, 50, 22); c.fill();
      cut(c, () => { c.lineWidth = 1.6; c.lineCap = 'round'; stem(c, [[50, 24], [50, 56], [51, 86]], 1.6); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const y = 30 + i * 11; c.beginPath(); c.moveTo(50, y); c.quadraticCurveTo(50 + s * 14, y - 2, 50 + s * (24 - i * 4), y - 9 + i); c.stroke(); } });
      stem(c, [[50, 24], [48, 14], [42, 4]], 2.4);
    },
    cherryBlossom(c) {   // five round petals, each notched at its tip, and fine stamens
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; blob(c, 50 + Math.cos(a) * 21, 50 + Math.sin(a) * 21, 17, 13, a, i, 0.05); }
      cut(c, () => { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; leaf(c, 50 + Math.cos(a) * 44, 50 + Math.sin(a) * 44, 9, 3.4, a + Math.PI, 0); } blob(c, 50, 50, 12, 12, 0, 1, 0); });
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + 0.3; stem(c, [[50, 50], [50 + Math.cos(a) * 9.5, 50 + Math.sin(a) * 9.5]], 1.1); blob(c, 50 + Math.cos(a) * 10.5, 50 + Math.sin(a) * 10.5, 1.7, 1.7, 0, i, 0); }
    },
    ginkgo(c) {   // a fan leaf split down its middle, on a long stalk
      c.beginPath(); c.moveTo(50, 70);
      for (let t = 0; t <= 1; t += 0.02) { const a = -Math.PI / 2 - 1.05 + t * 2.1, d = Math.abs(t - 0.5), r = 42 + Math.sin(t * 22) * 1.2 - (d < 0.05 ? (0.05 - d) * 300 : 0); c.lineTo(50 + Math.cos(a) * r, 68 + Math.sin(a) * r); }
      c.closePath(); c.fill();
      cut(c, () => { c.lineWidth = 0.9; for (let i = 1; i < 12; i++) { if (i === 6) continue; const a = -Math.PI / 2 - 0.95 + i / 12 * 1.9; c.beginPath(); c.moveTo(50 + Math.cos(a) * 12, 68 + Math.sin(a) * 12); c.lineTo(50 + Math.cos(a) * 38, 68 + Math.sin(a) * 38); c.stroke(); } });
      stem(c, [[50, 66], [51, 82], [56, 98]], 2.6);
    },
    bamboo(c) {   // two jointed canes and narrow leaves at their joints
      stem(c, [[38, 98], [38, 50], [40, 6]], 8.5); stem(c, [[62, 98], [63, 60], [66, 22]], 7.5);
      cut(c, () => { c.lineWidth = 1.6; [[38, 80], [38, 56], [39, 32], [62, 78], [63, 52]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x + 6, y); c.stroke(); }); });
      leaf(c, 39, 32, 30, 4.4, -0.55, 0.12); leaf(c, 39, 32, 26, 4, -2.7, -0.12); leaf(c, 38, 56, 24, 4, Math.PI - 0.35, -0.1);
      leaf(c, 64, 52, 28, 4.2, -0.35, 0.12); leaf(c, 65, 34, 26, 4, -1.0, 0.1); leaf(c, 63, 78, 22, 3.8, 0.2, -0.1);
    },
    frangipani(c) {   // five rounded petals turning like a pinwheel
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2, o = a + 0.55; cut(c, () => blob(c, 50 + Math.cos(o) * 18, 50 + Math.sin(o) * 18, 23, 12.5, a + 1.0, i, 0.05)); blob(c, 50 + Math.cos(o) * 18, 50 + Math.sin(o) * 18, 21.5, 11, a + 1.0, i, 0.05); }
      cut(c, () => blob(c, 50, 50, 4.5, 4.5, 0, 1, 0));
    },
    protea(c) {   // a dome ringed by tall pointed bracts, on a stout stem
      stem(c, [[50, 98], [49, 86], [50, 74]], 4.4); leaf(c, 49, 90, 24, 6, -2.5, 0.2); leaf(c, 50, 86, 22, 6, -0.6, -0.2);
      blob(c, 50, 46, 15, 20, 0, 1, 0.05);
      [[1.15, 30, 8], [0.75, 38, 9], [0.38, 44, 9]].forEach(([s, len, w]) => { for (const k of [-1, 1]) petal(c, 50, 76, len, w, -Math.PI / 2 + k * s, -k * 0.2, 2); });
      cut(c, () => { for (let r = 0; r < 4; r++) for (let k = -1; k <= 1; k++) blob(c, 50 + k * 6 + (r % 2) * 3 - 1.5, 34 + r * 6, 1.1, 1.1, 0, 1, 0); });
    },
    baobab(c) {   // a broad bottle trunk and short crooked branches
      c.beginPath(); c.moveTo(30, 92); c.bezierCurveTo(26, 70, 36, 52, 38, 38); c.lineTo(62, 38); c.bezierCurveTo(64, 52, 74, 70, 70, 92); c.closePath(); c.fill();
      [[[42, 40], [32, 30], [20, 26]], [[46, 38], [40, 24], [34, 12]], [[50, 38], [52, 22], [50, 8]], [[55, 38], [62, 24], [68, 12]], [[58, 40], [70, 30], [82, 26]]].forEach((P) => stem(c, P, 4.2));
      [[20, 26, 14, 20], [34, 12, 28, 6], [68, 12, 74, 6], [82, 26, 88, 20], [50, 8, 56, 4]].forEach(([x, y, u, v]) => stem(c, [[x, y], [u, v]], 2.2));
      blob(c, 50, 93, 36, 3.5, 0, 3, 0.2);
    },
    eucalyptus(c) {   // round coin leaves, one either side, down a hanging stem
      const P = [[40, 2], [66, 46], [46, 98]];
      for (let i = 0; i < 5; i++) { const [x, y, a] = along(...P, 0.1 + i * 0.2), s = i % 2 ? 1 : -1, r = 10.5 - i * 0.7; blob(c, x + Math.cos(a + s * 1.57) * (r + 2), y + Math.sin(a + s * 1.57) * (r + 2), r, r * 0.9, a, i, 0.04); blob(c, x - Math.cos(a + s * 1.57) * (r * 0.8 + 2), y - Math.sin(a + s * 1.57) * (r * 0.8 + 2), r * 0.8, r * 0.72, a, i + 3, 0.04); }
      cut(c, () => stem(c, P, 4.4)); stem(c, P, 1.8);
    },
    wattle(c) {   // fluffy round blossoms along a bowed sprig, with slender leaves
      const P = [[18, 92], [36, 40], [86, 18]];
      stem(c, P, 2.2);
      for (let i = 1; i < 9; i++) { const [x, y, a] = along(...P, i / 9.5), s = i % 2 ? 1 : -1, d = 10; stem(c, [[x, y], [x + Math.cos(a + s * 1.2) * d, y + Math.sin(a + s * 1.2) * d]], 1.1); blob(c, x + Math.cos(a + s * 1.2) * (d + 4), y + Math.sin(a + s * 1.2) * (d + 4), 5.4, 5.4, 0, i, 0.28); }
      leaf(c, 24, 80, 28, 3, -2.3, 0.15); leaf(c, 30, 64, 26, 3, 0.1, -0.15); leaf(c, 60, 28, 24, 2.8, -1.3, 0.1);
    },
    banksia(c) {   // an upright spike of tight flowers and saw-edged leaves
      blob(c, 50, 42, 13, 30, 0, 1, 0.03);
      cut(c, () => { for (let r = 0; r < 11; r++) for (let k = -2; k <= 2; k++) { const y = 18 + r * 4.8, w = Math.sqrt(Math.max(0, 1 - ((y - 42) / 30) ** 2)) * 11; if (Math.abs(k * 4.6 + (r % 2) * 2.3) < w) blob(c, 50 + k * 4.6 + (r % 2) * 2.3, y, 1.2, 0.9, 0, 1, 0); } });
      stem(c, [[50, 72], [50, 86], [50, 98]], 4);
      for (const s of [-1, 1]) { leaf(c, 50, 78, 36, 6, -Math.PI / 2 + s * 1.1, -s * 0.1); cut(c, () => { for (let k = 0; k < 5; k++) { const d = 8 + k * 5.4, x = 50 + Math.cos(-Math.PI / 2 + s * 1.1) * d, y = 78 + Math.sin(-Math.PI / 2 + s * 1.1) * d; blob(c, x + s * 2 + 3.2, y + 5, 2.2, 2.2, 0, 1, 0); } }); }
    },
    koru(c) {   // a fern frond still curled at its tip, unrolling
      c.lineCap = 'round';
      for (let t = 0; t <= 1; t += 0.006) { const a = t * Math.PI * 3.1, r = 3 + t * 24, x = 54 + Math.cos(a + 0.6) * r, y = 34 + Math.sin(a + 0.6) * r * 0.95, w = 2 + t * 4; c.beginPath(); c.arc(x, y, w, 0, Math.PI * 2); c.fill(); }
      const end = [54 + Math.cos(Math.PI * 3.1 + 0.6) * 27, 34 + Math.sin(Math.PI * 3.1 + 0.6) * 27 * 0.95];
      stem(c, [end, [end[0] - 2, 72], [46, 98]], 6);
      for (let i = 0; i < 4; i++) { const y = 66 + i * 7; leaf(c, end[0] - 1, y, 16 - i * 2, 3.4, Math.PI + 0.5, 0.2); leaf(c, end[0] - 1, y, 16 - i * 2, 3.4, -0.5 + 0.0, -0.2); }
    },
    edelweiss(c) {   // a star of woolly pointed bracts around a cluster of small heads
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 - Math.PI / 2 + Math.sin(i * 1.9) * 0.08; leaf(c, 50, 50, 38 + Math.sin(i * 2.3) * 5, 10, a, 0.04); }
      cut(c, () => blob(c, 50, 50, 15, 15, 0, 1, 0.06));
      [[50, 50], [43, 45], [57, 45], [44, 56], [56, 56], [50, 41], [50, 59]].forEach(([x, y], i) => { cut(c, () => blob(c, x, y, 5.2, 5.2, 0, i, 0.1)); blob(c, x, y, 4, 4, 0, i, 0.1); });
    },
    heliconia(c) {   // lobster-claw bracts stepping up a zigzag stem
      const pts = [];
      for (let i = 0; i < 6; i++) pts.push([50 + (i % 2 ? 4 : -4), 88 - i * 13]);
      stem(c, [[50, 98], ...pts], 2.6);
      pts.forEach(([x, y], i) => { const s = i % 2 ? 1 : -1; leaf(c, x, y, 28 - i * 2.6, 7.5 - i * 0.5, s > 0 ? -0.35 : -Math.PI + 0.35, s * 0.28); });
    },
    pineapple(c) {   // a scaled fruit under a crown of stiff leaves
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.2, len = 30 - Math.abs(i - 4) * 2.5; leaf(c, 50, 42, len, 4, a, (i - 4) * 0.03); }
      blob(c, 50, 66, 19, 27, 0, 2, 0.03);
      cut(c, () => { c.lineWidth = 1.4; for (let k = -4; k <= 4; k++) { c.beginPath(); c.moveTo(30 + k * 9, 40); c.lineTo(70 + k * 9, 94); c.stroke(); c.beginPath(); c.moveTo(70 + k * 9, 40); c.lineTo(30 + k * 9, 94); c.stroke(); } });
    },
    banana(c) {   // a long paddle leaf, torn along its veins by the wind
      leaf(c, 18, 90, 84, 18, -0.95, 0.06);
      cut(c, () => {
        stem(c, [[20, 88], [46, 52], [66, 22]], 1.6);
        c.lineWidth = 1.6;
        for (let i = 0; i < 6; i++) { const t = 0.25 + i * 0.11, x = 18 + Math.cos(-0.95) * 84 * t, y = 90 + Math.sin(-0.95) * 84 * t, s = i % 2 ? 1 : -1; c.beginPath(); c.moveTo(x + s * 4, y + 3); c.lineTo(x + s * 16 + 6, y + 12 * s * 0.4 + 6); c.stroke(); }
      });
      stem(c, [[18, 90], [14, 96]], 3);
    },
    pitcher(c) {   // a pitcher plant's cup on its tendril, lid raised
      stem(c, [[22, 8], [14, 26], [30, 36], [40, 44]], 2);
      blob(c, 52, 64, 16, 27, 0.08, 2, 0.04);
      cut(c, () => blob(c, 52, 40, 11, 4.2, 0.08, 1, 0));
      c.lineWidth = 2.6; c.strokeStyle = '#000'; c.beginPath(); c.ellipse(52, 40, 12.5, 5, 0.08, 0, Math.PI * 2); c.stroke();
      blob(c, 60, 28, 12, 5.5, -0.4, 3, 0.06);
      stem(c, [[56, 36], [58, 32]], 2);
    },
    aloe(c) {   // thick toothed leaves, and a spike of tubular flowers
      stem(c, [[56, 80], [60, 46], [62, 10]], 2.2);
      for (let i = 0; i < 9; i++) { const y = 12 + i * 4.2; leaf(c, 62, y, 9, 2.4, Math.PI / 2 + 0.25, 0); }
      const n = 7;
      for (let i = 0; i < n; i++) { const u = i / (n - 1), a = -Math.PI + 0.35 + u * (Math.PI - 0.7), len = 26 + Math.sin(u * Math.PI) * 14; petal(c, 50, 88, len, 7.5, a, (0.5 - u) * 0.35, 1.6); }
      cut(c, () => { for (let i = 0; i < n; i++) { const u = i / (n - 1), a = -Math.PI + 0.35 + u * (Math.PI - 0.7), len = 26 + Math.sin(u * Math.PI) * 14; for (let k = 1; k < 4; k++) { const d = len * k / 4.4, x = 50 + Math.cos(a) * d, y = 88 + Math.sin(a) * d; blob(c, x + Math.cos(a + 1.57) * 6.5, y + Math.sin(a + 1.57) * 6.5, 1.3, 1.3, 0, k, 0); } } });
      blob(c, 50, 89, 24, 3.5, 0, 3, 0.2);
    },
    birdOfParadise(c) {   // a beaked bract with a crest of pointed petals
      stem(c, [[30, 62], [36, 80], [40, 98]], 3.4);
      leaf(c, 22, 60, 62, 9, -0.12, 0.16);
      [[-1.45, 32], [-1.12, 36], [-0.82, 30]].forEach(([a, len]) => leaf(c, 48, 54, len, 5, a, 0.05));
      leaf(c, 52, 54, 28, 2.6, -0.45, -0.05);
      leaf(c, 40, 92, 30, 7, -2.4, 0.2);
    },
    kangarooPaw(c) {   // fuzzy curled flowers, like paws, at the ends of a branching stem
      stem(c, [[50, 98], [50, 60], [48, 30]], 2.6);
      [[[50, 56], [36, 44], [30, 34]], [[49, 44], [62, 34], [70, 26]], [[48, 32], [44, 20], [40, 12]]].forEach((P) => {
        stem(c, P, 2); const [x, y] = P[2], a = Math.atan2(P[2][1] - P[1][1], P[2][0] - P[1][0]);
        for (let k = 0; k < 3; k++) { const ox = x + Math.cos(a + (k - 1) * 0.5) * 2, oy = y + Math.sin(a + (k - 1) * 0.5) * 2; leaf(c, ox, oy, 14, 3.6, a + (k - 1) * 0.35, 0.35); }
      });
      leaf(c, 50, 96, 34, 3.2, -Math.PI / 2 - 0.5, -0.1); leaf(c, 50, 96, 30, 3.2, -Math.PI / 2 + 0.55, 0.1);
    },
    pohutukawa(c) {   // brushes of fine stamens at the tips, two leathery leaves
      stem(c, [[50, 98], [48, 74], [50, 60]], 3);
      leaf(c, 49, 80, 24, 7, -2.6, 0.15); leaf(c, 49, 76, 24, 7, -0.55, -0.15);
      [[50, 40, 15], [26, 52, 11], [74, 50, 11]].forEach(([x, y, r], i) => {
        if (i) stem(c, [[50, 62], [x, y]], 2);
        for (let k = 0; k < 22; k++) { const a = k / 22 * Math.PI * 2 + i, rr = r + Math.sin(k * 2.7) * 1.5; stem(c, [[x, y], [x + Math.cos(a) * rr, y + Math.sin(a) * rr]], 1.1); blob(c, x + Math.cos(a) * (rr + 1.4), y + Math.sin(a) * (rr + 1.4), 1.5, 1.5, 0, k, 0); }
        blob(c, x, y, r * 0.3, r * 0.3, 0, i, 0.1);
      });
    },
    kowhai(c) {   // curved hanging flowers along an arching branch, small leaflets
      const P = [[12, 30], [50, 12], [90, 30]];
      stem(c, P, 2.4);
      for (let i = 0; i < 6; i++) { const [x, y] = along(...P, 0.12 + i * 0.15); stem(c, [[x, y], [x + 1, y + 6]], 1.4); leaf(c, x + 1, y + 6, 24 - Math.abs(i - 2.5) * 2, 5.5, Math.PI / 2 + 0.2, -0.3); }
      const Q = [[30, 26], [24, 60], [16, 92]];
      stem(c, Q, 1.4);
      for (let i = 1; i < 7; i++) { const [x, y, a] = along(...Q, i / 7); blob(c, x - 4, y, 3.2, 2.2, a + 1.2, i, 0.08); blob(c, x + 4, y, 3.2, 2.2, a - 1.2, i + 2, 0.08); }
    },
    tiare(c) {   // seven narrow petals turning like a pinwheel
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 - Math.PI / 2, o = a + 0.45; cut(c, () => blob(c, 50 + Math.cos(o) * 21, 50 + Math.sin(o) * 21, 21, 8, a + 0.9, i, 0.05)); blob(c, 50 + Math.cos(o) * 21, 50 + Math.sin(o) * 21, 19.5, 6.8, a + 0.9, i, 0.05); }
      cut(c, () => blob(c, 50, 50, 5, 5, 0, 1, 0));
      blob(c, 50, 50, 2.4, 2.4, 0, 2, 0);
    },
    arcticPoppy(c) {   // a small round cup on a fine stem, a nodding bud beside it
      stem(c, [[46, 98], [44, 70], [48, 44]], 1.8);
      for (const a of [-0.9, 0.9]) blob(c, 48 + Math.sin(a) * 12, 32 - Math.cos(a) * 5, 12, 14, a * 0.7, 2, 0.08);
      cut(c, () => blob(c, 48, 30, 13, 16, 0, 3, 0.06)); blob(c, 48, 30, 11.5, 14.5, 0, 3, 0.06);
      stem(c, [[45, 82], [60, 60], [72, 58], [74, 66]], 1.6); blob(c, 74, 70, 4.2, 6, 0.2, 1, 0.05);
      for (let i = 0; i < 4; i++) leaf(c, 46, 96, 16 + i * 2, 3.6, -Math.PI / 2 + (i - 1.5) * 0.6, 0);
    },
    cloudberry(c) {   // one round berry of many beads, beside a lobed leaf
      stem(c, [[40, 98], [40, 70], [34, 50]], 2.2);
      for (let r = 0; r < 4; r++) for (let k = 0; k <= r + 2; k++) { const x = 34 - (r + 2) * 4 + k * 8, y = 26 + r * 6.5; blob(c, x, y, 4.4, 4.2, 0, r * 3 + k, 0.08); }
      leaf(c, 30, 46, 10, 3, -2.4, 0); leaf(c, 38, 46, 10, 3, -0.7, 0);
      stem(c, [[40, 88], [58, 78], [64, 68]], 1.8);
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.62; blob(c, 66 + Math.cos(a) * 12, 58 + Math.sin(a) * 12, 9, 7, a, i, 0.14); }
      blob(c, 66, 60, 9, 9, 0, 1, 0.1);
    },
    gentian(c) {   // a deep trumpet opening into five points
      stem(c, [[50, 98], [50, 90], [50, 82]], 3);
      leaf(c, 50, 92, 22, 7, -2.6, 0.15); leaf(c, 50, 92, 22, 7, -0.55, -0.15);
      c.beginPath(); c.moveTo(44, 84); c.bezierCurveTo(40, 66, 34, 50, 28, 36); c.lineTo(72, 36); c.bezierCurveTo(66, 50, 60, 66, 56, 84); c.closePath(); c.fill();
      for (let i = 0; i < 5; i++) { const x = 28 + i * 11; leaf(c, x, 38, 14, 5.5, -Math.PI / 2 + (i - 2) * 0.32, 0); }
      cut(c, () => { c.lineWidth = 1.1; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(50, 80); c.lineTo(28 + i * 8.8, 40); c.stroke(); } });
    },
    mango(c) {   // a leaning fruit on its stalk, long pointed leaves above
      stem(c, [[40, 8], [44, 22], [48, 36]], 2);
      leaf(c, 44, 22, 36, 6, -0.45, -0.1); leaf(c, 43, 18, 34, 6, -2.5, 0.12); leaf(c, 44, 26, 30, 5.5, 0.2, -0.15);
      blob(c, 54, 66, 21, 28, -0.45, 2, 0.04);
      blob(c, 46, 42, 6, 6, 0, 1, 0.05);
    },
    fig(c) {   // a broad lobed leaf, and a ripe fig on the branch
      blob(c, 46, 52, 18, 18, 0, 1, 0.05);
      blob(c, 46, 26, 12, 17, 0, 2, 0.08); blob(c, 24, 38, 11, 15, -0.75, 3, 0.08); blob(c, 68, 38, 11, 15, 0.75, 4, 0.08); blob(c, 28, 62, 10, 11, -0.5, 5, 0.08); blob(c, 64, 62, 10, 11, 0.5, 6, 0.08);
      cut(c, () => { c.lineWidth = 1.3; [[46, 14], [16, 32], [76, 32], [22, 66], [70, 66]].forEach(([x, y]) => { c.beginPath(); c.moveTo(46, 66); c.quadraticCurveTo((46 + x) / 2, (66 + y) / 2 + 4, x * 0.8 + 46 * 0.2, y * 0.8 + 66 * 0.2); c.stroke(); }); });
      stem(c, [[46, 66], [48, 82], [44, 98]], 2.6);
      stem(c, [[48, 84], [66, 80], [76, 78]], 1.8); blob(c, 80, 84, 7.5, 9, -0.4, 2, 0.05); blob(c, 77, 75, 2, 2, 0, 1, 0);
    },
    // Three lines, as a menu's mark, found in nature: for the phone's menu.
    // Each line a little different from the others (length, lean, sway), so
    // they read as grown rather than ruled.
    reeds(c) {   // three long blades, swaying, tapering to their tips
      [[14, 27, 74, -0.03, 0.12], [20, 50, 66, 0.02, -0.16], [11, 73, 78, -0.01, 0.1]].forEach(([x, y, len, a, b]) => leaf(c, x, y, len, 6, a, b));
    },
    twigs(c) {   // three crooked twigs, a bud and a small leaf on each
      [[[12, 29], [44, 21], [88, 28]], [[16, 52], [52, 57], [84, 48]], [[12, 74], [48, 70], [86, 77]]].forEach((P, i) => {
        stem(c, P, 4.6 - i * 0.3);
        const [x, y, a] = along(...P, 0.35 + i * 0.12); leaf(c, x, y, 13, 4, a - 0.9 * (i % 2 ? -1 : 1), 0.2);
        blob(c, P[2][0], P[2][1], 3.4, 3, 0, i, 0.15);
      });
    },
    pods(c) {   // three pea pods, curved, each with its seeds showing
      [[50, 27, 37, 0.06, 1], [47, 51, 32, -0.08, 2], [52, 74, 35, 0.04, 3]].forEach(([x, y, w, r, k]) => {
        leaf(c, x - w, y, w * 2, 9, r, r > 0 ? -0.08 : 0.08);
        cut(c, () => { for (let n = 0; n < 5; n++) blob(c, x - w * 0.62 + n * w * 0.31, y + Math.sin(n * 1.3 + k) * 0.8, 2.9, 2.6, 0, n, 0.1); });
        for (let n = 0; n < 5; n++) blob(c, x - w * 0.62 + n * w * 0.31, y + Math.sin(n * 1.3 + k) * 0.8, 1.9, 1.8, 0, n, 0.1);
        stem(c, [[x + w, y + r * w], [x + w + 4, y - 3], [x + w + 2, y - 7]], 1.6);
      });
    },
    flatStones(c) {   // three flat river stones, none quite level
      [[50, 27, 31, 8.5, -0.04], [47, 50, 37, 9.5, 0.03], [53, 73, 33, 8.5, -0.02]].forEach(([x, y, w, h, r], i) => blob(c, x, y, w, h, r, i * 2 + 1, 0.16));
    },
    ripples(c) {   // three ripples, thick in the middle, thinning to their ends
      [[27, 0.9, 0], [50, 1.1, 2], [73, 0.8, 4]].forEach(([y, amp, ph]) => {
        for (let x = 12; x <= 88; x += 1) { const u = (x - 12) / 76, w = 1 + Math.sin(u * Math.PI) * 3.4; c.beginPath(); c.arc(x, y + Math.sin((x + ph * 7) / 8.5) * 3 * amp, w, 0, Math.PI * 2); c.fill(); }
      });
    },
    willow(c) {   // three slender willow leaves, bowed this way and that
      [[13, 28, 72, -0.06, 0.16], [17, 50, 70, 0.04, -0.2], [10, 72, 78, -0.02, 0.14]].forEach(([x, y, len, a, b]) => { leaf(c, x, y, len, 9, a, b); cut(c, () => stem(c, [[x + 4, y + a * 4], [x + len * 0.5, y + b * len * 0.5 + a * len * 0.5], [x + len - 8, y + a * len]], 0.9)); });
    },
  };
  // The site's own shapes come first; each wild plant is added after them.
  const BASE = EMBLEMS.length;
  // Fish and other creatures of each part of the world, drawn in the same
  // hand as the plants: a fish is a body, a tail, fins, an eye and gill cut
  // in, with each kind's own marks (spots, bands, whiskers, spines).
  function fish(c, o) {
    const { L = 62, H = 15, x = 55, y = 50, tail = 'fork', seed = 1 } = o, nose = x + L / 2, back = x - L / 2;
    // Fins under the body, so the body sits over their roots.
    if (o.dorsal !== 0) leaf(c, x + L * (o.dx ?? 0.08), y - H * 0.7, H * (o.dorsal || 1) * 1.15, H * 0.42, -Math.PI / 2 - (o.sweep ?? 0.85), 0.25);
    if (o.anal !== 0) leaf(c, x - L * 0.12, y + H * 0.7, H * (o.anal || 0.75), H * 0.32, Math.PI / 2 + (o.sweep ?? 0.85), -0.25);
    if (o.second) leaf(c, x - L * 0.26, y - H * 0.6, H * 0.6, H * 0.22, -Math.PI / 2 - 1, 0.2);
    // The tail.
    const tl = L * (o.tl || 0.3);
    if (tail === 'fork') { leaf(c, back + 5, y, tl, H * 0.42, Math.PI - 0.55, -0.12); leaf(c, back + 5, y, tl, H * 0.42, Math.PI + 0.55, 0.12); }
    else if (tail === 'fan') { for (const a of [-0.5, -0.17, 0.17, 0.5]) leaf(c, back + 6, y, tl * (1.05 - Math.abs(a) * 0.3), H * 0.36, Math.PI + a, a * 0.4); }
    else if (tail === 'round') blob(c, back - tl * 0.05, y, tl * 0.55, H * 0.75, 0, seed + 3, 0.08);
    else if (tail === 'trail') { leaf(c, back + 6, y, tl * 1.2, H * 0.5, Math.PI - 0.35, -0.3); leaf(c, back + 6, y, tl * 1.1, H * 0.45, Math.PI + 0.3, 0.3); }
    // The body: fuller toward the head, drawn out toward the tail.
    blob(c, x + L * 0.06, y, L * 0.44, H, o.tilt || 0, seed, 0.05);
    leaf(c, x + L * 0.1, y, L * 0.55, H * 0.85, Math.PI, 0);
    if (o.hump) blob(c, x + L * 0.05, y - H * 0.5, L * 0.22, H * 0.6, -0.15, seed + 2, 0.06);
    cut(c, () => {
      // Eye, gill line, then the kind's marks.
      blob(c, nose - L * 0.13, y - H * 0.25, 2.3, 2.3, 0, 1, 0);
      c.lineWidth = 1.4; c.lineCap = 'round'; c.beginPath();
      for (let t = 0; t <= 1; t += 0.1) { const a = -0.9 + t * 1.8; c.lineTo(nose - L * 0.26 + Math.cos(a) * -H * 0.25, y + Math.sin(a) * H * 0.6); }
      c.stroke();
      (o.spots || []).forEach(([u, v, r]) => blob(c, x + u * L / 2, y + v * H, r, r, 0, u * 9, 0.1));
      (o.bands || []).forEach((u) => stem(c, [[x + u * L / 2, y - H * 1.1], [x + u * L / 2 + 2, y], [x + u * L / 2, y + H * 1.1]], 2.2));
      if (o.lateral) stem(c, [[back + 8, y + 1], [x, y - 1], [nose - L * 0.3, y - 2]], 1.2);
    });
    if (o.pec !== 0) leaf(c, nose - L * 0.3, y + H * 0.25, H * (o.pec || 0.6), H * 0.24, Math.PI * 0.82, 0.2);
    if (o.whiskers) { stem(c, [[nose - 2, y + 2], [nose + 6, y + 8], [nose + 4, y + 18]], 1.4); stem(c, [[nose - 3, y + 3], [nose + 2, y + 12], [nose - 4, y + 20]], 1.2); }
    if (o.barbels) { stem(c, [[nose - 1, y + 1], [nose + 5, y + 5]], 1.2); }
    if (o.jaw) leaf(c, nose - 6, y + H * 0.15, 10, 3, 0.5, -0.3);
    if (o.spines) for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; leaf(c, x + L * 0.06 + Math.cos(a) * L * 0.42, y + Math.sin(a) * H * 0.95, 6, 1.8, a, 0); }
  }
  Object.assign(PLANTS, {
    lakeTrout(c) { fish(c, { L: 66, H: 13, seed: 2, spots: [[0.1, -0.4, 1.4], [0.35, -0.5, 1.3], [-0.15, -0.3, 1.3], [-0.4, -0.2, 1.2], [0.2, 0.15, 1.2], [-0.25, 0.25, 1.1], [0.5, -0.1, 1.1]], second: 1 }); },
    salmon(c) { fish(c, { L: 70, H: 14, seed: 4, jaw: 1, hump: 1, tl: 0.26, spots: [[-0.2, -0.45, 1.3], [-0.45, -0.25, 1.2], [0.05, -0.55, 1.2]], second: 1, lateral: 1 }); },
    sardine(c) { fish(c, { L: 66, H: 11, seed: 5, dorsal: 0.8, anal: 0.5, lateral: 1, spots: [[0.42, -0.2, 1.3], [0.28, -0.25, 1.1], [0.14, -0.28, 1]] }); },
    herring(c) { fish(c, { L: 68, H: 12.5, seed: 6, dorsal: 0.85, anal: 0.5, tl: 0.33, lateral: 1 }); },
    catfish(c) { fish(c, { L: 68, H: 12, seed: 7, tail: 'round', tl: 0.24, dorsal: 0.8, anal: 1.1, sweep: 1.2, whiskers: 1 }); },
    angelfish(c) { fish(c, { L: 44, H: 21, x: 58, seed: 8, tail: 'fan', tl: 0.5, dorsal: 1.45, anal: 1.35, sweep: 1.1, dx: -0.05, bands: [0.15, -0.3] }); },
    piranha(c) { fish(c, { L: 56, H: 20, seed: 9, tl: 0.32, dorsal: 0.8, anal: 0.9, jaw: 1, spots: [[0.1, -0.3, 1.2], [-0.15, -0.1, 1.2], [0.25, 0.1, 1.1], [-0.3, 0.2, 1.1], [0, 0.35, 1.1]] }); },
    koi(c) { fish(c, { L: 64, H: 15, seed: 10, tail: 'trail', tl: 0.32, dorsal: 1.4, pec: 1.2, barbels: 1, spots: [[0.15, -0.3, 4.5], [-0.25, 0.1, 3.8]] }); },
    carp(c) { fish(c, { L: 64, H: 17, seed: 11, tl: 0.3, dorsal: 1.2, barbels: 1, lateral: 1 }); },
    clownfish(c) { fish(c, { L: 54, H: 17, seed: 12, tail: 'round', tl: 0.28, dorsal: 1.1, anal: 0.9, sweep: 1, bands: [0.48, 0.0, -0.5] }); },
    tilapia(c) { fish(c, { L: 58, H: 19, seed: 13, tail: 'round', tl: 0.26, dorsal: 1.3, anal: 1, sweep: 1.15, bands: [0.3, -0.05, -0.35] }); },
    barramundi(c) { fish(c, { L: 68, H: 15, seed: 14, tail: 'round', tl: 0.24, hump: 1, second: 1, jaw: 1, lateral: 1 }); },
    snapper(c) { fish(c, { L: 60, H: 18, seed: 15, tl: 0.3, dorsal: 1.2, hump: 1, spots: [[0.1, -0.35, 1.3], [-0.12, -0.25, 1.2], [-0.32, -0.1, 1.1], [0.3, -0.45, 1.1]] }); },
    pufferfish(c) { fish(c, { L: 46, H: 21, x: 56, seed: 16, tail: 'fan', tl: 0.35, dorsal: 0.5, anal: 0.5, spines: 1, spots: [[0.1, -0.4, 1.5], [-0.2, -0.3, 1.4], [0.25, 0.2, 1.3], [-0.15, 0.25, 1.4]] }); },
    arcticChar(c) { fish(c, { L: 68, H: 13, seed: 17, second: 1, spots: [[0.15, -0.2, 1.6], [-0.1, 0.1, 1.5], [-0.35, -0.15, 1.5], [0.38, 0.05, 1.4], [-0.5, 0.1, 1.2]] }); },
    monarchButterfly(c) {   // four wings, veined and dotted at the edges, about a slim body
      blob(c, 34, 38, 22, 15, -0.55, 1, 0.08); blob(c, 66, 38, 22, 15, 0.55, 2, 0.08);
      blob(c, 38, 64, 15, 12, 0.5, 3, 0.08); blob(c, 62, 64, 15, 12, -0.5, 4, 0.08);
      cut(c, () => {
        for (const s of [-1, 1]) {
          [[-0.9, 30], [-0.45, 34], [-0.05, 30]].forEach(([a, r]) => stem(c, [[50 + s * 4, 44], [50 + s * (6 + Math.cos(a) * r * 0.5), 44 + Math.sin(a) * r * 0.5], [50 + s * Math.cos(a) * r, 44 + Math.sin(a) * r]], 1.4));
          [[0.5, 22], [1.0, 20]].forEach(([a, r]) => stem(c, [[50 + s * 4, 52], [50 + s * Math.cos(a) * r, 52 + Math.sin(a) * r]], 1.3));
          for (let i = 0; i < 6; i++) { const a = -1.3 + i * 0.32; blob(c, 50 + s * (Math.cos(a) * 36 - 2), 40 + Math.sin(a) * 22, 1.3, 1.3, 0, i, 0); }
        }
        stem(c, [[50, 24], [50, 80]], 7);
      });
      stem(c, [[50, 30], [50, 76]], 4.4); blob(c, 50, 27, 3.4, 3.4, 0, 1, 0);
      stem(c, [[49, 25], [44, 14], [40, 10]], 1.2); stem(c, [[51, 25], [56, 14], [60, 10]], 1.2);
    },
    dragonfly(c) {   // a long body, a round head, two pairs of long veined wings
      for (const s of [-1, 1]) { leaf(c, 50, 33, 42, 8.5, s > 0 ? -0.2 : Math.PI + 0.2, s * 0.1); leaf(c, 50, 39, 38, 7.5, s > 0 ? 0.25 : Math.PI - 0.25, -s * 0.1); }
      cut(c, () => { for (const s of [-1, 1]) { stem(c, [[52 * 1, 33], [50 + s * 36, 33 - 6]], 1.1); stem(c, [[50, 39], [50 + s * 32, 39 + 8]], 1.1); } stem(c, [[50, 22], [50, 94]], 7); });
      stem(c, [[50, 30], [51, 62], [50, 94]], 4); blob(c, 50, 24, 5.5, 4.6, 0, 2, 0.05);
    },
    snail(c) {   // a coiled shell on a long soft body, two feelers raised
      stem(c, [[14, 80], [48, 82], [80, 76]], 10); stem(c, [[78, 78], [84, 66], [86, 62]], 7);
      stem(c, [[84, 64], [86, 52], [88, 46]], 1.6); stem(c, [[86, 64], [92, 54], [97, 52]], 1.5);
      cut(c, () => blob(c, 44, 52, 26, 25, 0, 2, 0.04));
      blob(c, 44, 52, 24, 23, 0, 2, 0.04);
      cut(c, () => { c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); for (let t = 0; t <= 1; t += 0.01) { const a = t * Math.PI * 4.4, r = 2 + t * 19; c.lineTo(44 + Math.cos(a) * r, 52 + Math.sin(a) * r * 0.95); } c.stroke(); });
    },
    starfish(c) {   // five tapering arms about a soft heart, dotted
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5 + Math.sin(i * 2.1) * 0.06; leaf(c, 50 + Math.cos(a) * 4, 52 + Math.sin(a) * 4, 42 + Math.sin(i * 1.7) * 3, 14, a, 0.12 * Math.sin(i * 3)); }
      blob(c, 50, 52, 13, 13, 0, 3, 0.08);
      cut(c, () => { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; for (let j = 1; j < 5; j++) blob(c, 50 + Math.cos(a) * (6 + j * 7), 52 + Math.sin(a) * (6 + j * 7), 1.5 - j * 0.15, 1.5 - j * 0.15, 0, j, 0); } blob(c, 50, 52, 2, 2, 0, 1, 0); });
    },
    scallop(c) {   // a ribbed fan with a scalloped edge, two small ears at the hinge
      c.beginPath(); c.moveTo(50, 82); c.arc(50, 82, 42, -Math.PI + 0.32, -0.32); c.closePath(); c.fill();
      for (let i = 0; i <= 10; i++) { const a = -Math.PI + 0.32 + i / 10 * (Math.PI - 0.64); blob(c, 50 + Math.cos(a) * 41, 82 + Math.sin(a) * 41, 5.2, 5.2, 0, i, 0.05); }
      blob(c, 38, 84, 9, 5.5, 0.15, 3, 0.06); blob(c, 62, 84, 9, 5.5, -0.15, 4, 0.06);
      cut(c, () => { for (let i = 1; i < 10; i++) { const a = -Math.PI + 0.32 + i / 10 * (Math.PI - 0.64); stem(c, [[50 + Math.cos(a) * 7, 80 + Math.sin(a) * 7], [50 + Math.cos(a) * 40, 82 + Math.sin(a) * 40]], 1.8); } });
    },
    hummingbird(c) {   // a small body tilted up, a long needle beak, one wing raised, a forked tail
      leaf(c, 42, 64, 26, 5, 2.2, 0.15); leaf(c, 42, 64, 22, 4.5, 2.6, -0.1);
      blob(c, 52, 56, 18, 9, -0.6, 1, 0.06); blob(c, 65, 41, 8, 7.5, 0, 2, 0.05);
      stem(c, [[70, 38], [82, 33], [95, 28]], 1.8);
      petal(c, 50, 52, 40, 11, -1.95, 0.3, 2.4);
      cut(c, () => blob(c, 66.5, 39.5, 1.7, 1.7, 0, 1, 0));
    },
    gecko(c) {   // a curving body and tail, four splayed legs with round toe pads
      stem(c, [[50, 18], [48, 48], [54, 72], [42, 92], [26, 88]], 9);
      blob(c, 50, 16, 7, 9, 0, 2, 0.05);
      [[[49, 34], [36, 30], [28, 20]], [[50, 34], [64, 30], [72, 20]], [[52, 62], [66, 66], [72, 78]], [[51, 62], [38, 68], [32, 80]]].forEach((P) => {
        stem(c, P, 3.6); const [ex, ey] = P[2], [px, py] = P[1], a = Math.atan2(ey - py, ex - px);
        for (const d of [-0.7, 0, 0.7]) blob(c, ex + Math.cos(a + d) * 5, ey + Math.sin(a + d) * 5, 2, 2, 0, d * 3, 0);
      });
      cut(c, () => { blob(c, 46.5, 12, 1.5, 1.5, 0, 1, 0); blob(c, 53.5, 12, 1.5, 1.5, 0, 1, 0); });
    },
    honeyBee(c) {   // a banded body, round head, two clear wings outlined
      for (const s of [-1, 1]) { blob(c, 50 + s * 18, 38, 16, 10, s * 0.55, 2, 0.06); cut(c, () => blob(c, 50 + s * 18, 38, 13.5, 7.6, s * 0.55, 2, 0.06)); }
      cut(c, () => blob(c, 50, 60, 15, 22, 0, 1, 0.05));
      blob(c, 50, 60, 13, 20, 0, 1, 0.05); blob(c, 50, 34, 8.5, 8, 0, 3, 0.05);
      cut(c, () => [52, 61, 70].forEach((y) => stem(c, [[36, y], [50, y + 2], [64, y]], 3)));
      leaf(c, 50, 79, 8, 3, Math.PI / 2, 0);
      stem(c, [[47, 28], [42, 18], [36, 15]], 1.3); stem(c, [[53, 28], [58, 18], [64, 15]], 1.3);
    },
    seaTurtle(c) {   // a domed shell marked with plates, a head and four flippers
      leaf(c, 32, 40, 30, 10, -2.45, 0.2); leaf(c, 68, 40, 30, 10, -0.7, -0.2);
      leaf(c, 36, 72, 16, 6, 2.35, 0); leaf(c, 64, 72, 16, 6, 0.8, 0);
      blob(c, 50, 15, 7, 9, 0, 2, 0.05); leaf(c, 50, 82, 9, 3, Math.PI / 2, 0);
      cut(c, () => blob(c, 50, 52, 27, 31, 0, 1, 0.04));
      blob(c, 50, 52, 25, 29, 0, 1, 0.04);
      cut(c, () => { c.lineWidth = 1.6; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI * 2 + Math.PI / 6; c.lineTo(50 + Math.cos(a) * 10, 52 + Math.sin(a) * 12); } c.stroke(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.PI / 6; c.beginPath(); c.moveTo(50 + Math.cos(a) * 10, 52 + Math.sin(a) * 12); c.lineTo(50 + Math.cos(a) * 22, 52 + Math.sin(a) * 26); c.stroke(); } blob(c, 47, 13, 1.3, 1.3, 0, 1, 0); blob(c, 53, 13, 1.3, 1.3, 0, 1, 0); });
    },
    kiwi(c) {   // a round body, small head, a long curved beak to the ground, two legs
      blob(c, 44, 54, 30, 24, 0.08, 1, 0.06); blob(c, 72, 40, 10, 9, 0, 2, 0.05);
      stem(c, [[80, 44], [89, 60], [93, 84]], 2.6);
      stem(c, [[40, 74], [38, 92]], 3); stem(c, [[54, 74], [57, 92]], 3);
      [[38, 92], [57, 92]].forEach(([x, y]) => { stem(c, [[x, y], [x + 8, y + 2]], 1.6); stem(c, [[x, y], [x - 6, y + 2]], 1.6); });
      cut(c, () => { blob(c, 75, 37, 1.6, 1.6, 0, 1, 0); for (let i = 0; i < 9; i++) stem(c, [[24 + i * 5, 42 + (i % 3) * 8], [27 + i * 5, 50 + (i % 3) * 8]], 1); });
    },
    jellyfish(c) {   // a bell trailing ruffled arms and fine tentacles
      blob(c, 50, 32, 28, 20, 0, 1, 0.04);
      cut(c, () => blob(c, 50, 50, 32, 8, 0, 2, 0.05));
      for (let i = 0; i < 7; i++) { const x = 28 + i * 7.3; stem(c, [[x, 42], [x + Math.sin(i) * 6, 66], [x - Math.sin(i * 1.3) * 5, 94]], 1.4); }
      for (const s of [-1, 1]) stem(c, [[50 + s * 5, 42], [50 + s * 12, 58], [50 + s * 4, 74], [50 + s * 10, 88]], 5);
      cut(c, () => { c.lineWidth = 1.4; c.beginPath(); for (let t = 0; t <= 1; t += 0.05) { const a = Math.PI + t * Math.PI; c.lineTo(50 + Math.cos(a) * 18, 36 + Math.sin(a) * 11); } c.stroke(); });
    },
  });
  // Species drawn true to their field marks (the Great Lakes first): each
  // keeps what a botanist or angler would know it by.
  const sline = (c, pts, w) => { c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#000'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const mirror = (pts) => [...pts, ...pts.slice(0, -1).reverse().map(([x, y]) => [100 - x, y])];
  Object.assign(PLANTS, {
    sugarMaple(c) {   // Acer saccharum: five lobes, rounded U-shaped sinuses, few large blunt-pointed teeth, smooth margins between
      const R = [[50, 7], [53.5, 16], [57, 14.5], [57.5, 24], [58, 33], [61, 37.5], [66, 36], [70, 26], [74, 27], [79, 20], [80.5, 28], [88, 27], [83, 37], [86, 41], [79, 45], [72, 50], [71, 53], [80, 58], [83, 64], [76, 64], [70, 67.5], [62, 68], [55, 71], [50, 72]];
      const P = mirror(R);
      c.beginPath(); P.forEach(([x, y], k) => { if (!k) c.moveTo(x, y); else c.lineTo(x, y); }); c.closePath(); c.fill();
      // the sinuses rounded into U shapes
      for (const s of [1, -1]) for (const [x, y, r] of [[61, 38.5, 3.2], [72.5, 51.5, 3]]) blob(c, 50 + s * (x - 50), y, r, r * 0.8, 0, x, 0);
      cut(c, () => { for (const [x, y] of [[50, 9], [86, 28], [14, 28], [82, 63], [18, 63]]) sline(c, [[50, 70], [50 + (x - 50) * 0.45, 70 + (y - 70) * 0.45], [x - (x - 50) * 0.08, y + (70 - y) * 0.08]], 0.9); for (const [a, b] of [[[50, 42], [58, 30]], [[50, 42], [42, 30]], [[50, 34], [56, 22]], [[50, 34], [44, 22]], [[68, 56], [74, 46]], [[32, 56], [26, 46]]]) sline(c, [a, b], 0.55); });
      stem(c, [[50, 70], [50.5, 84], [49, 97]], 2.2);
    },
    sugarMapleKeys(c) {   // its samaras: a joined pair, wings nearly parallel in a U, veined, the seeds round
      for (const s of [-1, 1]) {
        c.beginPath(); c.moveTo(50 + s * 3, 70); c.bezierCurveTo(50 + s * 4, 52, 50 + s * 12, 30, 50 + s * 22, 14); c.bezierCurveTo(50 + s * 30, 12, 50 + s * 33, 18, 50 + s * 30, 26); c.bezierCurveTo(50 + s * 24, 40, 50 + s * 16, 56, 50 + s * 11, 72); c.fill();
        blob(c, 50 + s * 7, 73, 7, 6, s * 0.3, s + 3, 0.05);
        cut(c, () => { for (let k = 0; k < 6; k++) sline(c, [[50 + s * (8 + k * 0.6), 68 - k * 2], [50 + s * (14 + k * 2.4), 44 - k * 4.2], [50 + s * (18 + k * 2), 26 - k * 1.2]], 0.5); });
      }
      stem(c, [[50, 76], [50, 88], [52, 97]], 1.6);
    },
    whiteTrillium(c) {   // Trillium grandiflorum: three broad wavy-edged petals over three narrow green sepals, six stamens round a three-parted stigma
      for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + Math.PI / 3 + k * 2 * Math.PI / 3; leaf(c, 50 + Math.cos(a) * 4, 52 + Math.sin(a) * 4, 30, 4.2, a, 0.05); }
      for (let k = 0; k < 3; k++) {
        const a = -Math.PI / 2 + k * 2 * Math.PI / 3, ca = Math.cos(a), sa = Math.sin(a), P = (f, w) => [50 + ca * 44 * f - sa * w, 52 + sa * 44 * f + ca * w];
        c.beginPath(); c.moveTo(...P(0.05, 0));
        for (let t = 0; t <= 1.0001; t += 0.05) { const w = 15 * Math.sin(Math.PI * Math.pow(t, 0.8)) * (1 - 0.25 * t) + Math.sin(t * 28) * 0.7 * t; c.lineTo(...P(0.05 + t * 0.95, w)); }
        for (let t = 1; t >= -0.0001; t -= 0.05) { const w = 15 * Math.sin(Math.PI * Math.pow(t, 0.8)) * (1 - 0.25 * t) + Math.sin(t * 28 + 1) * 0.7 * t; c.lineTo(...P(0.05 + t * 0.95, -w)); }
        c.fill();
        cut(c, () => { for (const w of [-7, -3.5, 0, 3.5, 7]) sline(c, [P(0.14, w * 0.3), P(0.55, w), P(0.9, w * 0.45)], 0.5); });
      }
      cut(c, () => blob(c, 50, 52, 7, 7, 0, 2, 0.02));
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.2; stem(c, [[50 + Math.cos(a) * 2.5, 52 + Math.sin(a) * 2.5], [50 + Math.cos(a) * 6.5, 52 + Math.sin(a) * 6.5]], 1.3); }
      blob(c, 50, 52, 2, 2, 0, 1, 0);
    },
    whitePine(c) {   // Pinus strobus: a long, slender, curving cone on a stalk, thin rounded scales without spines; needles in fives
      for (let k = 0; k < 5; k++) { const a = -2.25 + k * 0.17; stem(c, [[36, 26], [36 + Math.cos(a) * 10, 26 + Math.sin(a) * 10], [36 + Math.cos(a) * 20, 26 + Math.sin(a) * 20 - 1]], 0.9); }
      stem(c, [[26, 22], [38, 25], [48, 26]], 2.2);
      const axis = (t) => [48 + Math.sin(t * 1.4) * 9 + t * 8, 26 + t * 68];
      for (let i = 0; i < 15; i++) {
        const t = 0.08 + i / 16, [x, y] = axis(t), w = 4.5 + 6 * Math.sin(Math.PI * Math.min(1, t * 1.15));
        for (const s of [-1, 1]) leaf(c, x, y, w + 2, 3.2, Math.PI / 2 + s * 1.05 - 0.15, s * 0.25);
      }
      for (let i = 0; i < 16; i++) { const t = 0.06 + i / 17, [x, y] = axis(t); blob(c, x, y, 2.6 + 2 * Math.sin(Math.PI * t), 3, 0, i, 0.1); }
      stem(c, [[48, 24], [47, 30]], 1.6);
    },
    redOak(c) {   // Quercus rubra: seven to eleven lobes, each tipped with bristles, sinuses cut halfway to the midrib; an acorn with a flat shallow cap
      const R = [[50, 6], [52, 6], [53, 12], [58, 11], [62, 9], [60, 16], [56, 21], [56, 26], [66, 23], [74, 20], [73, 25], [64, 32], [59, 37], [62, 40], [74, 38], [81, 39], [78, 44], [68, 49], [59, 52], [61, 56], [70, 58], [76, 62], [70, 65], [60, 66], [54, 70], [50, 72]];
      const P = mirror(R);
      c.beginPath(); P.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
      for (const [x, y] of [[62, 9], [74, 20], [81, 39], [76, 62]]) for (const s of [1, -1]) sline(c, [[50 + s * (x - 50), y], [50 + s * (x - 50 + 3), y - 2]], 0.7);
      cut(c, () => { sline(c, [[50, 70], [50, 9]], 0.9); for (const [x, y, yy] of [[60, 13, 24], [70, 22, 33], [77, 40, 47], [72, 60, 62]]) for (const s of [1, -1]) sline(c, [[50, yy], [50 + s * (x - 50), y]], 0.55); });
      stem(c, [[50, 70], [50, 82]], 2);
      blob(c, 78, 82, 6.5, 8, 0.15, 2, 0.03); c.beginPath(); c.ellipse(78, 76, 7.5, 3, 0.15, 0, Math.PI * 2); c.fill();
      cut(c, () => { for (let k = 0; k < 4; k++) sline(c, [[72 + k * 4, 75.5], [73 + k * 4, 77.5]], 0.5); });
    },
    ostrichFern(c) {   // Matteuccia struthiopteris: a plume; long narrow pointed pinnae, the lowest much smaller, each cut into many segments
      const rach = (t) => [50 + Math.sin(t * 2.2) * 5 * t, 96 - t * 90];
      stem(c, [rach(0), rach(0.5), rach(1)], 2);
      for (let i = 0; i < 15; i++) {
        const t = 0.14 + i * 0.058, [x, y] = rach(t), L = 30 * Math.sin(Math.PI * Math.pow(t, 0.75)) * (t < 0.25 ? 0.55 + t * 1.8 : 1);
        for (const s of [-1, 1]) {
          const a = -Math.PI / 2 + s * (1.15 - t * 0.5), ux = Math.cos(a), uy = Math.sin(a);
          leaf(c, x, y, L, 3.2, a, s * 0.12);
          cut(c, () => { for (let k = 1; k < 7; k++) { const f = k / 7.5, px = x + ux * L * f, py = y + uy * L * f; sline(c, [[px, py], [px - uy * s * 2.6 + ux, py + ux * s * 2.6 + uy]], 0.45); sline(c, [[px, py], [px + uy * s * 2.6 + ux, py - ux * s * 2.6 + uy]], 0.45); } });
        }
      }
    },
    lowbushBlueberry(c) {   // Vaccinium angustifolium: berries crowned by the five-pointed calyx, on a twig of small finely toothed leaves
      stem(c, [[14, 30], [40, 40], [62, 36], [86, 26]], 1.8);
      for (const [x, y, a] of [[30, 34, -2.2], [50, 36, -1.3], [70, 30, -2.0], [80, 26, -0.9]]) leaf(c, x, y, 15, 5, a, 0.1);
      for (const [x, y, r] of [[38, 60, 9], [56, 66, 10], [48, 82, 8.5], [66, 82, 7.5]]) {
        stem(c, [[x, y - r], [x + 2, 40]], 1);
        blob(c, x, y, r, r * 0.95, 0, x, 0.02);
        cut(c, () => { blob(c, x, y - r * 0.45, r * 0.32, r * 0.22, 0, 1, 0); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; sline(c, [[x, y - r * 0.45], [x + Math.cos(a) * r * 0.42, y - r * 0.45 + Math.sin(a) * r * 0.3]], 0.7); } });
      }
    },
    lakeTroutTrue(c) {   // Salvelinus namaycush: deeply forked tail, adipose fin, pale worm-like spots over a dark body, a big mouth
      fish(c, { L: 66, H: 13, seed: 2, tl: 0.36, dorsal: 1, anal: 0.8, second: 1, jaw: 1, spots: [[0.3, -0.45, 1.1], [0.15, -0.5, 1], [0, -0.45, 1.1], [-0.15, -0.5, 1], [-0.3, -0.4, 1.1], [-0.45, -0.3, 1], [0.35, -0.15, 1], [0.2, -0.2, 1.1], [0.05, -0.15, 1], [-0.1, -0.2, 1.1], [-0.25, -0.1, 1], [-0.4, -0.05, 1], [0.25, 0.1, 0.9], [0.1, 0.12, 1], [-0.05, 0.15, 0.9], [-0.2, 0.15, 1], [-0.35, 0.18, 0.9], [0.45, -0.35, 0.9]] });
      blob(c, 26, 40.5, 2.6, 1.6, -0.3, 4, 0.1);
    },
    monarch(c) {   // Danaus plexippus: veins dark and bold, the black margins with double rows of white dots
      for (const s of [-1, 1]) {
        c.beginPath(); c.moveTo(50 + s * 2, 40); c.bezierCurveTo(50 + s * 14, 18, 50 + s * 34, 10, 50 + s * 44, 16); c.bezierCurveTo(50 + s * 46, 28, 50 + s * 38, 40, 50 + s * 6, 46); c.fill();
        c.beginPath(); c.moveTo(50 + s * 3, 47); c.bezierCurveTo(50 + s * 22, 46, 50 + s * 36, 54, 50 + s * 32, 70); c.bezierCurveTo(50 + s * 26, 82, 50 + s * 12, 80, 50 + s * 3, 62); c.fill();
        cut(c, () => {
          for (const [x, y] of [[20, 16], [32, 14], [40, 22], [40, 32], [30, 40]]) sline(c, [[50 + s * 6, 42], [50 + s * x * 0.55, 30 + (y - 30) * 0.55], [50 + s * (x * 0.85), y + 2]], 0.6);
          for (const [x, y] of [[18, 56], [26, 64], [24, 74], [14, 76]]) sline(c, [[50 + s * 6, 52], [50 + s * x, y - 4]], 0.6);
          for (let k = 0; k < 7; k++) { const t = k / 6; blob(c, 50 + s * (36 + 7 * Math.sin(t * 2.2)), 15 + t * 24, 0.8, 0.8, 0, k, 0); }
          for (let k = 0; k < 6; k++) { const t = k / 5; blob(c, 50 + s * (31 - t * 20), 66 + Math.sin(t * 3) * 10, 0.8, 0.8, 0, k, 0); }
        });
      }
      blob(c, 50, 50, 2.4, 16, 0, 1, 0.04); blob(c, 50, 33, 2.8, 2.8, 0, 2, 0);
      for (const s of [-1, 1]) { stem(c, [[50 + s, 32], [50 + s * 6, 20], [50 + s * 9, 12]], 0.9); blob(c, 50 + s * 9, 12, 1.2, 1.2, 0, 3, 0); }
    },
    greenDarner(c) {   // Anax junius: a long segmented abdomen, big eyes meeting on top, four clear wings laced with veins and a dark pterostigma near each tip
      for (const [y, a, L] of [[30, -0.12, 40], [36, 0.18, 38]]) for (const s of [-1, 1]) {
        c.save(); c.translate(50, y); c.scale(s, 1); c.rotate(a);
        c.beginPath(); c.moveTo(2, -2); c.bezierCurveTo(L * 0.4, -6, L * 0.85, -6, L, -2); c.bezierCurveTo(L * 0.9, 2.5, L * 0.4, 3.5, 2, 2); c.fill();
        cut(c, () => { c.save(); c.beginPath(); c.moveTo(3, -1.2); c.bezierCurveTo(L * 0.4, -4.8, L * 0.85, -4.8, L - 1.5, -1.6); c.bezierCurveTo(L * 0.9, 1.6, L * 0.4, 2.5, 3, 1.2); c.fill(); c.restore(); });
        for (let k = 1; k < 9; k++) sline(c, [[k * L / 9, -4.5], [k * L / 9 + 1, 2.5]], 0.35);
        sline(c, [[3, -0.5], [L - 2, -1.5]], 0.6); sline(c, [[4, 1.2], [L * 0.8, 0.4]], 0.35);
        c.beginPath(); c.ellipse(L * 0.86, -3, 2.4, 0.9, -0.05, 0, Math.PI * 2); c.fill();
        c.restore();
      }
      blob(c, 50, 33, 4.2, 7, 0, 2, 0.03);
      for (const s of [-1, 1]) blob(c, 50 + s * 2.6, 24, 3.2, 3, 0, 3 + s, 0.02);
      for (let k = 0; k < 10; k++) { const y = 42 + k * 5.2; blob(c, 50, y, 1.9 - k * 0.05, 2.9, 0, k, 0.02); }
      blob(c, 50, 95, 1.6, 2, 0, 1, 0);
    },
  });
  // The Pacific Northwest, as true species.
  Object.assign(PLANTS, {
    swordFern(c) {   // Polystichum munitum: stiff leathery pinnae, each with a small upward lobe (the hilt) at its base, edges finely toothed
      const rach = (t) => [50 + Math.sin(t * 1.6) * 4, 96 - t * 90];
      stem(c, [rach(0), rach(0.5), rach(1)], 2.2);
      for (let i = 0; i < 14; i++) {
        const t = 0.1 + i * 0.064, [x, y] = rach(t), L = 26 * Math.sin(Math.PI * Math.pow(t, 0.7)) + 3;
        for (const s of [-1, 1]) {
          const a = -Math.PI / 2 + s * (1.25 - t * 0.55);
          leaf(c, x, y, L, 3.6, a, s * 0.08);
          leaf(c, x + s * 1.5, y - 1, L * 0.22, 2, -Math.PI / 2 + s * 0.35, 0);
          cut(c, () => { const ux = Math.cos(a), uy = Math.sin(a); for (let k = 2; k < 8; k++) { const f = k / 8.5, px = x + ux * L * f, py = y + uy * L * f; sline(c, [[px - uy * s * 3.6, py + ux * s * 3.6], [px - uy * s * 2.4 + ux * 1.2, py + ux * s * 2.4 + uy * 1.2]], 0.45); } });
        }
      }
    },
    pacificDogwood(c) {   // Cornus nuttallii: four to seven (most often six) broad white bracts round a button of tiny green flowers
      for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + k * Math.PI / 3, ux = Math.cos(a), uy = Math.sin(a); c.beginPath(); c.moveTo(50 + ux * 6, 50 + uy * 6); c.bezierCurveTo(50 + ux * 20 - uy * 15, 50 + uy * 20 + ux * 15, 50 + ux * 42 - uy * 12, 50 + uy * 42 + ux * 12, 50 + ux * 44, 50 + uy * 44); c.bezierCurveTo(50 + ux * 42 + uy * 12, 50 + uy * 42 - ux * 12, 50 + ux * 20 + uy * 15, 50 + uy * 20 - ux * 15, 50 + ux * 6, 50 + uy * 6); c.fill(); cut(c, () => { sline(c, [[50 + ux * 12, 50 + uy * 12], [50 + ux * 38, 50 + uy * 38]], 0.6); for (const w of [-1, 1]) sline(c, [[50 + ux * 14, 50 + uy * 14], [50 + ux * 26 + uy * w * 7, 50 + uy * 26 - ux * w * 7], [50 + ux * 36 + uy * w * 6, 50 + uy * 36 - ux * w * 6]], 0.5); }); }
      cut(c, () => blob(c, 50, 50, 9, 9, 0, 1, 0.02));
      for (let k = 0; k < 19; k++) { const r = k ? 2.6 + (k > 6 ? 3.6 : 0) : 0, a = k * 2.4; blob(c, 50 + Math.cos(a) * r, 50 + Math.sin(a) * r, 1.6, 1.6, 0, k, 0.1); }
    },
    douglasFir(c) {   // Pseudotsuga menziesii: a hanging cone, rounded scales, and the three-pointed bracts (the mouse's tails) poking out between them
      stem(c, [[50, 4], [50, 14]], 2);
      for (let r = 0; r < 10; r++) for (let k = 0; k < 3; k++) {
        const y = 18 + r * 7.4, half = 13 * Math.sin(Math.PI * Math.min(1, (r + 1.2) / 10.5)) + 3, x = 50 + (k - 1) * half * 0.62 + (r % 2 ? half * 0.3 : 0) * (k === 1 ? 0 : 1) * (k ? 1 : -1);
        blob(c, x, y, half * 0.38 + 1.5, 4.4, 0, r * 3 + k, 0.05);
        if (r > 0 && r < 10) { stem(c, [[x, y + 2], [x, y + 7]], 1.1); stem(c, [[x, y + 3], [x - 2.4, y + 6.5]], 0.8); stem(c, [[x, y + 3], [x + 2.4, y + 6.5]], 0.8); }
      }
    },
    chanterelle(c) {   // Cantharellus formosus: a wavy funnel cap; blunt false gills, forked, running down the stem
      c.beginPath(); c.moveTo(12, 30); c.bezierCurveTo(24, 22, 40, 26, 50, 24); c.bezierCurveTo(62, 22, 78, 26, 88, 30); c.bezierCurveTo(80, 40, 64, 46, 58, 58); c.lineTo(58, 90); c.quadraticCurveTo(50, 95, 42, 90); c.lineTo(42, 58); c.bezierCurveTo(36, 46, 20, 40, 12, 30); c.fill();
      cut(c, () => { for (let k = -6; k <= 6; k++) { const x0 = 50 + k * 6, x1 = 50 + k * 1.1; sline(c, [[x0, 33 - Math.abs(k) * 0.3], [(x0 + x1) / 2, 46], [x1, 66]], 0.55); if (k % 2 === 0) sline(c, [[(x0 + x1) / 2, 46], [(x0 + x1) / 2 + (k > 0 ? 2 : -2), 38]], 0.45); } sline(c, [[14, 30.5], [30, 26.5], [50, 26], [70, 26.5], [86, 30.5]], 0.6); });
    },
    bigleafMaple(c) {   // Acer macrophyllum: the largest maple leaf, five deep lobes with deep rounded sinuses, a few blunt teeth
      const R = [[50, 5], [54, 14], [57, 12], [56, 24], [56, 34], [60, 38], [66, 34], [70, 22], [75, 24], [82, 16], [83, 26], [92, 28], [84, 38], [88, 44], [78, 46], [66, 50], [68, 54], [82, 60], [80, 68], [70, 66], [60, 64], [55, 71], [50, 72]];
      const P = mirror(R); c.beginPath(); P.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
      for (const s of [1, -1]) for (const [x, y, r] of [[59, 39, 3.6], [67, 52, 3.4]]) blob(c, 50 + s * (x - 50), y, r, r * 0.8, 0, x, 0);
      cut(c, () => { for (const [x, y] of [[50, 8], [89, 29], [11, 29], [80, 65], [20, 65]]) sline(c, [[50, 69], [50 + (x - 50) * 0.5, 69 + (y - 69) * 0.5], [x - (x - 50) * 0.1, y + (69 - y) * 0.1]], 1); });
      stem(c, [[50, 70], [51, 86], [49, 97]], 2.6);
    },
    salmonberry(c) {   // Rubus spectabilis: an aggregate fruit of shiny drupelets, salmon to red, under a pink five-petalled flower's calyx
      for (let r = 0; r < 5; r++) for (let k = 0; k < 6 - Math.abs(r - 2); k++) { const n = 6 - Math.abs(r - 2), x = 50 + (k - (n - 1) / 2) * 7.2, y = 50 + r * 7; blob(c, x, y, 3.8, 3.6, 0, r * 7 + k, 0.04); cut(c, () => blob(c, x - 1.2, y - 1.2, 0.8, 0.7, 0, 1, 0)); }
      for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.55; leaf(c, 50, 46, 14, 3.6, a, 0); }
      stem(c, [[50, 40], [52, 24], [58, 8]], 2); leaf(c, 54, 22, 22, 7, -0.4, 0.15);
    },
    garryOak(c) {   // Quercus garryana: thick leaves with five to seven deep, rounded lobes; the only oak native to Washington and British Columbia
      const R = [[50, 7], [56, 8], [60, 16], [55, 22], [57, 26], [68, 20], [76, 26], [70, 36], [60, 38], [62, 42], [76, 42], [80, 52], [70, 58], [60, 56], [56, 64], [52, 70], [50, 72]];
      const P = mirror(R); c.beginPath(); P.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
      for (const s of [1, -1]) for (const [x, y, r] of [[58, 14, 4], [70, 28, 5], [72, 48, 6]]) blob(c, 50 + s * (x - 50), y, r, r * 0.9, 0, x, 0.04);
      cut(c, () => { sline(c, [[50, 70], [50, 10]], 0.9); for (const [x, y, yy] of [[58, 14, 20], [70, 28, 32], [72, 48, 50]]) for (const s of [1, -1]) sline(c, [[50, yy], [50 + s * (x - 50), y]], 0.6); });
      stem(c, [[50, 70], [50, 80]], 2); blob(c, 76, 84, 6, 9, 0.1, 3, 0.03); c.beginPath(); c.ellipse(76, 77, 7, 3.4, 0.1, 0, Math.PI * 2); c.fill();
    },
    sockeye(c) {   // Oncorhynchus nerka, spawning male: humped back, hooked jaw (the kype), the body gone red, head green
      fish(c, { L: 70, H: 15, seed: 4, jaw: 1, hump: 1, tl: 0.28, dorsal: 1, second: 1, lateral: 1 });
      c.beginPath(); c.moveTo(86, 46); c.quadraticCurveTo(92, 50, 88, 56); c.quadraticCurveTo(87, 52, 84, 50); c.fill();
      cut(c, () => { sline(c, [[74, 42], [74, 58]], 0.8); });
    },
    bananaSlug(c) {   // Ariolimax columbianus: a long slug, the mantle on its front with the breathing pore on the right, two pairs of tentacles
      c.beginPath(); c.moveTo(10, 64); c.bezierCurveTo(16, 52, 40, 48, 64, 48); c.bezierCurveTo(78, 46, 86, 50, 90, 58); c.bezierCurveTo(88, 66, 70, 68, 50, 68); c.bezierCurveTo(30, 68, 16, 70, 10, 64); c.fill();
      cut(c, () => { sline(c, [[58, 51], [60, 56], [68, 58], [80, 56], [84, 53]], 0.8); blob(c, 74, 55.5, 1.5, 1.3, 0, 1, 0); for (let k = 0; k < 9; k++) sline(c, [[16 + k * 5, 63], [19 + k * 5, 58]], 0.5); });
      for (const [dx, h] of [[0, 12], [3, 13]]) stem(c, [[86 + dx * 0.2, 52], [88 + dx, 52 - h * 0.6], [90 + dx, 52 - h]], 1.6);
      for (const dx of [0, 3]) stem(c, [[89, 60], [93 + dx, 62]], 1.2);
    },
    eightSpottedSkimmer(c) {   // Libellula forensis: broad wings each with two dark spots and white patches between, a stout abdomen
      for (const [y, a, L] of [[36, -0.1, 40], [42, 0.2, 38]]) for (const s of [-1, 1]) {
        c.save(); c.translate(50, y); c.scale(s, 1); c.rotate(a);
        c.beginPath(); c.moveTo(2, -3); c.bezierCurveTo(L * 0.4, -7, L * 0.85, -6.5, L, -2); c.bezierCurveTo(L * 0.9, 3, L * 0.4, 4.5, 2, 3); c.fill();
        cut(c, () => { for (let k = 1; k < 9; k++) sline(c, [[k * L / 9, -5.5], [k * L / 9 + 1, 3.5]], 0.35); sline(c, [[3, -0.5], [L - 2, -1.5]], 0.4); });
        for (const f of [0.18, 0.55]) blob(c, L * f, -1, 3.6, 3.2, 0, f * 9, 0.08);
        c.beginPath(); c.ellipse(L * 0.88, -2.8, 2, 0.8, 0, 0, Math.PI * 2); c.fill();
        c.restore();
      }
      blob(c, 50, 38, 4.4, 7, 0, 2, 0.03); for (const s of [-1, 1]) blob(c, 50 + s * 2.6, 29, 3.2, 3, 0, 3 + s, 0.02);
      for (let k = 0; k < 8; k++) blob(c, 50, 47 + k * 5.4, 3 - k * 0.15, 3.1, 0, k, 0.02);
    },
  });
  // Shared ways of drawing parts that many species have.
  const petalRing = (c, cx, cy, n, L, w, rot = 0, bend = 0, inset = 0) => { for (let k = 0; k < n; k++) { const a = rot + k * 2 * Math.PI / n; leaf(c, cx + Math.cos(a) * inset, cy + Math.sin(a) * inset, L, w, a, bend); } };
  const pinnate = (c, [x0, y0], [x1, y1], pairs, L, w, spread = 1.0, end = true) => {
    stem(c, [[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1]], 1.6);
    const a0 = Math.atan2(y1 - y0, x1 - x0);
    for (let k = 1; k <= pairs; k++) { const t = k / (pairs + 0.6), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (const s of [-1, 1]) leaf(c, x, y, L, w, a0 + s * spread, s * 0.1); }
    if (end) leaf(c, x1, y1, L, w, a0, 0);
  };
  const shell = (c, pts) => { c.beginPath(); pts.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
  Object.assign(PLANTS, {
    // California
    californiaPoppy(c) {   // Eschscholzia californica: four silky petals in a cup, standing on a flat pink rim (the torus); leaves finely cut
      shell(c, [[50, 64], [34, 60], [24, 40], [30, 20], [44, 30], [50, 16], [56, 30], [70, 20], [76, 40], [66, 60]]);
      cut(c, () => { sline(c, [[50, 62], [50, 22]], 0.7); sline(c, [[48, 60], [34, 26]], 0.6); sline(c, [[52, 60], [66, 26]], 0.6); });
      c.beginPath(); c.ellipse(50, 66, 9, 2.6, 0, 0, Math.PI * 2); c.fill();
      stem(c, [[50, 66], [50, 96]], 2);
      for (const s of [-1, 1]) for (let k = 0; k < 4; k++) stem(c, [[50, 84], [50 + s * (6 + k * 4), 80 - k * 5], [50 + s * (10 + k * 5), 74 - k * 6]], 1);
    },
    coastLiveOak(c) {   // Quercus agrifolia: small, convex, holly-like leaves with spine-tipped teeth; a slender pointed acorn
      for (const [x, y, a] of [[34, 38, -0.6], [62, 30, 0.4], [48, 60, 0.1]]) { c.save(); c.translate(x, y); c.rotate(a); shell(c, [[0, -20], [6, -15], [10, -15], [10, -8], [14, -4], [11, 2], [13, 8], [8, 12], [4, 16], [0, 20], [-4, 16], [-8, 12], [-13, 8], [-11, 2], [-14, -4], [-10, -8], [-10, -15], [-6, -15]]); cut(c, () => { sline(c, [[0, 18], [0, -18]], 0.7); for (let k = -2; k <= 2; k++) for (const s of [-1, 1]) sline(c, [[0, k * 6], [s * 8, k * 6 - 4]], 0.45); }); c.restore(); }
      blob(c, 78, 74, 4.2, 10, 0.2, 2, 0.02); c.beginPath(); c.ellipse(76.5, 66, 5.4, 3.2, 0.2, 0, Math.PI * 2); c.fill();
    },
    coastRedwood(c) {   // Sequoia sempervirens: flat needles in two neat rows along the twig; a small round cone of wrinkled scales
      stem(c, [[10, 70], [50, 50], [90, 30]], 2);
      for (let k = 0; k < 16; k++) { const t = 0.05 + k * 0.058, x = 10 + t * 80, y = 70 - t * 40; for (const s of [-1, 1]) leaf(c, x, y, 13 - Math.abs(k - 8) * 0.5, 2, -0.46 + s * 1.35, 0); }
      blob(c, 72, 66, 8, 9, 0, 3, 0.04); cut(c, () => { for (const [x, y] of [[69, 62], [75, 62], [72, 68], [68, 69], [76, 69]]) blob(c, x, y, 1.6, 1, 0.4, x, 0); });
      stem(c, [[72, 57], [70, 50]], 1.4);
    },
    manzanita(c) {   // Arctostaphylos: smooth, twisting red-barked branches; nodding clusters of small urn-shaped flowers
      stem(c, [[30, 96], [34, 70], [26, 50], [40, 30]], 4.2); stem(c, [[34, 70], [52, 56], [66, 40]], 3);
      for (const [x, y, a] of [[40, 26, -1.2], [66, 34, -0.6], [24, 46, -2.4]]) leaf(c, x, y, 16, 6, a, 0);
      for (const [x, y] of [[54, 62], [60, 66], [66, 62], [57, 72], [63, 74]]) { stem(c, [[60, 56], [x, y - 4]], 0.8); blob(c, x, y, 3, 4, 0, x, 0.03); cut(c, () => blob(c, x, y + 3.6, 1, 0.7, 0, 1, 0)); }
    },
    californiaBuckeye(c) {   // Aesculus californica: palmate leaves of five finely toothed leaflets; a long upright candle of flowers
      for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.62; leaf(c, 30, 74, 26 - Math.abs(k - 2) * 3, 6.4, a, 0.05); }
      stem(c, [[30, 74], [30, 96]], 2);
      stem(c, [[66, 96], [66, 60], [66, 8]], 2.2);
      for (let k = 0; k < 18; k++) { const y = 12 + k * 2.8, w = 5 + Math.sin(k / 17 * Math.PI) * 6; for (const s of [-1, 1]) blob(c, 66 + s * w * (0.5 + (k % 2) * 0.3), y, 2, 1.6, 0, k + s, 0.2); }
    },
    whiteSage(c) {   // Salvia apiana: silvery felted leaves at the base; tall wands carrying whorls of white flowers
      for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.5; leaf(c, 50, 92, 26, 7, a, 0.1); }
      for (const [x, h] of [[44, 14], [56, 8]]) { stem(c, [[50, 80], [x, 50], [x, h]], 1.6); for (let k = 0; k < 5; k++) { const y = h + 6 + k * 8; for (const s of [-1, 1]) leaf(c, x, y, 6, 2.2, -Math.PI / 2 + s * 1.1, 0); } }
    },
    toyon(c) {   // Heteromeles arbutifolia: leathery, sharply toothed leaves; flat clusters of bright red berries (the holly of Hollywood)
      for (const [x, y, a] of [[30, 60, -2.4], [70, 60, -0.7], [50, 70, -1.6]]) { leaf(c, x, y, 26, 7, a, 0.05); cut(c, () => { for (let k = 1; k < 7; k++) { const t = k / 7; sline(c, [[x + Math.cos(a) * 26 * t, y + Math.sin(a) * 26 * t], [x + Math.cos(a) * 26 * t - Math.sin(a) * 1.5, y + Math.sin(a) * 26 * t + Math.cos(a) * 1.5]], 0.6); } }); }
      for (let k = 0; k < 13; k++) { const a = k * 2.4, r = 3 + Math.sqrt(k) * 4.4; blob(c, 50 + Math.cos(a) * r, 34 + Math.sin(a) * r * 0.7, 3.2, 3, 0, k, 0.04); cut(c, () => blob(c, 50 + Math.cos(a) * r, 34 + Math.sin(a) * r * 0.7 - 1.6, 0.7, 0.7, 0, 1, 0)); }
    },
    garibaldi(c) {   // Hypsypops rubicundus: a deep, flattened, all-orange damselfish with a heart-shaped tail
      fish(c, { L: 50, H: 22, x: 54, seed: 6, tail: 'fan', tl: 0.38, dorsal: 1.2, anal: 1, sweep: 1.1, dx: -0.05 });
      cut(c, () => { blob(c, 16, 50, 4, 5, 0, 1, 0); });
    },
    annasHummingbird(c) {   // Calypte anna: a straight fine bill, an iridescent rose gorget and crown, wings a blur, short tail
      blob(c, 52, 52, 13, 9, -0.3, 2, 0.03); blob(c, 66, 40, 7, 6.5, 0, 3, 0.03);
      stem(c, [[71, 38], [86, 32], [95, 29]], 1.6);
      c.beginPath(); c.moveTo(62, 44); c.quadraticCurveTo(68, 52, 62, 54); c.quadraticCurveTo(58, 50, 62, 44); c.fill();
      cut(c, () => blob(c, 68, 38, 1.2, 1.2, 0, 1, 0));
      for (const [a, L] of [[-2.0, 34], [-2.2, 30]]) leaf(c, 52, 46, L, 6, a, 0.15);
      for (const a of [2.6, 2.8, 3.0]) leaf(c, 42, 58, 18, 3, a, 0);
    },
    ochreStar(c) {   // Pisaster ochraceus: five thick arms, the upper side a net of small white spines
      c.beginPath(); for (let k = 0; k <= 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 13 : 42; c.lineTo(50 + Math.cos(a) * r, 54 + Math.sin(a) * r); } c.closePath(); c.fill();
      for (let k = 0; k < 5; k++) blob(c, 50 + Math.cos(-Math.PI / 2 + k * 1.2566) * 40, 54 + Math.sin(-Math.PI / 2 + k * 1.2566) * 40, 4.6, 4.6, 0, k, 0.04);
      cut(c, () => { for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 1.2566; for (let r = 8; r < 38; r += 4.5) { const w = (40 - r) * 0.18; for (const s of [-1, 0, 1]) blob(c, 50 + Math.cos(a) * r - Math.sin(a) * s * w, 54 + Math.sin(a) * r + Math.cos(a) * s * w, 0.9, 0.9, 0, r + s, 0); } } });
    },
    // The deserts and Mexico
    saguaro(c) {   // Carnegiea gigantea: a ribbed column with upturned arms, areoles of spines down each rib, white flowers at the tips
      c.beginPath(); c.roundRect(42, 12, 16, 84, [8, 8, 1, 1]); c.fill();
      c.beginPath(); c.roundRect(20, 34, 11, 30, [6, 6, 1, 1]); c.fill(); c.beginPath(); c.roundRect(20, 56, 26, 9, [1, 1, 4, 4]); c.fill();
      c.beginPath(); c.roundRect(69, 24, 11, 30, [6, 6, 1, 1]); c.fill(); c.beginPath(); c.roundRect(55, 46, 25, 9, [1, 1, 4, 4]); c.fill();
      cut(c, () => { for (const x of [46, 50, 54]) sline(c, [[x, 18], [x, 94]], 0.6); for (const x of [24, 27]) sline(c, [[x, 40], [x, 60]], 0.5); for (const x of [73, 76]) sline(c, [[x, 30], [x, 50]], 0.5); });
      for (const [x, y] of [[50, 10], [25.5, 32], [74.5, 22]]) petalRing(c, x, y, 5, 4, 1.8, -Math.PI / 2, 0, 1);
    },
    parrysAgave(c) {   // Agave parryi: a tight rosette of broad grey leaves, each ending in a dark terminal spine, edges toothed, the imprints of the leaf above
      for (let k = 0; k < 13; k++) { const a = -Math.PI / 2 + (k - 6) * 0.25, L = 40 - Math.abs(k - 6) * 3; leaf(c, 50, 84, L, 8, a, 0.02); stem(c, [[50 + Math.cos(a) * (L - 1), 84 + Math.sin(a) * (L - 1)], [50 + Math.cos(a) * (L + 6), 84 + Math.sin(a) * (L + 6)]], 1.2); }
      cut(c, () => { for (let k = 4; k < 9; k++) { const a = -Math.PI / 2 + (k - 6) * 0.25; sline(c, [[50 + Math.cos(a) * 14, 84 + Math.sin(a) * 14], [50 + Math.cos(a) * 26, 84 + Math.sin(a) * 26]], 0.5); } });
    },
    pricklyPear(c) {   // Opuntia engelmannii: flat jointed pads dotted with areoles of spines and glochids; red egg-shaped fruit (tunas) on the rims
      for (const [x, y, rx, ry, a] of [[50, 72, 17, 22, 0], [36, 36, 13, 17, -0.4], [66, 34, 12, 16, 0.4]]) { blob(c, x, y, rx, ry, a, x, 0.03); cut(c, () => { for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if ((i + j) % 2 === 0 && i * i / 6 + j * j / 6 < 1.1) blob(c, x + i * rx * 0.32, y + j * ry * 0.32, 1, 1, 0, i + j, 0); }); }
      for (const [x, y] of [[30, 18], [40, 16], [64, 16], [74, 20]]) blob(c, x, y, 3.4, 4.6, 0, x, 0.04);
    },
    ocotillo(c) {   // Fouquieria splendens: whip-like spiny canes rising from one base, each tipped with a spike of red tubular flowers
      for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.17, x = 50 + Math.cos(a) * 80, y = 96 + Math.sin(a) * 80; stem(c, [[50, 96], [50 + Math.cos(a) * 40, 96 + Math.sin(a) * 40], [x, y]], 1.6); for (let j = 0; j < 6; j++) { const t = 0.3 + j * 0.1; stem(c, [[50 + Math.cos(a) * 80 * t, 96 + Math.sin(a) * 80 * t], [50 + Math.cos(a) * 80 * t + 2.4, 96 + Math.sin(a) * 80 * t - 1]], 0.7); } for (let j = 0; j < 4; j++) blob(c, x + Math.cos(a) * j * 2.4, y + Math.sin(a) * j * 2.4, 1.8, 2.6, a + Math.PI / 2, j, 0.1); }
    },
    dahlia(c) {   // Dahlia coccinea, the wild dahlia and national flower of Mexico: eight broad ray florets round a yellow disc
      petalRing(c, 50, 50, 8, 32, 9, -Math.PI / 2, 0, 4);
      cut(c, () => { for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + k * Math.PI / 4; sline(c, [[50 + Math.cos(a) * 12, 50 + Math.sin(a) * 12], [50 + Math.cos(a) * 30, 50 + Math.sin(a) * 30]], 0.6); } blob(c, 50, 50, 10, 10, 0, 1, 0.02); });
      for (let k = 0; k < 21; k++) { const a = k * 2.4, r = Math.sqrt(k) * 1.9; blob(c, 50 + Math.cos(a) * r, 50 + Math.sin(a) * r, 1, 1, 0, k, 0); }
    },
    cempasuchil(c) {   // Tagetes erecta: a dense pompom of ruffled orange florets (the flower of the Day of the Dead), deeply cut leaves
      for (let ring = 4; ring >= 0; ring--) { const n = 6 + ring * 3, r = 5 + ring * 7; for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n + ring * 0.3; blob(c, 50 + Math.cos(a) * r, 40 + Math.sin(a) * r * 0.85, 5.6, 4.2, a, k + ring, 0.25); } }
      cut(c, () => { for (let ring = 1; ring < 5; ring++) for (let k = 0; k < 6 + ring * 3; k++) { const a = k * 2 * Math.PI / (6 + ring * 3) + ring * 0.3, r = 5 + ring * 7; sline(c, [[50 + Math.cos(a) * (r - 2), 40 + Math.sin(a) * (r - 2) * 0.85], [50 + Math.cos(a) * (r + 2), 40 + Math.sin(a) * (r + 2) * 0.85]], 0.5); } });
      stem(c, [[50, 74], [50, 97]], 2.2); pinnate(c, [50, 90], [28, 78], 4, 6, 1.8, 0.9); pinnate(c, [50, 88], [74, 76], 4, 6, 1.8, 0.9);
    },
    joshuaTree(c) {   // Yucca brevifolia: shaggy branching arms, each ending in a dense ball of stiff spiky leaves
      stem(c, [[50, 96], [50, 64], [44, 46], [30, 30]], 6); stem(c, [[50, 64], [62, 50], [74, 34]], 5); stem(c, [[44, 46], [52, 30], [54, 20]], 4);
      for (const [x, y] of [[30, 26], [74, 30], [54, 16]]) for (let k = 0; k < 14; k++) { const a = k * 2 * Math.PI / 14; leaf(c, x, y, 11, 1.8, a, 0); }
      cut(c, () => { for (let k = 0; k < 8; k++) sline(c, [[47, 90 - k * 4], [53, 88 - k * 4]], 0.5); });
    },
    desertPupfish(c) {   // Cyprinodon macularius: a small, chunky, round-bodied fish; the breeding male blue with dark vertical bars and a dark tail band
      fish(c, { L: 52, H: 19, x: 54, seed: 9, tail: 'round', tl: 0.26, dorsal: 1, anal: 0.9, sweep: 1, bands: [0.35, 0.15, -0.05, -0.25] });
      cut(c, () => sline(c, [[20, 42], [20, 58]], 1.6));
    },
    gilaMonster(c) {   // Heloderma suspectum: a heavy lizard of bead-like scales in black and pink bands, a short fat tail ringed with black
      c.beginPath(); c.moveTo(8, 52); c.bezierCurveTo(16, 42, 30, 42, 44, 42); c.bezierCurveTo(62, 40, 76, 42, 86, 46); c.quadraticCurveTo(96, 50, 86, 56); c.bezierCurveTo(70, 60, 50, 60, 36, 58); c.bezierCurveTo(24, 58, 14, 58, 8, 52); c.fill();
      for (const [x, s] of [[30, 1], [64, 1]]) for (const d of [-1, 1]) stem(c, [[x, 52], [x + d * 2, 64], [x + d * 7, 68]], 3);
      cut(c, () => { for (let k = 0; k < 26; k++) { const x = 12 + k * 2.9, y = 46 + ((k * 7) % 9) * 0.9; blob(c, x, y, 0.9, 0.9, 0, k, 0); } for (const x of [20, 40, 60]) sline(c, [[x, 43], [x + 2, 57]], 1.4); blob(c, 88, 49, 0.9, 0.9, 0, 1, 0); });
    },
    roadrunner(c) {   // Geococcyx californianus: a ground cuckoo with a shaggy crest, long heavy bill, streaked body and a long tail held high
      blob(c, 48, 54, 16, 9, -0.2, 2, 0.04); blob(c, 66, 40, 6.5, 6, 0, 3, 0.04);
      c.beginPath(); c.moveTo(70, 38); c.lineTo(92, 40); c.lineTo(70, 43); c.fill();
      for (let k = 0; k < 5; k++) leaf(c, 64 - k, 35, 8 - k * 0.6, 1.6, -1.2 - k * 0.2, 0);
      leaf(c, 36, 50, 36, 5, -2.7, 0.05); leaf(c, 36, 52, 32, 4, -2.55, 0.05);
      for (const d of [-1, 1]) stem(c, [[50, 60], [50 + d * 4, 76], [52 + d * 8, 90]], 1.4);
      cut(c, () => { blob(c, 68, 39, 1, 1, 0, 1, 0); for (let k = 0; k < 7; k++) sline(c, [[38 + k * 4, 50], [40 + k * 4, 56]], 0.5); });
    },
    // The Caribbean and the tropical Americas
    lobsterClaw(c) {   // Heliconia rostrata: a hanging zigzag of boat-shaped red bracts tipped yellow, alternating down the stalk
      stem(c, [[50, 4], [50, 50], [50, 96]], 2);
      for (let k = 0; k < 8; k++) { const y = 10 + k * 10.5, s = k % 2 ? 1 : -1; c.beginPath(); c.moveTo(50, y); c.quadraticCurveTo(50 + s * 26, y + 2, 50 + s * 30, y + 16); c.quadraticCurveTo(50 + s * 16, y + 10, 50, y + 8); c.fill(); cut(c, () => sline(c, [[50 + s * 4, y + 5], [50 + s * 26, y + 13]], 0.6)); }
    },
    frangipani(c) {   // Plumeria rubra: five thick waxy petals overlapping in a pinwheel, each twisted one way
      for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; c.save(); c.translate(50, 50); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(10, -10, 38, -10, 40, 4); c.bezierCurveTo(36, 14, 14, 10, 0, 0); c.fill(); c.restore(); }
      cut(c, () => { blob(c, 50, 50, 4.4, 4.4, 0, 1, 0); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; sline(c, [[50 + Math.cos(a) * 6, 50 + Math.sin(a) * 6], [50 + Math.cos(a + 0.25) * 22, 50 + Math.sin(a + 0.25) * 22]], 0.6); } });
    },
    monsteraTrue(c) {   // Monstera deliciosa: a heart-based leaf deeply split to the midrib, with rows of holes (fenestrations) between the splits
      blob(c, 50, 48, 38, 36, 0, 2, 0.02);
      cut(c, () => { for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const y = 24 + k * 13; sline(c, [[50 + s * 24, y - 6], [50 + s * 42, y - 14]], 3); blob(c, 50 + s * 12, y + 2, 2.6, 4, s * 0.6, k, 0.1); } blob(c, 50, 86, 6, 6, 0, 1, 0); });
      stem(c, [[50, 82], [50, 98]], 2.4);
      cut(c, () => sline(c, [[50, 82], [50, 14]], 1));
    },
    royalPalm(c) {   // Roystonea regia: a smooth grey trunk swelling at the middle, a green crownshaft, and arching feather-leaves
      c.beginPath(); c.moveTo(46, 98); c.bezierCurveTo(42, 70, 46, 50, 47, 34); c.lineTo(53, 34); c.bezierCurveTo(54, 50, 58, 70, 54, 98); c.fill();
      c.beginPath(); c.roundRect(46.5, 22, 7, 14, 2); c.fill();
      for (const [a, L] of [[-2.6, 38], [-2.1, 36], [-1.57, 30], [-1.0, 36], [-0.5, 38], [2.7, 30], [0.4, 30]]) { const x1 = 50 + Math.cos(a) * L, y1 = 22 + Math.sin(a) * L + (Math.abs(a) > 1.8 || Math.abs(a) < 1 ? 14 : 0); stem(c, [[50, 22], [50 + Math.cos(a) * L * 0.6, 22 + Math.sin(a) * L * 0.6 - 4], [x1, y1]], 1.2); for (let k = 1; k < 9; k++) { const t = k / 9, x = 50 + (x1 - 50) * t, y = 22 + (y1 - 22) * t - Math.sin(t * Math.PI) * 4; stem(c, [[x, y], [x, y + 5]], 0.8); } }
      cut(c, () => { for (let k = 0; k < 9; k++) sline(c, [[47, 92 - k * 6.5], [53, 92 - k * 6.5]], 0.5); });
    },
    passionflowerTrue(c) {   // Passiflora edulis: ten petals and sepals, a crown (corona) of wavy filaments banded purple and white, five stamens and three styles above
      petalRing(c, 50, 50, 10, 36, 6.4, -Math.PI / 2, 0, 2);
      cut(c, () => blob(c, 50, 50, 24, 24, 0, 1, 0));
      for (let k = 0; k < 40; k++) { const a = k * 2 * Math.PI / 40; stem(c, [[50 + Math.cos(a) * 8, 50 + Math.sin(a) * 8], [50 + Math.cos(a + 0.06) * 16, 50 + Math.sin(a + 0.06) * 16], [50 + Math.cos(a) * 23, 50 + Math.sin(a) * 23]], 0.8); }
      cut(c, () => blob(c, 50, 50, 7, 7, 0, 2, 0));
      for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; leaf(c, 50, 50, 8, 2.6, a, 0); }
      for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 3 + Math.PI / 3; stem(c, [[50, 50], [50 + Math.cos(a) * 9, 50 + Math.sin(a) * 9]], 1); blob(c, 50 + Math.cos(a) * 10, 50 + Math.sin(a) * 10, 1.8, 1.8, 0, k, 0); }
    },
    pineappleTrue(c) {   // Ananas comosus: a fruit of fused berries in interlocking spirals (the eyes, each with a tiny bract), crowned with stiff toothed leaves
      blob(c, 50, 66, 20, 27, 0, 4, 0.02);
      cut(c, () => { for (let i = -6; i <= 6; i++) { sline(c, [[30 + i * 6, 42], [58 + i * 6, 94]], 0.7); sline(c, [[70 + i * 6, 42], [42 + i * 6, 94]], 0.7); } });
      for (let k = 0; k < 11; k++) { const a = -Math.PI / 2 + (k - 5) * 0.2; leaf(c, 50, 40, 32 - Math.abs(k - 5) * 3, 3.4, a, (k - 5) * 0.02); }
    },
    lignumVitae(c) {   // Guaiacum officinale, national flower of Jamaica: small pinnate leaves and five-petalled blue flowers on long stalks
      pinnate(c, [20, 80], [50, 54], 2, 10, 4.6, 1.1, false); pinnate(c, [80, 82], [56, 58], 2, 10, 4.6, 1.1, false);
      for (const [x, y] of [[36, 30], [62, 24], [50, 44]]) { stem(c, [[50, 60], [x, y + 6]], 0.8); petalRing(c, x, y, 5, 8, 3.4, -Math.PI / 2, 0, 1); cut(c, () => blob(c, x, y, 1.6, 1.6, 0, 1, 0)); }
    },
    queenAngelfish(c) {   // Holacanthus ciliaris: a tall, flat body, a blue-ringed dark crown on the forehead, dorsal and anal fins drawn out in long trails
      fish(c, { L: 48, H: 22, x: 56, seed: 8, tail: 'fan', tl: 0.36, dorsal: 1.8, anal: 1.7, sweep: 1.3, dx: -0.1 });
      cut(c, () => { blob(c, 68, 38, 3.4, 3.4, 0, 1, 0); for (let k = 0; k < 6; k++) sline(c, [[40 + k * 4, 40], [42 + k * 4, 60]], 0.4); });
      blob(c, 68, 38, 1.6, 1.6, 0, 2, 0);
    },
    hawksbill(c) {   // Eretmochelys imbricata: a narrow hawk-like beak, and overlapping (imbricate) shell plates with serrated rear edges
      blob(c, 50, 52, 24, 30, 0, 2, 0.02);
      cut(c, () => { for (let k = 0; k < 5; k++) { const y = 28 + k * 11; sline(c, [[42, y], [58, y]], 0.8); } sline(c, [[42, 26], [42, 80]], 0.8); sline(c, [[58, 26], [58, 80]], 0.8); for (let k = 0; k < 4; k++) for (const s of [-1, 1]) sline(c, [[50 + s * 8, 32 + k * 12], [50 + s * 22, 30 + k * 12]], 0.8); });
      for (let k = 0; k < 9; k++) { const t = k / 8, a = Math.PI * 0.2 + t * Math.PI * 0.6; c.beginPath(); c.moveTo(50 + Math.cos(a) * 23, 52 + Math.sin(a) * 29); c.lineTo(50 + Math.cos(a + 0.08) * 27, 52 + Math.sin(a + 0.08) * 32); c.lineTo(50 + Math.cos(a + 0.16) * 23, 52 + Math.sin(a + 0.16) * 29); c.fill(); }
      blob(c, 50, 18, 7, 8, 0, 3, 0.02); c.beginPath(); c.moveTo(46, 12); c.lineTo(50, 4); c.lineTo(54, 12); c.fill();
      for (const s of [-1, 1]) { leaf(c, 50 + s * 18, 34, 28, 7, -Math.PI / 2 + s * 1.9, s * 0.2); leaf(c, 50 + s * 16, 74, 14, 5, Math.PI / 2 - s * 1.0, 0); }
    },
    greenIguana(c) {   // Iguana iguana: a crest of spines down the back, a hanging dewlap, the large round scale on the cheek, a long banded tail
      c.beginPath(); c.moveTo(88, 40); c.bezierCurveTo(80, 34, 70, 36, 62, 40); c.bezierCurveTo(48, 44, 34, 46, 22, 50); c.bezierCurveTo(14, 54, 8, 62, 6, 74); c.bezierCurveTo(12, 64, 20, 58, 28, 56); c.bezierCurveTo(44, 54, 58, 54, 66, 50); c.bezierCurveTo(74, 48, 84, 50, 90, 46); c.fill();
      c.beginPath(); c.moveTo(78, 46); c.quadraticCurveTo(80, 58, 72, 58); c.quadraticCurveTo(70, 52, 72, 48); c.fill();
      for (let k = 0; k < 14; k++) { const x = 80 - k * 4, y = 37 + k * 0.9; c.beginPath(); c.moveTo(x - 1.6, y + 1); c.lineTo(x, y - 4); c.lineTo(x + 1.6, y + 1); c.fill(); }
      for (const x of [40, 62]) for (const d of [-1, 1]) stem(c, [[x, 52], [x + d * 3, 62], [x + d * 7, 66]], 2);
      cut(c, () => { blob(c, 76, 44, 2.2, 2.2, 0, 1, 0); blob(c, 84, 40, 0.9, 0.9, 0, 2, 0); for (const t of [0.3, 0.5, 0.7]) sline(c, [[22 - t * 14, 48 + t * 12], [26 - t * 14, 56 + t * 10]], 1); });
    },
    // South America
    victoriaLily(c) {   // Victoria amazonica: a vast round floating leaf with an upturned rim and a notch, ribbed beneath; a white flower opening
      c.beginPath(); c.ellipse(50, 66, 44, 16, 0, 0, Math.PI * 2); c.fill();
      cut(c, () => { c.beginPath(); c.ellipse(50, 64, 40, 12.5, 0, 0, Math.PI * 2); c.fill(); });
      c.beginPath(); c.ellipse(50, 66, 38, 11, 0, 0, Math.PI * 2); c.fill();
      cut(c, () => { for (let k = 0; k < 14; k++) { const a = k * Math.PI / 7; sline(c, [[50, 66], [50 + Math.cos(a) * 36, 66 + Math.sin(a) * 10]], 0.5); } sline(c, [[86, 62], [94, 66]], 2); });
      for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.3; leaf(c, 50, 50, 22 - Math.abs(k - 4) * 1.6, 4.6, a, 0); }
    },
    monkeyPuzzle(c) {   // Araucaria araucana: rope-like branches densely clad in stiff, sharp, overlapping triangular leaves in spirals
      for (const [x0, y0, x1, y1] of [[50, 96, 50, 6], [50, 40, 18, 30], [50, 40, 82, 30], [50, 64, 14, 58], [50, 64, 86, 58]]) {
        const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0);
        for (let k = 0; k < L / 3; k++) { const t = k / (L / 3), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, w = x0 === x1 ? 6 : 5; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a + s * 0.7) * w, y + Math.sin(a + s * 0.7) * w); c.lineTo(x + Math.cos(a) * 3, y + Math.sin(a) * 3); c.fill(); } }
      }
    },
    cacaoPod(c) {   // Theobroma cacao: ridged, furrowed pods growing straight from the trunk, and the small flowers on cushions beside them
      c.beginPath(); c.roundRect(14, 4, 14, 92, 4); c.fill();
      blob(c, 56, 52, 18, 30, 0.35, 2, 0.02);
      cut(c, () => { for (let k = -3; k <= 3; k++) sline(c, [[56 + k * 5 + 10, 26], [56 + k * 5.5, 52], [56 + k * 5 - 10, 78]], 0.8); });
      stem(c, [[28, 34], [40, 34]], 2.4);
      for (const [x, y] of [[32, 66], [34, 74]]) { stem(c, [[28, y], [x, y]], 0.8); petalRing(c, x + 2, y, 5, 3, 1.2, 0, 0, 0.5); }
    },
    ceibo(c) {   // Erythrina crista-galli, national flower of Argentina and Uruguay: fleshy crimson flowers, the broad upper petal folded like a keel, on a long raceme
      stem(c, [[50, 96], [50, 50], [52, 6]], 2);
      for (let k = 0; k < 6; k++) { const y = 18 + k * 13, s = k % 2 ? 1 : -1; stem(c, [[50, y], [50 + s * 6, y - 2]], 0.9); c.beginPath(); c.moveTo(50 + s * 6, y - 2); c.bezierCurveTo(50 + s * 24, y - 14, 50 + s * 34, y - 4, 50 + s * 30, y + 6); c.bezierCurveTo(50 + s * 22, y + 4, 50 + s * 14, y + 2, 50 + s * 6, y - 2); c.fill(); cut(c, () => sline(c, [[50 + s * 10, y - 1], [50 + s * 28, y + 2]], 0.6)); }
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) leaf(c, 50, 88, 16, 6, -Math.PI / 2 + s * (0.9 + k * 0.5), 0);
    },
    cantuta(c) {   // Cantua buxifolia, national flower of Peru and Bolivia: hanging, long, narrow tubular flowers flaring into five lobes
      stem(c, [[8, 18], [50, 12], [92, 18]], 2);
      for (const [x, L] of [[24, 62], [40, 74], [58, 70], [76, 58]]) { stem(c, [[x, 14], [x, 20]], 1); c.beginPath(); c.moveTo(x - 2.4, 20); c.lineTo(x - 1.6, 20 + L * 0.7); c.lineTo(x - 7, 20 + L); c.lineTo(x + 7, 20 + L); c.lineTo(x + 1.6, 20 + L * 0.7); c.lineTo(x + 2.4, 20); c.fill(); cut(c, () => { for (const d of [-3.5, 0, 3.5]) sline(c, [[x + d * 0.4, 20 + L * 0.82], [x + d, 20 + L - 0.5]], 0.5); }); blob(c, x, 22, 3, 3.6, 0, x, 0.05); }
    },
    quinoa(c) {   // Chenopodium quinoa: a dense, clustered panicle of tiny grains atop the stalk; goosefoot-shaped leaves
      stem(c, [[50, 97], [50, 56], [50, 8]], 2.2);
      for (let k = 0; k < 14; k++) { const y = 10 + k * 3.4, w = 4 + Math.sin(k / 13 * Math.PI) * 13; for (const s of [-1, 1]) for (let j = 0; j < 3; j++) blob(c, 50 + s * (w * (0.4 + j * 0.3)), y + j * 0.6, 2.2, 1.9, 0, k * 3 + j + s, 0.2); }
      for (const [y, s] of [[66, -1], [74, 1], [84, -1]]) { c.save(); c.translate(50, y); c.scale(s, 1); shell(c, [[0, 0], [10, -6], [20, -8], [26, -4], [22, 0], [26, 4], [16, 6], [8, 4]]); c.restore(); }
    },
    lapacho(c) {   // Handroanthus impetiginosus: clusters of pink trumpet flowers, each with a yellow throat, on bare branches
      stem(c, [[50, 96], [50, 66], [34, 48]], 3); stem(c, [[50, 66], [66, 50]], 2.4);
      for (const [cx, cy] of [[34, 40], [66, 42]]) for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.55, x = cx + Math.cos(a) * 14, y = cy + Math.sin(a) * 14; c.beginPath(); c.moveTo(cx + Math.cos(a) * 3, cy + Math.sin(a) * 3); c.lineTo(x - Math.sin(a) * 5, y + Math.cos(a) * 5); c.lineTo(x + Math.sin(a) * 5, y - Math.cos(a) * 5); c.fill(); blob(c, x + Math.cos(a) * 2, y + Math.sin(a) * 2, 5, 4, a, k, 0.15); cut(c, () => blob(c, x, y, 1.6, 1.4, 0, 1, 0)); }
    },
    redBelliedPiranha(c) {   // Pygocentrus nattereri: a deep, compressed body, blunt head with a jutting jaw of triangular teeth, an adipose fin, the belly red
      fish(c, { L: 56, H: 21, seed: 9, tl: 0.3, dorsal: 0.9, anal: 1.1, jaw: 1, second: 1 });
      cut(c, () => { for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(80 + k * 1.6, 54); c.lineTo(80.8 + k * 1.6, 51.5); c.lineTo(81.6 + k * 1.6, 54); c.fill(); } for (let k = 0; k < 12; k++) blob(c, 40 + (k % 4) * 8, 40 + Math.floor(k / 4) * 5, 0.8, 0.8, 0, k, 0); });
    },
    blueMorpho(c) {   // Morpho menelaus: broad wings, the upper side brilliant blue edged in black, the forewing with white spots near the tip
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(50 + s * 2, 44); c.bezierCurveTo(50 + s * 18, 20, 50 + s * 38, 14, 50 + s * 46, 20); c.bezierCurveTo(50 + s * 44, 36, 50 + s * 34, 46, 50 + s * 4, 50); c.fill(); c.beginPath(); c.moveTo(50 + s * 3, 50); c.bezierCurveTo(50 + s * 26, 48, 50 + s * 40, 60, 50 + s * 34, 76); c.bezierCurveTo(50 + s * 26, 86, 50 + s * 12, 80, 50 + s * 3, 62); c.fill(); cut(c, () => { c.beginPath(); c.moveTo(50 + s * 5, 46); c.bezierCurveTo(50 + s * 18, 28, 50 + s * 32, 24, 50 + s * 38, 26); c.bezierCurveTo(50 + s * 34, 38, 50 + s * 24, 46, 50 + s * 6, 49); c.fill(); c.beginPath(); c.moveTo(50 + s * 6, 52); c.bezierCurveTo(50 + s * 22, 52, 50 + s * 32, 60, 50 + s * 28, 72); c.bezierCurveTo(50 + s * 22, 78, 50 + s * 12, 74, 50 + s * 6, 62); c.fill(); }); c.beginPath(); c.moveTo(50 + s * 6, 47); c.bezierCurveTo(50 + s * 18, 32, 50 + s * 28, 30, 50 + s * 32, 31); c.bezierCurveTo(50 + s * 30, 38, 50 + s * 22, 45, 50 + s * 6, 49); c.fill(); c.beginPath(); c.moveTo(50 + s * 7, 54); c.bezierCurveTo(50 + s * 20, 55, 50 + s * 26, 62, 50 + s * 24, 69); c.bezierCurveTo(50 + s * 18, 72, 50 + s * 12, 69, 50 + s * 7, 61); c.fill(); for (const [x, y] of [[40, 22], [36, 26]]) cut(c, () => blob(c, 50 + s * x, y, 1.4, 1.4, 0, 1, 0)); }
      blob(c, 50, 52, 2.2, 15, 0, 1, 0.04); for (const s of [-1, 1]) stem(c, [[50 + s, 38], [50 + s * 6, 26], [50 + s * 8, 18]], 0.9);
    },
    poisonDartFrog(c) {   // Dendrobates tinctorius: a small frog in bold blotches, the toes ending in round adhesive discs
      blob(c, 50, 52, 18, 22, 0, 2, 0.03); blob(c, 50, 32, 13, 9, 0, 3, 0.03);
      for (const s of [-1, 1]) { blob(c, 50 + s * 8, 26, 4, 4, 0, s, 0); stem(c, [[50 + s * 14, 40], [50 + s * 24, 46], [50 + s * 28, 36]], 3); for (const d of [-1, 0, 1]) { stem(c, [[50 + s * 28, 36], [50 + s * (30 + d * 3), 28 + Math.abs(d)]], 1.2); blob(c, 50 + s * (30 + d * 3), 27 + Math.abs(d), 1.6, 1.6, 0, d, 0); } stem(c, [[50 + s * 14, 66], [50 + s * 28, 76], [50 + s * 22, 88]], 3.4); for (const d of [-1, 0, 1]) { stem(c, [[50 + s * 22, 88], [50 + s * (20 + d * 4), 95]], 1.2); blob(c, 50 + s * (20 + d * 4), 95.5, 1.6, 1.6, 0, d, 0); } }
      cut(c, () => { blob(c, 50, 48, 6, 10, 0, 1, 0.1); blob(c, 41, 60, 3.4, 5, 0.3, 2, 0.1); blob(c, 59, 62, 3.4, 5, -0.3, 3, 0.1); for (const s of [-1, 1]) blob(c, 50 + s * 8, 26, 1.6, 1.6, 0, s, 0); });
    },
  });
  Object.assign(PLANTS, {
    // Northern Europe
    englishOak(c) {   // Quercus robur: rounded lobes, ear-like lobes (auricles) at the base of a very short stalk; acorns on long stalks
      const R = [[50, 8], [55, 9], [57, 16], [54, 20], [58, 24], [64, 22], [66, 30], [59, 36], [63, 40], [70, 40], [71, 50], [62, 54], [62, 60], [56, 66], [54, 72], [53, 74], [50, 75]];
      shell(c, mirror(R)); for (const s of [1, -1]) for (const [x, y, r] of [[55, 13, 3.6], [63, 26, 4.4], [67, 45, 5]]) blob(c, 50 + s * (x - 50), y, r, r * 0.9, 0, x, 0.04);
      for (const s of [-1, 1]) blob(c, 50 + s * 4, 74, 2.6, 2, 0, s, 0);
      cut(c, () => { sline(c, [[50, 74], [50, 12]], 0.8); for (const [x, y, yy] of [[55, 13, 18], [63, 26, 30], [67, 45, 48]]) for (const s of [1, -1]) sline(c, [[50, yy], [50 + s * (x - 50), y]], 0.5); });
      stem(c, [[50, 76], [56, 84], [70, 86]], 1.2); for (const [x, y] of [[72, 92], [80, 86]]) { blob(c, x, y, 3.4, 5, 0.3, x, 0.02); c.beginPath(); c.ellipse(x - 1, y - 4, 4, 2.2, 0.3, 0, Math.PI * 2); c.fill(); stem(c, [[70, 86], [x - 1, y - 5]], 0.8); }
    },
    silverBirch(c) {   // Betula pendula: drooping twigs, triangular double-toothed leaves, and long hanging catkins
      stem(c, [[20, 4], [40, 30], [56, 64], [64, 96]], 1.4); stem(c, [[40, 30], [70, 40], [84, 60]], 1);
      for (const [x, y, a] of [[30, 20, 2.4], [48, 44, 0.6], [58, 72, 2.6], [70, 42, 1.4], [82, 58, 0.9]]) { c.save(); c.translate(x, y); c.rotate(a); shell(c, [[0, 0], [12, -9], [16, 0], [12, 9]]); cut(c, () => { sline(c, [[1, 0], [14, 0]], 0.5); for (let k = 1; k < 4; k++) for (const s of [-1, 1]) sline(c, [[k * 3.4, 0], [k * 3.4 + 2.6, s * 3.6]], 0.4); }); c.restore(); }
      for (const [x, y] of [[44, 34], [62, 46]]) { c.beginPath(); c.roundRect(x - 2.4, y, 4.8, 30, 2.4); c.fill(); cut(c, () => { for (let k = 1; k < 10; k++) sline(c, [[x - 2.4, y + k * 3], [x + 2.4, y + k * 3 + 1]], 0.5); }); }
    },
    heather(c) {   // Calluna vulgaris: wiry stems with tiny scale-like leaves, and spikes of small bell flowers
      for (const [x0, x1] of [[50, 30], [50, 50], [50, 70]]) { stem(c, [[50, 96], [(x0 + x1) / 2, 70], [x1, 12]], 1.4); for (let k = 0; k < 12; k++) { const y = 16 + k * 4.6, x = x1 + (50 - x1) * (y - 12) / 84; for (const s of [-1, 1]) blob(c, x + s * 2.6, y, 2, 1.6, 0, k + s, 0.15); } }
    },
    bluebell(c) {   // Hyacinthoides non-scripta: a nodding stem with all its narrow bells hanging to one side, petal tips curled back
      stem(c, [[40, 97], [42, 50], [50, 20], [64, 10]], 1.8);
      for (let k = 0; k < 7; k++) { const t = 0.2 + k * 0.11, x = 42 + t * 22 + Math.sin(t * 3) * 4, y = 16 + k * 9; stem(c, [[x - 6, y - 6], [x, y - 2]], 0.8); c.beginPath(); c.moveTo(x - 3, y - 2); c.lineTo(x - 4, y + 9); c.quadraticCurveTo(x, y + 13, x + 4, y + 9); c.lineTo(x + 3, y - 2); c.fill(); for (const d of [-1, 1]) stem(c, [[x + d * 3.8, y + 9], [x + d * 6, y + 8]], 0.9); }
      for (const a of [-1.9, -1.3]) leaf(c, 40, 97, 44, 3.2, a, 0.1);
    },
    scotsPine(c) {   // Pinus sylvestris: needles in pairs, twisted, blue-green; a small pointed cone with knobbed scales; orange upper bark
      stem(c, [[14, 60], [50, 44], [88, 36]], 2.4);
      for (let k = 0; k < 9; k++) { const t = 0.08 + k * 0.1, x = 14 + t * 74, y = 60 - t * 24; for (const s of [-1, 1]) stem(c, [[x, y], [x + s * 3 + 2, y - 8], [x + s * 6 + 4, y - 16]], 0.9); }
      blob(c, 58, 66, 7, 11, 0.15, 2, 0.03); cut(c, () => { for (let r = 0; r < 4; r++) for (let k = -1; k <= 1; k++) blob(c, 58 + k * 4 + (r % 2) * 2, 59 + r * 4.6, 1, 0.8, 0, r + k, 0); });
      stem(c, [[58, 55], [56, 47]], 1.4);
    },
    flyAgaric(c) {   // Amanita muscaria: a red cap scattered with white warts, white gills, a skirt-like ring and a bulbous base with rings of volva
      c.beginPath(); c.moveTo(12, 46); c.bezierCurveTo(14, 18, 86, 18, 88, 46); c.quadraticCurveTo(50, 40, 12, 46); c.fill();
      cut(c, () => { for (const [x, y, r] of [[30, 34, 2.4], [42, 26, 2], [56, 26, 2.6], [70, 34, 2.2], [50, 36, 1.8], [36, 42, 1.6], [64, 42, 1.6], [80, 42, 1.4], [22, 42, 1.4]]) blob(c, x, y, r, r * 0.8, 0, x, 0.2); });
      c.beginPath(); c.moveTo(44, 46); c.lineTo(42, 86); c.quadraticCurveTo(50, 98, 58, 86); c.lineTo(56, 46); c.fill();
      c.beginPath(); c.moveTo(40, 58); c.quadraticCurveTo(50, 54, 60, 58); c.lineTo(58, 64); c.quadraticCurveTo(50, 62, 42, 64); c.fill();
      cut(c, () => { for (let k = 0; k < 3; k++) sline(c, [[43, 84 + k * 3], [57, 84 + k * 3]], 0.6); for (let k = -5; k <= 5; k++) sline(c, [[50 + k * 6, 45], [50 + k * 1.2, 47]], 0.4); });
    },
    rowan(c) {   // Sorbus aucuparia: pinnate leaves of toothed leaflets, and flat-topped clusters of orange-red berries
      pinnate(c, [14, 94], [40, 58], 5, 10, 3, 1.2); pinnate(c, [86, 94], [62, 60], 5, 10, 3, 1.2);
      for (let k = 0; k < 15; k++) { const a = k * 2.4, r = 3 + Math.sqrt(k) * 5; blob(c, 50 + Math.cos(a) * r, 28 + Math.sin(a) * r * 0.6, 3.4, 3.2, 0, k, 0.03); cut(c, () => blob(c, 50 + Math.cos(a) * r, 28 + Math.sin(a) * r * 0.6 - 1.6, 0.6, 0.6, 0, 1, 0)); }
      stem(c, [[50, 40], [50, 60]], 1.4);
    },
    atlanticHerring(c) {   // Clupea harengus: a slim silver fish, a single dorsal fin mid-back, deeply forked tail, a keeled belly and no lateral line
      fish(c, { L: 70, H: 12, seed: 6, dorsal: 0.9, anal: 0.45, tl: 0.32, dx: 0 });
      cut(c, () => { for (let k = 0; k < 6; k++) sline(c, [[34 + k * 6, 46], [37 + k * 6, 54]], 0.4); });
    },
    honeyBee(c) {   // Apis mellifera: a hairy thorax, banded abdomen, two pairs of veined wings, elbowed antennae, pollen baskets on the hind legs
      blob(c, 50, 64, 9, 16, 0, 2, 0.02); blob(c, 50, 40, 9, 9, 0, 3, 0.04); blob(c, 50, 26, 7, 6, 0, 4, 0.02);
      cut(c, () => { for (let k = 0; k < 4; k++) sline(c, [[42, 58 + k * 6], [58, 58 + k * 6]], 1.6); });
      for (const s of [-1, 1]) { c.save(); c.translate(50 + s * 6, 38); c.scale(s, 1); c.beginPath(); c.ellipse(16, -10, 18, 7, -0.5, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(14, 2, 12, 5, -0.15, 0, Math.PI * 2); c.fill(); cut(c, () => { sline(c, [[2, -2], [16, -12], [30, -18]], 0.5); sline(c, [[8, -6], [20, -4], [28, -12]], 0.4); sline(c, [[2, 1], [22, 1]], 0.4); }); c.restore(); stem(c, [[50 + s * 3, 22], [50 + s * 8, 14], [50 + s * 14, 12]], 0.9); for (const [y, L] of [[44, 10], [48, 12], [52, 16]]) stem(c, [[50 + s * 7, y], [50 + s * (7 + L), y + L * 0.8]], 1); blob(c, 50 + s * 18, 63, 2.6, 3.4, 0, s, 0); }
    },
    hedgehog(c) {   // Erinaceus europaeus: a dome of spines, a pointed snout with a dark nose, small round ears, short legs
      for (let k = 0; k < 60; k++) { const a = Math.PI + (k / 59) * Math.PI, r = 30 + (k % 3) * 2.4; stem(c, [[52 + Math.cos(a) * 18, 64 + Math.sin(a) * 16], [52 + Math.cos(a) * r, 64 + Math.sin(a) * (r - 4)]], 1.2); }
      blob(c, 52, 62, 28, 16, 0, 2, 0.04);
      c.beginPath(); c.moveTo(74, 56); c.quadraticCurveTo(88, 60, 94, 66); c.quadraticCurveTo(84, 72, 72, 72); c.fill(); blob(c, 94, 66, 1.8, 1.8, 0, 1, 0);
      cut(c, () => { blob(c, 82, 62, 1.2, 1.2, 0, 1, 0); }); blob(c, 76, 54, 2.6, 2.6, 0, 3, 0);
      for (const x of [36, 48, 64, 72]) stem(c, [[x, 74], [x, 80]], 2.4);
    },
    // The Alps
    edelweiss(c) {   // Leontopodium nivale: a star of thick white-woolly bracts round a tight cluster of small yellow flower heads
      for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 9 + (k % 2) * 0.1, L = 26 + (k % 3) * 5; leaf(c, 50, 46, L, 7, a, 0.04); }
      cut(c, () => { for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 9; for (let j = 0; j < 4; j++) blob(c, 50 + Math.cos(a) * (12 + j * 4), 46 + Math.sin(a) * (12 + j * 4), 0.7, 0.7, 0, j, 0); } blob(c, 50, 46, 10, 10, 0, 1, 0.05); });
      for (const [x, y] of [[50, 46], [45, 42], [55, 42], [45, 50], [55, 50]]) { blob(c, x, y, 3.2, 3.2, 0, x + y, 0.1); cut(c, () => blob(c, x, y, 0.8, 0.8, 0, 1, 0)); }
      stem(c, [[50, 60], [50, 97]], 1.8);
    },
    trumpetGentian(c) {   // Gentiana acaulis: one huge deep-blue trumpet held almost on the ground, five pointed lobes, speckled green inside
      c.beginPath(); c.moveTo(42, 88); c.bezierCurveTo(40, 64, 28, 40, 24, 16); c.lineTo(76, 16); c.bezierCurveTo(72, 40, 60, 64, 58, 88); c.fill();
      for (let k = 0; k < 5; k++) { const x = 26 + k * 12; c.beginPath(); c.moveTo(x - 6, 18); c.lineTo(x, 6); c.lineTo(x + 6, 18); c.fill(); }
      cut(c, () => { c.beginPath(); c.ellipse(50, 18, 22, 4, 0, 0, Math.PI * 2); c.fill(); for (let k = 0; k < 5; k++) sline(c, [[30 + k * 10, 24], [44 + k * 3, 80]], 0.6); });
      for (let k = 0; k < 6; k++) blob(c, 38 + k * 5, 18 + (k % 2), 0.9, 0.9, 0, k, 0);
      for (const s of [-1, 1]) leaf(c, 50, 94, 26, 8, -Math.PI / 2 + s * 1.25, s * 0.1);
    },
    alpenrose(c) {   // Rhododendron ferrugineum: leathery leaves rust-brown beneath, and clusters of funnel-shaped pink-red flowers
      for (const a of [-2.6, -2.1, -1.0, -0.5, 2.4, 0.7]) leaf(c, 50, 64, 24, 6, a, 0.05);
      stem(c, [[50, 64], [50, 97]], 2.2);
      for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.42, x = 50 + Math.cos(a) * 18, y = 46 + Math.sin(a) * 18; c.beginPath(); c.moveTo(50 + Math.cos(a) * 4, 46 + Math.sin(a) * 4); c.lineTo(x - Math.sin(a) * 5, y + Math.cos(a) * 5); c.lineTo(x + Math.sin(a) * 5, y - Math.cos(a) * 5); c.fill(); petalRing(c, x, y, 5, 4, 2.4, a, 0, 0); }
    },
    swissStonePine(c) {   // Pinus cembra: needles in fives; a squat, egg-shaped purple cone that never opens, its seeds spread by nutcrackers
      stem(c, [[10, 30], [50, 34], [90, 30]], 2);
      for (let k = 0; k < 7; k++) { const x = 16 + k * 11; for (let j = 0; j < 5; j++) { const a = -Math.PI / 2 + (j - 2) * 0.22; stem(c, [[x, 33], [x + Math.cos(a) * 12, 33 + Math.sin(a) * 12], [x + Math.cos(a) * 22, 33 + Math.sin(a) * 22]], 0.7); } }
      blob(c, 50, 64, 14, 18, 0, 2, 0.02); cut(c, () => { for (let r = 0; r < 6; r++) for (let k = -2; k <= 2; k++) { const y = 52 + r * 5, w = 12 - Math.abs(r - 2.5) * 2; sline(c, [[50 + k * w * 0.35 - 2, y], [50 + k * w * 0.35, y + 2], [50 + k * w * 0.35 + 2, y]], 0.6); } });
    },
    soldanella(c) {   // Soldanella alpina: violet bells pushing up through the snow, their mouths deeply fringed; round, leathery leaves
      for (const [x, y, h] of [[38, 30, 44], [62, 22, 50]]) { stem(c, [[50, 96], [x, y + 20], [x, y]], 1.2); c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x - 10, y + 16); c.lineTo(x + 10, y + 16); c.lineTo(x + 3, y); c.fill(); for (let k = 0; k < 9; k++) stem(c, [[x - 9 + k * 2.25, y + 15], [x - 10 + k * 2.5, y + 22]], 0.7); }
      for (const [x, s] of [[34, -1], [66, 1]]) { blob(c, x, 86, 12, 8, 0, x, 0.03); cut(c, () => blob(c, x - s * 10, 86, 3, 2, 0, 1, 0)); }
    },
    europeanLarch(c) {   // Larix decidua: soft needles in tufts on short shoots (the only European conifer to drop them), small upright cones
      stem(c, [[8, 54], [50, 48], [92, 56]], 2.2);
      for (const x of [18, 36, 64, 82]) for (let k = 0; k < 13; k++) { const a = -Math.PI / 2 + (k - 6) * 0.2; stem(c, [[x, 50], [x + Math.cos(a) * 12, 50 + Math.sin(a) * 12]], 0.6); }
      for (const x of [27, 50, 73]) { blob(c, x, 62, 5, 6.5, 0, x, 0.03); cut(c, () => { for (let r = 0; r < 3; r++) sline(c, [[x - 4, 58 + r * 3.5], [x, 60 + r * 3.5], [x + 4, 58 + r * 3.5]], 0.6); }); stem(c, [[x, 50], [x, 56]], 1); }
    },
    carlineThistle(c) {   // Carlina acaulis: a stemless silver thistle flat on the ground, a ring of shining papery bracts round the flower disc, spiny leaves
      for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + 0.26; c.save(); c.translate(50, 52); c.rotate(a); shell(c, [[0, -4], [30, -9], [38, -14], [42, -6], [46, 0], [42, 6], [38, 14], [30, 9], [0, 4]]); c.restore(); }
      for (let k = 0; k < 22; k++) { const a = k * 2 * Math.PI / 22; leaf(c, 50, 52, 26, 3, a, 0); }
      cut(c, () => blob(c, 50, 52, 15, 15, 0, 1, 0)); blob(c, 50, 52, 12, 12, 0, 2, 0.02);
      cut(c, () => { for (let k = 0; k < 30; k++) { const a = k * 2.4, r = Math.sqrt(k) * 2; blob(c, 50 + Math.cos(a) * r, 52 + Math.sin(a) * r, 0.8, 0.8, 0, k, 0); } });
    },
    brownTrout(c) {   // Salmo trutta: black and red spots, the red ones ringed in pale halos; an adipose fin, a near-square tail
      fish(c, { L: 68, H: 13.5, seed: 2, tl: 0.26, second: 1, jaw: 1 });
      cut(c, () => { for (const [x, y] of [[30, 46], [38, 44], [46, 46], [54, 44], [62, 47], [42, 52], [50, 51], [58, 52], [34, 50], [66, 50]]) blob(c, x, y, 2.2, 2.2, 0, x, 0); });
      for (const [x, y] of [[30, 46], [38, 44], [46, 46], [54, 44], [62, 47], [42, 52], [50, 51], [58, 52], [34, 50], [66, 50]]) blob(c, x, y, 1.2, 1.2, 0, y, 0);
    },
    alpineIbex(c) {   // Capra ibex: a stocky wild goat, the male's huge backward-sweeping horns ridged with knots, a short beard
      blob(c, 46, 56, 24, 12, 0, 2, 0.03); blob(c, 74, 44, 7, 8, 0.4, 3, 0.03); c.beginPath(); c.moveTo(76, 48); c.lineTo(84, 56); c.lineTo(78, 58); c.fill();
      c.lineWidth = 4.6; c.strokeStyle = '#000'; c.lineCap = 'round'; c.beginPath(); c.moveTo(72, 38); c.bezierCurveTo(64, 20, 48, 12, 34, 20); c.stroke();
      cut(c, () => { for (let k = 0; k < 9; k++) { const t = 0.1 + k * 0.1, x = 72 * (1 - t) ** 3 + 3 * 64 * t * (1 - t) ** 2 + 3 * 48 * t * t * (1 - t) + 34 * t ** 3, y = 38 * (1 - t) ** 3 + 3 * 20 * t * (1 - t) ** 2 + 3 * 12 * t * t * (1 - t) + 20 * t ** 3; blob(c, x, y, 2.6, 0.5, -Math.PI / 4 - t, k, 0); } });
      stem(c, [[80, 56], [79, 62]], 1.2); for (const x of [30, 38, 56, 64]) stem(c, [[x, 64], [x, 90]], 2.6); stem(c, [[22, 52], [20, 48]], 2);
    },
    apollo(c) {   // Parnassius apollo: white, almost translucent wings with black spots on the fore, and red eyespots ringed in black on the hind
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(50 + s * 2, 42); c.bezierCurveTo(50 + s * 16, 20, 50 + s * 38, 16, 50 + s * 44, 22); c.bezierCurveTo(50 + s * 42, 36, 50 + s * 32, 44, 50 + s * 4, 48); c.fill(); c.beginPath(); c.moveTo(50 + s * 3, 50); c.bezierCurveTo(50 + s * 24, 48, 50 + s * 38, 58, 50 + s * 32, 74); c.bezierCurveTo(50 + s * 24, 84, 50 + s * 10, 78, 50 + s * 3, 62); c.fill();
        cut(c, () => { c.beginPath(); c.moveTo(50 + s * 5, 43); c.bezierCurveTo(50 + s * 18, 24, 50 + s * 34, 21, 50 + s * 40, 25); c.bezierCurveTo(50 + s * 38, 34, 50 + s * 30, 42, 50 + s * 6, 46); c.fill(); c.beginPath(); c.moveTo(50 + s * 6, 52); c.bezierCurveTo(50 + s * 22, 51, 50 + s * 34, 59, 50 + s * 29, 72); c.bezierCurveTo(50 + s * 22, 79, 50 + s * 12, 74, 50 + s * 6, 61); c.fill(); });
        for (const [x, y, r] of [[22, 30, 2.6], [32, 28, 2.2], [16, 38, 2]]) blob(c, 50 + s * x, y, r, r, 0, x, 0); for (const [x, y] of [[18, 58], [24, 68]]) { blob(c, 50 + s * x, y, 4.6, 4.6, 0, x, 0); cut(c, () => blob(c, 50 + s * x, y, 3.2, 3.2, 0, 1, 0)); blob(c, 50 + s * x, y, 2, 2, 0, y, 0); } }
      blob(c, 50, 52, 2.2, 15, 0, 1, 0.04); for (const s of [-1, 1]) { stem(c, [[50 + s, 38], [50 + s * 6, 26], [50 + s * 8, 18]], 0.9); blob(c, 50 + s * 8, 18, 1.3, 1.3, 0, 2, 0); }
    },
    // The Mediterranean
    oliveBranch(c) {   // Olea europaea: narrow, leathery, grey-green leaves silvered beneath, in opposite pairs, and oval drupes
      stem(c, [[10, 80], [50, 54], [90, 22]], 1.8);
      for (let k = 0; k < 6; k++) { const t = 0.12 + k * 0.15, x = 10 + t * 80, y = 80 - t * 58; for (const s of [-1, 1]) leaf(c, x, y, 22 - k, 4, -0.62 + s * 0.95, s * 0.1); }
      for (const [x, y] of [[40, 72], [48, 74], [64, 50]]) { stem(c, [[x - 2, y - 10], [x, y - 6]], 0.8); blob(c, x, y, 4.4, 6, 0.2, x, 0.02); cut(c, () => blob(c, x - 1.4, y - 2.4, 0.8, 1.2, 0.2, 1, 0)); }
    },
    frenchLavender(c) {   // Lavandula stoechas: a fat purple spike of tight flowers topped by tall petal-like bracts, the rabbit ears
      for (const [x, a] of [[40, -0.15], [60, 0.15]]) { c.save(); c.translate(x, 54); c.rotate(a); stem(c, [[0, 44], [0, 6]], 1.4); c.beginPath(); c.roundRect(-6, -14, 12, 22, 6); c.fill(); cut(c, () => { for (let r = 0; r < 5; r++) for (const d of [-3, 0, 3]) blob(c, d + (r % 2) * 1.5, -11 + r * 4.4, 0.9, 0.9, 0, r, 0); }); for (const d of [-1, 0, 1]) leaf(c, d * 2, -13, 16, 4.4, -Math.PI / 2 + d * 0.3, 0); c.restore(); }
      for (const s of [-1, 1]) leaf(c, 50, 96, 22, 2.6, -Math.PI / 2 + s * 1.1, 0);
    },
    figTrue(c) {   // Ficus carica: big rough leaves of three to five rounded lobes, and pear-shaped figs with an eye at the base
      const R = [[50, 8], [57, 12], [59, 26], [66, 18], [76, 22], [76, 34], [68, 46], [78, 50], [76, 60], [62, 60], [56, 70], [50, 72]];
      shell(c, mirror(R)); for (const s of [1, -1]) for (const [x, y, r] of [[56, 13, 4], [72, 24, 6], [74, 55, 5]]) blob(c, 50 + s * (x - 50), y, r, r, 0, x, 0.04);
      cut(c, () => { for (const [x, y] of [[50, 12], [74, 24], [26, 24], [74, 56], [26, 56]]) sline(c, [[50, 70], [x, y]], 0.7); });
      stem(c, [[50, 70], [50, 80]], 1.6); blob(c, 72, 86, 8, 9, 0, 3, 0.02); c.beginPath(); c.moveTo(68, 80); c.quadraticCurveTo(72, 70, 76, 80); c.fill(); cut(c, () => blob(c, 72, 93, 1.4, 1, 0, 1, 0));
    },
    italianCypress(c) {   // Cupressus sempervirens: a narrow dark flame of a tree, branches pressed upright, and round cones of shield-shaped scales
      c.beginPath(); c.moveTo(50, 4); c.bezierCurveTo(60, 20, 64, 60, 58, 90); c.lineTo(42, 90); c.bezierCurveTo(36, 60, 40, 20, 50, 4); c.fill();
      cut(c, () => { for (let k = 0; k < 16; k++) { const y = 12 + k * 5; sline(c, [[50 + (k % 2 ? 2 : -2), y], [50 + (k % 2 ? 7 : -7), y - 6]], 0.6); } });
      stem(c, [[50, 90], [50, 97]], 2.4); blob(c, 76, 76, 6, 6, 0, 2, 0.02); cut(c, () => { sline(c, [[70, 76], [82, 76]], 0.6); sline(c, [[76, 70], [76, 82]], 0.6); });
    },
    stonePine(c) {   // Pinus pinea: an umbrella-crowned tree with long paired needles and heavy round cones holding pine nuts
      c.beginPath(); c.moveTo(10, 40); c.bezierCurveTo(14, 20, 86, 20, 90, 40); c.quadraticCurveTo(50, 50, 10, 40); c.fill();
      cut(c, () => { for (let k = 0; k < 9; k++) sline(c, [[16 + k * 8.5, 34 + Math.abs(k - 4) * 0.5], [20 + k * 8.5, 28]], 0.5); });
      stem(c, [[50, 44], [46, 70], [50, 97]], 4); stem(c, [[48, 56], [32, 44]], 2.4); stem(c, [[48, 56], [66, 44]], 2.4);
      blob(c, 74, 80, 9, 10, 0, 3, 0.02); cut(c, () => { for (let r = 0; r < 4; r++) for (let k = -1; k <= 1; k++) sline(c, [[74 + k * 5 - 2, 74 + r * 4], [74 + k * 5, 76 + r * 4], [74 + k * 5 + 2, 74 + r * 4]], 0.6); });
    },
    caperFlower(c) {   // Capparis spinosa: four white petals and a burst of long violet stamens; it grows from old walls and rock
      petalRing(c, 50, 48, 4, 26, 12, -Math.PI / 4, 0.05, 2);
      for (let k = 0; k < 34; k++) { const a = -Math.PI / 2 + (k - 16.5) * 0.09, L = 30 + (k % 3) * 6; stem(c, [[50, 48], [50 + Math.cos(a) * L * 0.6, 48 + Math.sin(a) * L * 0.6], [50 + Math.cos(a) * L, 48 + Math.sin(a) * L]], 0.6); blob(c, 50 + Math.cos(a) * L, 48 + Math.sin(a) * L, 1.2, 1.2, 0, k, 0); }
      stem(c, [[50, 52], [50, 97]], 1.6); for (const s of [-1, 1]) blob(c, 50 + s * 12, 84, 6, 5, 0, s, 0.03);
    },
    acanthus(c) {   // Acanthus mollis: deeply lobed, glossy leaves (carved on every Corinthian capital) and a tall spike of hooded flowers
      for (const s of [-1, 1]) { c.save(); c.translate(50, 94); c.scale(s, 1); c.rotate(-0.7); shell(c, [[0, 0], [8, -10], [6, -18], [14, -22], [12, -30], [20, -34], [16, -42], [8, -46], [4, -38], [-2, -30], [2, -22], [-4, -14], [-2, -6]]); c.restore(); }
      stem(c, [[50, 94], [50, 8]], 2); for (let k = 0; k < 9; k++) { const y = 14 + k * 7; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(50, y); c.quadraticCurveTo(50 + d * 9, y - 4, 50 + d * 10, y + 4); c.lineTo(50, y + 4); c.fill(); } }
    },
    giltheadBream(c) {   // Sparus aurata: a deep, compressed silver body, a gold bar between the eyes, a dark patch at the gill cover
      fish(c, { L: 56, H: 19, seed: 11, tl: 0.3, dorsal: 1.3, anal: 0.9, sweep: 1.1 });
      cut(c, () => { sline(c, [[76, 40], [80, 44]], 1.4); sline(c, [[66, 44], [68, 54]], 1.6); for (let k = 0; k < 6; k++) sline(c, [[32 + k * 5, 44], [62, 44 + k * 0.4]], 0.3); });
    },
    commonOctopus(c) {   // Octopus vulgaris: a soft mantle, eyes on raised turrets, eight arms curling with two rows of suckers
      blob(c, 50, 26, 15, 18, 0, 2, 0.03);
      for (let k = 0; k < 8; k++) { const a = Math.PI * 0.1 + k * Math.PI * 0.8 / 7, d = k % 2 ? 1 : -1; const x1 = 50 + Math.cos(a) * 26, y1 = 40 + Math.sin(a) * 26, x2 = 50 + Math.cos(a) * 42 + d * 8, y2 = 44 + Math.sin(a) * 40; stem(c, [[50 + Math.cos(a) * 8, 40], [x1, y1], [x2, y2]], 4.6 - k * 0.1); cut(c, () => { for (let j = 1; j < 6; j++) { const t = j / 6; blob(c, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 0.6, 0.6, 0, j, 0); } }); }
      cut(c, () => { for (const s of [-1, 1]) { blob(c, 50 + s * 9, 34, 2.4, 1.6, 0, s, 0); } });
    },
    seahorse(c) {   // Hippocampus guttulatus: upright, a horse-like head on a long snout, a bony ringed body with spines and a curling tail
      c.beginPath(); c.moveTo(44, 16); c.bezierCurveTo(56, 8, 64, 20, 58, 30); c.bezierCurveTo(66, 44, 62, 62, 52, 70); c.bezierCurveTo(46, 76, 52, 86, 58, 84); c.bezierCurveTo(62, 82, 60, 76, 56, 78); c.bezierCurveTo(50, 76, 54, 70, 58, 66); c.bezierCurveTo(52, 56, 48, 42, 50, 30); c.bezierCurveTo(46, 26, 40, 24, 44, 16); c.fill();
      c.beginPath(); c.moveTo(44, 18); c.lineTo(28, 22); c.lineTo(28, 26); c.lineTo(44, 24); c.fill();
      cut(c, () => { blob(c, 50, 18, 1.6, 1.6, 0, 1, 0); for (let k = 0; k < 9; k++) sline(c, [[52 + k * 0.4, 34 + k * 4], [60 - k * 0.4, 32 + k * 4]], 0.6); });
      for (let k = 0; k < 6; k++) stem(c, [[52, 12 - k * 0.2], [50 + k * 1.6, 6 + (k % 2) * 2]], 0.9);
      leaf(c, 60, 46, 10, 4, 0.2, 0);
    },
    // The Middle East and Central Asia
    datePalm(c) {   // Phoenix dactylifera: a rough trunk patterned with old leaf bases, stiff feather fronds, hanging strands of dates
      c.beginPath(); c.moveTo(46, 98); c.lineTo(47, 34); c.lineTo(53, 34); c.lineTo(54, 98); c.fill();
      cut(c, () => { for (let k = 0; k < 11; k++) { sline(c, [[46, 94 - k * 5.6], [50, 92 - k * 5.6], [54, 94 - k * 5.6]], 0.6); } });
      for (const a of [-2.8, -2.3, -1.9, -1.57, -1.2, -0.8, -0.35]) { const x1 = 50 + Math.cos(a) * 42, y1 = 30 + Math.sin(a) * 30 + (Math.abs(a + 1.57) > 0.9 ? 12 : 0); stem(c, [[50, 32], [50 + Math.cos(a) * 22, 30 + Math.sin(a) * 18], [x1, y1]], 1.2); for (let k = 1; k < 10; k++) { const t = k / 10, x = 50 + (x1 - 50) * t, y = 32 + (y1 - 32) * t - Math.sin(t * Math.PI) * 6; for (const s of [-1, 1]) stem(c, [[x, y], [x + s * 2, y - 4]], 0.6); } }
      for (const x of [38, 62]) { stem(c, [[50, 36], [x, 44]], 1); for (let k = 0; k < 6; k++) blob(c, x + ((k % 2) * 2 - 1) * 1.6, 46 + k * 3, 1.6, 2, 0, k, 0); }
    },
    pomegranate(c) {   // Punica granatum: a leathery round fruit with a crown-like calyx; opened, its seeds packed in chambers
      blob(c, 46, 58, 28, 27, 0, 2, 0.02);
      for (let k = 0; k < 6; k++) { const x = 38 + k * 3.2; c.beginPath(); c.moveTo(x - 1.6, 34); c.lineTo(x, 26 - (k % 2) * 2); c.lineTo(x + 1.6, 34); c.fill(); }
      cut(c, () => { c.beginPath(); c.moveTo(46, 58); c.arc(46, 58, 22, -0.3, 1.2); c.closePath(); c.fill(); });
      for (let k = 0; k < 16; k++) { const a = -0.25 + (k % 4) * 0.35, r = 6 + Math.floor(k / 4) * 4.6; blob(c, 46 + Math.cos(a) * r, 58 + Math.sin(a) * r, 1.8, 2.2, a, k, 0.1); }
    },
    damaskRose(c) {   // Rosa × damascena: a loose many-petalled pink flower, the old rose of Persian gardens and rosewater
      for (let ring = 0; ring < 3; ring++) { const n = 5 + ring, r = 26 - ring * 8; for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n + ring * 0.6; blob(c, 50 + Math.cos(a) * r * 0.55, 44 + Math.sin(a) * r * 0.55, r * 0.55, r * 0.42, a, k + ring, 0.12); } cut(c, () => { for (let k = 0; k < 5 + ring; k++) { const a = k * 2 * Math.PI / (5 + ring) + ring * 0.6 + 0.6; sline(c, [[50 + Math.cos(a) * (26 - ring * 8) * 0.9, 44 + Math.sin(a) * (26 - ring * 8) * 0.9], [50 + Math.cos(a) * (14 - ring * 4), 44 + Math.sin(a) * (14 - ring * 4)]], 0.6); } }); }
      stem(c, [[50, 66], [50, 97]], 1.8); for (const s of [-1, 1]) { pinnate(c, [50, 82], [50 + s * 24, 72], 1, 7, 3, 0.9); for (let k = 0; k < 2; k++) stem(c, [[50, 74 + k * 8], [50 + s * 2.4, 72 + k * 8]], 1); }
    },
    greigTulip(c) {   // Tulipa greigii, a wild tulip of Central Asia: a red cup of pointed tepals over broad leaves streaked with maroon
      for (const [x, a] of [[38, -0.35], [62, 0.35], [50, 0]]) { c.save(); c.translate(50, 44); c.rotate(a); c.beginPath(); c.moveTo(-4, 8); c.bezierCurveTo(-14, -6, -10, -26, x - 50, -32); c.bezierCurveTo(10, -26, 14, -6, 4, 8); c.fill(); c.restore(); }
      cut(c, () => { sline(c, [[44, 46], [40, 22]], 0.6); sline(c, [[56, 46], [60, 22]], 0.6); });
      stem(c, [[50, 52], [50, 97]], 2); for (const s of [-1, 1]) { leaf(c, 50, 96, 36, 9, -Math.PI / 2 + s * 0.85, s * 0.2); cut(c, () => { for (let k = 0; k < 5; k++) { const t = 0.2 + k * 0.14; sline(c, [[50 + Math.cos(-Math.PI / 2 + s * 0.85) * 36 * t - 2, 96 + Math.sin(-Math.PI / 2 + s * 0.85) * 36 * t], [50 + Math.cos(-Math.PI / 2 + s * 0.85) * 36 * t + 2, 96 + Math.sin(-Math.PI / 2 + s * 0.85) * 36 * t + 1]], 0.9); } }); }
    },
    arabianJasmine(c) {   // Jasminum sambac: small, white, intensely sweet flowers in clusters, oval glossy leaves in opposite pairs
      stem(c, [[50, 97], [50, 50]], 1.8); for (const s of [-1, 1]) for (let k = 0; k < 2; k++) leaf(c, 50, 88 - k * 16, 20, 7, -Math.PI / 2 + s * 1.2, s * 0.1);
      for (const [x, y] of [[50, 30], [32, 40], [68, 40], [42, 18], [60, 16]]) { stem(c, [[50, 52], [x, y + 4]], 0.8); petalRing(c, x, y, 7, 8, 3.2, -Math.PI / 2, 0, 1); cut(c, () => blob(c, x, y, 1.6, 1.6, 0, 1, 0)); }
    },
    saffronCrocus(c) {   // Crocus sativus: a violet cup of six tepals, with three long deep-red stigmas lolling out (the saffron)
      for (const [a, w] of [[-0.6, 8], [0.6, 8], [-0.25, 7], [0.25, 7], [0, 8]]) leaf(c, 50, 64, 40, w, -Math.PI / 2 + a, 0.05);
      for (const [a, L] of [[-0.95, 42], [-0.75, 38], [-1.15, 36]]) { const x = 50 + Math.cos(a) * L, y = 56 + Math.sin(a) * L * 0.5; stem(c, [[50, 56], [(50 + x) / 2 - 6, (56 + y) / 2 - 8], [x, y]], 1.6); blob(c, x, y, 2.4, 1.6, a, L, 0); }
      cut(c, () => { for (const a of [-0.3, 0.3]) sline(c, [[50, 60], [50 + Math.sin(a) * 30, 30]], 0.6); });
      stem(c, [[50, 64], [50, 97]], 2); for (const s of [-1, 1]) leaf(c, 50, 97, 40, 1.6, -Math.PI / 2 + s * 0.25, 0);
    },
    frankincense(c) {   // Boswellia sacra: a gnarled tree of papery peeling bark and crinkled pinnate leaves; tears of resin bead from the trunk
      stem(c, [[50, 97], [48, 70], [36, 50], [24, 34]], 5); stem(c, [[48, 70], [62, 52], [76, 36]], 4);
      for (const [x, y] of [[22, 30], [78, 32]]) pinnate(c, [x, y], [x + (x < 50 ? -10 : 10), y - 22], 4, 7, 2.6, 0.9);
      for (const [x, y] of [[50, 82], [44, 64], [56, 58]]) { blob(c, x + 3, y, 2.2, 3, 0, x, 0.1); }
      cut(c, () => { for (let k = 0; k < 6; k++) sline(c, [[47, 92 - k * 4], [51, 90 - k * 4]], 0.5); });
    },
    orangeSpottedGrouper(c) {   // Epinephelus coioides (hamour): a heavy, big-mouthed grouper covered in small orange-brown spots, a rounded tail
      fish(c, { L: 68, H: 16, seed: 13, tail: 'round', tl: 0.22, dorsal: 0.9, anal: 0.7, jaw: 1, second: 0 });
      cut(c, () => { for (let k = 0; k < 30; k++) blob(c, 30 + (k % 10) * 5, 42 + Math.floor(k / 10) * 5 + (k % 2), 0.9, 0.9, 0, k, 0); });
    },
    arabianOryx(c) {   // Oryx leucoryx: a white antelope with dark legs and face, and long, straight, ringed horns sweeping back
      blob(c, 46, 54, 24, 11, 0, 2, 0.03); blob(c, 74, 42, 6.4, 7, 0.5, 3, 0.03); c.beginPath(); c.moveTo(76, 46); c.lineTo(86, 54); c.lineTo(80, 56); c.fill();
      for (const d of [0, 3]) { stem(c, [[74 + d * 0.4, 36], [60 + d, 18], [46 + d, 4]], 2); }
      cut(c, () => { for (let k = 0; k < 6; k++) sline(c, [[70 - k * 2.4, 31 - k * 2.6], [72 - k * 2.4, 30 - k * 2.6]], 0.6); });
      for (const x of [30, 36, 58, 64]) stem(c, [[x, 62], [x, 92]], 2.2); stem(c, [[22, 50], [18, 66]], 1.6);
    },
    hoopoe(c) {   // Upupa epops: a fan-shaped crest tipped black, a long thin down-curved bill, wings barred black and white
      blob(c, 46, 56, 18, 10, -0.15, 2, 0.03); blob(c, 66, 42, 7, 6.5, 0, 3, 0.03);
      stem(c, [[71, 44], [84, 48], [94, 56]], 1.4);
      for (let k = 0; k < 7; k++) { const a = -2.6 + k * 0.28; leaf(c, 64, 38, 14 + Math.sin(k / 6 * Math.PI) * 4, 2.6, a, 0); }
      cut(c, () => { blob(c, 68, 41, 1.1, 1.1, 0, 1, 0); for (let k = 0; k < 5; k++) sline(c, [[34 + k * 6, 50], [36 + k * 6, 62]], 1.4); });
      leaf(c, 30, 58, 22, 5, 2.95, 0); for (const d of [-1, 1]) stem(c, [[48, 66], [48 + d * 3, 80], [50 + d * 6, 86]], 1.2);
    },
  });
  Object.assign(PLANTS, {
    // South Asia
    sacredLotus(c) {   // Nelumbo nucifera: a pink flower held high above the water, broad boat-shaped petals round a flat-topped seed head
      for (const [a, L, w] of [[-1.57, 34, 10], [-2.1, 32, 10], [-1.04, 32, 10], [-2.55, 26, 9], [-0.6, 26, 9]]) leaf(c, 50, 62, L, w, a, 0);
      cut(c, () => { for (const a of [-1.57, -2.1, -1.04]) sline(c, [[50 + Math.cos(a) * 6, 62 + Math.sin(a) * 6], [50 + Math.cos(a) * 28, 62 + Math.sin(a) * 28]], 0.5); });
      c.beginPath(); c.moveTo(42, 52); c.lineTo(58, 52); c.lineTo(55, 60); c.lineTo(45, 60); c.fill(); cut(c, () => { for (const x of [45, 50, 55]) blob(c, x, 54.5, 1.2, 1, 0, x, 0); });
      stem(c, [[50, 62], [50, 97]], 2);
    },
    lotusPod(c) {   // Nelumbo nucifera's seed head: a flat-topped cone pitted with seeds, each in its own chamber, leaning on its stalk
      c.beginPath(); c.moveTo(18, 30); c.quadraticCurveTo(50, 22, 82, 30); c.lineTo(64, 62); c.lineTo(36, 62); c.fill();
      cut(c, () => { for (const [x, y] of [[30, 31], [42, 29], [54, 29], [66, 30], [36, 37], [48, 36], [60, 37], [72, 34], [44, 43], [56, 43]]) blob(c, x, y, 2.8, 2.2, 0, x, 0); });
      for (const [x, y] of [[30, 31], [42, 29], [54, 29], [66, 30], [36, 37], [48, 36], [60, 37], [72, 34], [44, 43], [56, 43]]) blob(c, x, y, 1.2, 1, 0, y, 0);
      stem(c, [[50, 62], [52, 80], [48, 97]], 2.4);
    },
    peepalLeaf(c) {   // Ficus religiosa: a heart-shaped leaf drawn out into a long, slender drip tip; under such a tree the Buddha sat
      c.beginPath(); c.moveTo(50, 78); c.bezierCurveTo(20, 74, 10, 50, 22, 34); c.bezierCurveTo(32, 22, 44, 22, 50, 10); c.bezierCurveTo(56, 22, 68, 22, 78, 34); c.bezierCurveTo(90, 50, 80, 74, 50, 78); c.fill();
      stem(c, [[50, 12], [52, 6], [56, 2]], 1.2);
      cut(c, () => { sline(c, [[50, 76], [50, 14]], 0.8); for (let k = 0; k < 7; k++) for (const s of [-1, 1]) sline(c, [[50, 70 - k * 8], [50 + s * (24 - Math.abs(k - 3) * 2), 62 - k * 8]], 0.5); });
      stem(c, [[50, 78], [50, 97]], 1.8);
    },
    mangoTrue(c) {   // Mangifera indica: a kidney-shaped fruit with a small beak, hanging on a long stalk under lance-shaped leaves
      stem(c, [[30, 4], [40, 24], [46, 40]], 1.4);
      for (const a of [-2.7, -2.3, -0.5, -0.9, 2.5]) leaf(c, 36, 18, 30, 6, a, 0.05);
      c.beginPath(); c.moveTo(46, 40); c.bezierCurveTo(70, 38, 78, 64, 66, 84); c.bezierCurveTo(56, 98, 30, 92, 32, 74); c.bezierCurveTo(32, 64, 42, 58, 40, 48); c.quadraticCurveTo(42, 42, 46, 40); c.fill();
      cut(c, () => blob(c, 60, 56, 4, 7, 0.4, 1, 0.1));
    },
    neem(c) {   // Azadirachta indica: compound leaves of curved, saw-toothed, lopsided leaflets; panicles of small white flowers
      for (const [x1, y1] of [[20, 20], [80, 24], [50, 8]]) { stem(c, [[50, 96], [(50 + x1) / 2, (96 + y1) / 2 + 6], [x1, y1]], 1.2); for (let k = 1; k < 7; k++) { const t = 0.3 + k * 0.1, x = 50 + (x1 - 50) * t, y = 96 + (y1 - 96) * t; for (const s of [-1, 1]) { const a = Math.atan2(y1 - 96, x1 - 50) + s * 1.1; leaf(c, x, y, 11, 2.8, a, s * 0.35); } } }
      for (let k = 0; k < 9; k++) blob(c, 44 + (k % 3) * 6, 50 + Math.floor(k / 3) * 5, 1.4, 1.4, 0, k, 0);
    },
    butea(c) {   // Butea monosperma, the flame of the forest: curved orange flowers like parrots' beaks, crowding bare black branches
      stem(c, [[50, 97], [50, 60], [30, 30]], 3); stem(c, [[50, 60], [70, 26]], 2.6);
      for (const [x0, y0, x1, y1] of [[50, 60, 30, 30], [50, 60, 70, 26]]) for (let k = 0; k < 6; k++) { const t = 0.3 + k * 0.13, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, s = k % 2 ? 1 : -1; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + s * 4, y - 14, x + s * 16, y - 14, x + s * 14, y - 2); c.bezierCurveTo(x + s * 10, y - 8, x + s * 6, y - 6, x, y); c.fill(); }
    },
    tulsi(c) {   // Ocimum tenuiflorum, holy basil: square stems, opposite toothed leaves, and slender purple spikes of flowers in whorls
      stem(c, [[50, 97], [50, 30], [50, 6]], 1.8);
      for (let k = 0; k < 3; k++) for (const s of [-1, 1]) leaf(c, 50, 90 - k * 18, 22 - k * 3, 7, -Math.PI / 2 + s * 1.15, s * 0.1);
      for (let k = 0; k < 6; k++) for (const s of [-1, 1]) leaf(c, 50, 10 + k * 5.5, 5, 2, -Math.PI / 2 + s * 1.2, 0);
      for (const s of [-1, 1]) { stem(c, [[50, 46], [50 + s * 18, 30], [50 + s * 22, 14]], 1); for (let k = 0; k < 4; k++) blob(c, 50 + s * (20 + k * 0.6), 30 - k * 5, 1.6, 1.4, 0, k, 0); }
    },
    hilsa(c) {   // Tenualosa ilisha, national fish of Bangladesh: a deep, silvery herring, a scute-keeled belly, a dark spot behind the gill
      fish(c, { L: 68, H: 15, seed: 5, dorsal: 0.9, anal: 0.5, tl: 0.32, dx: 0 });
      cut(c, () => { blob(c, 66, 46, 2.2, 2.2, 0, 1, 0); for (let k = 0; k < 9; k++) sline(c, [[30 + k * 5, 58], [32 + k * 5, 56]], 0.6); });
      blob(c, 66, 46, 1.4, 1.4, 0, 2, 0);
    },
    peafowl(c) {   // Pavo cristatus: a fan-tipped crest, and the long train of feathers each ending in an eye
      for (let k = 0; k < 9; k++) { const a = Math.PI * 0.55 + k * 0.11, x = 46 + Math.cos(a) * 44, y = 50 + Math.sin(a) * 40; stem(c, [[46, 52], [x, y]], 1); blob(c, x, y, 4.6, 3.4, a, k, 0.05); cut(c, () => blob(c, x, y, 2.6, 1.8, a, 1, 0)); blob(c, x, y, 1.2, 1, a, 2, 0); }
      blob(c, 54, 50, 10, 8, -0.4, 2, 0.03); c.beginPath(); c.moveTo(58, 44); c.bezierCurveTo(62, 30, 66, 24, 68, 16); c.lineTo(72, 18); c.bezierCurveTo(70, 26, 66, 36, 64, 46); c.fill(); blob(c, 71, 14, 4, 3.4, 0, 3, 0.02);
      c.beginPath(); c.moveTo(74, 14); c.lineTo(80, 16); c.lineTo(74, 17); c.fill(); for (let k = 0; k < 4; k++) { stem(c, [[70, 11], [66 + k * 2.4, 4]], 0.5); blob(c, 66 + k * 2.4, 3.6, 1, 1, 0, k, 0); }
      cut(c, () => blob(c, 72, 13, 0.8, 0.8, 0, 1, 0)); for (const d of [-1, 1]) stem(c, [[56, 56], [56 + d * 3, 76], [58 + d * 5, 82]], 1.2);
    },
    starTortoise(c) {   // Geochelone elegans: a high-domed shell, each plate raised and marked with a star of radiating lines
      c.beginPath(); c.moveTo(12, 70); c.bezierCurveTo(16, 24, 84, 24, 88, 70); c.closePath(); c.fill();
      cut(c, () => { for (const [x, y] of [[50, 40], [32, 52], [68, 52], [22, 64], [50, 60], [78, 64], [36, 66], [64, 66]]) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; sline(c, [[x, y], [x + Math.cos(a) * 5, y + Math.sin(a) * 4.4]], 0.6); } });
      blob(c, 92, 66, 5, 4, 0, 2, 0.03); for (const x of [22, 36, 64, 78]) stem(c, [[x, 70], [x, 78]], 3.6);
    },
    // East Asia
    cherryTrue(c) {   // Prunus serrulata: five petals each with a notch at the tip, hanging in clusters on long stalks
      for (const [x, y] of [[34, 40], [64, 34], [52, 66]]) { stem(c, [[50, 8], [x, y]], 0.9); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-7, -4, -8, -14, -3, -15); c.lineTo(0, -12); c.lineTo(3, -15); c.bezierCurveTo(8, -14, 7, -4, 0, 0); c.fill(); c.restore(); } cut(c, () => { blob(c, x, y, 2.6, 2.6, 0, 1, 0); }); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; stem(c, [[x, y], [x + Math.cos(a) * 4, y + Math.sin(a) * 4]], 0.5); } }
      stem(c, [[20, 6], [50, 8], [80, 4]], 2);
    },
    ginkgoTrue(c) {   // Ginkgo biloba: a fan-shaped leaf with a notch, its veins forking in twos all the way to the edge; a living fossil
      c.beginPath(); c.moveTo(50, 74); c.lineTo(14, 26); c.quadraticCurveTo(30, 12, 48, 18); c.lineTo(50, 30); c.lineTo(52, 18); c.quadraticCurveTo(70, 12, 86, 26); c.closePath(); c.fill();
      cut(c, () => { for (let k = 0; k < 15; k++) { const a = -Math.PI / 2 + (k - 7) * 0.09; sline(c, [[50, 72], [50 + Math.cos(a) * 30, 72 + Math.sin(a) * 30], [50 + Math.cos(a + (k % 2 ? 0.03 : -0.03)) * 52, 72 + Math.sin(a) * 52]], 0.45); } });
      stem(c, [[50, 74], [50, 97]], 1.6);
    },
    japaneseMaple(c) {   // Acer palmatum: a small hand of five to seven slender, pointed, finely double-toothed lobes, and red winged keys
      for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.48, L = 38 - Math.abs(k - 3) * 4; leaf(c, 50, 64, L, 5.6, a, 0); cut(c, () => sline(c, [[50 + Math.cos(a) * 4, 64 + Math.sin(a) * 4], [50 + Math.cos(a) * (L - 4), 64 + Math.sin(a) * (L - 4)]], 0.5)); }
      stem(c, [[50, 64], [50, 97]], 1.4);
    },
    plumBlossom(c) {   // Prunus mume: five round petals and a burst of long stamens, flowering on bare, angular branches in late winter
      stem(c, [[10, 90], [36, 70], [42, 52], [70, 30], [90, 22]], 3); stem(c, [[42, 52], [30, 30]], 2);
      for (const [x, y] of [[30, 26], [62, 36], [82, 22], [44, 62]]) { for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; blob(c, x + Math.cos(a) * 5.6, y + Math.sin(a) * 5.6, 5, 5, 0, k, 0.03); } cut(c, () => blob(c, x, y, 3, 3, 0, 1, 0)); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; stem(c, [[x, y], [x + Math.cos(a) * 4.4, y + Math.sin(a) * 4.4]], 0.4); blob(c, x + Math.cos(a) * 4.6, y + Math.sin(a) * 4.6, 0.7, 0.7, 0, k, 0); } }
    },
    treePeony(c) {   // Paeonia suffruticosa: a huge, ruffled, many-petalled flower, China's flower of wealth and honour; deeply lobed leaves
      for (let ring = 0; ring < 3; ring++) { const n = 7 + ring * 2, r = 30 - ring * 9; for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n + ring * 0.3; c.save(); c.translate(50 + Math.cos(a) * r * 0.45, 44 + Math.sin(a) * r * 0.45); c.rotate(a + Math.PI / 2); c.beginPath(); c.moveTo(-r * 0.32, r * 0.25); for (let t = 0; t <= 1; t += 0.1) c.lineTo(-r * 0.32 + t * r * 0.64, -r * 0.28 + Math.sin(t * 18) * 1.2); c.lineTo(r * 0.32, r * 0.25); c.fill(); c.restore(); } cut(c, () => { for (let k = 0; k < 7 + ring * 2; k++) { const a = k * 2 * Math.PI / (7 + ring * 2) + ring * 0.3 + 0.2; sline(c, [[50 + Math.cos(a) * (30 - ring * 9) * 0.75, 44 + Math.sin(a) * (30 - ring * 9) * 0.75], [50 + Math.cos(a) * (30 - ring * 9) * 0.35, 44 + Math.sin(a) * (30 - ring * 9) * 0.35]], 0.6); } }); }
      stem(c, [[50, 70], [50, 97]], 2); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) leaf(c, 50, 86, 14, 4, -Math.PI / 2 + s * (0.7 + k * 0.45), 0);
    },
    chrysanthemum(c) {   // Chrysanthemum morifolium: rings of long, curved, spoon-tipped ray florets; the flower of the Japanese imperial seal
      for (let ring = 0; ring < 3; ring++) { const n = 16 - ring * 3, L = 40 - ring * 11; for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n + ring * 0.2; leaf(c, 50, 50, L, 3.2 - ring * 0.4, a, 0.12); } }
      blob(c, 50, 50, 5, 5, 0, 1, 0.1);
    },
    koiTrue(c) {   // Cyprinus rubrofuscus, koi: a carp with two pairs of barbels, large scales, a long dorsal fin and big patches of colour
      fish(c, { L: 66, H: 15, seed: 10, tail: 'trail', tl: 0.32, dorsal: 1.2, pec: 1.2, barbels: 1 });
      cut(c, () => { blob(c, 54, 46, 7, 4, 0.2, 1, 0.2); blob(c, 34, 52, 6, 3.6, -0.2, 2, 0.2); for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) sline(c, [[28 + k * 6 + r * 3, 44 + r * 5], [30 + k * 6 + r * 3, 46 + r * 5], [28 + k * 6 + r * 3, 48 + r * 5]], 0.4); });
    },
    redCrownedCrane(c) {   // Grus japonensis: tall, white, with black neck and secondary feathers, and a bare red patch on the crown
      blob(c, 46, 50, 18, 10, -0.2, 2, 0.03); c.beginPath(); c.moveTo(56, 44); c.bezierCurveTo(64, 34, 62, 22, 66, 14); c.lineTo(70, 16); c.bezierCurveTo(66, 24, 68, 36, 62, 48); c.fill();
      blob(c, 69, 13, 4, 3.4, 0, 3, 0.02); c.beginPath(); c.moveTo(72, 12); c.lineTo(86, 16); c.lineTo(72, 15); c.fill();
      for (let k = 0; k < 6; k++) leaf(c, 32, 52, 18 - k, 3, 2.7 + k * 0.08, 0);
      cut(c, () => { blob(c, 68, 10.5, 1.6, 1, 0, 1, 0); blob(c, 70, 13, 0.7, 0.7, 0, 2, 0); });
      for (const d of [-1, 1]) stem(c, [[48, 58], [48 + d * 2, 78], [48 + d * 4, 96]], 1);
    },
    silkMoth(c) {   // Bombyx mori, the silkworm moth of China: a stout furry body, feathery combed antennae, small hooked forewings
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(50 + s * 3, 40); c.bezierCurveTo(50 + s * 20, 30, 50 + s * 34, 32, 50 + s * 38, 38); c.quadraticCurveTo(50 + s * 34, 40, 50 + s * 36, 46); c.bezierCurveTo(50 + s * 26, 54, 50 + s * 12, 52, 50 + s * 3, 50); c.fill(); c.beginPath(); c.moveTo(50 + s * 3, 52); c.bezierCurveTo(50 + s * 20, 54, 50 + s * 28, 62, 50 + s * 22, 70); c.bezierCurveTo(50 + s * 14, 72, 50 + s * 6, 66, 50 + s * 3, 60); c.fill(); cut(c, () => { sline(c, [[50 + s * 8, 44], [50 + s * 30, 38]], 0.5); sline(c, [[50 + s * 10, 48], [50 + s * 30, 44]], 0.5); });
        stem(c, [[50 + s * 2, 34], [50 + s * 10, 24], [50 + s * 14, 14]], 1); for (let k = 0; k < 8; k++) { const t = 0.2 + k * 0.1, x = 50 + s * (2 + 12 * t), y = 34 - 20 * t; stem(c, [[x, y], [x + s * 3.4, y - 1.6]], 0.5); stem(c, [[x, y], [x - s * 1, y - 3]], 0.5); } }
      blob(c, 50, 52, 6, 16, 0, 2, 0.04); cut(c, () => { for (let k = 0; k < 4; k++) sline(c, [[45, 54 + k * 4], [55, 54 + k * 4]], 0.6); });
    },
    // Southeast Asia
    rafflesia(c) {   // Rafflesia arnoldii: the largest single flower, five thick warty lobes round a deep well with a spiked disc inside
      for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; blob(c, 50 + Math.cos(a) * 24, 52 + Math.sin(a) * 24, 17, 15, a, k, 0.04); cut(c, () => { for (let j = 0; j < 14; j++) { const r = 6 + (j % 4) * 3.4, b = a + (Math.floor(j / 4) - 1.5) * 0.4; blob(c, 50 + Math.cos(a) * 24 + Math.cos(b) * r, 52 + Math.sin(a) * 24 + Math.sin(b) * r, 1.4, 1.2, 0, j, 0.2); } }); }
      blob(c, 50, 52, 16, 16, 0, 2, 0.02); cut(c, () => blob(c, 50, 52, 12, 12, 0, 1, 0)); blob(c, 50, 52, 9, 9, 0, 3, 0.02); cut(c, () => { for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; blob(c, 50 + Math.cos(a) * 5, 52 + Math.sin(a) * 5, 0.9, 0.9, 0, k, 0); } });
    },
    nepenthes(c) {   // Nepenthes rajah: a jug-shaped pitcher hung from a tendril at the leaf tip, a ribbed rim (peristome) and a lid above
      leaf(c, 20, 20, 36, 7, 0.1, 0.1); stem(c, [[56, 22], [70, 26], [72, 36]], 1.2);
      c.beginPath(); c.moveTo(60, 44); c.bezierCurveTo(52, 60, 50, 84, 66, 94); c.bezierCurveTo(84, 96, 88, 72, 82, 52); c.quadraticCurveTo(80, 44, 74, 42); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(70, 42, 13, 5, -0.2, 0, Math.PI * 2); c.fill(); cut(c, () => { c.beginPath(); c.ellipse(70, 42, 9, 2.6, -0.2, 0, Math.PI * 2); c.fill(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; sline(c, [[70 + Math.cos(a) * 9.5, 42 + Math.sin(a) * 3], [70 + Math.cos(a) * 12, 42 + Math.sin(a) * 4.2]], 0.5); } });
      blob(c, 78, 32, 9, 5, -0.6, 3, 0.03); for (const s of [-1, 1]) stem(c, [[68 + s * 5, 52], [68 + s * 6, 88]], 0.5);
    },
    moonOrchid(c) {   // Phalaenopsis amabilis: broad round petals, narrower sepals, and a small three-lobed lip with two tendrils
      for (const a of [-Math.PI / 2, -Math.PI / 2 + 2.3, -Math.PI / 2 - 2.3]) leaf(c, 50, 50, 30, 8, a, 0);
      for (const s of [-1, 1]) blob(c, 50 + s * 20, 46, 18, 16, s * 0.3, s, 0.02);
      c.beginPath(); c.moveTo(50, 52); c.lineTo(42, 60); c.quadraticCurveTo(50, 74, 58, 60); c.closePath(); c.fill(); for (const s of [-1, 1]) stem(c, [[50, 70], [50 + s * 4, 76], [50 + s * 7, 74]], 0.7);
      cut(c, () => { blob(c, 50, 50, 3, 3, 0, 1, 0); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) sline(c, [[50 + s * 6, 46], [50 + s * (28 - k * 3), 36 + k * 9]], 0.5); });
    },
    durian(c) {   // Durio zibethinus: a heavy fruit covered in stout pyramidal thorns, on a thick woody stalk; the king of fruits
      blob(c, 50, 58, 30, 32, 0, 2, 0.02);
      for (let k = 0; k < 40; k++) { const a = k * 2.4, r = 30 + (k % 2) * 1; c.beginPath(); c.moveTo(50 + Math.cos(a - 0.12) * r, 58 + Math.sin(a - 0.12) * (r + 2)); c.lineTo(50 + Math.cos(a) * (r + 6), 58 + Math.sin(a) * (r + 8)); c.lineTo(50 + Math.cos(a + 0.12) * r, 58 + Math.sin(a + 0.12) * (r + 2)); c.fill(); }
      cut(c, () => { for (let k = 0; k < 28; k++) { const a = k * 2.4, r = 4 + Math.sqrt(k) * 4.6; const x = 50 + Math.cos(a) * r, y = 58 + Math.sin(a) * r; sline(c, [[x - 2, y + 2], [x, y - 2], [x + 2, y + 2]], 0.5); } });
      c.beginPath(); c.roundRect(47, 16, 6, 12, 2); c.fill();
    },
    mangosteen(c) {   // Garcinia mangostana: a round purple fruit capped by four thick green sepals; the star-shaped stigma beneath tells the number of segments
      blob(c, 50, 58, 28, 26, 0, 2, 0.02);
      for (let k = 0; k < 4; k++) { const a = -Math.PI / 2 + (k - 1.5) * 0.7; blob(c, 50 + Math.cos(a) * 18, 30 + Math.sin(a) * 5 + 4, 10, 6, a + Math.PI / 2, k, 0.05); }
      c.beginPath(); c.roundRect(47, 12, 6, 14, 2); c.fill();
      cut(c, () => { for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; sline(c, [[50, 66], [50 + Math.cos(a) * 6, 66 + Math.sin(a) * 6]], 1.2); } });
    },
    rambutan(c) {   // Nephelium lappaceum: red fruits covered in soft, curling hair-like spines, hanging in clusters
      stem(c, [[50, 4], [50, 20]], 2); for (const [x, y] of [[34, 40], [64, 42], [48, 70]]) { stem(c, [[50, 18], [x, y - 14]], 1); blob(c, x, y, 14, 15, 0, x, 0.02); for (let k = 0; k < 26; k++) { const a = k * 2 * Math.PI / 26; stem(c, [[x + Math.cos(a) * 13, y + Math.sin(a) * 14], [x + Math.cos(a + 0.2) * 18, y + Math.sin(a + 0.2) * 19], [x + Math.cos(a + 0.4) * 19, y + Math.sin(a + 0.4) * 19]], 0.8); } }
    },
    dipterocarpSeed(c) {   // Dipterocarpus: a nut with two long, veined, wing-like sepals that spin it down from the rainforest's tallest trees
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(50 + s * 3, 74); c.bezierCurveTo(50 + s * 6, 50, 50 + s * 10, 26, 50 + s * 16, 6); c.bezierCurveTo(50 + s * 22, 8, 50 + s * 22, 20, 50 + s * 20, 30); c.bezierCurveTo(50 + s * 16, 50, 50 + s * 12, 64, 50 + s * 8, 76); c.fill(); cut(c, () => { for (const d of [0, 3, 6]) sline(c, [[50 + s * (6 + d * 0.3), 70], [50 + s * (12 + d), 40], [50 + s * (17 + d * 0.3), 14]], 0.5); }); }
      blob(c, 50, 82, 9, 10, 0, 3, 0.02); cut(c, () => { for (const s of [-1, 1]) sline(c, [[50 + s * 3, 76], [50 + s * 4, 90]], 0.6); });
    },
    asianArowana(c) {   // Scleropages formosus: a long body of huge, glinting scales, an upturned mouth with two chin barbels, fins set far back
      fish(c, { L: 76, H: 12.5, seed: 14, tail: 'round', tl: 0.22, dorsal: 0, anal: 0 });
      leaf(c, 26, 40, 14, 4, -2.6, 0.1); leaf(c, 26, 60, 16, 4.4, 2.6, -0.1);
      for (const d of [0, 3]) stem(c, [[84, 54], [90 + d, 60], [94 + d, 62]], 0.9);
      cut(c, () => { for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { const x = 28 + k * 7 + (r % 2) * 3.5, y = 44 + r * 5; sline(c, [[x, y - 2.4], [x + 2.6, y], [x, y + 2.4]], 0.6); } });
    },
    birdwing(c) {   // Trogonoptera brookiana, Rajah Brooke's birdwing: long black forewings crossed by a row of green tooth-shaped bands, a red head
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(50 + s * 2, 42); c.bezierCurveTo(50 + s * 20, 24, 50 + s * 42, 22, 50 + s * 48, 30); c.bezierCurveTo(50 + s * 40, 38, 50 + s * 26, 46, 50 + s * 4, 48); c.fill(); c.beginPath(); c.moveTo(50 + s * 3, 50); c.bezierCurveTo(50 + s * 20, 50, 50 + s * 30, 58, 50 + s * 26, 70); c.bezierCurveTo(50 + s * 18, 76, 50 + s * 8, 70, 50 + s * 3, 60); c.fill();
        cut(c, () => { for (let k = 0; k < 7; k++) { const x = 50 + s * (10 + k * 4.8), y = 40 - k * 1.4; c.beginPath(); c.moveTo(x, y + 3); c.lineTo(x + s * 1.6, y - 4); c.lineTo(x + s * 3.4, y + 3); c.fill(); } }); }
      blob(c, 50, 52, 2.4, 15, 0, 1, 0.04); blob(c, 50, 36, 3, 3, 0, 2, 0); for (const s of [-1, 1]) stem(c, [[50 + s, 34], [50 + s * 6, 22], [50 + s * 8, 14]], 0.9);
    },
    tokayGecko(c) {   // Gekko gecko: a big-headed, pale-spotted gecko with wide toe pads of fine lamellae, and lidless eyes with slit pupils
      c.beginPath(); c.moveTo(16, 50); c.bezierCurveTo(16, 40, 30, 38, 40, 42); c.bezierCurveTo(56, 44, 70, 44, 80, 48); c.bezierCurveTo(90, 52, 92, 62, 96, 70); c.bezierCurveTo(86, 62, 78, 58, 68, 58); c.bezierCurveTo(52, 60, 38, 60, 28, 60); c.bezierCurveTo(18, 60, 14, 56, 16, 50); c.fill();
      for (const [x, y, dx, dy] of [[34, 44, -6, -16], [34, 58, -6, 16], [64, 46, 6, -16], [64, 58, 6, 16]]) { stem(c, [[x, y], [x + dx, y + dy]], 2.6); for (let k = -2; k <= 2; k++) { const fx = x + dx + k * 2.4, fy = y + dy + Math.sign(dy) * (3 - Math.abs(k)); stem(c, [[x + dx, y + dy], [fx, fy]], 0.8); blob(c, fx, fy, 1.4, 1.2, 0, k, 0); } }
      cut(c, () => { blob(c, 22, 46, 3, 2.6, 0, 1, 0); for (let k = 0; k < 14; k++) blob(c, 30 + (k % 7) * 7, 48 + Math.floor(k / 7) * 6, 1.4, 1.4, 0, k, 0); });
      blob(c, 22, 46, 0.6, 2.2, 0, 1, 0);
    },
    // Africa
    kingProtea(c) {   // Protea cynaroides, South Africa's national flower: a great bowl of pointed pink bracts round a dome of silky florets
      for (let k = 0; k < 13; k++) { const a = -Math.PI + 0.15 + k * (Math.PI - 0.3) / 12, L = 30 + Math.sin(k / 12 * Math.PI) * 8; c.save(); c.translate(50, 64); c.rotate(a + Math.PI / 2); c.beginPath(); c.moveTo(-5, 0); c.quadraticCurveTo(-6, -L * 0.6, 0, -L); c.quadraticCurveTo(6, -L * 0.6, 5, 0); c.fill(); c.restore(); }
      cut(c, () => blob(c, 50, 54, 15, 13, 0, 1, 0.03)); blob(c, 50, 56, 12, 10, 0, 2, 0.04); cut(c, () => { for (let k = 0; k < 20; k++) { const a = k * 2.4, r = Math.sqrt(k) * 2.4; blob(c, 50 + Math.cos(a) * r, 56 + Math.sin(a) * r * 0.8, 0.7, 0.7, 0, k, 0); } });
      stem(c, [[50, 66], [50, 97]], 3);
    },
    baobab(c) {   // Adansonia digitata: a vast swollen trunk that stores water, and short root-like branches (the upside-down tree)
      c.beginPath(); c.moveTo(28, 96); c.bezierCurveTo(22, 70, 30, 50, 36, 34); c.lineTo(64, 34); c.bezierCurveTo(70, 50, 78, 70, 72, 96); c.closePath(); c.fill();
      for (const [x, y, x1, y1] of [[38, 36, 18, 18], [44, 34, 36, 10], [50, 34, 50, 6], [56, 34, 66, 10], [62, 36, 84, 20], [38, 36, 22, 30], [62, 36, 80, 30]]) stem(c, [[x, y], [(x + x1) / 2 + (x1 - x) * 0.1, (y + y1) / 2], [x1, y1]], 2.4);
      cut(c, () => { for (let k = 0; k < 5; k++) sline(c, [[36 + k * 7, 92], [40 + k * 5, 42]], 0.5); });
    },
    aloeFerox(c) {   // Aloe ferox: a single stem topped by a rosette of thick, spiny, blue-grey leaves, and a candelabra of red-orange flower spikes
      c.beginPath(); c.roundRect(46, 64, 8, 34, 2); c.fill();
      for (let k = 0; k < 13; k++) { const a = -Math.PI + 0.2 + k * (Math.PI - 0.4) / 12, L = 26 - Math.abs(k - 6) * 0.8; leaf(c, 50, 64, L, 5.6, a, 0.12); }
      for (const x of [34, 50, 66]) { stem(c, [[50, 56], [x, 30], [x, 26]], 1.2); for (let k = 0; k < 7; k++) { const y = 8 + k * 3; for (const s of [-1, 1]) leaf(c, x, y, 4, 1.6, Math.PI / 2 + s * 0.4, 0); } }
    },
    strelitzia(c) {   // Strelitzia reginae: a beak-like green spathe held sideways, from which rise orange sepals and a blue arrow of petals
      c.beginPath(); c.moveTo(14, 58); c.bezierCurveTo(30, 50, 60, 48, 84, 56); c.bezierCurveTo(60, 60, 34, 62, 18, 62); c.closePath(); c.fill();
      for (const [a, L] of [[-1.9, 36], [-1.6, 40], [-1.3, 34]]) leaf(c, 46, 54, L, 5, a, 0.12);
      leaf(c, 46, 54, 30, 3, -0.6, 0.05);
      stem(c, [[24, 60], [20, 78], [24, 97]], 2.6);
    },
    welwitschia(c) {   // Welwitschia mirabilis of the Namib: only two leaves ever, growing for centuries and splitting into ribbons along the ground
      blob(c, 50, 54, 12, 7, 0, 2, 0.03);
      for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(50 + s * 8, 52 + k * 2); c.bezierCurveTo(50 + s * 22, 46 + k * 6, 50 + s * 34, 58 + k * 5, 50 + s * (44 - k * 2), 70 + k * 6); c.bezierCurveTo(50 + s * 30, 66 + k * 5, 50 + s * 20, 58 + k * 4, 50 + s * 8, 56 + k * 2); c.fill(); }
      for (const [x, y] of [[44, 46], [56, 46], [50, 43]]) { stem(c, [[50, 50], [x, y]], 0.8); blob(c, x, y, 1.6, 2.6, 0, x, 0); }
    },
    umbrellaThorn(c) {   // Vachellia tortilis: a flat-topped acacia of the savanna, its twigs armed with pairs of long straight and short hooked thorns
      c.beginPath(); c.moveTo(6, 34); c.bezierCurveTo(20, 18, 80, 18, 94, 34); c.quadraticCurveTo(50, 40, 6, 34); c.fill();
      cut(c, () => { for (let k = 0; k < 14; k++) blob(c, 12 + k * 5.8, 30, 1.2, 0.8, 0, k, 0); });
      stem(c, [[50, 97], [50, 66], [34, 36]], 3.4); stem(c, [[50, 66], [70, 36]], 3); stem(c, [[50, 76], [50, 36]], 2);
      for (const [x, y] of [[40, 50], [62, 50], [50, 56]]) for (const s of [-1, 1]) stem(c, [[x, y], [x + s * 7, y + 2]], 0.6);
    },
    gerbera(c) {   // Gerbera jamesonii, the Barberton daisy of South Africa: rings of narrow ray florets round a dark, tufted centre
      petalRing(c, 50, 46, 22, 32, 3.2, 0, 0, 6); petalRing(c, 50, 46, 16, 20, 3, 0.1, 0, 6);
      blob(c, 50, 46, 11, 11, 0, 2, 0.02); cut(c, () => { blob(c, 50, 46, 8, 8, 0, 1, 0); }); blob(c, 50, 46, 6, 6, 0, 3, 0.02);
      stem(c, [[50, 58], [50, 97]], 1.8);
    },
    nileTilapia(c) {   // Oreochromis niloticus: a deep-bodied cichlid with vertical stripes on its tail fin, a long spiny dorsal and a broken lateral line
      fish(c, { L: 58, H: 19, seed: 13, tail: 'round', tl: 0.26, dorsal: 1.3, anal: 1, sweep: 1.15 });
      cut(c, () => { for (const x of [10, 14, 18]) sline(c, [[x, 42], [x, 58]], 0.6); sline(c, [[70, 44], [50, 44]], 0.5); sline(c, [[52, 48], [30, 48]], 0.5); });
    },
    dungBeetle(c) {   // Scarabaeus: a scarab rolling its dung ball, a shovel-edged head, and toothed front legs for digging
      blob(c, 30, 60, 22, 22, 0, 2, 0.04);
      c.save(); c.translate(68, 52); c.rotate(0.5); blob(c, 0, 0, 12, 16, 0, 3, 0.02); blob(c, 0, -18, 9, 6, 0, 4, 0.02); cut(c, () => { sline(c, [[0, -14], [0, 16]], 0.6); }); for (let k = 0; k < 4; k++) { const x = (k - 1.5) * 4; c.beginPath(); c.moveTo(x - 2, -23); c.lineTo(x, -26); c.lineTo(x + 2, -23); c.fill(); } for (const s of [-1, 1]) for (const [y, L] of [[-8, 14], [2, 14], [10, 16]]) stem(c, [[s * 10, y], [s * (10 + L * 0.6), y + 4], [s * (10 + L), y + 10]], 1.4); c.restore();
    },
    chameleon(c) {   // Chamaeleo: a body flattened side to side, a tall casque on the head, turret eyes, grasping feet and a coiled tail
      c.beginPath(); c.moveTo(70, 34); c.bezierCurveTo(78, 28, 88, 32, 88, 42); c.bezierCurveTo(84, 48, 76, 50, 70, 52); c.bezierCurveTo(54, 60, 36, 60, 28, 50); c.bezierCurveTo(24, 40, 40, 30, 56, 32); c.closePath(); c.fill();
      c.lineWidth = 3.4; c.strokeStyle = '#000'; c.beginPath(); c.moveTo(28, 50); c.bezierCurveTo(20, 60, 22, 76, 32, 76); c.bezierCurveTo(40, 76, 38, 66, 32, 66); c.stroke();
      for (const [x, dx] of [[40, -4], [62, 4]]) { stem(c, [[x, 56], [x + dx, 70], [x + dx, 74]], 2.2); for (const d of [-1, 1]) stem(c, [[x + dx, 74], [x + dx + d * 3, 77]], 1.2); }
      stem(c, [[10, 74], [90, 80]], 1.6);
      cut(c, () => { blob(c, 80, 40, 3, 3, 0, 1, 0); for (let k = 0; k < 6; k++) sline(c, [[40 + k * 6, 36], [42 + k * 6, 52]], 0.5); });
      blob(c, 80, 40, 1, 1, 0, 2, 0);
    },
  });
  Object.assign(PLANTS, {
    // Australia
    gumLeaf(c) {   // Eucalyptus: sickle-shaped hanging leaves with an edge vein, and gumnuts capped by a lid (operculum) that pops off the flower
      stem(c, [[50, 4], [50, 30], [44, 60]], 1.6);
      for (const [x, y, a] of [[50, 20, 2.0], [50, 28, 1.2], [48, 44, 2.2], [46, 54, 1.0]]) { leaf(c, x, y, 40, 6, a, 0.35); }
      for (const [x, y] of [[36, 74], [46, 80], [56, 74]]) { stem(c, [[46, 62], [x, y - 6]], 1); c.beginPath(); c.moveTo(x - 5, y - 6); c.lineTo(x + 5, y - 6); c.quadraticCurveTo(x + 5, y + 6, x, y + 7); c.quadraticCurveTo(x - 5, y + 6, x - 5, y - 6); c.fill(); cut(c, () => { sline(c, [[x - 3, y - 4], [x + 3, y - 4]], 0.7); for (let k = 0; k < 4; k++) sline(c, [[x, y - 2], [x + Math.cos(k * 1.57) * 2.4, y - 2 + Math.sin(k * 1.57) * 1.6]], 0.5); }); }
    },
    goldenWattle(c) {   // Acacia pycnantha, Australia's floral emblem: sickle-shaped phyllodes, and sprays of fluffy golden pompom flowers
      stem(c, [[40, 97], [44, 60], [54, 20]], 1.6);
      for (const [y, s] of [[70, -1], [50, 1], [34, -1]]) leaf(c, 44, y, 30, 5, -Math.PI / 2 + s * 1.05, s * 0.3);
      for (let k = 0; k < 14; k++) { const x = 54 + (k % 4) * 8 - 6 + Math.floor(k / 4) * 3, y = 12 + Math.floor(k / 4) * 10 + (k % 2) * 4; stem(c, [[52, 24 + Math.floor(k / 4) * 8], [x, y]], 0.5); for (let j = 0; j < 10; j++) { const a = j * 0.628; stem(c, [[x, y], [x + Math.cos(a) * 3.4, y + Math.sin(a) * 3.4]], 0.6); } blob(c, x, y, 2.2, 2.2, 0, k, 0.1); }
    },
    banksiaTrue(c) {   // Banksia serrata: a cylinder spike of hundreds of flowers that ages into a woody cone of gaping follicles; saw-toothed leaves
      c.beginPath(); c.roundRect(38, 18, 24, 56, 12); c.fill();
      cut(c, () => { for (let r = 0; r < 12; r++) for (let k = 0; k < 5; k++) { const x = 41 + k * 4.6 + (r % 2) * 2.3, y = 22 + r * 4.4; sline(c, [[x, y], [x + 1.4, y + 2.4]], 0.6); } });
      for (const s of [-1, 1]) { const a = -Math.PI / 2 + s * 1.3; for (const y of [78, 88]) { leaf(c, 50, y, 34, 5, a + (y - 78) * 0.03 * s, 0); cut(c, () => { for (let k = 1; k < 9; k++) { const t = k / 9, x = 50 + Math.cos(a) * 34 * t, yy = y + Math.sin(a) * 34 * t; sline(c, [[x, yy - 4], [x + s * 1.4, yy - 2]], 0.7); } }); } }
      stem(c, [[50, 74], [50, 97]], 2.4);
    },
    kangarooPawTrue(c) {   // Anigozanthos manglesii: woolly tubular flowers split along one side into six claw-like lobes, on red velvet stems
      stem(c, [[50, 97], [50, 50], [50, 30]], 2); stem(c, [[50, 50], [28, 26]], 1.4); stem(c, [[50, 50], [72, 28]], 1.4);
      for (const [x, y, a] of [[28, 26, -2.2], [72, 28, -0.9], [50, 30, -1.57], [38, 36, -2.4], [62, 38, -0.7]]) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.roundRect(0, -3, 16, 6, 3); c.fill(); for (let k = 0; k < 6; k++) { const b = (k - 2.5) * 0.35; stem(c, [[16, 0], [16 + Math.cos(b) * 7, Math.sin(b) * 7]], 1.2); } c.restore(); }
      for (const s of [-1, 1]) leaf(c, 50, 97, 34, 2.6, -Math.PI / 2 + s * 0.4, 0);
    },
    waratah(c) {   // Telopea speciosissima, emblem of New South Wales: a dome of tightly packed red flowers ringed by large red bracts
      for (let k = 0; k < 11; k++) { const a = Math.PI * 0.08 + k * Math.PI * 0.84 / 10, L = 22; leaf(c, 50, 54, L + 6, 6, Math.PI - a + Math.PI, 0); }
      c.beginPath(); c.moveTo(28, 54); c.bezierCurveTo(28, 18, 72, 18, 72, 54); c.fill();
      cut(c, () => { for (let r = 0; r < 7; r++) for (let k = 0; k <= r + 3; k++) { const y = 26 + r * 4, w = 8 + r * 3, x = 50 - w + k * (2 * w / (r + 3)); sline(c, [[x, y + 2], [x, y - 1], [x + 1.6, y - 2]], 0.6); } });
      stem(c, [[50, 60], [50, 97]], 2.2); for (const s of [-1, 1]) leaf(c, 50, 84, 22, 5, -Math.PI / 2 + s * 1.2, 0);
    },
    sturtsPea(c) {   // Swainsona formosa: blood-red pea flowers, each with a glossy black swollen boss at its centre, hanging in a ring
      stem(c, [[50, 97], [50, 30]], 1.8);
      for (let k = 0; k < 5; k++) { const a = Math.PI * 0.1 + k * Math.PI * 0.8 / 4, x = 50 + Math.cos(a) * 24, y = 30 + Math.sin(a) * 16; stem(c, [[50, 30], [x, y - 6]], 0.8); c.beginPath(); c.moveTo(x, y - 6); c.bezierCurveTo(x - 10, y - 4, x - 8, y + 14, x, y + 16); c.bezierCurveTo(x + 8, y + 14, x + 10, y - 4, x, y - 6); c.fill(); cut(c, () => blob(c, x, y + 1, 4.2, 4.2, 0, k, 0)); blob(c, x, y + 1, 3, 3, 0, k + 1, 0.02); }
      pinnate(c, [50, 82], [22, 70], 3, 5, 2.4, 1); pinnate(c, [50, 86], [78, 74], 3, 5, 2.4, 1);
    },
    bottlebrush(c) {   // Callistemon: a brush of long red stamens all round the stem, which grows on through the flowers and leafs beyond them
      stem(c, [[50, 97], [50, 6]], 1.8);
      for (let k = 0; k < 22; k++) { const y = 28 + k * 2.4; for (const s of [-1, 1]) { stem(c, [[50, y], [50 + s * 12, y - 1], [50 + s * 16, y - 3]], 0.6); blob(c, 50 + s * 16, y - 3, 1, 1, 0, k, 0); } }
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) leaf(c, 50, 22 - k * 6, 14, 2.4, -Math.PI / 2 + s * 0.9, 0);
      for (const s of [-1, 1]) leaf(c, 50, 90, 22, 3, -Math.PI / 2 + s * 1.1, 0);
    },
    barramundiTrue(c) {   // Lates calcarifer: a long silver perch with a concave forehead, a large jaw and a rounded tail
      fish(c, { L: 70, H: 15, seed: 14, tail: 'round', tl: 0.24, hump: 1, second: 1, jaw: 1, lateral: 1 });
      cut(c, () => { c.beginPath(); c.moveTo(80, 40); c.quadraticCurveTo(76, 46, 80, 50); c.lineTo(86, 46); c.fill(); });
    },
    platypus(c) {   // Ornithorhynchus anatinus: a soft duck-like bill, webbed feet, dense fur and a broad flat tail
      blob(c, 46, 54, 26, 13, 0, 2, 0.03);
      c.beginPath(); c.moveTo(70, 50); c.bezierCurveTo(80, 46, 92, 46, 96, 52); c.bezierCurveTo(92, 58, 80, 58, 70, 58); c.fill();
      c.beginPath(); c.moveTo(22, 50); c.bezierCurveTo(12, 48, 4, 52, 4, 56); c.bezierCurveTo(4, 60, 12, 62, 22, 60); c.fill();
      for (const [x, d] of [[34, -1], [60, 1]]) { stem(c, [[x, 62], [x + d * 4, 70]], 2.6); for (let k = -2; k <= 2; k++) stem(c, [[x + d * 4, 70], [x + d * 4 + k * 2, 75]], 0.8); c.beginPath(); c.moveTo(x + d * 4 - 4.6, 74); c.lineTo(x + d * 4 + 4.6, 74); c.lineTo(x + d * 4, 70); c.fill(); }
      cut(c, () => { blob(c, 68, 50, 1.2, 1.2, 0, 1, 0); blob(c, 92, 50, 0.8, 0.6, 0, 2, 0); });
    },
    kookaburra(c) {   // Dacelo novaeguineae: a stocky kingfisher with a huge bill, a dark eye stripe and a barred tail; its call is a laugh
      blob(c, 48, 52, 14, 18, 0.1, 2, 0.03); blob(c, 54, 30, 11, 10, 0, 3, 0.03);
      c.beginPath(); c.moveTo(62, 28); c.lineTo(84, 32); c.lineTo(62, 36); c.fill();
      leaf(c, 42, 66, 28, 6, 1.9, 0); cut(c, () => { for (let k = 0; k < 4; k++) sline(c, [[34 + k * 0.6, 74 + k * 5], [44 + k * 0.6, 74 + k * 5]], 0.6); sline(c, [[50, 30], [62, 30]], 1.4); blob(c, 57, 29, 1.4, 1.4, 0, 1, 0); for (let k = 0; k < 4; k++) blob(c, 44 + k * 2, 46 + k * 4, 1, 1, 0, k, 0); });
      stem(c, [[10, 80], [90, 74]], 2); for (const d of [-1, 1]) stem(c, [[48 + d * 3, 68], [48 + d * 4, 77]], 1.2);
    },
    // New Zealand
    silverFern(c) {   // Cyathea dealbata, ponga: a tree fern frond twice-divided into many fine pinnules, silver-white beneath
      stem(c, [[50, 97], [50, 50], [54, 4]], 2);
      for (let k = 0; k < 13; k++) { const t = 0.08 + k * 0.07, y = 97 - t * 92, L = 30 * Math.sin(Math.PI * Math.pow(t, 0.75)) + 2; for (const s of [-1, 1]) { const a = -Math.PI / 2 + s * (1.2 - t * 0.5), x1 = 50 + Math.cos(a) * L, y1 = y + Math.sin(a) * L; stem(c, [[50, y], [x1, y1]], 0.7); for (let j = 1; j < 7; j++) { const u = j / 7, x = 50 + (x1 - 50) * u, yy = y + (y1 - y) * u; for (const d of [-1, 1]) leaf(c, x, yy, 4.4 * (1 - u * 0.5), 1.3, a + d * 1.1, 0); } } }
    },
    koruTrue(c) {   // The unfurling koru of a young fern frond, its tight spiral studded with the folded pinnae to come
      c.lineWidth = 6; c.strokeStyle = '#000'; c.lineCap = 'round'; c.beginPath(); c.moveTo(50, 97); c.bezierCurveTo(48, 70, 30, 50, 34, 34); c.stroke();
      c.lineWidth = 5; c.beginPath(); for (let t = 0; t <= 4.2 * Math.PI; t += 0.1) { const r = 22 - t * 1.55; c.lineTo(52 + Math.cos(t + Math.PI) * r, 30 + Math.sin(t + Math.PI) * r * 0.9); } c.stroke();
      for (let t = 0.6; t < 3.6 * Math.PI; t += 0.55) { const r = 22 - t * 1.55, x = 52 + Math.cos(t + Math.PI) * r, y = 30 + Math.sin(t + Math.PI) * r * 0.9; blob(c, x + Math.cos(t + Math.PI) * 3, y + Math.sin(t + Math.PI) * 3, 2.4, 1.6, t, t, 0.1); }
    },
    kowhaiTrue(c) {   // Sophora microphylla: hanging golden tube-like pea flowers on zigzag twigs, and fine leaves of many tiny leaflets
      stem(c, [[10, 14], [36, 22], [56, 12], [86, 22]], 1.6);
      for (const [x, y] of [[24, 18], [36, 22], [48, 16], [64, 15], [78, 20]]) for (const d of [-3, 3]) { const fx = x + d, L = 30 + (x % 7); stem(c, [[x, y], [fx, y + 6]], 0.8); c.beginPath(); c.moveTo(fx - 2.6, y + 6); c.bezierCurveTo(fx - 4, y + L * 0.6, fx - 1, y + L, fx + 2, y + L); c.bezierCurveTo(fx + 3.4, y + L * 0.6, fx + 2.6, y + 10, fx + 2.6, y + 6); c.fill(); }
      pinnate(c, [86, 22], [92, 50], 7, 2.4, 1.4, 1.1);
    },
    pohutukawaTrue(c) {   // Metrosideros excelsa, the New Zealand Christmas tree: crimson pompoms of long stamens over leathery, felted leaves
      for (const [x, y, r] of [[34, 34, 16], [64, 30, 14], [50, 54, 14]]) for (let k = 0; k < 40; k++) { const a = k * 2 * Math.PI / 40; stem(c, [[x, y], [x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7], [x + Math.cos(a) * r, y + Math.sin(a) * r]], 0.6); blob(c, x + Math.cos(a) * r, y + Math.sin(a) * r, 1, 1, 0, k, 0); }
      for (const a of [2.0, 1.2]) leaf(c, 50, 72, 24, 8, a, 0); stem(c, [[50, 66], [50, 97]], 2);
    },
    manuka(c) {   // Leptospermum scoparium: small white five-petalled flowers with a dark centre, among tiny prickly leaves; source of mānuka honey
      stem(c, [[20, 97], [44, 60], [62, 24], [74, 6]], 1.6); stem(c, [[44, 60], [80, 50]], 1.2);
      for (let k = 0; k < 24; k++) { const t = k / 24, x = 20 + (74 - 20) * t, y = 97 - 91 * t; leaf(c, x, y, 5, 1.4, -Math.PI / 2 + (k % 2 ? 0.9 : -0.9), 0); }
      for (const [x, y] of [[40, 50], [60, 34], [76, 46], [70, 18]]) { for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 1.2566; blob(c, x + Math.cos(a) * 4.4, y + Math.sin(a) * 4.4, 3.6, 3.6, 0, k, 0.02); } cut(c, () => blob(c, x, y, 2.6, 2.6, 0, 1, 0)); blob(c, x, y, 1.6, 1.6, 0, 2, 0); }
    },
    nikau(c) {   // Rhopalostylis sapida, the world's southernmost palm: a ringed grey trunk, a bulging green crownshaft, upright feather fronds
      c.beginPath(); c.moveTo(47, 98); c.lineTo(47, 46); c.lineTo(53, 46); c.lineTo(53, 98); c.fill(); cut(c, () => { for (let k = 0; k < 9; k++) sline(c, [[47, 92 - k * 5], [53, 92 - k * 5]], 0.6); });
      blob(c, 50, 40, 6, 9, 0, 2, 0.02);
      for (const a of [-2.3, -1.9, -1.57, -1.25, -0.85]) { const x1 = 50 + Math.cos(a) * 34, y1 = 32 + Math.sin(a) * 30; stem(c, [[50, 32], [x1, y1]], 1.2); for (let k = 1; k < 8; k++) { const t = k / 8, x = 50 + (x1 - 50) * t, y = 32 + (y1 - 32) * t; for (const s of [-1, 1]) leaf(c, x, y, 7, 1.4, a + s * 0.9, 0); } }
      for (const s of [-1, 1]) { stem(c, [[50 + s * 4, 50], [50 + s * 10, 56]], 0.8); for (let k = 0; k < 4; k++) blob(c, 50 + s * (10 + k), 58 + k * 2, 1.2, 1.2, 0, k, 0); }
    },
    harakekeTrue(c) {   // Phormium tenax: a fan of long, stiff, sword-like leaves folded at the base, and tall dark stalks of red tubular flowers
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.2; leaf(c, 50, 94, 50 + (4 - Math.abs(i - 4)) * 6, 4.4, a, (i - 4) * 0.04); }
      stem(c, [[58, 90], [64, 50], [68, 6]], 1.6); for (let k = 0; k < 5; k++) { const y = 12 + k * 8; stem(c, [[67 - k * 0.4, y], [74, y - 3]], 0.8); for (let j = 0; j < 3; j++) leaf(c, 74, y - 3, 7, 1.6, -0.6 + j * 0.3, 0); }
    },
    snapperTrue(c) {   // Pagrus auratus, tāmure: a deep pink-gold sea bream with a steep forehead and bright blue spots on its upper sides
      fish(c, { L: 62, H: 18, seed: 15, tl: 0.3, dorsal: 1.2, hump: 1 });
      cut(c, () => { for (let k = 0; k < 16; k++) blob(c, 30 + (k % 8) * 5.5, 40 + Math.floor(k / 8) * 5 + (k % 2), 1, 1, 0, k, 0); });
    },
    kiwiTrue(c) {   // Apteryx: a round, flightless bird of hair-like feathers, no visible wings, and a long bill with nostrils at its very tip
      for (let k = 0; k < 30; k++) { const a = Math.PI + k * Math.PI / 29, r = 26; stem(c, [[44 + Math.cos(a) * 20, 52 + Math.sin(a) * 18], [44 + Math.cos(a) * r, 52 + Math.sin(a) * (r - 6)]], 0.8); }
      blob(c, 44, 54, 26, 20, 0, 2, 0.04); blob(c, 68, 44, 7, 6.5, 0, 3, 0.03);
      stem(c, [[74, 44], [88, 56], [96, 70]], 1.8); cut(c, () => { blob(c, 70, 42, 1, 1, 0, 1, 0); blob(c, 95, 69, 0.5, 0.5, 0, 2, 0); });
      for (const x of [38, 50]) { stem(c, [[x, 72], [x + 1, 86]], 2.2); for (const d of [-1, 0, 1]) stem(c, [[x + 1, 86], [x + 1 + d * 4, 90]], 1); }
    },
    tui(c) {   // Prosthemadera novaeseelandiae: a dark iridescent honeyeater with two white throat tufts (poi) and lacy white neck feathers
      blob(c, 46, 52, 16, 13, -0.3, 2, 0.03); blob(c, 64, 34, 8, 7.4, 0, 3, 0.03); c.beginPath(); c.moveTo(70, 32); c.lineTo(84, 34); c.lineTo(70, 37); c.fill();
      leaf(c, 34, 62, 26, 5, 2.5, 0); for (const d of [-1, 1]) stem(c, [[48, 64], [48 + d * 3, 76]], 1.2);
      cut(c, () => { blob(c, 66, 33, 1, 1, 0, 1, 0); for (let k = 0; k < 6; k++) sline(c, [[56 + k * 1.4, 40 + k * 1.2], [58 + k * 1.4, 44 + k * 1.2]], 0.5); });
      for (const d of [0, 4]) blob(c, 64 + d, 46 + d * 0.4, 3, 3, 0, d, 0.2); cut(c, () => { for (const d of [0, 4]) blob(c, 64 + d, 46 + d * 0.4, 1.8, 1.8, 0, d, 0.2); });
    },
    // The Pacific Islands
    tiareTrue(c) {   // Gardenia taitensis, tiare Tahiti: six to eight narrow white petals arranged like a pinwheel, intensely fragrant
      for (let k = 0; k < 7; k++) { const a = k * 2 * Math.PI / 7; c.save(); c.translate(50, 50); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(4, -8, 12, -32, 4, -38); c.bezierCurveTo(-2, -36, -4, -12, 0, 0); c.fill(); c.restore(); }
      cut(c, () => blob(c, 50, 50, 3.6, 3.6, 0, 1, 0)); blob(c, 50, 50, 1.8, 1.8, 0, 2, 0);
    },
    hibiscusTrue(c) {   // Hibiscus brackenridgei, ma'o hau hele, Hawai'i's state flower: five yellow petals and a long column of stamens
      petalRing(c, 50, 56, 5, 30, 12, -Math.PI / 2, 0.1, 4);
      cut(c, () => { for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 1.2566; for (const d of [-0.18, 0, 0.18]) sline(c, [[50, 56], [50 + Math.cos(a + d) * 26, 56 + Math.sin(a + d) * 26]], 0.5); } blob(c, 50, 56, 5, 5, 0, 1, 0); });
      c.lineWidth = 2.2; c.strokeStyle = '#000'; c.beginPath(); c.moveTo(50, 56); c.quadraticCurveTo(58, 40, 70, 30); c.stroke();
      for (let k = 0; k < 8; k++) { const t = 0.5 + k * 0.06; blob(c, 50 + 20 * t + (k % 2 ? 2 : -2), 56 - 26 * t, 1.2, 1.2, 0, k, 0); }
      for (let k = 0; k < 5; k++) blob(c, 70 + Math.cos(k * 1.2566) * 2.4, 30 + Math.sin(k * 1.2566) * 2.4, 1.2, 1.2, 0, k, 0);
    },
    coconutPalm(c) {   // Cocos nucifera: a leaning ringed trunk, a crown of feather fronds, and a cluster of coconuts beneath them
      c.lineWidth = 6; c.strokeStyle = '#000'; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 98); c.bezierCurveTo(34, 70, 46, 46, 58, 32); c.stroke();
      cut(c, () => { for (let k = 0; k < 10; k++) { const t = k / 10, x = 30 + 28 * t + Math.sin(t * 2) * 4, y = 96 - 64 * t; sline(c, [[x - 3, y], [x + 3, y + 1]], 0.6); } });
      for (const a of [-2.8, -2.3, -1.8, -1.3, -0.8, -0.3, 0.3]) { const x1 = 58 + Math.cos(a) * 38, y1 = 30 + Math.sin(a) * 26 + 12; stem(c, [[58, 30], [58 + Math.cos(a) * 22, 26 + Math.sin(a) * 14], [x1, y1]], 1); for (let k = 1; k < 9; k++) { const t = k / 9, x = 58 + (x1 - 58) * t, y = 30 + (y1 - 30) * t - Math.sin(t * Math.PI) * 6; stem(c, [[x, y], [x + 1, y + 6]], 0.7); } }
      for (const [x, y] of [[54, 36], [60, 38], [57, 42]]) blob(c, x, y, 4, 4.4, 0, x, 0.03);
    },
    breadfruit(c) {   // Artocarpus altilis: huge, glossy, deeply cut leaves, and a round fruit whose skin is a mosaic of small hexagons
      const R = [[50, 6], [56, 10], [56, 20], [64, 14], [70, 18], [64, 30], [74, 28], [80, 34], [70, 44], [62, 46], [56, 54], [52, 62], [50, 64]];
      shell(c, mirror(R)); cut(c, () => { sline(c, [[50, 62], [50, 10]], 0.8); for (const [x, y] of [[66, 18], [76, 32], [34, 18], [24, 32]]) sline(c, [[50, (y + 40) / 2 + 10], [x, y]], 0.5); });
      stem(c, [[50, 62], [50, 70]], 1.6); blob(c, 66, 82, 13, 12, 0, 2, 0.02); cut(c, () => { for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { const x = 58 + k * 5 + (r % 2) * 2.5, y = 74 + r * 5; c.beginPath(); for (let j = 0; j < 6; j++) c.lineTo(x + Math.cos(j * 1.047) * 2, y + Math.sin(j * 1.047) * 2); c.closePath(); c.lineWidth = 0.5; c.stroke(); } });
    },
    pandanus(c) {   // Pandanus tectorius: a tree propped on stilt roots, spiralled tufts of long spiny leaves, and a big segmented fruit like a pineapple
      stem(c, [[50, 40], [50, 70]], 3.6); for (const d of [-14, -7, 0, 7, 14]) stem(c, [[50 + d * 0.2, 66], [50 + d * 0.8, 82], [50 + d * 1.4, 97]], 1.6);
      for (let k = 0; k < 11; k++) { const a = -Math.PI / 2 + (k - 5) * 0.27; leaf(c, 50, 40, 36 - Math.abs(k - 5) * 1.6, 2.4, a, (k - 5) * 0.04); }
      blob(c, 62, 52, 9, 10, 0, 3, 0.02); cut(c, () => { for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { const x = 57 + k * 5 + (r % 2) * 2.5, y = 45 + r * 4.6; c.beginPath(); for (let j = 0; j < 6; j++) c.lineTo(x + Math.cos(j * 1.047) * 2.4, y + Math.sin(j * 1.047) * 2.4); c.closePath(); c.lineWidth = 0.6; c.stroke(); } });
    },
    taro(c) {   // Colocasia esculenta, kalo: a broad heart-shaped leaf joined to its stalk from beneath (peltate), the corm the staple of the islands
      c.beginPath(); c.moveTo(50, 46); c.bezierCurveTo(28, 48, 6, 36, 10, 20); c.bezierCurveTo(18, 6, 40, 6, 50, 14); c.bezierCurveTo(60, 6, 82, 6, 90, 20); c.bezierCurveTo(94, 36, 72, 48, 50, 46); c.fill();
      cut(c, () => { sline(c, [[50, 30], [50, 14]], 0.8); for (const [x, y] of [[20, 18], [30, 10], [70, 10], [80, 18], [16, 34], [84, 34], [36, 44], [64, 44]]) sline(c, [[50, 30], [x, y]], 0.5); });
      stem(c, [[50, 30], [52, 60], [50, 82]], 2.6); blob(c, 50, 88, 10, 7, 0, 2, 0.04); cut(c, () => { for (let k = 0; k < 3; k++) sline(c, [[42, 86 + k * 2.4], [58, 86 + k * 2.4]], 0.5); });
    },
    ohiaLehua(c) {   // Metrosideros polymorpha: a pompom of red stamens on the first plants to colonise new lava; sacred to Pele
      for (let k = 0; k < 44; k++) { const a = Math.PI + k * Math.PI / 43; stem(c, [[50, 52], [50 + Math.cos(a) * 20, 52 + Math.sin(a) * 18], [50 + Math.cos(a) * 30, 52 + Math.sin(a) * 28]], 0.6); blob(c, 50 + Math.cos(a) * 30, 52 + Math.sin(a) * 28, 1, 1, 0, k, 0); }
      blob(c, 50, 54, 7, 4, 0, 2, 0.04); stem(c, [[50, 56], [50, 97]], 2);
      for (const s of [-1, 1]) for (let k = 0; k < 2; k++) blob(c, 50 + s * 13, 66 + k * 12, 10, 5, s * 0.5, k, 0.04);
    },
    reefTriggerfish(c) {   // Rhinecanthus rectangulus, humuhumunukunukuāpua'a: a deep, angular body with a wedge-shaped dark band and a trigger spine
      fish(c, { L: 56, H: 19, x: 54, seed: 16, tail: 'fan', tl: 0.24, dorsal: 1, anal: 1, sweep: 1.25 });
      cut(c, () => { c.beginPath(); c.moveTo(68, 44); c.lineTo(36, 50); c.lineTo(68, 56); c.closePath(); c.fill(); sline(c, [[20, 42], [26, 50], [20, 58]], 1.2); });
      c.beginPath(); c.moveTo(58, 34); c.lineTo(56, 22); c.lineTo(62, 33); c.fill();
    },
    greenTurtle(c) {   // Chelonia mydas: a smooth heart-shaped shell of non-overlapping plates, a short rounded head, long front flippers
      blob(c, 50, 54, 24, 30, 0, 2, 0.02);
      cut(c, () => { for (let k = 0; k < 4; k++) { const y = 34 + k * 12; sline(c, [[42, y], [58, y]], 0.8); } sline(c, [[42, 30], [42, 80]], 0.8); sline(c, [[58, 30], [58, 80]], 0.8); for (let k = 0; k < 4; k++) for (const s of [-1, 1]) sline(c, [[50 + s * 8, 38 + k * 12], [50 + s * 22, 36 + k * 12]], 0.8); });
      blob(c, 50, 20, 7, 8, 0, 3, 0.02); cut(c, () => { for (const s of [-1, 1]) blob(c, 50 + s * 4, 18, 1.1, 1.1, 0, s, 0); });
      for (const s of [-1, 1]) { leaf(c, 50 + s * 18, 38, 34, 8, -Math.PI / 2 + s * 1.95, s * 0.25); leaf(c, 50 + s * 16, 78, 14, 5, Math.PI / 2 - s * 1.0, 0); }
    },
    mantaRay(c) {   // Mobula birostris: vast triangular wings, the two cephalic lobes curled forward beside the mouth, a short whip tail
      c.beginPath(); c.moveTo(50, 30); c.bezierCurveTo(64, 30, 80, 42, 96, 44); c.bezierCurveTo(80, 52, 64, 62, 54, 72); c.lineTo(46, 72); c.bezierCurveTo(36, 62, 20, 52, 4, 44); c.bezierCurveTo(20, 42, 36, 30, 50, 30); c.fill();
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(50 + s * 4, 32); c.quadraticCurveTo(50 + s * 10, 22, 50 + s * 6, 18); c.quadraticCurveTo(50 + s * 4, 24, 50 + s * 1, 30); c.fill(); }
      stem(c, [[50, 70], [50, 84], [52, 96]], 1.2);
      cut(c, () => { for (const s of [-1, 1]) { sline(c, [[50 + s * 6, 40], [50 + s * 22, 46]], 0.6); for (let k = 0; k < 5; k++) sline(c, [[50 + s * 4, 46 + k * 3], [50 + s * 12, 46 + k * 3]], 0.5); } });
    },
    // The far north and south
    arcticPoppyTrue(c) {   // Papaver radicatum: a single cup of four crinkled yellow petals on a hairy stalk, turning to follow the sun
      shell(c, [[50, 62], [32, 58], [20, 38], [28, 22], [42, 30], [50, 18], [58, 30], [72, 22], [80, 38], [68, 58]]);
      cut(c, () => { for (const [x, y] of [[32, 30], [44, 24], [56, 24], [68, 30]]) sline(c, [[50, 56], [x, y]], 0.6); blob(c, 50, 46, 5, 4, 0, 1, 0); });
      blob(c, 50, 46, 3.4, 3, 0, 2, 0); stem(c, [[50, 62], [52, 80], [50, 97]], 1.6); for (let k = 0; k < 10; k++) stem(c, [[51, 66 + k * 3], [53, 65 + k * 3]], 0.4);
      for (const s of [-1, 1]) for (let k = 0; k < 4; k++) stem(c, [[50, 94], [50 + s * (6 + k * 3), 88 - k * 3]], 0.9);
    },
    cloudberryTrue(c) {   // Rubus chamaemorus: a single amber berry of few large drupelets on a low stem, above a round five-lobed leaf
      shell(c, mirror([[50, 64], [58, 62], [66, 66], [74, 62], [80, 70], [76, 80], [66, 84], [58, 92], [50, 94]]));
      cut(c, () => { for (const [x, y] of [[74, 66], [66, 90], [26, 66], [34, 90], [50, 92]]) sline(c, [[50, 70], [x, y]], 0.5); });
      stem(c, [[50, 64], [50, 46]], 1.4);
      for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - Math.abs(r - 1.5); k++) { const n = 4 - Math.abs(r - 1.5), x = 50 + (k - (n - 1) / 2) * 7.4, y = 22 + r * 6.4; blob(c, x, y, 4, 3.8, 0, r * 5 + k, 0.03); cut(c, () => blob(c, x - 1.2, y - 1.4, 0.8, 0.8, 0, 1, 0)); }
      for (let k = 0; k < 5; k++) leaf(c, 50, 42, 7, 2.4, Math.PI / 2 + (k - 2) * 0.4, 0);
    },
    purpleSaxifrage(c) {   // Saxifraga oppositifolia: a mat of tiny opposite leaves studded with five-petalled purple flowers, among the first to bloom in the Arctic
      blob(c, 50, 78, 40, 14, 0, 2, 0.08); cut(c, () => { for (let k = 0; k < 40; k++) blob(c, 14 + (k % 14) * 5.4, 70 + Math.floor(k / 14) * 6, 1, 1.4, 0, k, 0); });
      for (const [x, y] of [[26, 54], [44, 46], [62, 50], [78, 58], [36, 66], [56, 64]]) { petalRing(c, x, y, 5, 8, 3.8, -Math.PI / 2, 0, 1); cut(c, () => blob(c, x, y, 1.6, 1.6, 0, 1, 0)); }
    },
    mountainAvens(c) {   // Dryas octopetala: eight white petals round a golden boss; the seeds then twist into a feathery plume
      petalRing(c, 40, 40, 8, 22, 7, -Math.PI / 2, 0, 2); cut(c, () => blob(c, 40, 40, 6, 6, 0, 1, 0)); for (let k = 0; k < 14; k++) { const a = k * 2.4, r = Math.sqrt(k) * 1.4; blob(c, 40 + Math.cos(a) * r, 40 + Math.sin(a) * r, 0.8, 0.8, 0, k, 0); }
      stem(c, [[40, 62], [40, 97]], 1.2); stem(c, [[74, 97], [74, 52]], 1.2); for (let k = 0; k < 12; k++) { const a = -Math.PI / 2 + (k - 5.5) * 0.15; c.lineWidth = 0.6; c.beginPath(); c.moveTo(74, 52); c.quadraticCurveTo(74 + Math.cos(a) * 12 + 4, 52 + Math.sin(a) * 12, 74 + Math.cos(a) * 22, 52 + Math.sin(a) * 22); c.stroke(); }
      for (const s of [-1, 1]) { leaf(c, 56, 92, 18, 5, -Math.PI / 2 + s * 1.3, 0); }
    },
    arcticWillow(c) {   // Salix arctica: a dwarf willow pressed flat to the tundra, small round leaves, and upright fluffy catkins
      stem(c, [[6, 86], [30, 80], [56, 84], [94, 78]], 3);
      for (const x of [16, 40, 66, 84]) { leaf(c, x, 82, 14, 6, -2.4, 0.1); leaf(c, x, 82, 12, 5, -0.6, 0.1); }
      for (const [x, h] of [[28, 30], [52, 40], [74, 28]]) { stem(c, [[x, 82], [x, 82 - h * 0.4]], 1); blob(c, x, 82 - h * 0.7, 4.6, h * 0.36, 0, x, 0.15); cut(c, () => { for (let k = 0; k < 6; k++) blob(c, x + (k % 2 ? 1.6 : -1.6), 82 - h * 0.95 + k * h * 0.11, 0.8, 0.8, 0, k, 0); }); }
    },
    reindeerLichen(c) {   // Cladonia rangiferina: a pale, much-branched lichen like tiny antlers, the reindeer's winter food
      const branch = (x, y, a, L, d) => { if (d > 5 || L < 3) return; const x1 = x + Math.cos(a) * L, y1 = y + Math.sin(a) * L; stem(c, [[x, y], [x1, y1]], Math.max(0.6, 3 - d * 0.5)); branch(x1, y1, a - 0.45, L * 0.74, d + 1); branch(x1, y1, a + 0.4, L * 0.7, d + 1); };
      for (const [x, a] of [[34, -1.75], [50, -1.57], [66, -1.4]]) branch(x, 96, a, 22, 0);
    },
    mossCampion(c) {   // Silene acaulis: a tight dome-shaped cushion of moss-like leaves, dotted with stemless pink five-petalled flowers
      c.beginPath(); c.moveTo(8, 84); c.bezierCurveTo(10, 40, 90, 40, 92, 84); c.closePath(); c.fill();
      cut(c, () => { for (let k = 0; k < 70; k++) { const a = Math.PI + (k % 14) / 13 * Math.PI, r = 10 + Math.floor(k / 14) * 7; blob(c, 50 + Math.cos(a) * r * 1.0, 84 + Math.sin(a) * r * 0.9, 0.9, 0.9, 0, k, 0); } });
      for (const [x, y] of [[30, 64], [48, 54], [66, 60], [40, 74], [60, 74], [78, 74], [22, 76]]) { cut(c, () => blob(c, x, y, 6, 6, 0, x, 0)); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 1.2566; c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.lineTo(-2.4, -4); c.lineTo(0, -3.2); c.lineTo(2.4, -4); c.closePath(); c.fill(); c.restore(); } }
    },
    arcticCharTrue(c) {   // Salvelinus alpinus, spawning: a scarlet belly, pale spots on the sides, and white leading edges to the lower fins
      fish(c, { L: 68, H: 14, seed: 17, tl: 0.3, second: 1, jaw: 1 });
      cut(c, () => { for (const [x, y] of [[30, 46], [40, 44], [50, 45], [60, 44], [35, 50], [45, 50], [55, 50], [65, 48]]) blob(c, x, y, 1.4, 1.4, 0, x, 0); sline(c, [[30, 56], [70, 56]], 0.8); });
    },
    arcticTern(c) {   // Sterna paradisaea: a black cap, a sharp red bill, long slender wings and a deeply forked tail; it flies pole to pole each year
      c.beginPath(); c.moveTo(50, 46); c.bezierCurveTo(36, 30, 18, 22, 4, 22); c.bezierCurveTo(18, 30, 34, 40, 46, 52); c.fill();
      c.beginPath(); c.moveTo(52, 46); c.bezierCurveTo(66, 30, 84, 24, 96, 26); c.bezierCurveTo(84, 32, 68, 40, 56, 52); c.fill();
      blob(c, 52, 52, 14, 6, 0.3, 2, 0.03); blob(c, 66, 46, 5, 4.4, 0, 3, 0.03); c.beginPath(); c.moveTo(70, 45); c.lineTo(82, 46); c.lineTo(70, 48); c.fill();
      for (const d of [-1, 1]) leaf(c, 40, 58, 22, 2.4, 2.7 + d * 0.22, 0);
      cut(c, () => { sline(c, [[62, 49], [70, 48]], 0.8); });
    },
    emperorPenguin(c) {   // Aptenodytes forsteri: upright and stout, black back and head, golden ear patches, white front, flipper wings
      blob(c, 50, 58, 18, 34, 0, 2, 0.02); blob(c, 50, 22, 10, 10, 0, 3, 0.02);
      c.beginPath(); c.moveTo(56, 22); c.lineTo(70, 28); c.lineTo(56, 27); c.fill();
      cut(c, () => { blob(c, 52, 62, 12, 28, 0.05, 1, 0.03); blob(c, 50, 28, 3.4, 4.4, 0.3, 2, 0); });
      blob(c, 52, 62, 6, 20, 0.05, 4, 0.04);
      for (const s of [-1, 1]) leaf(c, 50 + s * 16, 46, 28, 5, Math.PI / 2 - s * 0.25, 0);
      for (const s of [-1, 1]) blob(c, 50 + s * 6, 92, 5, 2.4, 0, s, 0.05);
    },
  });
  // Writing glyphs: the plants, creatures and earth each place has made
  // its inks, pens and pages from, drawn as they grow, never as the made
  // thing. The Writing page shows these, in the visitor's region
  // (WRITING_GLYPHS).
  const wline = (c, pts, w) => { c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#000'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const wrect = (c, x, y, w, h, r, rot = 0) => { c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, r); c.fill(); c.restore(); };
  // A feather: a shaft with its vane, a little split here and there.
  const wquill = (c, o = {}) => {
    const { x0 = 22, y0 = 86, x1 = 82, y1 = 12, w = 11, split = 0 } = o, a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
    const P = (f, s) => [x0 + Math.cos(a) * L * f - Math.sin(a) * s, y0 + Math.sin(a) * L * f + Math.cos(a) * s];
    c.beginPath(); c.moveTo(...P(0.22, 0));
    c.bezierCurveTo(...P(0.35, -w * 1.1), ...P(0.8, -w * 1.15), ...P(1.02, -1));
    c.bezierCurveTo(...P(0.85, w * 0.7), ...P(0.4, w * 0.95), ...P(0.24, 0)); c.fill();
    stem(c, [P(-0.04, 0), P(0.45, 0.4), P(0.98, 0)], 2.2); blob(c, ...P(0.12, 0), 2.2, 2.2, 0, 1, 0.3);
    cut(c, () => { wline(c, [P(0.6, 0), P(0.7, -w * 0.9)], 1.2); wline(c, [P(0.45, 0), P(0.52, w * 0.8)], 1.1); if (split) wline(c, [P(0.78, 0), P(0.86, w * 0.6)], 1.1); });
  };
  Object.assign(PLANTS, {
    birchBark(c) {   // a curl of birch bark, peeled from the tree, its pores in lines across
      wrect(c, 18, 30, 64, 40, 3, -0.08);
      blob(c, 18, 50, 9, 21, -0.08, 1, 0.04); blob(c, 82, 46, 9, 21, -0.08, 2, 0.04);
      cut(c, () => { for (const [x, y] of [[18, 50], [82, 46]]) { c.lineWidth = 1.6; c.strokeStyle = '#000'; c.beginPath(); for (let t = 0; t < 4 * Math.PI; t += 0.2) c.lineTo(x + Math.cos(t) * t * 0.55, y + Math.sin(t) * t * 1.2); c.stroke(); } for (let i = 0; i < 5; i++) wline(c, [[34 + (i % 2) * 8, 36 + i * 7], [46 + (i % 2) * 10, 35.4 + i * 7]], 1.6); wline(c, [[56, 40], [70, 39]], 1.4); wline(c, [[58, 58], [72, 57]], 1.4); });
    },
    blackWalnut(c) {   // the walnut in its hull, whose stain made ink, under two leaflets
      blob(c, 50, 60, 24, 23, 0, 3, 0.06);
      cut(c, () => { c.lineWidth = 1.4; c.strokeStyle = '#000'; c.beginPath(); for (let t = 0; t <= 1; t += 0.05) c.lineTo(50 + Math.sin(t * 9) * 2.2, 40 + t * 40); c.stroke(); for (const [x, y] of [[38, 52], [62, 58], [44, 70], [58, 46]]) blob(c, x, y, 1.6, 1.6, 0, 1, 0); });
      stem(c, [[50, 37], [52, 26], [56, 16]], 2.4);
      leaf(c, 54, 22, 26, 7, -2.6, 0.2); leaf(c, 54, 22, 28, 7, -0.35, -0.2);
    },
    cedarBough(c) {   // Thuja plicata, western red cedar: flat, fern-like sprays of tiny overlapping scale leaves, and small upright cones; its bark and wood were painted and carved
      const spray = (x0, y0, a, L, d) => { const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L; stem(c, [[x0, y0], [x1, y1]], Math.max(1, 3 - d)); for (let k = 0; k < L / 2.6; k++) { const t = k / (L / 2.6), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; blob(c, x, y, 1.6, 2.2, a, k, 0); } if (d < 2) for (let k = 1; k < 5; k++) { const t = k / 5, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; spray(x, y, a + (k % 2 ? 0.75 : -0.75), L * (0.42 - t * 0.16), d + 1); } };
      spray(20, 88, -1.0, 74, 0);
      for (const [x, y] of [[74, 30], [80, 40]]) { blob(c, x, y, 2.6, 4, 0.3, x, 0.05); cut(c, () => wline(c, [[x - 2, y], [x + 2, y]], 0.5)); }
    },
    alderCone(c) {   // Alnus rubra, red alder: small woody cones that stay on the twig, hanging male catkins, and doubly toothed leaves; its bark gave a red dye
      stem(c, [[8, 22], [50, 18], [92, 28]], 2);
      for (const [x, s] of [[30, 1], [44, 2], [58, 3]]) { stem(c, [[x, 20], [x, 30]], 1); blob(c, x, 38, 5.6, 8.4, 0, s, 0.03); cut(c, () => { for (let r = 0; r < 4; r++) wline(c, [[x - 4, 33 + r * 3.4], [x, 35 + r * 3.4], [x + 4, 33 + r * 3.4]], 0.6); }); }
      for (const x of [72, 80]) { c.beginPath(); c.roundRect(x - 2, 26, 4, 32, 2); c.fill(); cut(c, () => { for (let k = 1; k < 10; k++) wline(c, [[x - 2, 26 + k * 3.2], [x + 2, 27 + k * 3.2]], 0.5); }); }
      c.save(); c.translate(30, 70); c.rotate(-0.3); c.beginPath(); c.ellipse(0, 0, 16, 22, 0, 0, Math.PI * 2); c.fill(); cut(c, () => { wline(c, [[0, 20], [0, -20]], 0.7); for (let k = -3; k <= 3; k++) for (const d of [-1, 1]) wline(c, [[0, k * 5], [d * 14, k * 5 - 5]], 0.5); }); for (let k = 0; k < 20; k++) { const t = k / 20 * Math.PI * 2; c.beginPath(); c.moveTo(Math.cos(t) * 16, Math.sin(t) * 22); c.lineTo(Math.cos(t + 0.1) * 18, Math.sin(t + 0.1) * 24); c.lineTo(Math.cos(t + 0.2) * 16, Math.sin(t + 0.2) * 22); c.fill(); } c.restore();
    },
    yucca(c) {   // Hesperoyucca whipplei, chaparral yucca: a dense rosette of stiff, sharp grey leaves; its fibres were beaten into brushes for Chumash rock paintings
      for (let k = 0; k < 17; k++) { const a = -Math.PI / 2 + (k - 8) * 0.17, L = 34 + Math.cos((k - 8) * 0.18) * 10; leaf(c, 50, 92, L, 2.6, a, (k - 8) * 0.01); }
      cut(c, () => { for (let k = 4; k < 13; k++) { const a = -Math.PI / 2 + (k - 8) * 0.17; wline(c, [[50 + Math.cos(a) * 10, 92 + Math.sin(a) * 10], [50 + Math.cos(a) * 30, 92 + Math.sin(a) * 30]], 0.4); } });
      for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.36; stem(c, [[50, 92], [50 + Math.cos(a) * 46, 92 + Math.sin(a) * 46]], 0.5); }
    },
    soapPlant(c) {   // a bulb in its coat of fibres, bound into a paint brush
      blob(c, 50, 64, 18, 22, 0, 2, 0.05);
      for (let i = 0; i < 9; i++) { const x = 36 + i * 3.5; stem(c, [[x, 50], [x + (i - 4) * 0.8, 30], [x + (i - 4) * 2.2, 10]], 1.6); }
      cut(c, () => { for (let i = 0; i < 4; i++) wline(c, [[37, 58 + i * 6], [63, 56 + i * 6]], 1); });
      stem(c, [[50, 85], [50, 94]], 4);
    },
    abalone(c) {   // an abalone shell, its pearly side used as a paint dish
      blob(c, 52, 52, 36, 26, -0.25, 3, 0.04);
      cut(c, () => { c.lineWidth = 1.4; c.strokeStyle = '#000'; c.beginPath(); for (let t = 0; t < 3.4 * Math.PI; t += 0.15) c.lineTo(32 + Math.cos(t) * t * 1.4, 56 + Math.sin(t) * t); c.stroke(); for (let i = 0; i < 6; i++) blob(c, 44 + i * 7.5, 32 + i * 1.2, 2.2, 2, 0, i, 0); });
    },
    amate(c) {   // a fig leaf, whose bark was beaten into paper for codices
      leaf(c, 50, 92, 78, 22, -Math.PI / 2, 0.04);
      cut(c, () => { stem(c, [[50, 86], [50, 50], [50, 18]], 1.6); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) wline(c, [[50, 80 - i * 10], [50 + s * (13 - Math.abs(i - 2.5) * 1.6), 72 - i * 10]], 1); });
      stem(c, [[50, 90], [50, 98]], 3);
    },
    cochineal(c) {   // a nopal pad with the cochineal that made red ink
      blob(c, 50, 54, 26, 36, 0.1, 1, 0.05);
      cut(c, () => { for (const [x, y, r] of [[42, 34, 4], [56, 46, 4.6], [44, 58, 3.6], [58, 68, 4.2], [48, 78, 3]]) blob(c, x, y, r, r * 0.8, 0, x, 0.15); });
      for (const [x, y] of [[42, 34], [56, 46], [44, 58], [58, 68], [48, 78]]) blob(c, x, y, 1.6, 1.4, 0, y, 0);
    },
    jagua(c) {   // the jagua fruit, whose juice turns blue-black on the skin
      blob(c, 50, 60, 24, 26, 0, 6, 0.04);
      for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.35; leaf(c, 50, 36, 9, 3, a, 0); }
      leaf(c, 52, 34, 34, 9, -0.55, -0.15);
      cut(c, () => blob(c, 50, 58, 3, 3, 0, 1, 0));
    },
    annatto(c) {   // an achiote pod split open, its seeds the red of body paint
      for (const s of [-1, 1]) { c.save(); c.translate(50 + s * 10, 54); c.rotate(s * 0.35); blob(c, 0, 0, 13, 26, 0, s + 3, 0.04); for (let i = 0; i < 9; i++) stem(c, [[s * 11, -18 + i * 4.5], [s * 15, -19 + i * 4.5]], 1.4); c.restore(); }
      cut(c, () => { blob(c, 50, 54, 7, 17, 0, 2, 0.05); });
      for (let i = 0; i < 5; i++) blob(c, 50 + (i % 2 ? 2 : -2), 42 + i * 6, 2.4, 2.2, 0, i, 0.1);
      stem(c, [[50, 80], [50, 94]], 3);
    },
    seaGrape(c) {   // a round sea grape leaf, once written on with a pin
      blob(c, 50, 46, 34, 32, 0, 2, 0.05);
      cut(c, () => { stem(c, [[50, 76], [50, 46], [50, 16]], 1.6); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) wline(c, [[50, 66 - i * 12], [50 + s * 22, 56 - i * 13]], 1); });
      stem(c, [[50, 76], [48, 94]], 3);
    },
    cottonBoll(c) {   // an open cotton boll, spun into cords and cloth
      for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + (i - 1.5) * 0.85; blob(c, 50 + Math.cos(a) * 15, 46 + Math.sin(a) * 15, 14, 12, a, i, 0.14); }
      for (const s of [-1, 1]) leaf(c, 50, 66, 18, 6, Math.PI / 2 + s * 0.9, s * 0.2);
      stem(c, [[50, 64], [50, 94]], 3);
    },
    oakGall(c) {   // Quercus infectoria's Aleppo galls: hard knobbly spheres crowned with bumps, raised by a gall wasp; crushed with iron they made the ink of old manuscripts
      stem(c, [[10, 90], [40, 60], [86, 18]], 2.4);
      for (const [x, y, a] of [[70, 30, -2.5], [56, 44, 0.6], [30, 66, -2.4]]) { leaf(c, x, y, 22, 7, a, 0.05); cut(c, () => { for (let k = 1; k < 6; k++) { const t = k / 6; wline(c, [[x + Math.cos(a) * 22 * t - Math.sin(a) * 3, y + Math.sin(a) * 22 * t + Math.cos(a) * 3], [x + Math.cos(a) * 22 * t - Math.sin(a) * 1.6 + Math.cos(a) * 2, y + Math.sin(a) * 22 * t + Math.cos(a) * 1.6 + Math.sin(a) * 2]], 0.6); } }); }
      for (const [x, y, r] of [[44, 74, 11], [66, 58, 8]]) { stem(c, [[x - r * 0.4, y - r - 6], [x, y - r]], 1.2); blob(c, x, y, r, r, 0, x, 0.03); for (let k = 0; k < 9; k++) { const t = k * 0.7; blob(c, x + Math.cos(t) * r * 0.95, y + Math.sin(t) * r * 0.95, r * 0.16, r * 0.16, 0, k, 0); } cut(c, () => { blob(c, x + r * 0.35, y + r * 0.2, 1.2, 1.2, 0, 1, 0); for (let k = 0; k < 6; k++) blob(c, x + Math.cos(k) * r * 0.5, y + Math.sin(k * 1.3) * r * 0.5, 0.6, 0.6, 0, k, 0); }); }
    },
    flax(c) {   // flax: its fibres made linen, and linen rags made paper
      for (const [x, s] of [[40, -1], [58, 1]]) stem(c, [[50, 94], [x, 56], [x + s * 4, 22]], 2);
      for (const [x, y] of [[36, 20], [62, 20]]) for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; blob(c, x + Math.cos(a) * 5.5, y + Math.sin(a) * 5.5, 5, 3.4, a, i, 0.06); }
      for (const [x, y] of [[44, 42], [54, 46], [42, 62]]) blob(c, x, y, 3, 3.6, 0, x, 0.04);
    },
    beechLeaf(c) {   // beech, for whose wood the book is named in Germanic tongues
      leaf(c, 46, 88, 72, 18, -Math.PI / 2 + 0.1, 0.06);
      cut(c, () => { stem(c, [[48, 84], [50, 50], [53, 20]], 1.4); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) wline(c, [[49 + i * 0.5, 80 - i * 8.5], [49 + s * 13 + i * 0.5, 72 - i * 8.5]], 0.9); });
      blob(c, 74, 76, 7, 8, 0, 3, 0.1); cut(c, () => wline(c, [[70, 76], [78, 76]], 1)); stem(c, [[47, 88], [46, 96]], 2.6);
    },
    cuttlefish(c) {   // the cuttlefish, whose ink is sepia
      blob(c, 44, 46, 26, 15, -0.2, 2, 0.03);
      cut(c, () => blob(c, 44, 46, 21, 10, -0.2, 3, 0.03));
      blob(c, 44, 46, 18, 8, -0.2, 4, 0.04);
      for (let i = 0; i < 6; i++) stem(c, [[68, 42 + i * 1.6], [80, 44 + i * 4 - 6], [92, 48 + i * 6 - 12]], 2);
      blob(c, 64, 40, 2, 2, 0, 1, 0);
    },
    acacia(c) {   // an acacia branch, its gum the binder of ink
      stem(c, [[14, 84], [46, 52], [84, 22]], 2.4);
      for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const t = i / 8, x = 22 + t * 56, y = 76 - t * 48; leaf(c, x, y, 8, 2.4, -0.75 + s * 1.3, 0); }
      for (const [x, y] of [[34, 74], [60, 54]]) { blob(c, x, y, 4.2, 5, 0, x, 0.15); blob(c, x + 1, y + 7, 2.6, 3, 0, y, 0.15); }
    },
    paperMulberry(c) {   // a lobed paper mulberry leaf, the bark of paper in East Asia
      for (const [a, l, w] of [[-Math.PI / 2, 46, 16], [-Math.PI / 2 - 0.85, 34, 13], [-Math.PI / 2 + 0.85, 34, 13]]) leaf(c, 50, 74, l, w, a, 0);
      cut(c, () => { stem(c, [[50, 72], [50, 36]], 1.2); wline(c, [[50, 70], [30, 54]], 1); wline(c, [[50, 70], [70, 54]], 1); });
      stem(c, [[50, 72], [50, 94]], 2.6);
      blob(c, 74, 84, 6, 6, 0, 2, 0.2);
    },
    lontar(c) {   // a lontar palm frond, whose leaves are written with a stylus
      for (let i = 0; i < 11; i++) { const a = -Math.PI + 0.25 + i * 0.26; leaf(c, 50, 70, 38 + Math.sin(i / 10 * Math.PI) * 10, 4.2, a, 0.03); }
      stem(c, [[50, 70], [52, 96]], 3.4);
      blob(c, 50, 70, 6, 4, 0, 1, 0.1);
    },
    candlenut(c) {   // the candlenut, burnt to blacken writing and tattoo
      blob(c, 40, 58, 20, 18, 0.2, 2, 0.08);
      cut(c, () => { wline(c, [[24, 56], [40, 60], [56, 54]], 1.2); wline(c, [[40, 42], [40, 74]], 1); });
      blob(c, 70, 40, 12, 11, -0.3, 5, 0.1);
      cut(c, () => blob(c, 72, 41, 7, 6, -0.3, 6, 0.1));
      leaf(c, 54, 24, 20, 6, -0.6, 0.2);
    },
    papyrus(c) {   // a papyrus head, the stem cut into strips for sheets
      stem(c, [[50, 96], [50, 60], [50, 46]], 3.6);
      for (let i = 0; i < 17; i++) { const a = -Math.PI + 0.2 + i * (Math.PI - 0.4) / 16; stem(c, [[50, 46], [50 + Math.cos(a) * 20, 46 + Math.sin(a) * 18], [50 + Math.cos(a) * 38, 46 + Math.sin(a) * 34 - 2]], 1.3); }
      blob(c, 50, 46, 4, 3, 0, 1, 0.1);
    },
    kauriCone(c) {   // a kauri cone; its gum was burnt for the soot of moko ink
      blob(c, 48, 54, 26, 25, 0, 3, 0.03);
      cut(c, () => { for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) { const x = 30 + k * 9 + (r % 2) * 4.5, y = 38 + r * 9; wline(c, [[x - 3.5, y], [x, y + 3], [x + 3.5, y]], 1); } });
      blob(c, 80, 26, 6, 7.5, 0.3, 4, 0.15); blob(c, 74, 16, 3.4, 4.2, 0.3, 6, 0.15);
    },
    cottongrass(c) {   // cottongrass, whose fluff was the lamp wick
      for (const [x, y, s] of [[30, 30, 1], [52, 20, 2], [72, 34, 3]]) { stem(c, [[50, 96], [(x + 50) / 2, 70], [x, y + 8]], 1.8); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; blob(c, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 6, 5, a, s + i, 0.2); } }
      leaf(c, 50, 96, 30, 3, -2.0, 0.1); leaf(c, 50, 96, 26, 3, -1.15, -0.1);
    },
    sumac(c) {   // Rhus typhina, staghorn sumac: an upright cone of crimson velvety berries, boiled for ink and dye; pinnate leaves of toothed leaflets
      c.beginPath(); c.moveTo(50, 8); c.bezierCurveTo(60, 16, 64, 36, 60, 54); c.lineTo(40, 54); c.bezierCurveTo(36, 36, 40, 16, 50, 8); c.fill();
      cut(c, () => { for (let r = 0; r < 9; r++) for (let k = -3; k <= 3; k++) { const y = 14 + r * 4.6, w = 4 + Math.sin(Math.min(1, (r + 1) / 9) * Math.PI * 0.6) * 9; if (Math.abs(k) * 3 < w) wline(c, [[50 + k * 3 + (r % 2) * 1.5, y], [50 + k * 3 + (r % 2) * 1.5 + 1, y + 1]], 0.5); } });
      stem(c, [[50, 54], [50, 97]], 2.4);
      for (const s of [-1, 1]) { stem(c, [[50, 70], [50 + s * 40, 62]], 1); for (let k = 1; k < 7; k++) { const x = 50 + s * k * 6, y = 70 - k * 1.3; for (const d of [-1, 1]) leaf(c, x, y, 8, 2.4, (s > 0 ? 0 : Math.PI) + d * 1.25 * s, 0); } }
    },
    gooseFeather(c) { wquill(c, { split: 1 }); },
    albatrossFeather(c) { wquill(c, { x0: 14, y0: 80, x1: 88, y1: 24, w: 8, split: 1 }); blob(c, 80, 28, 7, 4, -0.6, 3, 0.1); },
    westernHemlock(c) {   // a hemlock sprig, its bark boiled for a dark dye
      stem(c, [[18, 30], [50, 36], [86, 30]], 2.2);
      for (let i = 0; i < 12; i++) { const x = 22 + i * 5.4; for (const s of [-1, 1]) leaf(c, x, 33 + Math.sin(i) * 0.6, 7, 1.8, Math.PI / 2 + s * 1.15 - 0.3, 0); }
      for (const [x, s] of [[36, 1], [60, 2]]) { stem(c, [[x, 36], [x, 46]], 1.2); blob(c, x, 56, 5.5, 9, 0, s, 0.05); cut(c, () => { for (let r = 0; r < 3; r++) wline(c, [[x - 4, 51 + r * 4.6], [x, 53 + r * 4.6], [x + 4, 51 + r * 4.6]], 0.9); }); }
    },
    indigoPlant(c) {   // indigo: its leaves steeped for the blue of codices and cloth
      stem(c, [[50, 96], [50, 56], [52, 10]], 2.6);
      for (let i = 0; i < 5; i++) { const y = 82 - i * 15; for (const s of [-1, 1]) { stem(c, [[50, y], [50 + s * 12, y - 6]], 1.2); for (let k = 0; k < 3; k++) leaf(c, 50 + s * (4 + k * 4), y - 2 - k * 2, 7, 2.6, -Math.PI / 2 + s * 0.6, 0); } }
      for (const [x, y] of [[60, 30], [40, 46], [62, 60]]) for (let k = 0; k < 3; k++) stem(c, [[x, y], [x + (x > 50 ? 6 : -6), y + 4 + k * 3]], 1.6);
    },
    honeycomb(c) {   // honeycomb, whose wax made writing tablets
      for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - (r % 2); k++) { const x = 28 + k * 14.5 + (r % 2) * 7.2, y = 26 + r * 12.6; c.beginPath(); for (let j = 0; j < 6; j++) { const a = Math.PI / 6 + j * Math.PI / 3; c.lineTo(x + Math.cos(a) * 8, y + Math.sin(a) * 8); } c.fill(); cut(c, () => blob(c, x, y, 4.6, 4.6, 0, r + k, 0.04)); }
      blob(c, 72, 84, 4, 2.6, 0.3, 1, 0.05); for (const s of [-1, 1]) blob(c, 72 + s * 1, 80, 3.4, 1.6, -0.5 * s, 2, 0.05);
    },
    giantReed(c) {   // giant reed, cut on the slant for pens
      for (const [x, h, s] of [[40, 8, -1], [56, 20, 1]]) { stem(c, [[x, 96], [x + s, 50], [x + s * 2, h]], 3.4); cut(c, () => { for (let k = 0; k < 4; k++) wline(c, [[x - 3, 82 - k * 17], [x + 3, 82 - k * 17]], 0.9); }); }
      for (let k = 0; k < 4; k++) { leaf(c, 41, 80 - k * 17, 26, 3, -Math.PI / 2 - 0.9, 0.2); leaf(c, 57, 74 - k * 15, 24, 3, -Math.PI / 2 + 0.9, -0.2); }
    },
    reedPlume(c) {   // a common reed in plume, the qalam's plant
      stem(c, [[50, 96], [50, 60], [52, 34]], 2.4);
      for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (i - 6.5) * 0.11; leaf(c, 52, 40 - i * 0.6, 22 + Math.sin(i / 13 * Math.PI) * 10, 2.6, a, (i - 6.5) * 0.02); }
      leaf(c, 50, 80, 34, 3.2, -Math.PI / 2 - 0.75, 0.25); leaf(c, 50, 66, 30, 3, -Math.PI / 2 + 0.7, -0.25);
    },
    pineBranch(c) {   // a pine branch, its soot pressed into ink sticks
      stem(c, [[14, 76], [50, 52], [88, 38]], 3);
      for (const [x, y] of [[30, 66], [52, 52], [74, 44]]) for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.3; stem(c, [[x, y], [x + Math.cos(a) * 18, y + Math.sin(a) * 18 - 2]], 1.2); }
      blob(c, 40, 78, 6, 9, 0.2, 2, 0.05); cut(c, () => { for (let r = 0; r < 3; r++) wline(c, [[35, 74 + r * 4], [40, 76 + r * 4], [45, 74 + r * 4]], 0.9); });
    },
    ostrichEgg(c) {   // an ostrich egg, its shell among the oldest things marked
      blob(c, 50, 52, 28, 36, 0, 2, 0.015);
      cut(c, () => { for (const [x, y] of [[40, 34], [58, 40], [46, 58], [62, 66], [38, 72], [54, 26]]) blob(c, x, y, 0.9, 0.9, 0, x, 0); });
    },
    walrusTusk(c) {   // a walrus with its tusks, the ivory once engraved
      blob(c, 50, 40, 26, 20, 0, 3, 0.05);
      blob(c, 50, 54, 16, 9, 0, 4, 0.06);
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(50 + s * 7, 58); c.quadraticCurveTo(50 + s * 9, 76, 50 + s * 6, 94); c.quadraticCurveTo(50 + s * 5, 76, 50 + s * 3, 59); c.fill(); }
      cut(c, () => { for (const s of [-1, 1]) { blob(c, 50 + s * 11, 32, 2, 2, 0, 1, 0); for (let k = 0; k < 3; k++) blob(c, 50 + s * (5 + k * 3), 52 + k, 0.7, 0.7, 0, k, 0); } });
    },
    ochreStone(c) {   // a lump of ochre, as it is dug from the ground
      blob(c, 48, 56, 30, 24, -0.2, 7, 0.12);
      cut(c, () => { for (const [x, y, r] of [[36, 50, 2], [58, 62, 1.6], [50, 44, 1.2]]) blob(c, x, y, r, r * 0.8, 0, x, 0.2); wline(c, [[30, 64], [44, 70]], 1); });
    },
    stringybark(c) {   // stringybark: its fibrous bark peeled in long strips
      wrect(c, 34, 8, 32, 86, 6, 0.04);
      cut(c, () => { for (let i = 0; i < 6; i++) wline(c, [[38 + i * 4.8, 12], [37 + i * 4.8 + Math.sin(i) * 2, 50], [39 + i * 4.8, 90]], 1); });
      c.beginPath(); c.moveTo(66, 30); c.bezierCurveTo(78, 40, 84, 60, 78, 84); c.bezierCurveTo(74, 64, 70, 46, 64, 38); c.fill();
    },
    grassTree(c) {   // a grass tree, whose resin bound spear and paint
      wrect(c, 42, 54, 16, 40, 5);
      for (let i = 0; i < 17; i++) { const a = -Math.PI / 2 + (i - 8) * 0.19; leaf(c, 50, 56, 34 + Math.cos((i - 8) * 0.2) * 6, 2.2, a, (i - 8) * 0.03); }
      stem(c, [[50, 50], [50, 10]], 4.6); cut(c, () => { for (let k = 0; k < 7; k++) wline(c, [[48, 14 + k * 4], [52, 14 + k * 4]], 0.8); });
    },
    harakeke(c) {   // harakeke, New Zealand flax, its fibre woven and its stalks tall
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.24; leaf(c, 50, 94, 48 + (3 - Math.abs(i - 3)) * 7, 4.4, a, (i - 3) * 0.05); }
      stem(c, [[56, 90], [62, 50], [66, 10]], 2); for (const [x, y] of [[63, 30], [65, 20], [64, 40]]) leaf(c, x, y, 9, 2.6, -0.4, 0.2);
    },
    toromiro(c) {   // toromiro, the tree whose wood carried rongorongo
      stem(c, [[50, 96], [50, 54], [48, 14]], 2.4);
      for (let i = 0; i < 8; i++) for (const s of [-1, 1]) leaf(c, 50 - i * 0.2, 84 - i * 9, 11 - i * 0.5, 4, -Math.PI / 2 + s * 1.2, s * 0.1);
      for (const [x, y] of [[38, 30], [62, 40]]) { stem(c, [[50, y + 6], [x, y]], 1.2); blob(c, x, y, 3.4, 5.4, 0.3, x, 0.1); }
    },
    lichen(c) {   // lichen on stone, boiled for dye in the north
      blob(c, 50, 64, 34, 22, 0, 4, 0.06);
      for (const [x, y, r] of [[34, 46, 9], [50, 40, 11], [66, 48, 8], [44, 56, 7], [60, 60, 7]]) { for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; blob(c, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.5, r * 0.36, a, i + x, 0.2); } }
      cut(c, () => { for (const [x, y] of [[34, 46], [50, 40], [66, 48]]) blob(c, x, y, 1.8, 1.8, 0, x, 0); });
    },
  });
  // Writing glyphs redrawn as exact species with their field marks, in the
  // detail of the region glyphs (they replace the simpler first drawings).
  // A toothed leaf: widest at `base` along its length, `teeth` teeth a side
  // (every third larger when doubly toothed), a midrib and `veins` pairs of
  // side veins cut in. `skew` widens one side of the base (an oblique base).
  const tleaf = (c, x, y, len, w, ang, o = {}) => {
    const { teeth = 10, depth = 0.1, dbl = false, base = 0.4, veins = 6, skew = 0, entire = false, wave = 0, vw = 0.55 } = o;
    const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, p = Math.log(0.5) / Math.log(base);
    const W = (t) => w * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(Math.min(1, Math.max(0, t)), p))), 0.85);
    const at = (t, v) => [x + ux * len * t + nx * v, y + uy * len * t + ny * v];
    const N = Math.max(2, teeth) * 2, side = (s) => {
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N; let r = W(t) * (s < 0 ? 1 + skew * (1 - t) * (t < 0.3 ? 1 : 0.4) : 1);
        if (!entire && i % 2 === 1 && t > 0.08 && t < 0.97) r *= 1 + depth * (dbl && i % 6 === 1 ? 1.9 : 1);
        if (wave) r *= 1 + wave * Math.sin(t * Math.PI * teeth);
        pts.push(at(entire || i % 2 === 0 ? t : t + 0.5 / N, s * r));
      }
      return pts;
    };
    const R = side(1), L = side(-1).reverse();
    c.beginPath(); [...R, ...L].forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.closePath(); c.fill();
    cut(c, () => {
      wline(c, [at(0.02, 0), at(0.93, 0)], vw * 1.4);
      for (let k = 1; k <= veins; k++) { const t0 = (k / (veins + 1)) * 0.86; for (const s of [-1, 1]) wline(c, [at(t0, 0), at(t0 + 0.11, s * W(t0 + 0.11) * 0.82)], vw); }
    });
  };
  // A cone of overlapping scales: an ellipse, its scales cut as rows of arcs.
  const wcone = (c, x, y, rx, ry, rot, rows, per, lw = 0.7) => {
    blob(c, x, y, rx, ry, rot, 2, 0.03);
    cut(c, () => {
      const cr = Math.cos(rot), sr = Math.sin(rot);
      for (let r = 0; r < rows; r++) for (let k = 0; k < per; k++) {
        const v = -1 + (2 * (r + 0.5)) / rows, u = -1 + (2 * (k + 0.5 + (r % 2) * 0.5)) / per;
        const half = Math.sqrt(Math.max(0, 1 - v * v)); if (Math.abs(u) > half * 0.92) continue;
        const px = u * rx, py = v * ry, a = px * cr - py * sr + x, b = px * sr + py * cr + y, s = rx / per;
        c.lineWidth = lw; c.lineCap = 'round'; c.strokeStyle = '#000'; c.beginPath(); c.arc(a, b, s * 0.95, rot + 0.25, rot + Math.PI - 0.25); c.stroke();
      }
    });
  };
  // A feather as it grows: a calamus and a rachis, the narrow leading vane and
  // the broad trailing one, barbs cut across both, a split or two, and the
  // downy barbs at the base.
  const wfeather = (c, o = {}) => {
    const { x0 = 24, y0 = 88, x1 = 80, y1 = 10, w = 12, lead = 0.45, bend = 5 } = o, a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
    const P = (f, s) => { const b = bend * Math.sin(Math.PI * f); return [x0 + Math.cos(a) * L * f - Math.sin(a) * (s + b), y0 + Math.sin(a) * L * f + Math.cos(a) * (s + b)]; };
    c.beginPath(); c.moveTo(...P(0.2, 0));
    c.bezierCurveTo(...P(0.3, w * 1.05), ...P(0.82, w * 1.05), ...P(1.0, 0.5));
    c.bezierCurveTo(...P(0.85, -w * lead), ...P(0.35, -w * lead * 1.05), ...P(0.2, 0)); c.fill();
    stem(c, [P(-0.02, 0), P(0.5, 0), P(0.99, 0)], 1.8);
    cut(c, () => {
      wline(c, [P(0.22, 0), P(0.98, 0)], 0.45);
      for (let k = 0; k < 26; k++) { const f = 0.24 + k * 0.028; wline(c, [P(f, 0.6), P(f + 0.06, w * 0.95)], 0.32); wline(c, [P(f, -0.6), P(f + 0.05, -w * lead * 0.95)], 0.32); }
      wline(c, [P(0.56, 0.4), P(0.63, w)], 1.1); wline(c, [P(0.72, -0.4), P(0.77, -w * lead)], 0.9);
    });
    for (let k = 0; k < 7; k++) { const f = 0.08 + k * 0.022, s = k % 2 ? 1 : -1; wline(c, [P(f, 0), P(f + 0.05, s * (5 + k * 0.6)), P(f + 0.09, s * (7 + k * 0.5))], 0.45); }
  };
  // Many fine rays from one point, each ending in a small spikelet: an umbel.
  const wumbel = (c, x, y, n, r0, r1, a0, a1, tip = 1.4) => {
    for (let k = 0; k < n; k++) { const a = a0 + (a1 - a0) * (k / (n - 1)), r = r0 + (r1 - r0) * (0.6 + 0.4 * Math.sin(k * 2.3)); const ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r; wline(c, [[x, y], [ex, ey]], 0.45); if (tip) blob(c, ex, ey, tip, tip * 0.5, a, k, 0.1); }
  };
  Object.assign(PLANTS, {
    birchBark(c) {   // Betula papyrifera, paper birch: ovate, doubly toothed leaves with straight veins, a hanging seed catkin, and white bark peeling in papery strips marked with dark lenticels
      stem(c, [[16, 30], [46, 26], [86, 18]], 1.6);
      tleaf(c, 40, 27, 34, 11, 1.25, { teeth: 9, depth: 0.14, dbl: true, base: 0.35, veins: 7 });
      tleaf(c, 66, 22, 30, 10, 0.55, { teeth: 8, depth: 0.14, dbl: true, base: 0.35, veins: 6 });
      stem(c, [[24, 29], [22, 40]], 0.9); blob(c, 21, 54, 3.4, 13, -0.08, 3, 0.03);
      cut(c, () => { for (let k = 0; k < 9; k++) wline(c, [[18.4, 44 + k * 2.6], [23.6, 45 + k * 2.6]], 0.5); });
    },
    blackWalnut(c) {   // Juglans nigra, black walnut: a long pinnate leaf of fifteen to twenty-three finely toothed, pointed leaflets, and the round fruit in its thick dotted husk, whose stain made ink
      stem(c, [[14, 88], [48, 52], [88, 10]], 1.5);
      for (let k = 1; k <= 7; k++) { const t = k / 8, x = 14 + 74 * t, y = 88 - 78 * t; for (const s of [-1, 1]) tleaf(c, x, y, 15 - Math.abs(k - 4) * 1.2, 3.6, -0.83 + s * 1.05, { teeth: 7, depth: 0.12, base: 0.38, veins: 3, vw: 0.4 }); }
      tleaf(c, 88, 10, 13, 3.4, -0.83, { teeth: 6, depth: 0.12, base: 0.4, veins: 3, vw: 0.4 });
      blob(c, 26, 30, 12, 11.5, 0, 5, 0.03); stem(c, [[26, 18.5], [28, 13]], 1.4);
      cut(c, () => { for (let k = 0; k < 24; k++) { const a = k * 2.399, r = Math.sqrt(k / 24) * 9; blob(c, 26 + Math.cos(a) * r, 30 + Math.sin(a) * r, 0.75, 0.75, 0, k, 0); } });
    },
    gooseFeather(c) {   // Branta canadensis, Canada goose: a flight feather, the leading vane narrow and the trailing vane broad, barbs set at a slant, the down at its base; cut into quills
      wfeather(c, { lead: 0.42 });
    },
    albatrossFeather(c) {   // Diomedea, the great albatross: a long narrow primary, almost straight, its vanes close to even; worn by Māori chiefs
      wfeather(c, { x0: 14, y0: 86, x1: 88, y1: 18, w: 8.5, lead: 0.7, bend: 2 });
    },
    giantReed(c) {   // Arundo donax, giant reed: a jointed hollow cane, long arching blades clasping it, and a dense feathery plume at the top; cut on the slant for pens
      stem(c, [[44, 97], [46, 50], [50, 24]], 3);
      for (const y of [84, 70, 56, 42, 30]) wline(c, [[42.5 + (97 - y) * 0.06, y], [47.5 + (97 - y) * 0.06, y]], 1.6);
      cut(c, () => { for (const y of [84, 70, 56, 42, 30]) wline(c, [[42 + (97 - y) * 0.06, y + 1.2], [48 + (97 - y) * 0.06, y + 1.2]], 0.5); });
      for (const [y, s, L] of [[82, -1, 36], [68, 1, 38], [54, -1, 34], [40, 1, 30], [28, -1, 24]]) { const x = 45 + (97 - y) * 0.06; leaf(c, x, y, L, 3.2, s < 0 ? Math.PI + 0.55 : -0.55, s * -0.35); }
      for (let k = 0; k < 19; k++) { const a = -Math.PI / 2 + (k - 9) * 0.09, L = 20 + Math.sin(k * 1.7) * 3; const ex = 50 + Math.cos(a) * L, ey = 22 + Math.sin(a) * L; wline(c, [[50, 22], [ex, ey]], 0.6); for (let j = 1; j < 5; j++) wline(c, [[50 + Math.cos(a) * L * j / 5, 22 + Math.sin(a) * L * j / 5], [50 + Math.cos(a + 0.5) * 2.5 + Math.cos(a) * L * j / 5, 22 + Math.sin(a + 0.5) * 2.5 + Math.sin(a) * L * j / 5]], 0.45); }
    },
    paperMulberry(c) {   // Broussonetia papyrifera: leaves toothed and often deeply three-lobed, rough above; a round head of orange-red drupelets standing out on stalks; its inner bark is washi and tapa
      stem(c, [[50, 97], [50, 60]], 1.8);
      c.beginPath(); const S = [[50, 62], [40, 60], [28, 64], [16, 56], [12, 44], [20, 36], [30, 38], [32, 30], [30, 18], [38, 8], [48, 4], [50, 14]];
      mirror(S).forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
      for (const [x, y] of [[18, 54], [14, 46], [22, 37], [33, 22], [36, 12], [44, 6]]) for (const s of [1, -1]) blob(c, 50 + s * (x - 50) - s * 1.2, y, 1.6, 1.1, 0, x, 0);
      cut(c, () => { wline(c, [[50, 60], [50, 8]], 0.9); for (const s of [1, -1]) { wline(c, [[50, 58], [50 + s * -32, 48]], 0.7); wline(c, [[50, 46], [50 + s * -14, 14]], 0.6); for (const [y, x] of [[52, 40], [40, 38], [30, 42]]) wline(c, [[50, y], [50 + s * (x - 50) * 0.7, y - 6]], 0.45); } });
      blob(c, 78, 80, 7, 7, 0, 3, 0.02); stem(c, [[50, 74], [72, 78]], 1);
      for (let k = 0; k < 14; k++) { const a = k * 0.449; wline(c, [[78 + Math.cos(a) * 6, 80 + Math.sin(a) * 6], [78 + Math.cos(a) * 10, 80 + Math.sin(a) * 10]], 0.7); blob(c, 78 + Math.cos(a) * 10.6, 80 + Math.sin(a) * 10.6, 1.3, 1.3, 0, k, 0); }
    },
    papyrus(c) {   // Cyperus papyrus: a three-sided leafless stem topped by a great umbel of a hundred or more thread-fine rays, each forking at its tip into spikelets; the pith cut in strips for sheets
      stem(c, [[50, 98], [50, 50]], 3.2);
      cut(c, () => wline(c, [[50.8, 96], [50.8, 52]], 0.5));
      for (const s of [-1, 1]) leaf(c, 50, 50, 9, 3, -Math.PI / 2 + s * 0.6, 0);
      for (let k = 0; k < 34; k++) { const a = -Math.PI / 2 + (k / 33 - 0.5) * 2.7, r = 34 + Math.sin(k * 2.1) * 4; const ex = 50 + Math.cos(a) * r, ey = 50 + Math.sin(a) * r * 0.95; wline(c, [[50, 50], [50 + Math.cos(a) * r * 0.5, 50 + Math.sin(a) * r * 0.42 - 3], [ex, ey]], 0.55); for (const d of [-0.35, 0.35]) wline(c, [[ex, ey], [ex + Math.cos(a + d) * 4, ey + Math.sin(a + d) * 4]], 0.45); }
    },
    westernHemlock(c) {   // Tsuga heterophylla: a nodding leader; short flat needles of uneven length in two rows, white-banded beneath; small cones hanging at the twig ends; its bark boiled for a dark dye
      stem(c, [[14, 22], [40, 30], [70, 30], [88, 40]], 1.8);
      for (let i = 0; i < 16; i++) { const t = i / 15, x = 18 + t * 66, y = 24 + Math.sin(t * Math.PI) * 7 + t * 9; const L = 5 + (i % 3) * 1.6; for (const s of [-1, 1]) leaf(c, x, y, L, 1.4, Math.PI / 2 + s * 1.3 - 0.25, 0); }
      for (const [x, y] of [[34, 30], [58, 32]]) { stem(c, [[x, y], [x + 1, y + 10]], 1); wcone(c, x + 1, y + 19, 5, 9, 0, 4, 3, 0.7); }
      stem(c, [[88, 40], [92, 52]], 1.2); for (let k = 0; k < 4; k++) for (const s of [-1, 1]) leaf(c, 89 + k, 42 + k * 3, 4, 1.1, Math.PI / 2 + s * 1.2, 0);
    },
    soapPlant(c) {   // Chlorogalum pomeridianum, soap plant: a bulb wrapped in coarse brown fibres, long wavy-edged leaves, and white star flowers whose six tepals curl back; its fibres were bound into brushes
      blob(c, 50, 82, 12, 11, 0, 2, 0.04);
      for (let k = -5; k <= 5; k++) wline(c, [[50 + k * 2.2, 72], [50 + k * 2.6 + Math.sin(k) * 2, 94 + Math.cos(k) * 2]], 0.6);
      cut(c, () => { for (let k = -4; k <= 4; k++) wline(c, [[50 + k * 2.4, 74], [50 + k * 2.8, 90]], 0.45); });
      for (const [s, L] of [[-1, 40], [1, 36], [-1, 28]]) tleaf(c, 50, 72, L, 3, -Math.PI / 2 + s * 1.05, { entire: true, wave: 0.25, teeth: 7, veins: 0 });
      stem(c, [[50, 72], [52, 40], [50, 10]], 1.2);
      for (const [x, y] of [[50, 10], [60, 20], [40, 24], [62, 36], [38, 40]]) { if (x !== 50) wline(c, [[51, y + 4], [x, y]], 0.6); for (let k = 0; k < 6; k++) leaf(c, x, y, 5, 1.1, k * Math.PI / 3, 0.3); blob(c, x, y, 1, 1, 0, 1, 0); }
    },
    abalone(c) {   // Haliotis rufescens, red abalone: a flat ear-shaped shell, a low spire at one end, a row of three or four open respiratory pores along its edge, and broad growth ridges; its nacre a paint dish
      c.beginPath(); c.ellipse(52, 52, 38, 28, -0.2, 0, Math.PI * 2); c.fill();
      cut(c, () => {
        for (let k = 0; k < 7; k++) { c.lineWidth = 0.7; c.strokeStyle = '#000'; c.beginPath(); c.ellipse(28 + k * 3, 58 - k * 1.6, 6 + k * 5, 4 + k * 3.6, -0.2, -0.5, Math.PI + 0.9); c.stroke(); }
        for (let k = 0; k < 5; k++) { const a = -2.2 + k * 0.36; blob(c, 52 + Math.cos(a) * 31, 52 + Math.sin(a) * 21, 2.3 - k * 0.15, 1.8, 0, k, 0.02); }
        blob(c, 26, 60, 2.6, 2.2, 0, 1, 0.02);
      });
    },
    amate(c) {   // Ficus cotinifolia: entire, broadly ovate leaves with looping veins, and small round figs in pairs at the leaf bases; its inner bark beaten into amate paper for the codices
      stem(c, [[50, 98], [52, 60], [50, 30]], 1.8);
      tleaf(c, 50, 32, 28, 15, -Math.PI / 2, { entire: true, base: 0.45, veins: 6 });
      tleaf(c, 51, 62, 30, 13, -Math.PI / 2 - 0.95, { entire: true, base: 0.45, veins: 6 });
      tleaf(c, 51, 74, 28, 12, -Math.PI / 2 + 0.95, { entire: true, base: 0.45, veins: 6 });
      for (const [x, y] of [[44, 62], [57, 75], [46, 36], [55, 36]]) { blob(c, x, y, 3.2, 3.2, 0, x, 0.02); cut(c, () => blob(c, x, y - 2, 0.6, 0.6, 0, 1, 0)); }
    },
    cochineal(c) {   // Dactylopius coccus on Opuntia: flat pads set with spine clusters at the areoles, and the insects in tufts of white wax along the pad; crushed, they give carmine red
      blob(c, 50, 58, 22, 30, 0.08, 2, 0.04); blob(c, 72, 28, 12, 16, 0.5, 4, 0.04);
      cut(c, () => { for (let r = 0; r < 6; r++) for (let k = -2; k <= 2; k++) { const x = 50 + k * 7.5 + (r % 2) * 3.7, y = 36 + r * 8.5; if (((x - 50) / 21) ** 2 + ((y - 58) / 29) ** 2 < 0.8) blob(c, x, y, 1, 1, 0, r, 0); } });
      for (let r = 0; r < 6; r++) for (let k = -2; k <= 2; k++) { const x = 50 + k * 7.5 + (r % 2) * 3.7, y = 36 + r * 8.5; if (((x - 50) / 21) ** 2 + ((y - 58) / 29) ** 2 < 0.8) for (const a of [-2.2, -1.6, -1]) wline(c, [[x, y], [x + Math.cos(a) * 3.2, y + Math.sin(a) * 3.2]], 0.35); }
      for (const [x, y] of [[36, 64], [44, 76], [60, 48], [62, 70], [38, 44]]) { cut(c, () => blob(c, x, y, 3.4, 2.6, 0.3, x, 0.3)); blob(c, x, y, 1.4, 1.1, 0.3, x, 0.1); }
    },
    jagua(c) {   // Genipa americana: large opposite obovate leaves with many parallel side veins, and the oval fruit crowned by a ring of the old calyx; its juice turns the skin blue-black
      stem(c, [[50, 30], [50, 46]], 1.8);
      for (const s of [-1, 1]) tleaf(c, 50, 34, 36, 9.5, -Math.PI / 2 + s * 1.05, { entire: true, base: 0.62, veins: 9, vw: 0.45 });
      blob(c, 50, 70, 14, 18, 0, 3, 0.02); stem(c, [[50, 46], [50, 52]], 1.6);
      cut(c, () => { c.lineWidth = 0.7; c.strokeStyle = '#000'; c.beginPath(); c.ellipse(50, 86, 4, 1.6, 0, 0, Math.PI * 2); c.stroke(); for (let k = 0; k < 9; k++) blob(c, 42 + (k % 3) * 8 + (k % 2), 62 + Math.floor(k / 3) * 8, 0.55, 0.55, 0, k, 0); });
      for (let k = -2; k <= 2; k++) wline(c, [[50 + k * 1.5, 88], [50 + k * 2.2, 92]], 0.7);
    },
    annatto(c) {   // Bixa orellana, achiote: heart-shaped leaves with palmate veins at the base, and bristly red capsules that split in two to show seeds coated in red arils, the red of body paint
      stem(c, [[50, 98], [50, 52]], 1.8);
      tleaf(c, 50, 70, 26, 13, Math.PI + 0.55, { entire: true, base: 0.3, veins: 4 }); tleaf(c, 50, 80, 26, 13, -0.55, { entire: true, base: 0.3, veins: 4 });
      for (const [x, y, r] of [[34, 30, -0.4], [64, 26, 0.35]]) {
        stem(c, [[50, 52], [x, y + 14]], 1);
        for (const s of [-1, 1]) { c.save(); c.translate(x, y); c.rotate(r + s * 0.38); blob(c, 0, -2, 6, 13, 0, 2, 0.02); c.restore(); }
        for (let k = 0; k < 16; k++) { const a = k * 0.41, rr = 12; wline(c, [[x + Math.cos(a) * rr * 0.7, y - 2 + Math.sin(a) * rr], [x + Math.cos(a) * rr * 0.85, y - 2 + Math.sin(a) * rr * 1.16]], 0.5); }
        cut(c, () => { for (let k = 0; k < 7; k++) blob(c, x + (k % 2 ? 1.4 : -1.4), y - 9 + k * 2.6, 1.1, 1, 0, k, 0); });
      }
    },
    seaGrape(c) {   // Coccoloba uvifera: round leathery leaves, wider than long, with pale (often red) veins fanning from a heart-shaped base, and hanging clusters of round purple fruits
      stem(c, [[50, 98], [50, 62]], 1.8);
      c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2, r = 30 * (1 - 0.18 * Math.max(0, Math.cos(a + Math.PI / 2)) ** 8); c.lineTo(50 + Math.cos(a) * r * 1.08, 36 + Math.sin(a) * r * 0.92); } c.fill();
      cut(c, () => { wline(c, [[50, 62], [50, 9]], 1); for (const a of [-0.2, -0.65, -1.1, 0.2, 0.65, 1.1]) for (const s of [-1, 1]) if (s > 0 || a !== 0) wline(c, [[50, 56], [50 + Math.sin(a) * 30 * s, 56 - Math.cos(a) * 26 - 4]], 0.6); });
      stem(c, [[50, 70], [74, 70], [80, 78]], 1);
      for (let k = 0; k < 12; k++) blob(c, 76 + (k % 3) * 4 - Math.floor(k / 3) * 0.5, 80 + Math.floor(k / 3) * 4, 2.1, 2.1, 0, k, 0.02);
    },
    cottonBoll(c) {   // Gossypium barbadense: a ripe boll burst into four locks of fibre, cupped by three large bracts fringed with long teeth; spun into cord and cloth
      for (const s of [-1, 0, 1]) { c.save(); c.translate(50, 76); c.rotate(s * 0.75); c.beginPath(); c.moveTo(-9, 0); for (let k = 0; k <= 8; k++) c.lineTo(-9 + k * 2.25, -14 - (k % 2) * 5 - Math.sin(k / 8 * Math.PI) * 4); c.lineTo(9, 0); c.closePath(); c.fill(); c.restore(); }
      for (const [x, y, rx, ry] of [[36, 40, 13, 12], [64, 40, 13, 12], [42, 22, 12, 11], [58, 22, 12, 11]]) { blob(c, x, y, rx, ry, 0, x, 0.14); }
      cut(c, () => { for (const [x, y] of [[36, 40], [64, 40], [42, 22], [58, 22]]) for (let k = 0; k < 6; k++) { const a = k * 1.05 + x; wline(c, [[x + Math.cos(a) * 3, y + Math.sin(a) * 3], [x + Math.cos(a) * 8, y + Math.sin(a) * 7]], 0.45); } wline(c, [[50, 12], [50, 50]], 0.9); wline(c, [[24, 32], [76, 32]], 0.9); });
      stem(c, [[50, 76], [50, 97]], 2);
    },
    flax(c) {   // Linum usitatissimum: slender upright stems with narrow alternate leaves, sky-blue flowers of five veined petals, and round capsules on stalks; its fibres made linen, and linen rags paper
      for (const [x0, x1] of [[46, 34], [50, 58], [54, 76]]) stem(c, [[50 + (x0 - 50) * 0.2, 98], [x0, 60], [x1, 30]], 1.1);
      for (let k = 0; k < 9; k++) { const x = 47 + (k % 3) * 3 + (k % 3 - 1) * (k / 9) * 18, y = 88 - k * 6; leaf(c, x, y, 7, 1.2, -Math.PI / 2 + (k % 2 ? 0.5 : -0.5), 0); }
      for (const [x, y] of [[34, 24], [58, 18]]) { for (let k = 0; k < 5; k++) leaf(c, x, y, 10, 4.6, -Math.PI / 2 + k * 1.2566, 0); cut(c, () => { for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 1.2566; for (const d of [-0.18, 0, 0.18]) wline(c, [[x + Math.cos(a) * 3, y + Math.sin(a) * 3], [x + Math.cos(a + d) * 9, y + Math.sin(a + d) * 9]], 0.35); } blob(c, x, y, 1.8, 1.8, 0, 1, 0); }); blob(c, x, y, 0.8, 0.8, 0, 1, 0); }
      for (const [x, y] of [[76, 30], [72, 40]]) { blob(c, x, y, 3.6, 3.6, 0, x, 0.02); cut(c, () => { for (let k = 0; k < 5; k++) { const a = k * 1.2566; wline(c, [[x, y], [x + Math.cos(a) * 3.4, y + Math.sin(a) * 3.4]], 0.35); } }); }
    },
    beechLeaf(c) {   // Fagus sylvatica, beech: an oval leaf with a wavy edge and seven to nine pairs of straight parallel veins, and the bristly husk splitting in four to free two three-sided nuts; the tree the word "book" is named for
      stem(c, [[24, 96], [36, 74]], 1.4);
      tleaf(c, 36, 74, 52, 17, -1.05, { teeth: 9, depth: 0.05, wave: 0.03, base: 0.42, veins: 8, vw: 0.55 });
      stem(c, [[30, 86], [52, 82], [70, 78]], 1);
      for (const s of [-1, 1]) { c.save(); c.translate(74, 72); c.rotate(s * 0.5); blob(c, 0, -6, 4.6, 8, 0, 2, 0.02); for (let k = 0; k < 8; k++) wline(c, [[-4.6 + (k % 2) * 9.2, -13 + k * 1.4], [(-4.6 + (k % 2) * 9.2) * 1.5, -14 + k * 1.4]], 0.45); c.restore(); }
      c.beginPath(); c.moveTo(70, 66); c.lineTo(74, 54); c.lineTo(78, 66); c.closePath(); c.fill();
      cut(c, () => wline(c, [[74, 57], [74, 65]], 0.5));
    },
    cuttlefish(c) {   // Sepia officinalis: a broad mantle edged all round by a narrow rippling fin, a W-shaped pupil, eight short arms and two long tentacles, and zebra bands across the back; its ink is sepia
      c.beginPath(); c.ellipse(60, 46, 26, 15, -0.12, 0, Math.PI * 2); c.fill();
      cut(c, () => { c.lineWidth = 0.6; c.strokeStyle = '#000'; c.beginPath(); c.ellipse(60, 46, 23, 12.5, -0.12, 0, Math.PI * 2); c.stroke(); for (let k = 0; k < 7; k++) wline(c, [[48 + k * 5, 37 + k * -0.6], [46 + k * 5 + Math.sin(k) * 1.5, 46], [49 + k * 5, 54 + k * -0.6]], 0.75); });
      blob(c, 30, 50, 7, 7.5, 0, 2, 0.02);
      cut(c, () => { blob(c, 31, 46, 3.2, 3, 0, 1, 0); }); wline(c, [[29.4, 45.2], [30.4, 47.2], [31.2, 45.6], [32, 47.2], [33, 45.2]], 0.7);
      for (let k = 0; k < 8; k++) { const y = 46 + k * 1.7; wline(c, [[24, y], [16 - Math.sin(k) * 2, y + (k - 4) * 1.8], [8 + (k % 3), y + (k - 4) * 2.4]], 1.1 - k * 0.04); }
      for (const [y, d] of [[50, 1], [44, -1]]) { wline(c, [[24, y], [12, y + d * 8], [4, y + d * 12]], 0.6); blob(c, 4, y + d * 12, 2.4, 1.4, d * 0.6, 1, 0.1); }
    },
    acacia(c) {   // Senegalia senegal, gum arabic: twice-pinnate leaves of tiny leaflets, hooked thorns in threes at each node, cream flower spikes, and amber beads of gum on the bark; the binder of ink
      stem(c, [[10, 80], [50, 62], [92, 40]], 2.2);
      for (const [x, y] of [[26, 73], [52, 61], [76, 49]]) for (const d of [-1, 0, 1]) wline(c, [[x + d * 2, y + 1], [x + d * 3, y + 5], [x + d * 3 - 2, y + 6]], 0.9);
      for (const [x, y] of [[36, 68], [64, 55]]) { stem(c, [[x, y], [x + 4, y - 30]], 0.8); for (const s of [-1, 1]) { const ex = x + 2 + s * 12, ey = y - 18; stem(c, [[x + 2, y - 14], [ex, ey - 8]], 0.6); for (let k = 1; k < 9; k++) { const px = x + 2 + (ex - x - 2) * k / 9, py = y - 14 + (ey - 8 - y + 14) * k / 9; for (const t of [-1, 1]) leaf(c, px, py, 2.6, 0.8, -Math.PI / 2 + t * 1.2 + s * 0.4, 0); } } }
      for (const [x, y] of [[20, 70], [88, 36]]) { stem(c, [[x, y + 4], [x, y]], 0.7); blob(c, x, y - 9, 2.2, 9, 0, 1, 0.02); cut(c, () => { for (let k = 0; k < 7; k++) blob(c, x + (k % 2 ? 1 : -1), y - 16 + k * 2.4, 0.5, 0.5, 0, k, 0); }); }
      for (const [x, y, r] of [[44, 68, 3], [60, 61, 2.4]]) { blob(c, x, y + r, r, r * 1.2, 0, x, 0.1); cut(c, () => blob(c, x - r * 0.35, y + r * 0.6, r * 0.28, r * 0.28, 0, 1, 0)); }
    },
    lontar(c) {   // Borassus flabellifer, palmyra palm: a fan leaf of sixty or more stiff folded segments split at their tips, on a stalk edged with black teeth; its dried leaves are written with a stylus
      stem(c, [[50, 98], [50, 56]], 2.8);
      for (let k = 0; k < 12; k++) wline(c, [[48.2, 92 - k * 3], [46.6, 91 - k * 3]], 0.6), wline(c, [[51.8, 92 - k * 3], [53.4, 91 - k * 3]], 0.6);
      c.beginPath(); c.moveTo(50, 56); for (let k = 0; k <= 30; k++) { const a = Math.PI + 0.25 + (k / 30) * (Math.PI - 0.5), r = 44 - (k % 2) * 5; c.lineTo(50 + Math.cos(a) * r, 54 + Math.sin(a) * r * 0.92); } c.closePath(); c.fill();
      cut(c, () => { for (let k = 0; k <= 15; k++) { const a = Math.PI + 0.25 + (k / 15) * (Math.PI - 0.5); wline(c, [[50 + Math.cos(a) * 6, 54 + Math.sin(a) * 6], [50 + Math.cos(a) * 46, 54 + Math.sin(a) * 42]], 0.6); } for (let k = 0; k < 15; k++) { const a = Math.PI + 0.25 + ((k + 0.5) / 15) * (Math.PI - 0.5); wline(c, [[50 + Math.cos(a) * 36, 54 + Math.sin(a) * 33], [50 + Math.cos(a) * 46, 54 + Math.sin(a) * 42]], 0.9); } });
    },
    candlenut(c) {   // Aleurites moluccanus: long-stalked leaves, the young ones three- to five-lobed, pale with fine hairs, and the round nut in a hard ridged shell; burnt to soot for writing and tattoo
      stem(c, [[24, 96], [36, 60]], 1.4);
      c.beginPath(); const S = [[50, 64], [44, 62], [30, 62], [22, 52], [30, 44], [36, 42], [32, 30], [38, 16], [48, 6], [50, 14]]; mirror(S).forEach(([x, y], k) => (k ? c.lineTo(x - 12 + (y < 0 ? 0 : 0), y) : c.moveTo(x - 12, y))); c.closePath(); c.fill();
      cut(c, () => { wline(c, [[38, 60], [38, 10]], 0.8); for (const s of [1, -1]) { wline(c, [[38, 58], [38 + s * 24, 52]], 0.6); wline(c, [[38, 46], [38 + s * 12, 34]], 0.5); wline(c, [[38, 34], [38 + s * 8, 22]], 0.45); } });
      for (const [x, y] of [[72, 72], [80, 56]]) { blob(c, x, y, 9, 8, 0.3, x, 0.04); cut(c, () => { for (const d of [-4, 0, 4]) { c.lineWidth = 0.6; c.strokeStyle = '#000'; c.beginPath(); c.ellipse(x + d * 0.8, y, Math.max(1, 7 - Math.abs(d)), 6.5, 0.3, -1.3, 1.3); c.stroke(); } }); }
      stem(c, [[60, 64], [72, 64]], 0.9);
    },
    kauriCone(c) {   // Agathis australis, kauri: thick narrow oblong leaves without a midrib, set nearly opposite, and the round seed cone of tight diamond-patterned scales; its gum burnt for the soot of moko ink
      stem(c, [[14, 30], [50, 36], [88, 28]], 1.8);
      for (let k = 0; k < 6; k++) { const x = 20 + k * 12, y = 32 + Math.sin(k / 5 * Math.PI) * 4; for (const s of [-1, 1]) { leaf(c, x, y, 13, 2.8, -Math.PI / 2 + s * 0.9 + (s > 0 ? 0.2 : -0.2), 0); } }
      stem(c, [[50, 36], [50, 50]], 1.4);
      c.beginPath(); c.arc(50, 70, 20, 0, Math.PI * 2); c.fill();
      cut(c, () => { c.save(); c.beginPath(); c.arc(50, 70, 19, 0, Math.PI * 2); c.clip(); for (let k = -6; k <= 6; k++) { wline(c, [[30 + k * 6, 50], [70 + k * 6, 90]], 0.6); wline(c, [[70 + k * 6, 50], [30 + k * 6, 90]], 0.6); } c.restore(); });
    },
    cottongrass(c) {   // Eriophorum angustifolium: several nodding heads of long silky white bristles on slender stalks above narrow grass-like leaves; its fluff was the wick of the qulliq lamp
      for (const [x, y, a] of [[30, 22, -0.5], [50, 16, 0.1], [68, 24, 0.6], [44, 34, -0.2]]) {
        stem(c, [[50, 96], [48 + (x - 50) * 0.3, 60], [x, y + 8]], 0.9);
        blob(c, x, y + 8, 2, 3, 0, 1, 0);
        for (let k = 0; k < 18; k++) { const b = Math.PI / 2 + a + (k / 17 - 0.5) * 2.4; const r = 10 + Math.sin(k * 1.9) * 2; wline(c, [[x, y + 8], [x + Math.cos(b - Math.PI) * r * 0.9, y + 8 + Math.sin(b - Math.PI) * r]], 0.4); }
      }
      for (const [s, L] of [[-1, 34], [1, 30], [-1, 22]]) leaf(c, 50, 96, L, 1.6, -Math.PI / 2 + s * 0.4, s * 0.2);
    },
    indigoPlant(c) {   // Indigofera tinctoria: pinnate leaves of nine to thirteen small obovate leaflets, short spikes of pink pea flowers, and slender straight pods; its leaves steeped for the blue of codices and cloth
      stem(c, [[50, 98], [50, 40], [52, 10]], 1.6);
      for (const [y, s] of [[80, -1], [64, 1], [48, -1], [32, 1]]) { const ex = 50 + s * 30, ey = y - 14; stem(c, [[50, y], [ex, ey]], 0.8); for (let k = 1; k <= 5; k++) { const x = 50 + (ex - 50) * k / 5.3, yy = y + (ey - y) * k / 5.3; for (const t of [-1, 1]) tleaf(c, x, yy, 5.6, 2.6, Math.atan2(ey - y, ex - 50) + t * 1.35, { entire: true, base: 0.62, veins: 0 }); } tleaf(c, ex, ey, 5.6, 2.6, Math.atan2(ey - y, ex - 50), { entire: true, base: 0.62, veins: 0 }); }
      for (let k = 0; k < 6; k++) { const y = 12 + k * 4; blob(c, 52 + (k % 2 ? 2.6 : -2.6), y, 2.2, 1.6, k % 2 ? 0.4 : -0.4, k, 0.1); }
      for (const [x, y] of [[62, 74], [38, 58]]) for (let k = 0; k < 3; k++) wline(c, [[x, y], [x + (x > 50 ? 1 : -1) * (6 + k * 2), y + 8 + k * 2]], 1.1);
    },
    honeycomb(c) {   // Apis mellifera: the comb of six-sided wax cells, some capped over honey and some open, with a worker on it; the wax made writing tablets
      const H = 6.2;
      for (let r = 0; r < 8; r++) for (let k = 0; k < 7; k++) { const x = 22 + k * H * 1.73 + (r % 2) * H * 0.866, y = 22 + r * H * 1.5; if (Math.hypot((x - 52) / 36, (y - 54) / 34) > 1) continue; c.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; c.lineTo(x + Math.cos(a) * H * 0.92, y + Math.sin(a) * H * 0.92); } c.closePath(); c.fill(); if ((r * 7 + k) % 3) cut(c, () => { c.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; c.lineTo(x + Math.cos(a) * H * 0.62, y + Math.sin(a) * H * 0.62); } c.closePath(); c.fill(); }); }
      cut(c, () => blob(c, 66, 40, 13, 9, -0.5, 2, 0.05));
      blob(c, 72, 36, 5.2, 3.4, -0.5, 1, 0.03); blob(c, 64, 41, 3.4, 3, -0.5, 2, 0.03); blob(c, 59, 44, 2.4, 2.2, 0, 3, 0.02);
      cut(c, () => { for (let k = 0; k < 3; k++) wline(c, [[69 + k * 2.6, 34 + k * -1.4], [71 + k * 2.6, 38.6 + k * -1.4]], 0.7); });
      for (const s of [-1, 1]) leaf(c, 65, 39, 10, 2.6, -2.1 + s * 0.45, 0);
      for (const k of [0, 1, 2]) for (const s of [-1, 1]) wline(c, [[62 + k * 3, 41 - k * 1.2], [62 + k * 3 + 2, 41 - k * 1.2 + s * 5]], 0.5);
    },
    reedPlume(c) {   // Phragmites australis, common reed: a tall cane with long flat leaves held out from it, and a large soft purple-brown plume, nodding to one side; cut for the qalam
      stem(c, [[48, 98], [49, 60], [50, 34]], 2.2);
      for (const [y, s, L] of [[88, 1, 30], [76, -1, 32], [64, 1, 28], [52, -1, 24], [42, 1, 18]]) { const x = 48.5 + (98 - y) * 0.03; tleaf(c, x, y, L, 2.6, s > 0 ? -0.35 : Math.PI + 0.35, { entire: true, base: 0.25, veins: 0 }); }
      stem(c, [[50, 34], [53, 18], [60, 8], [70, 6]], 1.1);
      for (let k = 0; k < 26; k++) { const t = k / 25, x = 50 + 20 * t * t + 3 * t, y = 34 - 28 * t + 6 * t * t; const L = 4 + Math.sin(Math.PI * Math.min(1, t * 1.2)) * 10; for (const sd of [-1, 1]) { const a = Math.PI / 2 + sd * 0.5 + 0.25; for (let j = 0; j < 3; j++) wline(c, [[x, y], [x + Math.cos(a + j * 0.18 * sd) * L * (1 - j * 0.15), y + Math.sin(a + j * 0.18 * sd) * L * (1 - j * 0.15)]], 0.38); } }
    },

    pineBranch(c) {   // Pinus massoniana, Masson's pine: long slender needles in pairs, and ovoid cones whose scales each carry a small flat boss; its soot pressed into Chinese ink sticks
      stem(c, [[10, 90], [40, 62], [62, 42]], 2.6);
      cut(c, () => { for (let k = 0; k < 6; k++) wline(c, [[14 + k * 8, 86 - k * 7.4], [16 + k * 8, 88 - k * 7.4]], 0.5); });
      for (let k = 0; k < 36; k++) { const a = -Math.PI * 0.95 + (k / 35) * Math.PI * 1.35, L = 26 + Math.sin(k * 1.9) * 4, bx = 62 + Math.cos(a) * 3, by = 42 + Math.sin(a) * 3; for (const d of [-0.03, 0.03]) wline(c, [[bx, by], [bx + Math.cos(a + d) * L * 0.5 + Math.cos(a) * 1, by + Math.sin(a + d) * L * 0.5], [bx + Math.cos(a + d * 2) * L, by + Math.sin(a + d * 2) * L]], 0.42); }
      for (let k = 0; k < 14; k++) { const a = -Math.PI * 0.3 + (k / 13) * 1.4, x0 = 40, y0 = 62; wline(c, [[x0, y0], [x0 + Math.cos(a - 1.6) * 18, y0 + Math.sin(a - 1.6) * 18]], 0.4); }
      wcone(c, 30, 82, 7.5, 10.5, 0.55, 5, 4, 0.7); stem(c, [[26, 74], [28, 72]], 1);
      cut(c, () => { for (let k = 0; k < 8; k++) blob(c, 26 + (k % 3) * 4 - Math.floor(k / 3) * 1.5, 76 + Math.floor(k / 3) * 4.5 + (k % 3), 0.6, 0.6, 0, k, 0); });
    },

    ostrichEgg(c) {   // Struthio camelus, ostrich: the largest egg of any living bird, its thick ivory shell pitted with pores; engraved shells are among the oldest marked things known
      blob(c, 50, 54, 30, 37, 0, 2, 0.01);
      cut(c, () => { for (let k = 0; k < 80; k++) { const a = k * 2.399, r = Math.sqrt(k / 80) * 0.9; const x = 50 + Math.cos(a) * r * 28, y = 54 + Math.sin(a) * r * 34; blob(c, x, y, 0.7, 0.55, a, k, 0.2); } c.lineWidth = 0.8; c.strokeStyle = '#000'; c.beginPath(); c.arc(42, 34, 10, Math.PI * 1.05, Math.PI * 1.6); c.stroke(); });
    },
    walrusTusk(c) {   // Odobenus rosmarus, walrus: a broad muzzle bristling with stiff whiskers, small eyes, folds of skin, and two long ivory tusks; the ivory was engraved
      blob(c, 50, 36, 28, 24, 0, 2, 0.04);
      blob(c, 50, 50, 20, 13, 0, 3, 0.03);
      cut(c, () => { for (const s of [-1, 1]) { blob(c, 50 + s * 15, 28, 1.6, 1.6, 0, 1, 0); for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) blob(c, 50 + s * (4 + k * 3), 47 + r * 3 + k * 0.4, 0.7, 0.7, 0, k, 0); c.lineWidth = 0.6; c.strokeStyle = '#000'; c.beginPath(); c.arc(50 + s * 22, 22, 6, Math.PI * 0.2, Math.PI * 0.8); c.stroke(); } wline(c, [[50, 42], [50, 60]], 0.8); });
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(50 + s * 6, 58); c.quadraticCurveTo(50 + s * 9, 80, 50 + s * 6, 98); c.quadraticCurveTo(50 + s * 4, 80, 50 + s * 2, 58); c.closePath(); c.fill(); for (let k = 0; k < 6; k++) wline(c, [[50 + s * 18, 46 + k * 2.2], [50 + s * 30, 44 + k * 3.2]], 0.45); }
    },
    ochreStone(c) {   // red ochre (haematite-rich earth): a rounded nodule split open to show its banded layers, dug and ground for the oldest painted marks
      blob(c, 50, 54, 34, 26, -0.15, 3, 0.1);
      cut(c, () => { for (let k = 1; k < 6; k++) { c.lineWidth = 0.75; c.strokeStyle = '#000'; c.beginPath(); c.ellipse(50, 56, 32 - k * 5.4, 23 - k * 4, -0.15, 0, Math.PI * 2); c.stroke(); } for (let k = 0; k < 12; k++) blob(c, 30 + (k * 37) % 40, 44 + (k * 23) % 22, 0.55, 0.55, 0, k, 0); });
    },
    stringybark(c) {   // Eucalyptus obliqua, messmate stringybark: sickle-shaped leaves with an oblique base, one side longer than the other, clusters of small barrel-shaped gumnuts, and bark in long fibrous strips
      for (let k = 0; k < 9; k++) wline(c, [[12 + k * 3, 98], [16 + k * 2.8 + Math.sin(k) * 2, 54], [20 + k * 2.4, 20]], 1.1 + (k % 3) * 0.4);
      cut(c, () => { for (let k = 0; k < 6; k++) wline(c, [[14 + k * 4.2, 90], [18 + k * 3.6, 50]], 0.4); });
      stem(c, [[44, 96], [56, 60], [70, 18]], 1.4);
      tleaf(c, 56, 62, 34, 6, -0.25, { entire: true, base: 0.35, veins: 6, skew: 0.5, vw: 0.45 });
      tleaf(c, 64, 36, 30, 5.6, -0.65, { entire: true, base: 0.35, veins: 5, skew: 0.5, vw: 0.45 });
      for (let k = 0; k < 6; k++) { const a = -2.4 + k * 0.42, x = 52 + Math.cos(a) * 9, y = 78 + Math.sin(a) * 6 + 8; wline(c, [[52, 76], [x, y]], 0.6); blob(c, x, y + 2, 2.2, 2.6, 0, k, 0.02); cut(c, () => blob(c, x, y + 4, 1.2, 0.6, 0, 1, 0)); }
    },
    grassTree(c) {   // Xanthorrhoea australis: a blackened trunk, a skirt of dead leaves, a crown of hundreds of fine wiry leaves, and a tall spear-like flower spike; its resin bound spear and paint
      blob(c, 50, 82, 8, 16, 0, 2, 0.04);
      for (let k = 0; k < 15; k++) { const a = Math.PI / 2 + (k / 14 - 0.5) * 1.4; wline(c, [[50, 62], [50 + Math.cos(a) * 16, 62 + Math.sin(a) * 14]], 0.6); }
      for (let k = 0; k < 40; k++) { const a = -Math.PI / 2 + (k / 39 - 0.5) * 3.1, r = 24 + Math.sin(k * 1.3) * 4; wline(c, [[50, 62], [50 + Math.cos(a) * r * 0.6, 62 + Math.sin(a) * r * 0.5 - 2], [50 + Math.cos(a) * r, 62 + Math.sin(a) * r + (Math.abs(Math.cos(a)) > 0.7 ? 6 : 0)]], 0.45); }
      stem(c, [[50, 60], [50, 32]], 1.6);
      c.beginPath(); c.roundRect(47.4, 4, 5.2, 28, 2.6); c.fill();
      cut(c, () => { for (let k = 0; k < 11; k++) for (const d of [-1, 1]) blob(c, 50 + d * 1.3, 6 + k * 2.4 + (d > 0 ? 1.2 : 0), 0.45, 0.45, 0, k, 0); });
    },
    toromiro(c) {   // Sophora toromiro: pinnate leaves of many tiny paired leaflets, hanging yellow tubular pea flowers, and pods beaded between the seeds; its wood carried the rongorongo script
      stem(c, [[8, 44], [36, 30], [62, 28], [92, 40]], 1.6);
      for (const [x0, y0, a] of [[30, 33, -1.9], [52, 28, -1.35], [74, 31, -1.0]]) { const ex = x0 + Math.cos(a) * 26, ey = y0 + Math.sin(a) * 26; stem(c, [[x0, y0], [ex, ey]], 0.6); for (let k = 1; k <= 8; k++) { const x = x0 + (ex - x0) * k / 9, y = y0 + (ey - y0) * k / 9; for (const t of [-1, 1]) tleaf(c, x, y, 3.2, 1.5, a + t * 1.35, { entire: true, base: 0.6, veins: 0 }); } tleaf(c, ex, ey, 3.2, 1.5, a, { entire: true, base: 0.6, veins: 0 }); }
      for (const [x, n] of [[40, 3], [64, 2]]) for (let k = 0; k < n; k++) { const fx = x + (k - (n - 1) / 2) * 6, fy = 52 + (k % 2) * 4; wline(c, [[x, 31], [fx, fy - 6]], 0.5); blob(c, fx, fy, 2.2, 6.2, (k - 1) * 0.12, k, 0.04); for (const t of [-1, 1]) leaf(c, fx, fy + 5, 2.4, 1, Math.PI / 2 + t * 0.6, 0); cut(c, () => wline(c, [[fx, fy - 3], [fx + 0.3, fy + 4]], 0.4)); }
      stem(c, [[84, 37], [84, 46]], 0.6);
      for (let k = 0; k < 5; k++) { blob(c, 84 + Math.sin(k * 0.6) * 1.5, 50 + k * 8, 2.6, 3, 0, k, 0.02); if (k < 4) wline(c, [[84 + Math.sin(k * 0.6) * 1.5, 52 + k * 8], [84 + Math.sin((k + 1) * 0.6) * 1.5, 56 + k * 8]], 1.2); }
    },

    lichen(c) {   // Ochrolechia tartarea, cudbear lichen: a pale crust on rock, crowded with raised cup-shaped fruiting bodies, each with a thick rim; boiled with urine for the purple dye of the north
      blob(c, 50, 58, 38, 26, 0, 4, 0.08);
      cut(c, () => { for (const [x, y, r] of [[28, 54, 6], [42, 46, 7.5], [58, 44, 6.5], [72, 54, 6], [50, 62, 8], [34, 68, 5], [64, 68, 5.5], [20, 62, 3.5], [80, 62, 3.5]]) { blob(c, x, y, r, r * 0.85, 0, x, 0.04); } });
      for (const [x, y, r] of [[28, 54, 6], [42, 46, 7.5], [58, 44, 6.5], [72, 54, 6], [50, 62, 8], [34, 68, 5], [64, 68, 5.5], [20, 62, 3.5], [80, 62, 3.5]]) { blob(c, x, y, r * 0.66, r * 0.56, 0, x, 0.03); cut(c, () => { for (let k = 0; k < 4; k++) blob(c, x + Math.cos(k * 1.7 + x) * r * 0.3, y + Math.sin(k * 1.7 + x) * r * 0.25, 0.5, 0.5, 0, k, 0); }); }
    },
  });
  const FISH = new Set(['lakeTrout', 'barramundiTrue', 'snapperTrue', 'reefTriggerfish', 'arcticCharTrue', 'hilsa', 'koiTrue', 'asianArowana', 'nileTilapia', 'atlanticHerring', 'brownTrout', 'giltheadBream', 'orangeSpottedGrouper', 'garibaldi', 'desertPupfish', 'queenAngelfish', 'redBelliedPiranha', 'lakeTroutTrue', 'sockeye', 'salmon', 'sardine', 'herring', 'catfish', 'angelfish', 'piranha', 'koi', 'carp', 'clownfish', 'tilapia', 'barramundi', 'snapper', 'pufferfish', 'arcticChar']);
  // Each region's writing glyphs, and one set for a visitor whose place isn't known.
  const WRITING_GLYPHS = {
    '': 'gooseFeather giantReed paperMulberry papyrus',
    greatLakes: 'birchBark blackWalnut gooseFeather sumac',
    pacificNW: 'cedarBough alderCone westernHemlock',
    california: 'yucca soapPlant abalone',
    desert: 'amate cochineal indigoPlant',
    caribbean: 'jagua annatto seaGrape',
    southAmerica: 'cottonBoll jagua cochineal',
    northernEurope: 'oakGall flax beechLeaf gooseFeather',
    alps: 'beechLeaf oakGall gooseFeather',
    mediterranean: 'giantReed cuttlefish honeycomb papyrus',
    middleEast: 'reedPlume oakGall acacia',
    southAsia: 'lontar birchBark indigoPlant',
    eastAsia: 'paperMulberry pineBranch bamboo',
    southeastAsia: 'lontar candlenut bamboo',
    africa: 'papyrus ostrichEgg acacia',
    australia: 'stringybark ochreStone grassTree',
    newZealand: 'kauriCone harakekeTrue albatrossFeather',
    pacific: 'paperMulberry candlenut toromiro',
    polar: 'cottongrass walrusTusk lichen',
  };
  const AT = Object.fromEntries(['tree', 'olive', 'fern', 'mushrooms', 'mapleSeeds', 'pinecone', 'dandelion', 'stones', 'poppyHead', 'rosette', 'spiralStar', 'slitDisc', 'daisy', 'tulip', 'clover', 'berries', 'quatrefoil', 'sun', 'seedRing'].map((n, i) => [n, i]));
  for (const [n, f] of Object.entries(PLANTS)) { AT[n] = EMBLEMS.length; EMBLEMS.push(f); }
  // Each plant's name as a visitor reads it.
  const NAMES = { gumLeaf: 'Eucalyptus', goldenWattle: 'Golden wattle', banksiaTrue: 'Saw banksia', kangarooPawTrue: 'Kangaroo paw', waratah: 'Waratah', sturtsPea: 'Sturt’s desert pea', bottlebrush: 'Bottlebrush', barramundiTrue: 'Barramundi', platypus: 'Platypus', kookaburra: 'Laughing kookaburra', silverFern: 'Silver fern', koruTrue: 'Koru', kowhaiTrue: 'Kōwhai', pohutukawaTrue: 'Pōhutukawa', manuka: 'Mānuka', nikau: 'Nīkau', harakekeTrue: 'Harakeke', snapperTrue: 'Snapper', kiwiTrue: 'Kiwi', tui: 'Tūī', tiareTrue: 'Tiare', hibiscusTrue: 'Yellow hibiscus', coconutPalm: 'Coconut palm', breadfruit: 'Breadfruit', pandanus: 'Pandanus', taro: 'Taro', ohiaLehua: 'ʻŌhiʻa lehua', reefTriggerfish: 'Reef triggerfish', greenTurtle: 'Green sea turtle', mantaRay: 'Manta ray', arcticPoppyTrue: 'Arctic poppy', cloudberryTrue: 'Cloudberry', purpleSaxifrage: 'Purple saxifrage', mountainAvens: 'Mountain avens', arcticWillow: 'Arctic willow', reindeerLichen: 'Reindeer lichen', mossCampion: 'Moss campion', arcticCharTrue: 'Arctic char', arcticTern: 'Arctic tern', emperorPenguin: 'Emperor penguin', sacredLotus: 'Sacred lotus', lotusPod: 'Lotus seed head', peepalLeaf: 'Peepal', mangoTrue: 'Mango', neem: 'Neem', butea: 'Flame of the forest', tulsi: 'Holy basil', hilsa: 'Hilsa', peafowl: 'Indian peafowl', starTortoise: 'Indian star tortoise', cherryTrue: 'Cherry blossom', ginkgoTrue: 'Ginkgo', japaneseMaple: 'Japanese maple', plumBlossom: 'Plum blossom', treePeony: 'Tree peony', chrysanthemum: 'Chrysanthemum', koiTrue: 'Koi', redCrownedCrane: 'Red-crowned crane', silkMoth: 'Silk moth', rafflesia: 'Rafflesia', nepenthes: 'Pitcher plant', moonOrchid: 'Moon orchid', durian: 'Durian', mangosteen: 'Mangosteen', rambutan: 'Rambutan', dipterocarpSeed: 'Dipterocarp seed', asianArowana: 'Asian arowana', birdwing: 'Rajah Brooke’s birdwing', tokayGecko: 'Tokay gecko', kingProtea: 'King protea', baobab: 'Baobab', aloeFerox: 'Bitter aloe', strelitzia: 'Bird of paradise', welwitschia: 'Welwitschia', umbrellaThorn: 'Umbrella thorn', gerbera: 'Barberton daisy', nileTilapia: 'Nile tilapia', dungBeetle: 'Dung beetle', chameleon: 'Chameleon', englishOak: 'English oak', silverBirch: 'Silver birch', heather: 'Heather', bluebell: 'Bluebell', scotsPine: 'Scots pine', flyAgaric: 'Fly agaric', rowan: 'Rowan', atlanticHerring: 'Atlantic herring', honeyBee: 'Western honey bee', hedgehog: 'European hedgehog', edelweiss: 'Edelweiss', trumpetGentian: 'Trumpet gentian', alpenrose: 'Alpenrose', swissStonePine: 'Swiss stone pine', soldanella: 'Alpine snowbell', europeanLarch: 'European larch', carlineThistle: 'Silver thistle', brownTrout: 'Brown trout', alpineIbex: 'Alpine ibex', apollo: 'Apollo butterfly', oliveBranch: 'Olive', frenchLavender: 'French lavender', figTrue: 'Fig', italianCypress: 'Italian cypress', stonePine: 'Stone pine', caperFlower: 'Caper', acanthus: 'Bear’s breeches', giltheadBream: 'Gilthead seabream', commonOctopus: 'Common octopus', seahorse: 'Long-snouted seahorse', datePalm: 'Date palm', pomegranate: 'Pomegranate', damaskRose: 'Damask rose', greigTulip: 'Greig’s tulip', arabianJasmine: 'Arabian jasmine', saffronCrocus: 'Saffron crocus', frankincense: 'Frankincense tree', orangeSpottedGrouper: 'Orange-spotted grouper', arabianOryx: 'Arabian oryx', hoopoe: 'Hoopoe', californiaPoppy: 'California poppy', coastLiveOak: 'Coast live oak', coastRedwood: 'Coast redwood', manzanita: 'Manzanita', californiaBuckeye: 'California buckeye', whiteSage: 'White sage', toyon: 'Toyon', garibaldi: 'Garibaldi', annasHummingbird: 'Anna’s hummingbird', ochreStar: 'Ochre sea star', saguaro: 'Saguaro', parrysAgave: 'Parry’s agave', pricklyPear: 'Prickly pear', ocotillo: 'Ocotillo', dahlia: 'Dahlia', cempasuchil: 'Cempasúchil', joshuaTree: 'Joshua tree', desertPupfish: 'Desert pupfish', gilaMonster: 'Gila monster', roadrunner: 'Greater roadrunner', lobsterClaw: 'Lobster claw heliconia', frangipani: 'Frangipani', monsteraTrue: 'Monstera', royalPalm: 'Royal palm', passionflowerTrue: 'Passionflower', pineappleTrue: 'Pineapple', lignumVitae: 'Lignum vitae', queenAngelfish: 'Queen angelfish', hawksbill: 'Hawksbill sea turtle', greenIguana: 'Green iguana', victoriaLily: 'Giant water lily', monkeyPuzzle: 'Monkey puzzle', cacaoPod: 'Cacao', ceibo: 'Ceibo', cantuta: 'Cantuta', quinoa: 'Quinoa', lapacho: 'Pink lapacho', redBelliedPiranha: 'Red-bellied piranha', blueMorpho: 'Blue morpho', poisonDartFrog: 'Dyeing poison frog', pacificDogwood: 'Pacific dogwood', swordFern: 'Western sword fern', douglasFir: 'Douglas fir', chanterelle: 'Pacific golden chanterelle', bigleafMaple: 'Bigleaf maple', salmonberry: 'Salmonberry', garryOak: 'Garry oak', sockeye: 'Sockeye salmon', bananaSlug: 'Pacific banana slug', eightSpottedSkimmer: 'Eight-spotted skimmer', sugarMaple: 'Sugar maple', sugarMapleKeys: 'Sugar maple keys', whiteTrillium: 'White trillium', whitePine: 'Eastern white pine', redOak: 'Northern red oak', ostrichFern: 'Ostrich fern', lowbushBlueberry: 'Lowbush blueberry', lakeTroutTrue: 'Lake trout', monarch: 'Monarch', greenDarner: 'Common green darner', mapleSeeds: 'Maple seeds', poppyHead: 'Poppy head', mapleLeaf: 'Maple leaf', pricklyPear: 'Prickly pear', calPoppy: 'California poppy', cherryBlossom: 'Cherry blossom', stones: 'River stones', pinecone: 'Pine cone', seedRing: 'Ring of seeds', oak: 'Oak and acorn', mushrooms: 'Mushrooms', berries: 'Berries', peepal: 'Peepal leaf', banana: 'Banana leaf', pitcher: 'Pitcher plant', birdOfParadise: 'Bird of paradise', kangarooPaw: 'Kangaroo paw', pohutukawa: 'Pōhutukawa', lakeTrout: 'Lake trout', arcticChar: 'Arctic char', monarchButterfly: 'Monarch butterfly', honeyBee: 'Honey bee', seaTurtle: 'Sea turtle', kowhai: 'Kōwhai', arcticPoppy: 'Arctic poppy' };
  // A line on each plant and creature, shown when its glyph in the footer
  // is clicked.
  const NOTES = {
    gumLeaf: 'Eucalyptus: sickle-shaped hanging leaves and gumnuts whose lid pops off as the flower opens; the koala’s only food.',
    goldenWattle: 'Acacia pycnantha: sickle-shaped leaf-stalks and sprays of fluffy golden pompoms; Australia’s floral emblem.',
    banksiaTrue: 'Banksia serrata: a spike of hundreds of flowers that ages into a woody cone, opening its seed pods after fire.',
    kangarooPawTrue: 'Anigozanthos manglesii: woolly tubular flowers split into six claw-like lobes; Western Australia’s floral emblem.',
    waratah: 'Telopea speciosissima: a dome of packed red flowers ringed by red bracts; the emblem of New South Wales.',
    sturtsPea: 'Swainsona formosa: blood-red pea flowers, each with a glossy black boss; South Australia’s floral emblem.',
    bottlebrush: 'Callistemon: a brush of long red stamens round the stem, which grows on through the flowers and leafs beyond.',
    barramundiTrue: 'Lates calcarifer: a silver perch with a concave forehead; most start life male and later become female.',
    platypus: 'Ornithorhynchus anatinus: an egg-laying mammal with a soft bill that senses the electric fields of its prey.',
    kookaburra: 'Dacelo novaeguineae: a stocky kingfisher with a huge bill and a dark eye stripe; its call is a laugh at dawn and dusk.',
    silverFern: 'Cyathea dealbata (ponga): a tree fern whose fronds are silver-white beneath; the emblem of New Zealand.',
    koruTrue: 'The unfurling frond of a young fern, its spiral a symbol of new life and growth in Māori art.',
    kowhaiTrue: 'Sophora microphylla: hanging golden tubular flowers; tūī and bellbirds feed on its nectar in spring.',
    pohutukawaTrue: 'Metrosideros excelsa: the New Zealand Christmas tree, crimson pompoms of stamens over the summer coast.',
    manuka: 'Leptospermum scoparium: small white five-petalled flowers among prickly leaves; bees make mānuka honey from it.',
    nikau: 'Rhopalostylis sapida: the world’s southernmost palm, a ringed trunk under a bulging crownshaft.',
    harakekeTrue: 'Phormium tenax (New Zealand flax): stiff sword-like leaves, woven by Māori into kete, mats and cloth.',
    snapperTrue: 'Pagrus auratus (tāmure): a pink-gold sea bream with a steep forehead and bright blue spots on its upper sides.',
    kiwiTrue: 'Apteryx: a flightless bird of hair-like feathers with nostrils at the very tip of its long bill; it hunts by smell.',
    tui: 'Prosthemadera novaeseelandiae: a dark iridescent honeyeater with two white throat tufts and a song of bells, clicks and wheezes.',
    tiareTrue: 'Gardenia taitensis: narrow white petals in a pinwheel, intensely fragrant; worn behind the ear across Polynesia.',
    hibiscusTrue: 'Hibiscus brackenridgei (maʻo hau hele): five yellow petals and a long column of stamens; Hawaiʻi’s state flower.',
    coconutPalm: 'Cocos nucifera: a leaning ringed trunk and feather fronds; its nuts float across oceans to new islands.',
    breadfruit: 'Artocarpus altilis (ʻulu): huge, deeply cut leaves and round fruit whose skin is a mosaic of hexagons.',
    pandanus: 'Pandanus tectorius (hala): a tree on stilt roots with spiralled spiny leaves, woven into mats, and a fruit like a pineapple.',
    taro: 'Colocasia esculenta (kalo): a broad heart-shaped leaf joined to its stalk from beneath; its corm, the staple of the islands.',
    ohiaLehua: 'Metrosideros polymorpha: red pompoms of stamens on one of the first plants to grow on new lava; sacred to Pele.',
    reefTriggerfish: 'Rhinecanthus rectangulus (humuhumunukunukuāpuaʻa): an angular fish with a dark wedge band and a locking trigger spine.',
    greenTurtle: 'Chelonia mydas (honu): a smooth heart-shaped shell of plates that do not overlap, and long front flippers.',
    mantaRay: 'Mobula birostris: wings up to seven metres across, with two lobes curled forward beside the mouth to funnel in plankton.',
    arcticPoppyTrue: 'Papaver radicatum: a single cup of crinkled yellow petals that turns to follow the sun, warming the flower inside.',
    cloudberryTrue: 'Rubus chamaemorus: a single amber berry of few large drupelets above a round five-lobed leaf, in northern bogs.',
    purpleSaxifrage: 'Saxifraga oppositifolia: a mat of tiny leaves with purple flowers, among the first to bloom in the Arctic spring.',
    mountainAvens: 'Dryas octopetala: eight white petals round a golden boss; the seeds then twist into a feathery plume.',
    arcticWillow: 'Salix arctica: a dwarf willow pressed flat to the tundra, a tree only a few centimetres tall.',
    reindeerLichen: 'Cladonia rangiferina: a pale, much-branched lichen like tiny antlers, the reindeer’s winter food.',
    mossCampion: 'Silene acaulis: a tight dome of moss-like leaves dotted with pink flowers, blooming first on its sunny south side.',
    arcticCharTrue: 'Salvelinus alpinus: the most northerly freshwater fish; spawning, its belly turns scarlet.',
    arcticTern: 'Sterna paradisaea: a black cap and red bill; it flies from the Arctic to the Antarctic and back each year.',
    emperorPenguin: 'Aptenodytes forsteri: the largest penguin, golden ear patches on a black head; the males keep the egg on their feet through the polar winter.',
    sacredLotus: 'Nelumbo nucifera: a pink flower held high above muddy water, unstained; the national flower of India.',
    lotusPod: 'The flat-topped seed head of Nelumbo nucifera, each seed in its own chamber; lotus seeds can sprout after centuries.',
    peepalLeaf: 'Ficus religiosa: a heart-shaped leaf drawn out into a long drip tip; the Buddha found enlightenment under such a tree.',
    mangoTrue: 'Mangifera indica: kidney-shaped fruit under lance-shaped leaves, first grown in South Asia some four thousand years ago.',
    neem: 'Azadirachta indica: leaves of curved, saw-toothed leaflets, long used in South Asian medicine and as a natural insect repellent.',
    butea: 'Butea monosperma: orange flowers curved like parrots’ beaks, crowding bare branches before the leaves come.',
    tulsi: 'Ocimum tenuiflorum (tulsi): a fragrant basil grown in courtyards across India, its slender spikes of small flowers in whorls.',
    hilsa: 'Tenualosa ilisha: a deep, silvery fish that swims up the great rivers to spawn; Bangladesh’s national fish.',
    peafowl: 'Pavo cristatus: a fan-tipped crest and a long train of eyed feathers; India’s national bird.',
    starTortoise: 'Geochelone elegans: each raised plate of its domed shell marked with a star of radiating lines.',
    cherryTrue: 'Prunus serrulata (sakura): five petals, each notched at the tip, hanging in clusters for a week or two each spring.',
    ginkgoTrue: 'Ginkgo biloba: fan-shaped leaves with veins that fork in twos to the edge; the species has barely changed in two hundred million years.',
    japaneseMaple: 'Acer palmatum: a small hand of five to seven slender, finely toothed lobes, turning crimson in autumn.',
    plumBlossom: 'Prunus mume: five round petals and a burst of stamens on bare winter branches; a symbol of resilience across East Asia.',
    treePeony: 'Paeonia suffruticosa: huge, ruffled flowers, China’s flower of wealth and honour.',
    chrysanthemum: 'Chrysanthemum morifolium: rings of curved ray florets, the flower on the Japanese imperial seal.',
    koiTrue: 'Cyprinus rubrofuscus: a carp bred for colour, with large scales and two pairs of barbels at its mouth.',
    redCrownedCrane: 'Grus japonensis: tall and white with a black neck and a bare red crown; a symbol of long life.',
    silkMoth: 'Bombyx mori: a stout, furry moth with feathery antennae, domesticated in China some five thousand years ago for silk.',
    rafflesia: 'Rafflesia arnoldii: the largest single flower on Earth, five warty lobes round a deep well; it smells of rotting meat to draw flies.',
    nepenthes: 'Nepenthes rajah: a jug-shaped pitcher hung from a tendril, with a ribbed rim and a lid, that drowns and digests insects.',
    moonOrchid: 'Phalaenopsis amabilis: broad round white petals and a small three-lobed lip; Indonesia’s national flower of charm.',
    durian: 'Durio zibethinus: a heavy fruit armoured in pyramidal thorns, famous for its smell; the king of fruits.',
    mangosteen: 'Garcinia mangostana: a round purple fruit capped by four green sepals; the star beneath tells how many segments are inside.',
    rambutan: 'Nephelium lappaceum: red fruits covered in soft, curling, hair-like spines; its name means hairy in Malay.',
    dipterocarpSeed: 'Dipterocarpus: a nut with two long wings that spin it down from the tallest trees of the Southeast Asian rainforest.',
    asianArowana: 'Scleropages formosus: a long fish of huge, glinting scales and an upturned, barbelled mouth; the male broods the eggs in his mouth.',
    birdwing: 'Trogonoptera brookiana: long black wings crossed by a row of green tooth-shaped bands; Malaysia’s national butterfly.',
    tokayGecko: 'Gekko gecko: a large, pale-spotted gecko with wide adhesive toe pads, named for its loud to-kay call.',
    kingProtea: 'Protea cynaroides: a great bowl of pointed pink bracts round a dome of silky florets; South Africa’s national flower.',
    baobab: 'Adansonia digitata: a vast trunk that stores water and short, root-like branches; some have stood for over two thousand years.',
    aloeFerox: 'Aloe ferox: a rosette of thick, spiny leaves on a single stem, crowned with a candelabra of red-orange flower spikes.',
    strelitzia: 'Strelitzia reginae: a beak-like spathe from which rise orange sepals and a blue arrow of petals; sunbirds landing open it.',
    welwitschia: 'Welwitschia mirabilis: a plant of the Namib with only two leaves, growing for over a thousand years and splitting into ribbons.',
    umbrellaThorn: 'Vachellia tortilis: the flat-topped acacia of the savanna, armed with pairs of long straight and short hooked thorns.',
    gerbera: 'Gerbera jamesonii: rings of narrow ray florets round a dark centre, from the hills of Mpumalanga.',
    nileTilapia: 'Oreochromis niloticus: a deep-bodied cichlid with a striped tail fin; the mother carries her eggs and young in her mouth.',
    dungBeetle: 'Scarabaeus: a beetle that rolls dung into a ball and steers it home by the light of the Milky Way.',
    chameleon: 'Chamaeleo: a flattened body, a tall casque, eyes that swivel on their own and a coiling tail; most of the world’s species live in Africa and Madagascar.',
    englishOak: 'Quercus robur: round-lobed leaves on very short stalks with small ear-like lobes at the base, and acorns on long stalks.',
    silverBirch: 'Betula pendula: white bark, drooping twigs, small triangular double-toothed leaves and long hanging catkins.',
    heather: 'Calluna vulgaris: wiry stems clad in tiny scale-like leaves and spikes of small bells, purpling the moors in late summer.',
    bluebell: 'Hyacinthoides non-scripta: a nodding stem with its narrow bells all hung to one side, carpeting old woods in spring.',
    scotsPine: 'Pinus sylvestris: twisted blue-green needles in pairs, small knobbly cones and orange bark high on the trunk.',
    flyAgaric: 'Amanita muscaria: the red, white-flecked toadstool of folk tales, with a skirt-like ring and a bulbous base.',
    rowan: 'Sorbus aucuparia: leaves of toothed leaflets and flat clusters of orange-red berries; planted by doors against harm.',
    atlanticHerring: 'Clupea harengus: a slim silver fish in vast schools, one dorsal fin, a deeply forked tail and a keeled belly.',
    honeyBee: 'Apis mellifera: a banded, furry bee with two pairs of veined wings, carrying pollen in baskets on its hind legs.',
    hedgehog: 'Erinaceus europaeus: some five thousand spines on its back, a pointed snout and a dark nose; it rolls into a ball when afraid.',
    edelweiss: 'Leontopodium nivale: a star of white-woolly bracts round small yellow flower heads, growing on high limestone.',
    trumpetGentian: 'Gentiana acaulis: a single huge deep-blue trumpet held almost on the ground, speckled green inside.',
    alpenrose: 'Rhododendron ferrugineum: a low shrub of leathery leaves, rust-coloured beneath, flowering pink-red above the tree line.',
    swissStonePine: 'Pinus cembra: needles in fives and squat purple cones that never open; nutcrackers carry off and plant its seeds.',
    soldanella: 'Soldanella alpina: violet bells with deeply fringed mouths that push up through the melting snow.',
    europeanLarch: 'Larix decidua: soft needles in tufts that turn gold and fall each autumn, the only European conifer to do so.',
    carlineThistle: 'Carlina acaulis: a stemless thistle flat on the ground, its shining papery bracts closing in damp air like a weather vane.',
    brownTrout: 'Salmo trutta: black and red spots, the red ones ringed in pale halos, in clear cold mountain streams.',
    alpineIbex: 'Capra ibex: a wild goat of the high crags, the male’s great backward-sweeping horns ridged with knots, one for each year.',
    apollo: 'Parnassius apollo: white, almost translucent wings with black spots and red, black-ringed eyespots, flying in alpine meadows.',
    oliveBranch: 'Olea europaea: narrow leathery leaves, silver beneath, in opposite pairs, and oval drupes; cultivated round the Mediterranean for six thousand years.',
    frenchLavender: 'Lavandula stoechas: a fat purple spike of flowers topped with tall petal-like bracts, the rabbit ears.',
    figTrue: 'Ficus carica: rough, deeply lobed leaves and pear-shaped figs that are really flowers turned inward, pollinated by tiny wasps.',
    italianCypress: 'Cupressus sempervirens: a narrow dark flame of a tree, branches pressed upright, with round cones of shield-shaped scales.',
    stonePine: 'Pinus pinea: an umbrella-shaped crown and heavy round cones that hold the pine nuts of Mediterranean cooking.',
    caperFlower: 'Capparis spinosa: four white petals and a burst of long violet stamens, growing from old walls; its buds are the capers.',
    acanthus: 'Acanthus mollis: deeply lobed glossy leaves, carved on every Corinthian capital, and a tall spike of hooded flowers.',
    giltheadBream: 'Sparus aurata: a deep silver fish with a gold bar between the eyes and a dark patch at the gill cover.',
    commonOctopus: 'Octopus vulgaris: a soft mantle, eyes on raised turrets and eight arms lined with two rows of suckers; it changes colour in an instant.',
    seahorse: 'Hippocampus guttulatus: upright, horse-headed and ringed with bony plates; the male carries the eggs in a pouch.',
    datePalm: 'Phoenix dactylifera: a trunk patterned with old leaf bases, stiff feather fronds and hanging strands of dates; grown for some seven thousand years.',
    pomegranate: 'Punica granatum: a leathery fruit with a crown-like calyx, its seeds packed in chambers; native from Iran to northern India.',
    damaskRose: 'Rosa × damascena: a loose, many-petalled pink rose of Persian gardens, distilled for rosewater and attar.',
    greigTulip: 'Tulipa greigii: a wild tulip of the Tian Shan mountains, a red cup of pointed tepals over leaves streaked with maroon.',
    arabianJasmine: 'Jasminum sambac: small white flowers of intense scent, strung into garlands; a national flower of the Philippines and Indonesia.',
    saffronCrocus: 'Crocus sativus: a violet cup of six tepals with three long red stigmas, picked by hand as saffron.',
    frankincense: 'Boswellia sacra: a gnarled tree of papery bark from Oman and Yemen; cut, it weeps the resin that is frankincense.',
    orangeSpottedGrouper: 'Epinephelus coioides (hamour): a heavy, big-mouthed grouper of the Gulf, covered in small orange-brown spots.',
    arabianOryx: 'Oryx leucoryx: a white desert antelope with dark legs and long straight horns; brought back from extinction in the wild.',
    hoopoe: 'Upupa epops: a fan-shaped crest tipped black, a long down-curved bill and wings barred black and white.',
    californiaPoppy: 'Eschscholzia californica: four silky orange petals on a flat rim, closing at night and in cloud; California’s state flower.',
    coastLiveOak: 'Quercus agrifolia: an evergreen oak with small cupped, spine-toothed leaves like holly, and slender pointed acorns.',
    coastRedwood: 'Sequoia sempervirens: the tallest trees on Earth, their flat needles in two neat rows and their cones no bigger than an olive.',
    manzanita: 'Arctostaphylos: shrubs of smooth, twisting, red bark, hung in late winter with small urn-shaped flowers.',
    californiaBuckeye: 'Aesculus californica: leaves of five leaflets and tall candles of flowers; it drops its leaves in summer to wait out the drought.',
    whiteSage: 'Salvia apiana: silvery, felted leaves and tall wands of white flowers, sacred to many Native Californian peoples.',
    toyon: 'Heteromeles arbutifolia: a shrub of toothed leathery leaves and winter clusters of red berries, the holly that Hollywood is named for.',
    garibaldi: 'Hypsypops rubicundus: a bright orange damselfish of the kelp forests with a heart-shaped tail; California’s state marine fish.',
    annasHummingbird: 'Calypte anna: the male’s whole head flashes rose-pink; it stays on the Pacific coast all winter.',
    ochreStar: 'Pisaster ochraceus: five thick arms netted with small white spines, a keystone of the rocky shore that keeps mussels in check.',
    saguaro: 'Carnegiea gigantea: a ribbed giant of the Sonoran Desert, growing its first arm after some seventy years; white flowers crown its tips.',
    parrysAgave: 'Agave parryi: a tight grey rosette, each leaf tipped with a dark spine and printed with the outline of the leaf above.',
    pricklyPear: 'Opuntia engelmannii: flat jointed pads set with spines, the red fruits (tunas) and young pads (nopales) eaten across Mexico.',
    ocotillo: 'Fouquieria splendens: spiny whips that leaf out after rain and flare with red flowers at their tips.',
    dahlia: 'Dahlia coccinea: the wild dahlia of Mexico’s highlands, eight broad petals round a yellow centre; Mexico’s national flower.',
    cempasuchil: 'Tagetes erecta: the Mexican marigold, a dense orange pompom whose petals mark the path for the dead on Día de Muertos.',
    joshuaTree: 'Yucca brevifolia: a tree-like yucca of the Mojave, its shaggy arms ending in balls of stiff, spiky leaves.',
    desertPupfish: 'Cyprinodon macularius: a small, round fish of desert springs; the breeding male turns bright blue with a yellow tail.',
    gilaMonster: 'Heloderma suspectum: a heavy, venomous lizard of bead-like scales in black and pink, storing fat in its short thick tail.',
    roadrunner: 'Geococcyx californianus: a ground cuckoo that runs down lizards and snakes, crest raised and long tail flicking.',
    lobsterClaw: 'Heliconia rostrata: a hanging zigzag of red, yellow-tipped bracts; a national flower of Bolivia.',
    frangipani: 'Plumeria rubra: five waxy petals in a pinwheel, fragrant at night to draw the moths that pollinate it.',
    monsteraTrue: 'Monstera deliciosa: leaves split and holed (fenestrated), letting light and storm winds through the rainforest canopy.',
    royalPalm: 'Roystonea regia: a smooth grey trunk swelling at the middle, a green crownshaft and arching feather leaves; Cuba’s national tree.',
    passionflowerTrue: 'Passiflora edulis: ten petals and sepals under a crown of wavy banded filaments, five stamens and three styles.',
    pineappleTrue: 'Ananas comosus: a fruit of many fused berries set in interlocking spirals, crowned with stiff leaves; first grown in South America.',
    lignumVitae: 'Guaiacum officinale: the tree of life, the heaviest of woods, with small blue flowers; Jamaica’s national flower.',
    queenAngelfish: 'Holacanthus ciliaris: a reef angelfish with a blue-ringed crown on its forehead and long trailing fins.',
    hawksbill: 'Eretmochelys imbricata: a narrow hawk-like beak and overlapping shell plates with a serrated edge; it feeds on sponges.',
    greenIguana: 'Iguana iguana: a crest of spines down its back, a hanging dewlap and a large round scale on each cheek.',
    victoriaLily: 'Victoria amazonica: floating leaves up to three metres across with upturned rims; its flowers open white and close pink.',
    monkeyPuzzle: 'Araucaria araucana: a tree of the Chilean and Argentine Andes, its branches clad in sharp, overlapping triangular leaves.',
    cacaoPod: 'Theobroma cacao: ridged pods growing straight from the trunk; its seeds, first drunk as chocolate in the Americas.',
    ceibo: 'Erythrina crista-galli: fleshy crimson flowers like a cockscomb; national flower of Argentina and Uruguay.',
    cantuta: 'Cantua buxifolia: long, narrow, hanging tubular flowers, sacred to the Inca; national flower of Peru and Bolivia.',
    quinoa: 'Chenopodium quinoa: dense heads of tiny grains on a goosefoot plant, grown in the Andes for some seven thousand years.',
    lapacho: 'Handroanthus impetiginosus: a tree that flowers pink on bare branches, each trumpet with a yellow throat.',
    redBelliedPiranha: 'Pygocentrus nattereri: a deep, red-bellied fish of the Amazon with a jutting jaw of interlocking triangular teeth.',
    blueMorpho: 'Morpho menelaus: wings of brilliant blue made by light on microscopic scales, not by any pigment.',
    poisonDartFrog: 'Dendrobates tinctorius: a small frog in bold warning colours, with round adhesive discs on its toes.',
    pacificDogwood: 'Cornus nuttallii: what look like six white petals are bracts round a button of tiny flowers; British Columbia’s floral emblem.',
    swordFern: 'Polystichum munitum: evergreen fronds of stiff leaflets, each with a small upward lobe at its base like the hilt of a sword.',
    douglasFir: 'Pseudotsuga menziesii: its cones carry three-pointed bracts between the scales, said to be the tails of mice hiding inside.',
    chanterelle: 'Cantharellus formosus: a golden funnel with blunt, forked ridges instead of true gills, running down its stem; Oregon’s state mushroom.',
    bigleafMaple: 'Acer macrophyllum: the largest leaves of any maple, often over a foot across, hung with mosses and ferns in the rainforest.',
    salmonberry: 'Rubus spectabilis: among the first berries of spring along the coast, salmon-orange to deep red, eaten with salmon in spring.',
    garryOak: 'Quercus garryana: the only oak native to British Columbia and Washington, its thick leaves deeply cut into rounded lobes.',
    sockeye: 'Oncorhynchus nerka: returning to spawn, it turns red with a green head, and the males grow a hump and a hooked jaw.',
    bananaSlug: 'Ariolimax columbianus: one of the largest slugs on Earth, breathing through a pore in the saddle-like mantle on its front.',
    eightSpottedSkimmer: 'Libellula forensis: a dragonfly of western ponds, each wing marked with two dark spots and white patches between them.',
    sugarMaple: 'Acer saccharum: five lobes with rounded U-shaped notches between them; its spring sap is boiled down for maple syrup.',
    sugarMapleKeys: 'The paired, winged seeds of the sugar maple, joined in a U, that spin down from the tree in autumn.',
    whiteTrillium: 'Trillium grandiflorum: three white petals over three green sepals, carpeting maple woods in spring; Ontario’s emblem.',
    whitePine: 'Pinus strobus: the tallest tree of the region, its needles in bundles of five and its cones long, curved and soft-scaled.',
    redOak: 'Quercus rubra: leaves of seven to eleven lobes, each lobe ending in fine bristles; its acorns sit in shallow flat caps.',
    ostrichFern: 'Matteuccia struthiopteris: fronds in a plume like an ostrich feather; its young coiled fronds are the fiddleheads people forage.',
    lowbushBlueberry: 'Vaccinium angustifolium: a low wild blueberry of sandy and burned ground, each berry crowned by a five-pointed calyx.',
    lakeTroutTrue: 'Salvelinus namaycush: a char of deep, cold lakes, dark with pale worm-like spots and a deeply forked tail.',
    monarch: 'Danaus plexippus: bold black veins and white-dotted margins; it migrates thousands of kilometres to Mexico each autumn.',
    greenDarner: 'Anax junius: one of the largest dragonflies of the region, green-bodied, flying south each autumn like the monarch.',
    agave: 'A desert succulent that grows for decades, flowers once on a towering stalk, then dies. Its heart is the source of tequila and mezcal.',
    aloe: 'A succulent of Africa and Arabia whose thick leaves hold a cooling gel, used on burns for thousands of years.',
    angelfish: 'A tall, flat reef fish of the Caribbean and tropical Atlantic, often seen in pairs, grazing sponges off the coral.',
    arcticChar: 'The most northerly freshwater fish in the world, living in cold lakes and coastal waters all around the Arctic.',
    arcticPoppy: 'One of the most northern flowers on Earth; its cup turns to follow the sun, warming the bloom inside.',
    bamboo: 'A grass, not a tree: some kinds grow nearly a metre in a day, and many flower all at once only every few decades.',
    banana: 'A giant herb rather than a tree: its trunk is tightly rolled leaves, first grown in New Guinea thousands of years ago.',
    banksia: 'An Australian shrub whose flower spikes turn into woody cones that often open only after a bushfire.',
    baobab: 'The upside-down tree of the African savanna: its swollen trunk stores water, and some have stood for over a thousand years.',
    barramundi: 'A big silver fish of northern Australia’s rivers and coasts; its name means large-scaled river fish in an Aboriginal language.',
    berries: 'Wild berries are among the first foods people gathered, and a feast for birds that carry their seeds far and wide.',
    birdOfParadise: 'A South African flower shaped like a bird’s head; sunbirds land on it, and their weight opens it to release pollen.',
    calPoppy: 'California’s state flower: its silky orange cups close at night and on cloudy days.',
    carp: 'A sturdy freshwater fish, farmed in South Asia and China for thousands of years; rohu and catla are its kin in Indian rivers.',
    catfish: 'Named for its whiskers, which taste and feel the river bottom; Mexico’s rivers and lakes hold many of its kinds.',
    cherryBlossom: 'Sakura: in Japan, its brief bloom each spring is a reminder of how fleeting beauty is, celebrated under the trees.',
    cloudberry: 'An amber berry of northern bogs and tundra, prized across Scandinavia and pictured on Finland’s two-euro coin.',
    clover: 'A low meadow plant that feeds the soil with nitrogen; the rare four-leaf kind is a sign of luck.',
    clownfish: 'A small orange fish that lives among the stinging arms of sea anemones, protected by a coat of mucus.',
    daisy: 'The day’s eye: it opens at dawn and closes at dusk, and each head is really hundreds of tiny flowers.',
    dandelion: 'Its golden flower becomes a clock of seeds, each with its own parachute that can drift for miles.',
    dogwood: 'Its four white petals are really bracts around a small cluster of true flowers; it blooms before its leaves in spring.',
    dragonfly: 'An ancient insect, flying for over 300 million years; it spends most of its life in the water before taking to the air.',
    edelweiss: 'A woolly white star of high Alpine rock, a symbol of the mountains and of daring to climb for it.',
    eucalyptus: 'The gum tree of Australia, with hundreds of kinds; koalas live almost entirely on its fragrant leaves.',
    fern: 'One of the oldest plant families, older than the dinosaurs; it spreads by spores rather than seeds.',
    fig: 'One of the first plants people farmed; its flowers bloom hidden inside the fruit, pollinated by a tiny wasp.',
    frangipani: 'A tropical tree with waxy, sweetly scented flowers, strongest at night to draw in moths.',
    gecko: 'A small lizard whose toe pads hold millions of tiny hairs, letting it run up walls and across ceilings.',
    gentian: 'An Alpine flower of an intense deep blue, which opens only in sunlight; its root gives a bitter tonic.',
    ginkgo: 'A living fossil, unchanged for some 200 million years; its fan-shaped leaves turn pure gold in autumn.',
    heliconia: 'A tropical flower of bright, beak-like bracts, made for hummingbirds to sip from.',
    herring: 'A small silver fish of the North Sea and Baltic that moves in vast shoals; it fed Northern Europe for centuries.',
    hibiscus: 'A large bright flower of the Pacific islands, worn behind the ear; each bloom lasts only a day.',
    honeyBee: 'A colony can hold tens of thousands of bees; to make a jar of honey they visit millions of flowers.',
    hummingbird: 'The smallest birds, found only in the Americas; their wings beat so fast they hum, and they can fly backwards.',
    jasmine: 'A climbing shrub whose small white flowers open at dusk with a scent that fills the night.',
    jellyfish: 'Older than the dinosaurs: no brain, no bones, a body that is almost all water, drifting with the currents.',
    kangarooPaw: 'A Western Australian flower shaped like a furry paw, its velvet hairs dusting the birds that feed on it.',
    kiwi: 'New Zealand’s flightless national bird: it hunts by smell at night, with nostrils at the tip of its long beak.',
    koi: 'Coloured carp bred in Japan for centuries; they can live for decades, and stand for perseverance.',
    koru: 'The unfurling silver fern frond, a Māori symbol of new life, growth and peace.',
    kowhai: 'A New Zealand tree whose golden, bell-shaped flowers come in spring, a favourite of the tūī.',
    lakeTrout: 'A deep, cold-water fish native to the Great Lakes, able to live for decades in the chill below.',
    lavender: 'A fragrant Mediterranean herb whose name comes from the Latin to wash; the Romans scented their baths with it.',
    lotus: 'It rises clean from muddy water, a symbol of purity across Asia; its seeds can sprout after centuries.',
    mango: 'The king of fruits in South Asia, grown there for over four thousand years, its blossom a sign of spring.',
    mapleLeaf: 'The maple’s leaf turns red and gold in autumn; its sap is boiled down each spring into syrup.',
    mapleSeeds: 'Maple keys: winged seeds that spin like helicopters as they fall, carried away from the parent tree.',
    monarchButterfly: 'Each autumn monarchs fly thousands of kilometres from Canada to the forests of Mexico, a journey no single butterfly makes twice.',
    monstera: 'A tropical climber of Central America whose leaves split and open as they grow, letting wind and light through.',
    mushrooms: 'The fruit of a vast web of threads underground that links the roots of a forest’s trees.',
    oak: 'A tree that can live a thousand years, home to hundreds of creatures; a single acorn holds its whole future.',
    olive: 'Grown around the Mediterranean for six thousand years; its branch is a sign of peace.',
    palm: 'Most palms grow from a single bud at the top; the date palm has fed desert peoples since ancient times.',
    passionflower: 'Its crown of fine filaments makes one of the most intricate flowers of the tropical Americas.',
    peepal: 'The sacred fig of India, with heart-shaped leaves; the Buddha is said to have found enlightenment beneath one.',
    pineapple: 'Native to South America: each fruit is many small fruits fused together, and the plant can take two years to bear one.',
    pinecone: 'A pine’s cone opens in dry weather to free its seeds and closes again in the damp.',
    piranha: 'A sharp-toothed river fish of the Amazon basin, more often a scavenger than the hunter of its reputation.',
    pitcher: 'A carnivorous plant whose leaves form slippery cups that catch insects and digest them.',
    pohutukawa: 'New Zealand’s Christmas tree, covered in crimson flowers in December, clinging to coastal cliffs.',
    pomegranate: 'An ancient fruit of Persia filled with hundreds of jewel-like seeds, a symbol of plenty.',
    poppyHead: 'The seed head of the poppy, a small pepper-pot that shakes its seeds out through holes in its crown.',
    pricklyPear: 'A cactus of flat, jointed pads; its fruit and pads are eaten across Mexico, and it appears on the Mexican flag.',
    protea: 'South Africa’s national flower, named for the shape-shifting god Proteus, so varied are its forms.',
    pufferfish: 'It swallows water to swell into a spiny ball when threatened; many carry a poison strong enough to kill.',
    rose: 'Grown in Persia for thousands of years for its scent; rose water flavours food and drink across the region.',
    saguaro: 'A cactus of the Sonoran Desert that can live 150 years; it may take seventy of them to grow its first arm.',
    salmon: 'Born in rivers, it spends years at sea, then swims back upstream to the very stream it hatched in.',
    sardine: 'A small silver fish of the Mediterranean and Pacific coasts, moving in shimmering shoals that feed whole seas.',
    scallop: 'A shell with up to two hundred tiny eyes along its edge; it swims by clapping its two halves together.',
    seaTurtle: 'An ancient mariner that crosses whole oceans and returns to the beach where it hatched to lay its eggs.',
    snail: 'It carries its home on its back, sealing itself in to wait out dry weather, and leaves a silver trail.',
    snapper: 'Tāmure: a pink-gold fish of New Zealand’s coastal waters, long a staple of Māori fishing.',
    starfish: 'A sea star has no brain and no blood; it can regrow a lost arm, and has an eye at the tip of each one.',
    stones: 'River stones are worn smooth over thousands of years by the water that carried them.',
    sun: 'The sun of the long Arctic summer, which in midsummer never sets.',
    thistle: 'A prickly wildflower, the emblem of Scotland, said to have once guarded a sleeping army by stinging its attackers.',
    tiare: 'The Tahitian gardenia, a white star-shaped flower worn behind the ear and woven into garlands.',
    tilapia: 'A fish of African lakes and rivers, and of the Sea of Galilee; the mother carries her young in her mouth.',
    trillium: 'A woodland flower with everything in threes, Ontario’s emblem, which can take years to bloom for the first time.',
    tulip: 'A wildflower of the mountains of Central Asia, prized by Ottoman sultans before it reached Holland.',
    wattle: 'Golden wattle, Australia’s national flower: its fluffy yellow balls cover the bush in late winter.',
  };
  const plantName = (n) => NAMES[n] || n[0].toUpperCase() + n.slice(1).replace(/([A-Z])/g, (m) => ' ' + m.toLowerCase());
  // Seven plants, a fish and two other creatures for each part of the world (assets/places.json says which
  // part each time zone, and so each country, is in).
  const REGIONS = {
    greatLakes: ['the Great Lakes', 'whiteTrillium sugarMaple sugarMapleKeys whitePine redOak ostrichFern lowbushBlueberry lakeTroutTrue monarch greenDarner'],
    pacificNW: ['the Pacific Northwest', 'pacificDogwood swordFern douglasFir chanterelle bigleafMaple salmonberry garryOak sockeye bananaSlug eightSpottedSkimmer'],
    california: ['California', 'californiaPoppy coastLiveOak coastRedwood manzanita californiaBuckeye whiteSage toyon garibaldi annasHummingbird ochreStar'],
    desert: ['the desert and Mexico', 'saguaro parrysAgave pricklyPear ocotillo dahlia cempasuchil joshuaTree desertPupfish gilaMonster roadrunner'],
    caribbean: ['the Caribbean and the tropical Americas', 'lobsterClaw frangipani monsteraTrue royalPalm passionflowerTrue pineappleTrue lignumVitae queenAngelfish hawksbill greenIguana'],
    southAmerica: ['South America', 'victoriaLily monkeyPuzzle cacaoPod ceibo cantuta quinoa lapacho redBelliedPiranha blueMorpho poisonDartFrog'],
    northernEurope: ['Northern and Western Europe', 'englishOak silverBirch heather bluebell scotsPine flyAgaric rowan atlanticHerring honeyBee hedgehog'],
    alps: ['the Alps', 'edelweiss trumpetGentian alpenrose swissStonePine soldanella europeanLarch carlineThistle brownTrout alpineIbex apollo'],
    mediterranean: ['the Mediterranean', 'oliveBranch frenchLavender figTrue italianCypress stonePine caperFlower acanthus giltheadBream commonOctopus seahorse'],
    middleEast: ['the Middle East and Central Asia', 'datePalm pomegranate damaskRose greigTulip arabianJasmine saffronCrocus frankincense orangeSpottedGrouper arabianOryx hoopoe'],
    southAsia: ['South Asia', 'sacredLotus lotusPod peepalLeaf mangoTrue neem butea tulsi hilsa peafowl starTortoise'],
    eastAsia: ['East Asia', 'cherryTrue ginkgoTrue japaneseMaple plumBlossom treePeony chrysanthemum bamboo koiTrue redCrownedCrane silkMoth'],
    southeastAsia: ['Southeast Asia', 'rafflesia nepenthes moonOrchid durian mangosteen rambutan dipterocarpSeed asianArowana birdwing tokayGecko'],
    africa: ['Africa', 'kingProtea baobab aloeFerox strelitzia welwitschia umbrellaThorn gerbera nileTilapia dungBeetle chameleon'],
    australia: ['Australia', 'gumLeaf goldenWattle banksiaTrue kangarooPawTrue waratah sturtsPea bottlebrush barramundiTrue platypus kookaburra'],
    newZealand: ['New Zealand', 'silverFern koruTrue kowhaiTrue pohutukawaTrue manuka nikau harakekeTrue snapperTrue kiwiTrue tui'],
    pacific: ['the Pacific Islands', 'tiareTrue hibiscusTrue coconutPalm breadfruit pandanus taro ohiaLehua reefTriggerfish greenTurtle mantaRay'],
    polar: ['the far north and south', 'arcticPoppyTrue cloudberryTrue purpleSaxifrage mountainAvens arcticWillow reindeerLichen mossCampion arcticCharTrue arcticTern emperorPenguin'],
  };
  // Which shape each sentence gets: the new rosette, spiral star and slit disc
  // take their turns among the old ones.
  const SEQ = [0, 9, 2, 3, 4, 10, 6, 11];
  // The tree again at the end, so the shapes come back round to it.
  EMBLEMS.push(EMBLEMS[0]);
  // Where the viewer is, once they have said so: the plants of their part of
  // the world stand in for the site's own shapes everywhere a shape is drawn.
  let PLACE = null, placeKey = '';
  const DEFAULT_CYCLE = [...Array(BASE).keys()];
  // What the card for a footer glyph says: its family, and a local name where
  // one is known (the scientific name is read from the start of its note).
  const SPECIMEN = {"whiteTrillium": "Melanthiaceae", "sugarMaple": "Sapindaceae", "sugarMapleKeys": "Sapindaceae", "whitePine": "Pinaceae", "redOak": "Fagaceae", "ostrichFern": "Onocleaceae", "lowbushBlueberry": "Ericaceae", "lakeTroutTrue": "Salmonidae", "monarch": "Nymphalidae", "greenDarner": "Aeshnidae", "pacificDogwood": "Cornaceae", "swordFern": "Dryopteridaceae", "douglasFir": "Pinaceae", "chanterelle": "Cantharellaceae", "bigleafMaple": "Sapindaceae", "salmonberry": "Rosaceae", "garryOak": "Fagaceae", "sockeye": "Salmonidae", "bananaSlug": "Ariolimacidae", "eightSpottedSkimmer": "Libellulidae", "californiaPoppy": "Papaveraceae", "coastLiveOak": "Fagaceae", "coastRedwood": "Cupressaceae", "manzanita": "Ericaceae", "californiaBuckeye": "Sapindaceae", "whiteSage": "Lamiaceae", "toyon": "Rosaceae", "garibaldi": "Pomacentridae", "annasHummingbird": "Trochilidae", "ochreStar": "Asteriidae", "saguaro": "Cactaceae", "parrysAgave": "Asparagaceae", "pricklyPear": "Cactaceae", "ocotillo": "Fouquieriaceae", "dahlia": "Asteraceae", "cempasuchil": "Asteraceae", "joshuaTree": "Asparagaceae", "desertPupfish": "Cyprinodontidae", "gilaMonster": "Helodermatidae", "roadrunner": "Cuculidae", "lobsterClaw": "Heliconiaceae", "frangipani": "Apocynaceae", "monsteraTrue": "Araceae", "royalPalm": "Arecaceae", "passionflowerTrue": "Passifloraceae", "pineappleTrue": "Bromeliaceae", "lignumVitae": "Zygophyllaceae", "queenAngelfish": "Pomacanthidae", "hawksbill": "Cheloniidae", "greenIguana": "Iguanidae", "victoriaLily": "Nymphaeaceae", "monkeyPuzzle": "Araucariaceae", "cacaoPod": "Malvaceae", "ceibo": "Fabaceae", "cantuta": "Polemoniaceae", "quinoa": "Amaranthaceae", "lapacho": "Bignoniaceae", "redBelliedPiranha": "Serrasalmidae", "blueMorpho": "Nymphalidae", "poisonDartFrog": "Dendrobatidae", "englishOak": "Fagaceae", "silverBirch": "Betulaceae", "heather": "Ericaceae", "bluebell": "Asparagaceae", "scotsPine": "Pinaceae", "flyAgaric": "Amanitaceae", "rowan": "Rosaceae", "atlanticHerring": "Clupeidae", "honeyBee": "Apidae", "hedgehog": "Erinaceidae", "edelweiss": "Asteraceae", "trumpetGentian": "Gentianaceae", "alpenrose": "Ericaceae", "swissStonePine": "Pinaceae", "soldanella": "Primulaceae", "europeanLarch": "Pinaceae", "carlineThistle": "Asteraceae", "brownTrout": "Salmonidae", "alpineIbex": "Bovidae", "apollo": "Papilionidae", "oliveBranch": "Oleaceae", "frenchLavender": "Lamiaceae", "figTrue": "Moraceae", "italianCypress": "Cupressaceae", "stonePine": "Pinaceae", "caperFlower": "Capparaceae", "acanthus": "Acanthaceae", "giltheadBream": "Sparidae", "commonOctopus": "Octopodidae", "seahorse": "Syngnathidae", "datePalm": "Arecaceae", "pomegranate": "Lythraceae", "damaskRose": "Rosaceae", "greigTulip": "Liliaceae", "arabianJasmine": "Oleaceae", "saffronCrocus": "Iridaceae", "frankincense": "Burseraceae", "orangeSpottedGrouper": "Serranidae", "arabianOryx": "Bovidae", "hoopoe": "Upupidae", "sacredLotus": "Nelumbonaceae", "lotusPod": "Nelumbonaceae", "peepalLeaf": "Moraceae", "mangoTrue": "Anacardiaceae", "neem": "Meliaceae", "butea": "Fabaceae", "tulsi": "Lamiaceae", "hilsa": "Clupeidae", "peafowl": "Phasianidae", "starTortoise": "Testudinidae", "cherryTrue": "Rosaceae", "ginkgoTrue": "Ginkgoaceae", "japaneseMaple": "Sapindaceae", "plumBlossom": "Rosaceae", "treePeony": "Paeoniaceae", "chrysanthemum": "Asteraceae", "bamboo": "Poaceae", "koiTrue": "Cyprinidae", "redCrownedCrane": "Gruidae", "silkMoth": "Bombycidae", "rafflesia": "Rafflesiaceae", "nepenthes": "Nepenthaceae", "moonOrchid": "Orchidaceae", "durian": "Malvaceae", "mangosteen": "Clusiaceae", "rambutan": "Sapindaceae", "dipterocarpSeed": "Dipterocarpaceae", "asianArowana": "Osteoglossidae", "birdwing": "Papilionidae", "tokayGecko": "Gekkonidae", "kingProtea": "Proteaceae", "baobab": "Malvaceae", "aloeFerox": "Asphodelaceae", "strelitzia": "Strelitziaceae", "welwitschia": "Welwitschiaceae", "umbrellaThorn": "Fabaceae", "gerbera": "Asteraceae", "nileTilapia": "Cichlidae", "dungBeetle": "Scarabaeidae", "chameleon": "Chamaeleonidae", "gumLeaf": "Myrtaceae", "goldenWattle": "Fabaceae", "banksiaTrue": "Proteaceae", "kangarooPawTrue": "Haemodoraceae", "waratah": "Proteaceae", "sturtsPea": "Fabaceae", "bottlebrush": "Myrtaceae", "barramundiTrue": "Latidae", "platypus": "Ornithorhynchidae", "kookaburra": "Alcedinidae", "silverFern": "Cyatheaceae", "koruTrue": "Cyatheaceae", "kowhaiTrue": "Fabaceae", "pohutukawaTrue": "Myrtaceae", "manuka": "Myrtaceae", "nikau": "Arecaceae", "harakekeTrue": "Asphodelaceae", "snapperTrue": "Sparidae", "kiwiTrue": "Apterygidae", "tui": "Meliphagidae", "tiareTrue": "Rubiaceae", "hibiscusTrue": "Malvaceae", "coconutPalm": "Arecaceae", "breadfruit": "Moraceae", "pandanus": "Pandanaceae", "taro": "Araceae", "ohiaLehua": "Myrtaceae", "reefTriggerfish": "Balistidae", "greenTurtle": "Cheloniidae", "mantaRay": "Mobulidae", "arcticPoppyTrue": "Papaveraceae", "cloudberryTrue": "Rosaceae", "purpleSaxifrage": "Saxifragaceae", "mountainAvens": "Rosaceae", "arcticWillow": "Salicaceae", "reindeerLichen": "Cladoniaceae", "mossCampion": "Caryophyllaceae", "arcticCharTrue": "Salmonidae", "arcticTern": "Laridae", "emperorPenguin": "Spheniscidae"};
  const SPECIMEN_SCI = {"sugarMapleKeys": "Acer saccharum", "lotusPod": "Nelumbo nucifera", "koruTrue": "Cyathea dealbata", "bamboo": "Phyllostachys edulis", "gumLeaf": "Eucalyptus", "dipterocarpSeed": "Dipterocarpus", "dungBeetle": "Scarabaeus", "chameleon": "Chamaeleo", "manzanita": "Arctostaphylos", "bottlebrush": "Callistemon", "kiwiTrue": "Apteryx", "damaskRose": "Rosa × damascena"};
  const SPECIMEN_LOCAL = {"sugarMaple": "Ininaatig (Ojibwe)", "whitePine": "Zhingwaak (Ojibwe)", "lowbushBlueberry": "Miinan (Ojibwe)", "lakeTroutTrue": "Namegos (Ojibwe)", "saguaro": "Haʼshañ (Tohono Oʼodham)", "cempasuchil": "Cempōhualxōchitl (Nahuatl)", "dahlia": "Acocoxōchitl (Nahuatl)", "pricklyPear": "Nopal", "parrysAgave": "Maguey", "roadrunner": "Correcaminos", "cacaoPod": "Cacahuatl (Nahuatl)", "cantuta": "Qantu (Quechua)", "quinoa": "Kinwa (Quechua)", "lapacho": "Tajy (Guaraní)", "monkeyPuzzle": "Pewen (Mapudungun)", "victoriaLily": "Irupé (Guaraní)", "lobsterClaw": "Patujú", "royalPalm": "Palma real", "lignumVitae": "Guayacán", "hawksbill": "Carey", "passionflowerTrue": "Maracuyá", "alpineIbex": "Steinbock", "giltheadBream": "Orata", "datePalm": "Nakhla", "pomegranate": "Anār", "hoopoe": "Hudhud", "arabianOryx": "Al-maha", "saffronCrocus": "Zaʻfarān", "frankincense": "Lubān", "orangeSpottedGrouper": "Hamour", "sacredLotus": "Kamal", "peepalLeaf": "Pīpal", "mangoTrue": "Ām", "neem": "Nīm", "butea": "Palāsh", "tulsi": "Tulsī", "hilsa": "Ilish", "peafowl": "Mor", "cherryTrue": "Sakura", "ginkgoTrue": "Ichō", "japaneseMaple": "Momiji", "plumBlossom": "Méihuā", "treePeony": "Mǔdān", "chrysanthemum": "Kiku", "bamboo": "Zhú", "koiTrue": "Nishikigoi", "redCrownedCrane": "Tanchō", "nepenthes": "Periuk kera", "moonOrchid": "Anggrek bulan", "mangosteen": "Manggis", "asianArowana": "Kelesa", "tokayGecko": "Tokek", "baobab": "Mbuyu (Swahili)", "aloeFerox": "Bitteraalwyn (Afrikaans)", "strelitzia": "Kraanvoëlblom (Afrikaans)", "welwitschia": "Tweeblaarkanniedood (Afrikaans)", "umbrellaThorn": "Haak-en-steek (Afrikaans)", "nileTilapia": "Bolti", "silverFern": "Ponga (Māori)", "snapperTrue": "Tāmure (Māori)", "hibiscusTrue": "Maʻo hau hele (Hawaiian)", "coconutPalm": "Niu (Hawaiian)", "breadfruit": "ʻUlu (Hawaiian)", "pandanus": "Hala (Hawaiian)", "taro": "Kalo (Hawaiian)", "reefTriggerfish": "Humuhumunukunukuāpuaʻa (Hawaiian)", "greenTurtle": "Honu (Hawaiian)", "mantaRay": "Hāhālua (Hawaiian)", "cloudberryTrue": "Akpik (Inuktitut)", "purpleSaxifrage": "Aupilattunnguat (Inuktitut)", "arcticCharTrue": "Iqaluk (Inuktitut)", "arcticTern": "Imitqutailaq (Inuktitut)"};
  // The specimen card's field description: what a botanist or naturalist
  // knows each species by (form, leaves, flowers, fruit, marks, habit).
  const SPECIMEN_DESC = {
    whiteTrillium: 'Perennial herb from a rhizome. A single whorl of three net-veined leaves; one flower of three green sepals and three broad white petals that age to pink. Seeds carry oily elaiosomes and are spread by ants.',
    sugarMaple: 'Deciduous tree to 35 m. Leaves opposite, palmately five-lobed, smooth-edged, with U-shaped sinuses between the lobes. Long-stalked yellow-green flowers open before the leaves. Sap about 2% sucrose.',
    sugarMapleKeys: 'The fruit: a double samara, two winged seeds joined at a near right angle. They ripen in autumn, split apart and spin to the ground like rotors.',
    whitePine: 'Evergreen conifer to 50 m. Needles soft and blue-green, in bundles of five. Cones slender, 8–20 cm, resinous. Branches grow in regular whorls, one tier a year.',
    redOak: 'Deciduous tree to 30 m. Leaves alternate, with seven to eleven lobes, each lobe ending in a fine bristle. Acorn in a shallow, saucer-like cup, ripening over two seasons.',
    ostrichFern: 'Fern growing in a vase-shaped crown. Sterile fronds twice-divided and tapered at both ends, like an ostrich plume; separate fertile fronds stiff and brown. Young coiled fronds are eaten as fiddleheads.',
    lowbushBlueberry: 'Low deciduous shrub spreading by rhizomes. Leaves elliptic, finely toothed. Flowers white and urn-shaped, in clusters. Fruit a blue berry with a waxy bloom and a five-pointed crown.',
    lakeTroutTrue: 'Char of cold, deep lakes. Grey-green body covered in pale cream spots, a deeply forked tail and a small adipose fin. Can live over 50 years.',
    monarch: 'Butterfly, wingspan 9–10 cm. Orange wings with black veins and black borders dotted white. Caterpillars feed only on milkweed, storing its toxins. Migrates up to 4,000 km to winter in central Mexico.',
    greenDarner: 'Dragonfly, 7–8 cm. Green thorax; abdomen blue in males. A dark bull’s-eye mark on the face. One of the few migratory dragonflies.',

    pacificDogwood: 'Deciduous understorey tree. Leaves opposite, their veins curving toward the tip. The white “petals” are four to six bracts around a dense head of tiny green flowers. Fruit clusters of red drupes.',
    swordFern: 'Evergreen fern in clumps. Fronds once-divided; each leaflet has a small upward lobe at its base, like the hilt of a sword. Round spore dots in two rows beneath.',
    douglasFir: 'Evergreen conifer to 100 m. Needles flat and single, spirally set. Hanging cones with three-pointed bracts poking out between the scales. Bark thick and corky.',
    chanterelle: 'Golden-orange mushroom shaped like a funnel. Beneath the cap, blunt forked ridges run down the stem in place of true gills. Lives in partnership with the roots of conifers.',
    bigleafMaple: 'Deciduous tree with the largest leaves of any maple, up to 30 cm across, deeply five-lobed. Fruit pairs of hairy winged seeds. Trunks often clad in mosses and ferns.',
    salmonberry: 'Deciduous shrub with weak prickles. Leaves of three leaflets. Flowers magenta, five-petalled. Fruit a raspberry-like cluster of drupelets, yellow to red.',
    garryOak: 'Deciduous oak of open meadows. Leaves deeply cut into rounded lobes, glossy above. Acorn in a shallow, scaly cup.',
    sockeye: 'Pacific salmon. At spawning the body turns bright red and the head green; males grow a hooked jaw and humped back. Young fish spend one to three years in a lake.',
    bananaSlug: 'Land slug up to 25 cm, yellow and often dark-spotted. A saddle-like mantle behind the head with a breathing pore on its right side; two pairs of tentacles.',
    eightSpottedSkimmer: 'Dragonfly. Each wing has two black spots and two white ones; eight dark spots in all. Males have a powdery blue-grey abdomen.',

    californiaPoppy: 'Annual or short-lived perennial. Leaves finely divided and blue-green. Four orange petals on a pink-rimmed base; the petals close at night and on cloudy days.',
    coastLiveOak: 'Evergreen oak. Leaves cupped and spiny-toothed, with tufts of hair where the veins meet beneath. Acorns slender and pointed, ripening in one year.',
    coastRedwood: 'The tallest tree on earth, to 115 m. Flat needles in two rows along the twigs; small cones 2–3 cm. Red-brown fibrous bark up to 30 cm thick. Resprouts from its base after fire or felling.',
    manzanita: 'Evergreen shrub with smooth red to mahogany bark that peels in thin curls. Leathery leaves held upright. White to pink urn-shaped flowers; fruit like tiny apples, the meaning of manzanita.',
    californiaBuckeye: 'Deciduous tree, often bare by late summer. Leaves palmate, five leaflets. Upright candles of white to pink flowers. Fruit a pear-shaped capsule holding one large glossy seed.',
    whiteSage: 'Aromatic shrub. Leaves opposite, whitened by dense hairs. White to lavender two-lipped flowers with long protruding stamens, pollinated by large bees.',
    toyon: 'Evergreen shrub. Leaves leathery and sharply toothed. Small white five-petalled flowers in flat clusters; bright red berries through winter.',
    garibaldi: 'Damselfish, bright orange as an adult; young fish orange with shining blue spots. Males tend nests of red algae on the reef.',
    annasHummingbird: 'Hummingbird, 10 cm. Males have an iridescent rose-pink crown and throat. Hovers by sweeping its wings in a figure eight; the male’s courtship dive ends in a chirp made by its tail feathers.',
    ochreStar: 'Sea star with five stout arms, purple or orange, its upper side studded with white spines in a net pattern. A keystone predator that keeps mussel beds in check.',

    saguaro: 'Columnar cactus to 12 m, with 12–24 ribs; arms appear after about 70 years. White flowers open at night and are pollinated by bats. Fruit red and edible.',
    parrysAgave: 'Rosette of broad grey-blue leaves, each edged with teeth and tipped with a dark spine. Flowers once, on a stalk up to 6 m, then dies.',
    pricklyPear: 'Cactus of flat, jointed stem pads. Each areole bears spines and tiny barbed bristles (glochids). Flowers yellow; fruit red-purple.',
    ocotillo: 'Shrub of many unbranched spiny canes to 6 m. Leaves appear after rain and drop in drought. Clusters of scarlet tubular flowers at the tips.',
    dahlia: 'Tuberous perennial. Leaves opposite, divided. Each flower head has about eight ray florets around a yellow disk. National flower of Mexico.',
    cempasuchil: 'Annual herb. Leaves divided and strongly scented, dotted with oil glands. Large flower heads, orange or yellow, packed with florets. Laid on Día de Muertos altars.',
    joshuaTree: 'Tree-like yucca that branches after flowering. Stiff, dagger-like leaves in rosettes at the branch tips. Pollinated only by yucca moths.',
    desertPupfish: 'Small fish to 7 cm. Breeding males turn bright blue with yellow-orange fins. Survives salty water and temperatures over 40 °C.',
    gilaMonster: 'Venomous lizard to 50 cm. Bead-like scales patterned black with pink, orange or yellow. Stores fat in its thick tail; venom flows along grooved teeth.',
    roadrunner: 'Ground cuckoo. Streaked brown and white, with a shaggy crest and long tail. Two toes forward and two back. Runs at up to 30 km/h.',

    lobsterClaw: 'Herb with banana-like leaves. Hanging spike of alternating boat-shaped bracts, red with yellow-green tips; the true flowers are small and hidden inside. Pollinated by hummingbirds.',
    frangipani: 'Small tree with thick, succulent branches and milky sap. Leaves clustered at the tips. Five overlapping petals twisted like a pinwheel, most fragrant at night.',
    monsteraTrue: 'Climbing aroid. Large heart-shaped leaves split and holed (fenestrated). Flowers on a spadix inside a cream spathe; the fruit takes a year to ripen.',
    royalPalm: 'Palm to 30 m. Smooth grey trunk swollen at the middle, topped by a bright green crownshaft. Feather-like leaves up to 4 m. National tree of Cuba.',
    passionflowerTrue: 'Vine climbing by tendrils. Flowers with a fringe (corona) of wavy purple and white filaments, five stamens and a three-branched style. Purple fruit filled with seeds in juicy pulp.',
    pineappleTrue: 'Ground-growing bromeliad. Rosette of spiny-edged leaves. The fruit is 100–200 berries fused into one, crowned with leaves.',
    lignumVitae: 'Slow-growing evergreen tree with one of the densest woods known; it sinks in water. Leaves of two or three pairs of leaflets. Flowers blue, five-petalled. National flower of Jamaica.',
    queenAngelfish: 'Reef angelfish. Blue-green body edged in yellow; a dark crown spot ringed in blue on the forehead. A spine on the gill cover. Feeds on sponges.',
    hawksbill: 'Sea turtle whose shell scutes overlap like roof tiles, with a narrow, hawk-like beak. Feeds on sponges in coral reefs. Critically endangered.',
    greenIguana: 'Tree-dwelling lizard to 1.7 m. A crest of spines down the back, a large round scale below each ear and a dewlap at the throat. Eats leaves and fruit.',

    victoriaLily: 'Giant water lily. Floating leaves up to 3 m across, rimmed and ribbed with spines beneath. Flowers open white on the first night and pink on the second; pollinated by beetles.',
    monkeyPuzzle: 'Evergreen conifer. Stiff, sharp, triangular leaves overlap in spirals around every branch. Branches in whorls. Large edible seeds (piñones).',
    cacaoPod: 'Understorey tree. Flowers and pods grow straight from the trunk. Ribbed pods, 15–30 cm, each holding 20–60 seeds in sweet white pulp.',
    ceibo: 'Tree with prickly stems. Leaves of three leaflets. Crimson flowers with the large top petal turned downward. National flower of Argentina and Uruguay.',
    cantuta: 'Andean shrub. Hanging tubular flowers, magenta to red, flared at the mouth and pollinated by hummingbirds. National flower of Peru and Bolivia.',
    quinoa: 'Annual herb to 2 m. Goosefoot-shaped leaves. Dense heads of seeds, white, red or black, coated in bitter saponins.',
    lapacho: 'Deciduous tree. Leaves palmate. Pink trumpet flowers cover the bare branches in late winter. Long pods of winged seeds.',
    redBelliedPiranha: 'Deep-bodied fish with a red belly and silver flanks. One row of interlocking triangular teeth in each jaw.',
    blueMorpho: 'Butterfly with shining blue upper wings; the colour comes from microscopic ridges on the scales, not pigment. Undersides brown with eyespots.',
    poisonDartFrog: 'Small frog in warning colours. Its skin holds alkaloid toxins taken from a diet of ants and mites. Males carry tadpoles on their backs to water.',

    englishOak: 'Deciduous tree. Leaves with rounded lobes and small ear-like lobes at the base, almost without stalks. Acorns on long stalks.',
    silverBirch: 'Deciduous tree with white bark marked by black diamond-shaped fissures; drooping twigs. Triangular, double-toothed leaves. Flowers in catkins.',
    heather: 'Evergreen dwarf shrub. Tiny scale-like leaves in opposite rows. Small pink-purple bell flowers, the sepals longer than the petals.',
    bluebell: 'Bulbous perennial of old woodland. Narrow leaves. Nodding violet-blue tubular flowers with curled-back tips, all on one side of an arching stem.',
    scotsPine: 'Evergreen conifer. Blue-green twisted needles in pairs. Bark orange-red on the upper trunk. Cones 3–7 cm.',
    flyAgaric: 'Mushroom. Red cap with white warts, the remains of a veil that wrapped the young mushroom. White free gills, a ring on the stem and a bulbous base. Grows with birch and pine. Poisonous.',
    rowan: 'Small deciduous tree. Leaves of 11–19 toothed leaflets. Flat clusters of creamy flowers; orange-red berries eaten by birds.',
    atlanticHerring: 'Schooling fish to 45 cm. Silver with a blue-green back, one dorsal fin and keeled scales along the belly. Lays sticky eggs on the seabed.',
    honeyBee: 'Social bee. Workers carry pollen in baskets on their hind legs and tell each other where flowers are with the waggle dance. Barbed sting.',
    hedgehog: 'Small mammal whose back carries 5,000–7,000 hollow spines, raised as it rolls into a ball. Nocturnal; hibernates through winter.',

    edelweiss: 'Perennial herb covered in dense white wool. The “flower” is a star of woolly white bracts around five to fifteen small yellow flower heads.',
    trumpetGentian: 'Perennial with a basal rosette. A single large deep-blue trumpet flower, almost stemless, its throat spotted green.',
    alpenrose: 'Evergreen dwarf shrub. Leathery leaves with rust-brown scales beneath. Clusters of pink-red funnel-shaped flowers.',
    swissStonePine: 'Conifer of the treeline. Needles in fives. Its cones never open; the spotted nutcracker breaks them and buries the seeds.',
    soldanella: 'Small perennial. Round, kidney-shaped leaves. Violet bell flowers with deeply fringed petals, often pushing up through melting snow.',
    europeanLarch: 'A conifer that loses its needles: they turn gold and fall each autumn. Soft needles in clusters of 30–40. Small upright cones.',
    carlineThistle: 'Stemless perennial. Spiny, deeply cut leaves in a flat rosette. A large flower head ringed by silvery bracts that close in damp weather.',
    brownTrout: 'Golden-brown trout with black and red spots, often ringed in pale halos. Small adipose fin, often red-tipped. Lives in cold streams.',
    alpineIbex: 'Wild goat of steep rock. Males carry long, backward-curving horns up to 1 m, with raised ridges across the front.',
    apollo: 'Butterfly with semi-translucent white wings, black spots and red eyespots ringed in black on the hindwings. Caterpillars feed on stonecrops.',

    oliveBranch: 'Evergreen tree. Leaves opposite and narrow, grey-green above and silvery with tiny scales beneath. Fruit a drupe, the olive.',
    frenchLavender: 'Aromatic shrub. Narrow grey leaves. Dense spikes of dark purple flowers topped with showy purple bracts like rabbit ears.',
    figTrue: 'Deciduous tree. Large leaves with three to five lobes. The fig is a hollow fleshy stem lined inside with tiny flowers, pollinated by fig wasps.',
    italianCypress: 'Columnar evergreen conifer. Tiny scale-like leaves pressed to the twigs. Round woody cones 2–3 cm, with shield-shaped scales.',
    stonePine: 'Conifer with an umbrella-shaped crown. Needles in pairs. Broad cones that take three years to ripen; the seeds are pine nuts.',
    caperFlower: 'Sprawling shrub on rocks and walls. Four white petals and a burst of long purple stamens. The unopened buds are capers.',
    acanthus: 'Perennial herb. Large glossy, deeply cut leaves. Tall spikes of white flowers under purple hooded bracts. The model for the leaves on Corinthian columns.',
    giltheadBream: 'Sea bream with a deep body and a gold band between the eyes. Molar-like teeth for crushing shellfish. Most begin male and become female.',
    commonOctopus: 'Eight arms, each with two rows of suckers. Changes colour and skin texture in moments. Three hearts and blue blood.',
    seahorse: 'Upright fish armoured in bony rings, with a grasping tail and a tube-like snout. Long skin filaments on the head and back. The male carries the eggs.',

    datePalm: 'Palm to 25 m. Feather-like leaves whose lowest leaflets have become spines. Male and female trees are separate; the fruit is the date.',
    pomegranate: 'Shrub or small tree. Red flowers with a thick leathery calyx that stays as a crown on the fruit. The fruit holds hundreds of seeds in juicy red coats.',
    damaskRose: 'Shrub with hooked prickles. Clusters of very fragrant, double pink flowers, distilled for rose oil and rosewater.',
    greigTulip: 'Bulbous perennial. Broad leaves streaked and spotted maroon. A single cup-shaped scarlet flower with a dark blotch at its base.',
    arabianJasmine: 'Climbing shrub. Leaves opposite. White, waxy, intensely fragrant flowers that open at night.',
    saffronCrocus: 'Perennial from a corm. Violet flowers in autumn; their three long red stigmas are saffron. Sterile, spread only by its corms.',
    frankincense: 'Small tree with papery, peeling bark. Feather-like leaves crowded at the branch tips. A fragrant resin seeps from cuts in the bark.',
    orangeSpottedGrouper: 'Grouper to 1 m, brown with small orange-brown spots and faint dark bars. Begins female and may become male.',
    arabianOryx: 'Antelope with a white coat, dark legs and face marks, and long straight ringed horns. Can go weeks without drinking.',
    hoopoe: 'Bird with pinkish-buff plumage, black-and-white barred wings, a long down-curved bill and a fan-shaped crest raised in alarm.',

    sacredLotus: 'Water plant. Round leaves held above the water on central stalks, shedding water (the lotus effect). Pink many-petalled flowers around a flat-topped seed head.',
    lotusPod: 'The ripe seed head: a flat-topped cone with seeds set in holes across its face. Lotus seeds have sprouted after more than a thousand years.',
    peepalLeaf: 'Fig tree. Heart-shaped leaves with a long, drawn-out tip that sheds rain. The Bodhi tree, under which the Buddha attained enlightenment.',
    mangoTrue: 'Evergreen tree. Long narrow leaves, red when young. Small flowers in branching clusters. Fruit a fleshy drupe around a flat fibrous stone.',
    neem: 'Evergreen tree. Feather-like leaves with curved, toothed leaflets. Small fragrant white flowers. Its seeds hold a natural insecticide.',
    butea: 'Flame of the forest. Deciduous tree with leaves of three leaflets. Beak-shaped orange-red flowers crowd the bare branches.',
    tulsi: 'Aromatic subshrub. Square stems and opposite toothed leaves. Small purple flowers in whorls up the spike. Sacred in Hindu homes.',
    hilsa: 'Fish of the herring family. Deep silvery body with a dark spot behind the gill. Swims from the sea upriver to spawn.',
    peafowl: 'Pheasant. Males with a blue neck, a fan crest, and a train of 100–200 long tail coverts marked with eyespots.',
    starTortoise: 'Tortoise with a high domed shell; each raised plate has yellow lines radiating from its centre like a star.',

    cherryTrue: 'Deciduous tree. Leaves with bristle-tipped teeth. White to pink flowers of five notched petals, in clusters in spring.',
    ginkgoTrue: 'Deciduous tree, the last living species of its order. Fan-shaped leaves with forking veins, often notched in two. Seeds with a foul-smelling coat.',
    japaneseMaple: 'Small deciduous tree. Leaves palmate, with five to nine deep, finely toothed lobes. Pairs of red winged seeds.',
    plumBlossom: 'Small tree. Fragrant white to pink flowers of five rounded petals, one or two to a node on bare branches in late winter.',
    treePeony: 'Woody shrub. Leaves twice-divided. Very large flowers of many petals around a mass of stamens. In China, a symbol of wealth.',
    chrysanthemum: 'Perennial. Lobed, aromatic leaves. Flower heads of many ray florets in countless forms. The imperial emblem of Japan.',
    bamboo: 'Giant grass. Hollow stems jointed at nodes, up to 28 m tall, growing up to a metre a day. Flowers only about once every 60 years.',
    koiTrue: 'Ornamental carp with two pairs of barbels at the mouth. Bred for red, white, black and gold, in named patterns.',
    redCrownedCrane: 'Crane 1.5 m tall. White, with a black neck and wing feathers, and a patch of bare red skin on the crown. Pairs dance together.',
    silkMoth: 'Domesticated moth whose adults cannot fly. Caterpillars eat only mulberry leaves and spin a cocoon of one silk thread up to a kilometre long.',

    rafflesia: 'Parasitic plant with no leaves, stems or roots, living inside a jungle vine. Its flower is up to 1 m across, five warty red-brown lobes, smelling of carrion.',
    nepenthes: 'Carnivorous vine. The leaf tip forms a pitcher with a slippery rim and a lid; insects fall into the digestive fluid inside.',
    moonOrchid: 'Orchid growing on trees. Broad fleshy leaves. Flat white moth-like flowers, the lip three-lobed with two thread-like tendrils.',
    durian: 'Tall rainforest tree. Large fruit covered in hard thorns, holding custard-like flesh in five segments; strong smell. Flowers pollinated by bats.',
    mangosteen: 'Evergreen tree. Round purple fruit with a thick rind and green sepals. The number of lobes on its tip tells how many white segments are inside.',
    rambutan: 'Tree. Oval red fruit covered in soft, fleshy spines; a white translucent flesh around a single seed.',
    dipterocarpSeed: 'Fruit: a nut with two long wings, grown from its sepals, that spin as it falls. “Dipterocarp” means two-winged fruit. Trees of the rainforest canopy.',
    asianArowana: 'Fish with large metallic scales, a pair of barbels on the chin and a long, upturned mouth. The male carries the eggs in his mouth.',
    birdwing: 'Very large butterfly with long, narrow wings; males green or gold and black, females brown and white. Caterpillars feed on pipevines.',
    tokayGecko: 'Large gecko, blue-grey with orange spots. Toe pads with millions of tiny hairs for climbing. Named for its loud “to-kay” call.',

    kingProtea: 'Shrub. Flower head up to 30 cm, a bowl of pointed pink bracts around many small flowers. Resprouts after fire. National flower of South Africa.',
    baobab: 'Deciduous tree with a swollen trunk that stores water. Palmate leaves. Hanging white flowers open at night for bats. Fruit a velvety pod.',
    aloeFerox: 'Succulent with a single stem and a rosette of thick, spiny, grey-green leaves. Orange-red flowers on candelabra-like spikes. Bitter sap.',
    strelitzia: 'Perennial with paddle-shaped leaves. Orange and blue flowers rise from a beak-like sheath; sunbirds perching on them carry the pollen.',
    welwitschia: 'Desert plant of the Namib. It grows only two leaves in its whole life, which keep growing and split into strips. Can live over a thousand years.',
    umbrellaThorn: 'Tree with a flat-topped crown. Twice-divided leaves; pairs of straight and hooked thorns. Coiled seed pods.',
    gerbera: 'Perennial daisy. Lobed basal leaves. A single flower head of many red to orange ray florets on a tall stalk.',
    nileTilapia: 'Cichlid with vertical stripes on the tail fin. The female carries eggs and young in her mouth.',
    dungBeetle: 'Scarab beetle with a toothed head shield and digging front legs. Rolls balls of dung and steers by the Milky Way.',
    chameleon: 'Lizard with eyes that move independently, feet that grip like tongs, a curling tail and a tongue that shoots out to catch insects.',

    gumLeaf: 'Evergreen tree. Adult leaves sickle-shaped and hanging, dotted with oil glands. Each flower bud wears a cap that pops off to release a brush of stamens. Fruit a woody gumnut.',
    goldenWattle: 'Shrub or small tree. Its “leaves” are flattened leaf-stalks (phyllodes). Round golden flower heads of many stamens. Australia’s floral emblem.',
    banksiaTrue: 'Tree with gnarled bark and toothed leaves. A spike of hundreds of flowers that ages into a woody cone; its seed pods open after fire.',
    kangarooPawTrue: 'Perennial. Woolly tubular flowers, green and red, split into six claw-like lobes. Pollinated by birds.',
    waratah: 'Shrub. A dome of up to 250 red flowers ringed by red bracts. Emblem of New South Wales.',
    sturtsPea: 'Trailing plant with grey, hairy, divided leaves. Blood-red pea flowers, each with a glossy black boss.',
    bottlebrush: 'Shrub. Spikes of flowers with long red stamens; the stem grows on through the spike and leafs beyond it.',
    barramundiTrue: 'Perch with a concave forehead, a large jaw reaching behind the eye and a rounded tail. Begins life male and later becomes female.',
    platypus: 'Egg-laying mammal. Its soft bill senses the electric fields of prey. Webbed feet; males have a venomous spur on each hind ankle.',
    kookaburra: 'Large kingfisher, brown and white, with a dark eye stripe and a heavy bill. Its call is a laugh at dawn and dusk.',

    silverFern: 'Tree fern to 10 m. Fronds up to 4 m, finely divided, silver-white beneath. The emblem of New Zealand.',
    koruTrue: 'The young fern frond, coiled in a spiral that unrolls as it grows. In Māori art, a symbol of new life.',
    kowhaiTrue: 'Small tree. Leaves of many tiny leaflets. Hanging golden pea flowers; beaded seed pods.',
    pohutukawaTrue: 'Coastal tree. Leathery leaves, white-felted beneath. Crimson flowers made mostly of stamens, in December. Aerial roots.',
    manuka: 'Shrub. Small prickly aromatic leaves. White five-petalled flowers. Fruit a woody capsule.',
    nikau: 'The world’s southernmost palm. Trunk ringed with leaf scars, a bulging green crownshaft and feather-like leaves.',
    harakekeTrue: 'Perennial. Sword-shaped leaves up to 3 m, in fans. Red tubular flowers on tall stalks, pollinated by birds. Woven by Māori.',
    snapperTrue: 'Sea bream, pink-gold with bright blue spots on its upper sides. Older fish grow a hump on the forehead.',
    kiwiTrue: 'Flightless bird with hair-like feathers and tiny wings. Nostrils at the tip of its long bill; it hunts by smell. Lays an egg about a fifth of its weight.',
    tui: 'Honeyeater with dark iridescent plumage and two white tufts at the throat. Its song includes notes beyond human hearing.',

    tiareTrue: 'Shrub with glossy opposite leaves. Fragrant white flowers of six to eight petals set like a pinwheel.',
    hibiscusTrue: 'Shrub. Five yellow petals around a column of fused stamens. State flower of Hawaiʻi.',
    coconutPalm: 'Palm to 30 m with a curving trunk and feather-like leaves. The fibrous fruit floats and sprouts on far shores.',
    breadfruit: 'Tree with large, deeply lobed leaves. Round green fruit, starchy when cooked.',
    pandanus: 'Tree on stilt roots, with spiny sword-shaped leaves in spirals. Fruit like a pineapple. Leaves woven into mats.',
    taro: 'Herb with heart-shaped leaves on central stalks. Starchy corms, eaten cooked.',
    ohiaLehua: 'Tree. Red pompom flowers made mostly of stamens. Among the first plants on new lava flows.',
    reefTriggerfish: 'Triggerfish; its first dorsal spine locks upright. A black wedge-shaped band on the side. State fish of Hawaiʻi.',
    greenTurtle: 'Sea turtle named for the green colour of its fat. One pair of scales between the eyes. Adults graze on seagrass.',
    mantaRay: 'The largest ray, up to 7 m across. Two lobes beside the mouth unroll to funnel in plankton. No sting.',

    arcticPoppyTrue: 'Perennial. Four yellow cup-shaped petals that track the sun, warming the flower’s centre.',
    cloudberryTrue: 'Low perennial. Round five-lobed leaves. White flowers. Fruit an amber cluster of drupelets.',
    purpleSaxifrage: 'Cushion plant. Tiny opposite leaves. Purple five-petalled flowers, among the first to bloom in the High Arctic.',
    mountainAvens: 'Dwarf shrub. Oval scalloped leaves, white beneath. White flowers of eight petals. Seeds with feathery plumes.',
    arcticWillow: 'Creeping dwarf willow. Oval hairy leaves. Upright silky catkins.',
    reindeerLichen: 'Lichen. Grey, branching, hollow stems like antlers. Winter food of caribou.',
    mossCampion: 'Cushion plant. Tiny needle-like leaves. Pink five-petalled flowers, opening first on the sunward side.',
    arcticCharTrue: 'Char with pale pink to red spots on a dark back; spawning males turn red-bellied. Lower fins edged in white.',
    arcticTern: 'Seabird, grey and white with a black cap and red bill. Flies from Arctic to Antarctic and back each year, the longest known migration.',
    emperorPenguin: 'The largest penguin, to 1.2 m. Yellow-orange ear patches. Males keep the egg on their feet through the Antarctic winter.',
  };
  const KEY_OF = Object.fromEntries(Object.entries(AT).map(([n, i]) => [i, n]));
  const cycle = () => (PLACE ? [0, ...PLACE] : DEFAULT_CYCLE);
  const place = (k) => (!PLACE || k === 0 || k >= BASE ? k : PLACE[(k - 1) % PLACE.length]);
  const nextIn = (k) => { const C = cycle(), i = C.indexOf(k); return C[(i + 1) % C.length]; };
  function setPlace(key) {
    placeKey = REGIONS[key] ? key : '';
    PLACE = placeKey ? REGIONS[placeKey][1].split(' ').map((n) => AT[n]) : null;
    if (fields) ensureFields();
  }
  const ER = 280;   // each field's size, in its own pixels
  let fieldOf = null;
  // Each shape's field is worked out the first time it is drawn (fields is a
  // Proxy over fieldStore), and the ones about to be needed are worked out
  // ahead, one at a time in idle moments, so the page never stalls for the
  // whole set at once (half a second on a phone).
  let fieldStore = null;
  const fieldQueue = new Set();
  let fieldIdle = 0;
  const workFields = (deadline) => {
    fieldIdle = 0;
    const room = () => (deadline && deadline.timeRemaining ? deadline.timeRemaining() > 10 : true);
    let n = 0;
    for (const k of fieldQueue) { if (!room() && n) break; fieldQueue.delete(k); if (fieldStore[k] === undefined) { void fields[k]; n++; } if (!deadline) break; }
    if (fieldQueue.size) fieldIdle = window.requestIdleCallback ? requestIdleCallback(workFields, { timeout: 400 }) : setTimeout(workFields, 60);
  };
  function ensureFields(extra = []) {
    if (!fields) return;
    for (const k of [...DEFAULT_CYCLE, EMBLEMS.length - 1, ...(PLACE || []), ...extra]) if (k !== undefined && fieldStore[k] === undefined) fieldQueue.add(k);
    if (fieldQueue.size && !fieldIdle) fieldIdle = window.requestIdleCallback ? requestIdleCallback(workFields, { timeout: 400 }) : setTimeout(workFields, 60);
  }
  let inkTex = null, inkClump = null;
  let fields = null, grain = null, flowX = null, flowY = null, logoField = null, logoSeed = null, logoFlowX = null, logoFlowY = null;
  const LW = 671, LH = 142;   // the logo file's size
  const FW = LW * 2, FH = LH * 2;   // the logo at the foot, drawn at twice its file's size
  let footField = null;
  // Exact distance to the nearest point that is (or isn't) inside the shape,
  // by the two-pass method of Felzenszwalb and Huttenlocher.
  function edt(inside, W = ER, H = ER) {
    const INF = 1e10, n = Math.max(W, H), f = new Float64Array(W * H), d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
    for (let i = 0; i < W * H; i++) f[i] = inside[i] ? 0 : INF;
    const pass = (len, get, set) => {
      let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
      for (let q = 1; q < len; q++) {
        let s;
        do { const p = v[k]; s = ((get(q) + q * q) - (get(p) + p * p)) / (2 * q - 2 * p); if (s <= z[k]) k--; else break; } while (k >= 0);
        k++; v[k] = q; z[k] = s; z[k + 1] = INF;
      }
      k = 0;
      for (let q = 0; q < len; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) ** 2 + get(v[k]); }
      for (let q = 0; q < len; q++) set(q, d[q]);
    };
    for (let x = 0; x < W; x++) pass(H, (y) => f[y * W + x], (y, val) => { f[y * W + x] = val; });
    for (let y = 0; y < H; y++) { const row = Float64Array.from(f.subarray(y * W, y * W + W)); pass(W, (x) => row[x], (x, val) => { f[y * W + x] = val; }); }
    return f;
  }
  function makeFields() {
    if (makeFields.p) return makeFields.p;
    const logo = new Image();
    logo.src = 'assets/brand/native-logo-trim.png';
    return makeFields.p = logo.decode().then(() => {
      const cv = document.createElement('canvas'); cv.width = cv.height = ER;
      const c = cv.getContext('2d', { willReadFrequently: true });
      // The whole logo as a field of its own, at its file's size.
      {
        const lc = document.createElement('canvas'); lc.width = LW; lc.height = LH;
        const l = lc.getContext('2d', { willReadFrequently: true });
        l.drawImage(logo, 0, 0, LW, LH);
        const a = l.getImageData(0, 0, LW, LH).data, inside = new Uint8Array(LW * LH);
        for (let i = 0; i < LW * LH; i++) inside[i] = a[i * 4 + 3] > 127;
        const out = edt(inside, LW, LH), inn = edt(inside.map((x) => 1 - x), LW, LH);
        logoField = new Float32Array(LW * LH);
        for (let i = 0; i < LW * LH; i++) logoField[i] = Math.sqrt(out[i]) - Math.sqrt(inn[i]);
      }
      // The whole logo again, large, for the foot of the page.
      {
        const fc = document.createElement('canvas'); fc.width = FW; fc.height = FH;
        const f = fc.getContext('2d', { willReadFrequently: true });
        f.drawImage(logo, 0, 0, FW, FH);
        const a = f.getImageData(0, 0, FW, FH).data, inside = new Uint8Array(FW * FH);
        for (let i = 0; i < FW * FH; i++) inside[i] = a[i * 4 + 3] > 127;
        const out = edt(inside, FW, FH), inn = edt(inside.map((x) => 1 - x), FW, FH);
        footField = new Float32Array(FW * FH);
        for (let i = 0; i < FW * FH; i++) footField[i] = Math.sqrt(out[i]) - Math.sqrt(inn[i]);
      }
      fieldOf = (k) => {
        const draw = EMBLEMS[k];
        c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, ER, ER);
        c.setTransform(ER / 100, 0, 0, ER / 100, 0, 0); c.fillStyle = '#000';
        draw(c, logo);
        const a = c.getImageData(0, 0, ER, ER).data, inside = new Uint8Array(ER * ER);
        for (let i = 0; i < ER * ER; i++) inside[i] = a[i * 4 + 3] > 127;
        const out = edt(inside), inn = edt(inside.map((x) => 1 - x)), sd = new Float32Array(ER * ER);
        for (let i = 0; i < ER * ER; i++) sd[i] = Math.sqrt(out[i]) - Math.sqrt(inn[i]);
        return sd;
      };
      // Preview only (?fields): a glyph drawn straight from its strokes at any
      // size, in solid ink on clear, for exporting (window.nativeDrawHi).
      if (new URLSearchParams(SEARCH).has('fields')) window.nativeDrawHi = (n, size = 2048) => { const k = AT[n]; if (k === undefined) return null; const cv = document.createElement('canvas'); cv.width = cv.height = size; const g = cv.getContext('2d'); g.setTransform(size / 100, 0, 0, size / 100, 0, 0); g.fillStyle = '#000'; EMBLEMS[k](g, logo); return cv.toDataURL('image/png'); };
      // Worked out only for the shapes in use: the site's own, and the
      // viewer's own plants once they have chosen to see them.
      fieldStore = [];
      const TREE_LAST = EMBLEMS.length - 1;
      fields = new Proxy(fieldStore, { get(t, p) {
        if (typeof p === 'string' && p !== '' && !isNaN(p) && t[p] === undefined && fieldOf) { const k = +p; t[k] = k === TREE_LAST ? (t[0] ?? (t[0] = fieldOf(0))) : fieldOf(k); }
        return t[p];
      } });
      ensureFields();
      // A fixed roughness along every edge, so each shape has the tree's leafy cut.
      let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const coarse = Array.from({ length: 26 * 26 }, rnd);
      grain = new Float32Array(ER * ER); inkTex = new Float32Array(ER * ER); inkClump = new Float32Array(ER * ER);
      for (let y = 0; y < ER; y++) for (let x = 0; x < ER; x++) {
        const gx = x / ER * 25, gy = y / ER * 25, ix = gx | 0, iy = gy | 0, fx = gx - ix, fy = gy - iy;
        const at = (i, j) => coarse[j * 26 + i];
        const smooth = at(ix, iy) * (1 - fx) * (1 - fy) + at(ix + 1, iy) * fx * (1 - fy) + at(ix, iy + 1) * (1 - fx) * fy + at(ix + 1, iy + 1) * fx * fy;
        grain[y * ER + x] = (smooth - 0.5) * 3.2 * ER / 200 + (rnd() - 0.5) * 1.1;
        // Printed ink: the fill a little uneven, flecked with paper showing
        // through, more thickly in some patches than others (a stamp's grain).
        const clump = Math.min(1, Math.max(0, (at((ix + 7) % 25, (iy + 3) % 25) * (1 - fx) + at((ix + 8) % 25, (iy + 3) % 25) * fx) * 1.3 - 0.15));
        inkClump[y * ER + x] = clump;
        const fleck = rnd() < 0.16 + 0.3 * clump ? 0.45 + 0.5 * rnd() : 0;
        inkTex[y * ER + x] = (0.84 + 0.16 * rnd()) * (1 - fleck);
      }
      // Two slow currents across the square, for the shape to flow along
      // while it changes.
      const wave = () => { const g = Array.from({ length: 7 * 7 }, () => rnd() * 2 - 1); return (x, y) => {
        const gx = x / ER * 5, gy = y / ER * 5, ix = gx | 0, iy = gy | 0, fx = gx - ix, fy = gy - iy, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
        const at = (i, j) => g[j * 7 + i];
        return at(ix, iy) * (1 - sx) * (1 - sy) + at(ix + 1, iy) * sx * (1 - sy) + at(ix, iy + 1) * (1 - sx) * sy + at(ix + 1, iy + 1) * sx * sy;
      }; };
      const wx = wave(), wy = wave(), ws = wave();
      // The same, stretched over the logo's own shape: where each part of it
      // fills in early or late, and the currents its edges waver along.
      logoSeed = new Float32Array(LW * LH); logoFlowX = new Float32Array(LW * LH); logoFlowY = new Float32Array(LW * LH);
      for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
        const u = x / LW * ER, v = (y / LH * 0.35 + 0.3) * ER, n = y * LW + x;
        logoSeed[n] = ws(u, v) * 0.5 + 0.5; logoFlowX[n] = wx(u, v); logoFlowY[n] = wy(u, v);
      }
      flowX = new Float32Array(ER * ER); flowY = new Float32Array(ER * ER);
      for (let y = 0; y < ER; y++) for (let x = 0; x < ER; x++) { flowX[y * ER + x] = wx(x, y); flowY[y * ER + x] = wy(x, y); }
    });
  }
  // The shape for each step: the tree with the first sentence, then a shape
  // of nature for each, and the tree again with the last.
  const shapeFor = (i, n) => (i === 0 ? 0 : i === n - 1 ? EMBLEMS.length - 1 : PLACE ? PLACE[(i - 1) % PLACE.length] : SEQ[i] ?? Math.min(i, BASE - 1));
  // The shape on each step: the forms keep "two forms"'s shape above them.
  const mainShape = (i, n) => shapeFor(!paraFlow() && FORMS.includes(i) ? FORMS_AT : i, n);
  // Where the middle of the screen is among the steps, as a position along
  // them: 2.5 is the edge between the third step and the fourth.
  function emblemAt() {
    const blocks = [...main.querySelectorAll('.lp-step')], mid = window.innerHeight / 2, n = blocks.length;
    if (!n) return 0;
    // At the start, before the first sentence has been scrolled past its
    // middle, it is the tree itself, whole (never part way to the next).
    { const r0 = blocks[0].getBoundingClientRect(); if (window.scrollY < 4 || mid < r0.top + r0.height * 0.5) return 0; }
    for (let i = 0; i < n; i++) {
      const r = blocks[i].getBoundingClientRect();
      if (mid < r.bottom || i === n - 1) {
        const f = Math.min(1, Math.max(0, (mid - r.top) / r.height));
        return Math.max(0, Math.min(n - 1, i + Math.min(0.5, Math.max(-0.5, (f - 0.5) * 1.6))));
      }
    }
    return 0;
  }
  // The shape at a position: held through the middle of each step, changing
  // only near its edges, and only ever from one step's shape straight into
  // the next step's, never through shapes in between.
  function drawMain(cv, x) {
    const n = main.querySelectorAll('.lp-step').length || 1, b = Math.max(0, Math.min(n - 1, Math.floor(x))), fr = Math.min(1, Math.max(0, x - b));
    // When the next step keeps the same shape (as the two forms come in under
    // "Our work takes two forms"), it holds perfectly still.
    const A = mainShape(b, n), B = mainShape(Math.min(n - 1, b + 1), n);
    drawMorph(cv, A, B, A === B ? 0 : Math.min(1, Math.max(0, (fr - 0.2) / 0.6)));
  }
  // The shape glides toward where the scroll is, a little of the way each
  // frame, so it changes smoothly however the page is scrolled. The outline
  // is worked out as a mask; the colour goes on over it in one fill.
  let shown_k = 0, target_k = 0, gliding = false, maskData = null;
  // g below 1 draws it only partly grown: its edges drawn back toward its
  // core, unevenly, along the currents.
  const drawEmblem = (cv, k, g = 1) => drawMorph(cv, Math.floor(k), Math.min(EMBLEMS.length - 1, Math.floor(k) + 1), k - Math.floor(k), g);
  // Shape i changing into shape j, t of the way.
  // A field read between its pixels, so an outline carried along the
  // currents slides smoothly instead of stepping a pixel at a time.
  function bilerp(F, W, H, fx, fy) {
    fx = fx < 0 ? 0 : fx > W - 1.001 ? W - 1.001 : fx; fy = fy < 0 ? 0 : fy > H - 1.001 ? H - 1.001 : fy;
    const x0 = fx | 0, y0 = fy | 0, ax = fx - x0, ay = fy - y0, n = y0 * W + x0;
    const top = F[n] + (F[n + 1] - F[n]) * ax, bot = F[n + W] + (F[n + W + 1] - F[n + W]) * ax;
    return top + (bot - top) * ay;
  }
  // The ink colour, read once a frame however many shapes are drawn in it.
  // On a light ground every glyph is drawn in one deep green.
  let GLYPH_GREEN = '#0a0d12', CREAM = '#e7eaf3';
  let inkAt = -1, inkCol = '';
  function ink() {
    const f = performance.now() >> 4;
    if (f !== inkAt) { inkAt = f; inkCol = root.classList.contains('on-light') || root.classList.contains('at-foot') ? GLYPH_GREEN : root.style.getPropertyValue('--text').trim() || getComputedStyle(root).getPropertyValue('--text').trim() || '#dfe5cf'; }
    return inkCol;
  }
  const scratch = new Map();
  function buffer(c, W, H) {
    const k = W + 'x' + H;
    let b = scratch.get(k);
    if (!b) { b = c.createImageData(W, H); scratch.set(k, b); }
    return b;
  }
  // Copper: the glyphs cast in bronze, as in the copper Native logo: a satin
  // dark copper body, each edge bevelled so the light catches the upper left
  // and the lower right falls into shadow, a dark rim, and a cast grain.
  let COPPER = false;
  const glyphFill = (c, W, solid) => solid;
  const BRONZE = [[10, 5, 3], [42, 22, 12], [86, 52, 32], [150, 104, 70], [222, 182, 140], [255, 236, 206]];
  const bronze = (t) => { t = Math.max(0, Math.min(0.999, t)) * (BRONZE.length - 1); const i = t | 0, f = t - i, a = BRONZE[i], b = BRONZE[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; };
  // D: the distance field for every pixel (negative inside), T: the grain,
  // W by W; px gets colour and the alpha already set; bw: the bevel's width.
  function castBronze(px, D, T, W, bw, at) {
    const Lx = -0.62, Ly = -0.78;
    for (let y = 0, n = 0; y < W; y++) for (let x = 0; x < W; x++, n++) {
      const q = n * 4;
      if (!px[q + 3]) continue;
      const d = D[n], depth = -d;
      const gx = D[n + (x < W - 1 ? 1 : 0)] - D[n - (x > 0 ? 1 : 0)], gy = D[n + (y < W - 1 ? W : 0)] - D[n - (y > 0 ? W : 0)], len = Math.hypot(gx, gy) || 1;
      const lam = (gx * Lx + gy * Ly) / len, slope = depth < bw ? 1 - depth / bw : 0;
      // the face is gently domed too, lit a little from the upper left
      const f = at(n);
      if (COPPER === 'glaze' || COPPER === 'wing') {
        const tx = T[n], pool = Math.max(0, Math.min(1, 0.32 + flowY[f] * 0.9 + flowX[f] * 0.35 + Math.min(0.25, depth / (bw * 10))));
        let r, g, b;
        if (COPPER === 'glaze') {
          // Glazed like the tiles: an orange rim where the glaze runs thin at
          // the edge, a speckled blue-grey body, plum where it pools deep.
          const rim = depth < bw * 0.6 ? Math.pow(1 - depth / (bw * 0.6), 0.8) : 0;
          r = 118 + (54 - 118) * pool; g = 128 + (30 - 128) * pool; b = 146 + (50 - 146) * pool;
          if (tx < 0.8) { r += 52; g += 56; b += 58; } else { const v = (tx - 0.92) * 120; r += v; g += v; b += v; }
          r += (218 - r) * rim; g += (116 - g) * rim; b += (44 - b) * rim;
        } else {
          // Like the mourning cloak's wing: a butter edge, a black band
          // inside it dotted with bright blue, and a deep maroon body.
          const e1 = bw * 0.3, e2 = bw * 0.72;
          if (depth < e1) { r = 238; g = 222; b = 168; const v = (tx - 0.92) * 90; r += v; g += v; b += v; }
          else if (depth < e2) { r = 20; g = 11; b = 13; if (tx < 0.6) { r = 72; g = 164; b = 232; } }
          else { r = 104 + (58 - 104) * pool; g = 26 + (12 - 26) * pool; b = 38 + (20 - 38) * pool; const v = (tx - 0.92) * 60; r += v; g += v * 0.5; b += v * 0.5; }
        }
        const l = lam * Math.sqrt(slope) * 34 + (depth < bw * 0.12 ? -40 : 0);
        px[q] = Math.max(0, Math.min(255, r + l)); px[q + 1] = Math.max(0, Math.min(255, g + l)); px[q + 2] = Math.max(0, Math.min(255, b + l));
        continue;
      }
      let shade = lam * (0.2 + 0.8 * Math.sqrt(slope)) * 1.15 + flowX[f] * 0.12 - 0.12;
      if (depth < bw * 0.12) shade -= 0.7;
      const tex = T[n], glint = tex > 0.97 && slope > 0 && lam > 0 ? 0.35 : 0, c = bronze(0.46 + 0.44 * shade + glint);
      const k = 0.55 + 0.45 * tex;
      px[q] = Math.min(255, c[0] * k); px[q + 1] = Math.min(255, c[1] * k); px[q + 2] = Math.min(255, c[2] * k);
    }
  }
  let dBuf = null, tBuf = null;
  function drawMorph(cv, i, j, t, g = 1) {
    cv.lastDraw = ['m', [cv, i, j, t, g]];
    const e = t * t * (3 - 2 * t);
    if (cv.width !== ER) { cv.width = cv.height = ER; }
    const c = cv.getContext('2d');
    if (!maskData) maskData = c.createImageData(ER, ER);
    const px = maskData.data, A = fields[i], B = fields[j];
    if (COPPER && (!dBuf || dBuf.length !== ER * ER)) { dBuf = new Float32Array(ER * ER); tBuf = new Float32Array(ER * ER); }
    // Midway through a change the outline is carried along the currents and
    // swells a little, so parts run together and grow into the next shape;
    // at rest it is the emblem's own clean outline.
    const mid = Math.sin(Math.PI * e), carry = mid * ER * 0.05, swell = mid * ER * 0.012;
    // The tree is always exactly the logo: no vagueness on it, and only part
    // way through a morph to or from it. Vague, but true to the plant: the
    // edge softens and the ink breaks up, while the outline keeps its shape.
    const isTree = (k) => k === 0 || k === EMBLEMS.length - 1, treeW = (isTree(i) ? 1 - e : 0) + (isTree(j) ? e : 0);
    const V = VAGUE * (1 - Math.min(1, treeW)), warp = 0;
    // Each shape carries its own grain of ink, and it travels with the shape:
    // while one changes into the next, the flecks are carried along the same
    // currents and the one shape's grain fades into the other's.
    const oi = i * 31 + 7, oj = j * 31 + 7;
    for (let y = 0, n = 0, q = 3; y < ER; y++) for (let x = 0; x < ER; x++, n++, q += 4) {
      let a, b, tx = x, ty = y;
      if (carry) { const fx = x + flowX[n] * carry, fy = y + flowY[n] * carry; a = bilerp(A, ER, ER, fx, fy); b = bilerp(B, ER, ER, fx, fy); tx = fx | 0; ty = fy | 0; }
      else { a = A[n]; b = B[n]; }
      const d = a + (b - a) * e + grain[n] - swell + (g < 1 ? (1 - g) * ER * (0.12 + 0.08 * (flowX[n] * 0.5 + 0.5)) : 0);
      const ta = inkTex[((ty + oi) % ER + ER) % ER * ER + ((tx + oi * 3) % ER + ER) % ER], tb = e ? inkTex[((ty + oj) % ER + ER) % ER * ER + ((tx + oj * 3) % ER + ER) % ER] : ta;
      const tx2 = ta + (tb - ta) * e;
      if (COPPER) { dBuf[n] = d; tBuf[n] = tx2; px[q] = d >= 0.5 ? 0 : d <= -0.5 ? 255 : (0.5 - d) * 255; }
      else px[q] = (d >= 0.5 ? 0 : d <= -0.5 ? 255 : (0.5 - d) * 255) * tx2;
    }
    c.globalCompositeOperation = 'copy';
    if (COPPER && ink() === GLYPH_GREEN) { castBronze(px, dBuf, tBuf, ER, ER * 0.04, (n) => n); c.putImageData(maskData, 0, 0); c.globalCompositeOperation = 'source-over'; return; }
    c.putImageData(maskData, 0, 0);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = ink();
    c.fillRect(0, 0, ER, ER);
    c.globalCompositeOperation = 'source-over';
  }
  // The same blend drawn sharp at a larger size (the footer's glyph): the
  // fields are read between their pixels and the edge kept one screen pixel
  // wide, so the outline stays crisp however large it is shown.
  // Preview only (?vague=1, 2 or 3): the glyphs drawn vaguer, a softer edge,
  // a more wavering outline and more of the ink broken by speckle.
  const VAGUE = Math.max(0, Math.min(6, +(new URLSearchParams(SEARCH).get('vague') || 0)));
  function drawMorphHi(cv, i, j, t, colour, S = 2.6) {
    if (!cv.redrawing) cv.lastDraw = ['h', [cv, i, j, t, colour, S]];
    const W = Math.round(ER * S), e = t * t * (3 - 2 * t);
    if (cv.width !== W) { cv.width = cv.height = W; cv.img = null; }
    const c = cv.getContext('2d');
    if (!cv.img) cv.img = c.createImageData(W, W);
    const px = cv.img.data, A = fields[i], B = fields[j];
    const mid = Math.sin(Math.PI * e), carry = mid * ER * 0.05, swell = mid * ER * 0.012;
    const isTree = (k) => k === 0 || k === EMBLEMS.length - 1, treeW = (isTree(i) ? 1 - e : 0) + (isTree(j) ? e : 0);
    const V = VAGUE * (1 - Math.min(1, treeW)), warp = 0;
    const plain = cv.dataset.plain === '1';
    const cu = COPPER && colour === GLYPH_GREEN;
    if (cu && (!cv.dB || cv.dB.length !== W * W)) { cv.dB = new Float32Array(W * W); cv.tB = new Float32Array(W * W); }
    for (let Y = 0, q = 3; Y < W; Y++) {
      const fy = Y / S;
      for (let X = 0; X < W; X++, q += 4) {
        const fx = X / S, n = (fy | 0) * ER + (fx | 0);
        const sx = fx + (carry || warp ? flowX[n] * (carry + warp) : 0), sy = fy + (carry || warp ? flowY[n] * (carry + warp) : 0);
        const a = bilerp(A, ER, ER, sx, sy), b = e ? bilerp(B, ER, ER, sx, sy) : a;
        const d = a + (b - a) * e + bilerp(grain, ER, ER, fx, fy) * (1 - Math.min(1, treeW)) * (1 + V * 0.12) - swell, v = 0.5 - d * S / (1 + V * 1.6);
        // Fine flecks at the screen's own pixels, thicker where the ink is patchy.
        // (carried with the shape, each shape's own, fading one into the other)
        const Xs = Math.round(sx * S), Ys = Math.round(sy * S), cl = inkClump[n];
        const fleck = (k) => { let h = Math.imul(Xs + k * 101, 73856093) ^ Math.imul(Ys + k * 57, 19349663); h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return ((h & 1023) / 1023 < 0.16 + V * 0.05 + 0.3 * cl ? 1 - (0.45 + 0.5 * ((h >>> 10) & 255) / 255) : 1) * (0.84 + 0.16 * ((h >>> 18) & 255) / 255); };
        const ta = fleck(i), tex = e ? ta + (fleck(j) - ta) * e : ta;
        if (cu) { const m = Y * W + X; cv.dB[m] = d * S; cv.tB[m] = tex; px[q] = v <= 0 ? 0 : v >= 1 ? 255 : v * 255; }
        else px[q] = (v <= 0 ? 0 : v >= 1 ? 255 : v * 255) * (plain ? 1 : tex);
      }
    }
    c.globalCompositeOperation = 'copy';
    if (cu) { castBronze(px, cv.dB, cv.tB, W, ER * 0.04 * S, (m) => (((m / W) | 0) / S | 0) * ER + (((m % W) / S) | 0)); c.putImageData(cv.img, 0, 0); c.globalCompositeOperation = 'source-over'; return; }
    c.putImageData(cv.img, 0, 0);
    c.globalCompositeOperation = 'source-in'; c.fillStyle = colour; c.fillRect(0, 0, W, W);
    c.globalCompositeOperation = 'source-over';
  }
  // The logo growing into its final shape: thin and wavering at first, as
  // if still being drawn, filling out along the opening sentences until it
  // is the logo itself at the last of them.
  let logoData = null;
  function drawLogo(cv, p) {
    if (cv.width !== LW) { cv.width = LW; cv.height = LH; }
    const c = cv.getContext('2d');
    if (!logoData) logoData = c.createImageData(LW, LH);
    // At first a skeleton of what it will be: its whole outline drawn as a
    // fine line, and only the deepest core of each shape filled. The fill
    // spreads out from those cores to the outline until the logo is solid.
    const rest = 1 - p, px = logoData.data, depth = rest * 9, line = rest > 0.02 ? 0.9 : 0;
    for (let n = 0, q = 3; n < LW * LH; n++, q += 4) {
      const d = logoField[n];
      const fill = Math.min(1, Math.max(0, 0.5 - (d + depth)));
      const edge = line ? Math.min(1, Math.max(0, 1 - Math.abs(d) / line)) : 0;
      px[q] = Math.max(fill, edge * 0.9) * 255;
    }
    c.globalCompositeOperation = 'copy'; c.putImageData(logoData, 0, 0);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = ink();
    c.fillRect(0, 0, LW, LH);
    c.globalCompositeOperation = 'source-over';
  }
  // It follows the scroll, catching up a little each frame, so it grows in
  // slowly as the foot comes up and is whole once it's well in view.
  let footShown = 0, footQueued = false;
  function growFoot() {
    footQueued = false;
    const cv = main.querySelector('.lp-sprouts');
    if (!cv || !footField) return;
    const want = reach(cv, 1.2, 0.9), g = Math.abs(want - footShown) < 0.003 ? want : footShown + (want - footShown) * 0.05;
    if (g === footShown && cv.dataset.drawn) return;
    footShown = g; cv.dataset.drawn = 1;
    // Once the plants are coming up their own loop draws the foot.
    if (!sproutStart) drawSprouts(cv, 0);
    cv.parentElement.style.setProperty('--shade', g.toFixed(3));
    if (g === 1) sprouting();
    if (g !== want) queueFoot();
  }
  function queueFoot() { if (!footQueued) { footQueued = true; requestAnimationFrame(growFoot); } }
  window.addEventListener('scroll', () => { if (!state.page) queueFoot(); }, { passive: true });
  function logoGrowth() {
    const blocks = main.querySelectorAll('.lp-step:not(.lp-step-end)').length;
    if (!step.startsWith('line:')) return 1;
    return Math.min(1, shown_k / Math.max(1, blocks - 1));
  }
  // The shapes growing out of the ground at the foot: each rises from the
  // bottom line and fills out from a thin thread to its whole form, one a
  // little after the other, as the end of the page comes into view.
  // Set out to either side of the logo, in the edge of its shade.
  const SPROUTS = [[1, 0.07, 0.48], [2, 0.12, 0.66], [3, 0.17, 0.4], [8, 0.83, 0.44], [6, 0.88, 0.62], [4, 0.93, 0.42]];
  let sproutData = null, sproutAt = -1;
  // p is how far the logo has grown in (0 to 1), from the scroll.
  function drawSprouts(cv, g, t = 0, p = footShown * footShown * (3 - 2 * footShown)) {
    const W = 1200, H = 240;
    if (cv.width !== W) { cv.width = W; cv.height = H; sproutData = null; }
    const c = cv.getContext('2d');
    if (!sproutData) { sproutData = c.createImageData(W, H); sproutData.d = new Float32Array(W * H); }
    const px = sproutData.data, D = sproutData.d, ge = Math.min(1, Math.max(g * 1.4, p)), groundEase = ge * ge * (3 - 2 * ge);
    // One ground for all of them: a low rolling mound along the foot line,
    // thickening as they grow, every shape joined to it (and so to each
    // other) by a smooth curve where it meets it.
    for (let x = 0; x < W; x++) {
      const top = H - (3 + groundEase * (14 + 7 * Math.sin(x * 0.011) + 4 * Math.sin(x * 0.037 + 1.3)));
      for (let y = 0; y < H; y++) D[y * W + x] = top - y;
    }
    const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
    // The logo in the middle, standing in the ground and joined to it, filling
    // out from its cores as it grows; the plants join it and the ground the
    // same way, so it's all one growth.
    if (footField && p > 0) {
      // While it grows its edges are carried along the slow currents, so it
      // wells up and runs together rather than simply swelling.
      const lw = Math.round(W * 0.64), s = lw / FW, lh = Math.round(FH * s), left = Math.round((W - lw) / 2), top = H - lh - 8, k = 10, reach = Math.ceil(k * 2.2), rest = 1 - p, depth = rest * 22, carry = rest * 70;
      for (let y = Math.max(0, top - reach); y < H; y++) {
        const fy = (y - top) / s, oy = fy < 0 ? -fy : fy >= FH ? fy - FH + 1 : 0;
        for (let x0 = Math.max(0, left - reach); x0 < Math.min(W, left + lw + reach); x0++) {
          const fx = (x0 - left) / s, ox = fx < 0 ? -fx : fx >= FW ? fx - FW + 1 : 0, o = y * W + x0;
          const cx = Math.min(FW - 1, Math.max(0, fx | 0)), cy = Math.min(FH - 1, Math.max(0, fy | 0)), gi = ((cy * ER / FH) | 0) * ER + ((cx * ER / FW) | 0);
          const sx = Math.min(FW - 1, Math.max(0, (fx + flowX[gi] * carry) | 0)), sy = Math.min(FH - 1, Math.max(0, (fy + flowY[gi] * carry * 0.5) | 0));
          D[o] = smin(D[o], (footField[sy * FW + sx] + depth * (0.7 + 0.6 * (flowX[gi] * 0.5 + 0.5)) + Math.hypot(ox, oy)) * s, k);
        }
      }
    }
    SPROUTS.forEach(([e, x, size], i) => {
      const grow = Math.min(1, Math.max(0, (g - i * 0.045) / 0.6)), ease = grow * grow * (3 - 2 * grow);
      if (!ease) return;
      // Once grown, each in turn slowly becomes another plant, and another.
      const C = cycle(), e0 = Math.max(0, C.indexOf(place(e))), P = 7000, u = Math.max(0, t - SPROUT_MS - i * 1100), turn = Math.floor(u / P), m0 = Math.min(1, Math.max(0, (u - turn * P - 5800) / 1200)), m = m0 * m0 * (3 - 2 * m0);
      const A = fields[C[(e0 + turn) % C.length]], B = fields[C[(e0 + turn + 1) % C.length]];
      // Not scaled up: each wells up at its own size, out of the ground and
      // along the currents, filling out from its core; changing, it wavers
      // and runs between the two shapes.
      const box = Math.round(H * size), left = Math.round(W * x - box / 2), top = H - box;
      const rise = 1 - ease, thin = rise * ER * 0.2, k = 6 + box * 0.05, carry = rise * ER * 0.09 + Math.sin(Math.PI * m) * ER * 0.05, sink = rise * ER * 0.5;
      // Worked out a little past the shape's own square too (as its distance
      // plus the way out to the square), so the joins run on smoothly
      // instead of stopping at the square's edge.
      const reach = Math.ceil(k * 2.2);
      for (let y = Math.max(0, top - reach); y < H; y++) {
        const fy = (y - top) / box * ER, oy = fy < 0 ? -fy : 0;
        for (let x0 = Math.max(0, left - reach); x0 < Math.min(W, left + box + reach); x0++) {
          const fx = (x0 - left) / box * ER, ox = fx < 0 ? -fx : fx >= ER ? fx - ER + 1 : 0;
          const gi = Math.min(ER - 1, Math.max(0, fy | 0)) * ER + Math.min(ER - 1, Math.max(0, fx | 0));
          const sx = Math.min(ER - 1, Math.max(0, (fx + flowX[gi] * carry) | 0)), sy = Math.min(ER - 1, Math.max(0, (fy + flowY[gi] * carry + sink) | 0));
          const n = sy * ER + sx, o = y * W + x0, out = Math.hypot(ox, oy);
          D[o] = smin(D[o], (A[n] + (B[n] - A[n]) * m + thin + (out ? out : grain[n])) * box / ER, k);
        }
      }
    });
    for (let o = 0, q = 3; o < W * H; o++, q += 4) { const d = D[o]; px[q] = d >= 0.5 ? 0 : d <= -0.5 ? 255 : (0.5 - d) * 255; }
    c.globalCompositeOperation = 'copy'; c.putImageData(sproutData, 0, 0);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = ink();
    c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'source-over';
  }
  // The plants need the logo's shade: once it has grown they come up beside
  // it, taking four seconds, then keep changing while the foot is in
  // view. Scrolled away, they go back into the ground.
  const SPROUT_MS = 4000;
  let sproutStart = 0, sproutRun = 0;
  function sprouting() {
    const cv = main.querySelector('.lp-sprouts');
    if (!cv || !fields) return;
    const r = cv.getBoundingClientRect();
    if (r.top > window.innerHeight) { if (sproutStart) { sproutStart = 0; sproutRun++; drawSprouts(cv, 0); } return; }
    if (sproutAt < 0) { drawSprouts(cv, 0); sproutAt = 0; }
    if (sproutStart || footShown < 0.98) return;
    sproutStart = performance.now();
    const run = ++sproutRun;
    let n = 0;
    const tick = (now) => {
      if (run !== sproutRun || !cv.isConnected) return;
      const t = Math.max(0, now - sproutStart);
      if (n++ % 2 === 0) { drawSprouts(cv, Math.min(1, t / SPROUT_MS), t); sproutAt = 1; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  window.addEventListener('scroll', () => { if (!state.page) sprouting(); }, { passive: true });

  function glide() {
    const cv = main.querySelector('.lp-hero > .lp-emblem');
    if (!cv || !fields) { gliding = false; return; }
    const gap = target_k - shown_k;
    shown_k = Math.abs(gap) < 0.002 ? target_k : shown_k + gap * 0.09;
    drawMain(cv, shown_k);
    const lg = main.querySelector('.lp-logo-grow');
    if (lg && logoField) drawLogo(lg, logoGrowth());
    if (Date.now() < glide.until) recolourMarks();
    // Keep going while the shape is still arriving, or the colour is still fading.
    if (shown_k !== target_k || Date.now() < glide.until) requestAnimationFrame(glide);
    else gliding = false;
  }
  function morph(colourToo) {
    const cv = main.querySelector('.lp-hero > .lp-emblem');
    if (!cv) return;
    if (!fields) {
      makeFields().then(() => {
        shown_k = target_k = emblemAt();
        // Drawn straight away, not waiting for the next frame.
        const em = main.querySelector('.lp-hero > .lp-emblem'), lg = main.querySelector('.lp-logo-grow');
        if (em) drawMain(em, shown_k);
        if (lg) drawLogo(lg, logoGrowth());
        sproutAt = -1; sproutStart = 0; sprouting();
        watchMarks(); watchClients(); queueFoot();
        morph(true);
      });
      return;
    }
    target_k = emblemAt();
    if (colourToo) glide.until = Date.now() + 2100;
    if (!gliding) { gliding = true; requestAnimationFrame(glide); }
  }
  window.addEventListener('scroll', () => { if (!state.page) morph(); else if (state.page.startsWith('writing:')) followSections(); }, { passive: true });

  // In a piece, a small emblem runs down beside its sections: it sits by the
  // one being read, sliding and changing shape toward the next as the reading
  // goes on, and that section's name glows.
  let markK = -1;
  function followSections() {
    const mark = main.querySelector('.wr-mark'), links = [...main.querySelectorAll('.wr-nav li a')];
    if (!mark) return;
    if (!fields) { makeFields().then(followSections); return; }
    const heads = links.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);
    if (!heads.length) { mark.hidden = true; return; }
    mark.hidden = false;
    // Which section is being read: the last heading above the upper third of
    // the screen; and how far through it, toward the next.
    const line = window.innerHeight * 0.33, tops = heads.map((h) => h.getBoundingClientRect().top);
    let i = 0;
    while (i + 1 < tops.length && tops[i + 1] <= line) i++;
    const before = tops[0] > line;
    const next = tops[i + 1] ?? (main.querySelector('.wr-body').getBoundingClientRect().bottom);
    const f = before ? 0 : Math.min(1, Math.max(0, (line - tops[i]) / Math.max(1, next - tops[i])));
    // Held by the section most of the way, moving on near its end.
    const move = Math.max(0, (f - 0.7) / 0.3), ease = move * move * (3 - 2 * move);
    links.forEach((a, n) => a.classList.toggle('is-here', !before && n === i));
    const y = (n) => links[n].offsetTop + links[n].offsetHeight / 2;
    const at = i + 1 < links.length ? y(i) + (y(i + 1) - y(i)) * ease : y(i);
    mark.style.transform = `translateY(${at}px)`;
    const C = cycle(), k = (i + ease) % C.length;
    if (Math.abs(k - markK) > 0.003) { markK = k; const b = Math.floor(k); drawMorph(mark, C[b], C[(b + 1) % C.length], k - b); }
  }

  // No bar along the top on any page: the menu button is the way around.
  const topBar = () => '';

  // Each company's mark in its cell, drawn as the tree is (a solid shape in
  // the page's colour) and growing in from a few wisps as the cell comes into
  // view, as the logo does. Their own marks (from their sites; HF0's from
  // the cover we made them); a name set as a wordmark for any without one.
  const MW = 520, MH = 220, MARK_AREA = 19000;
  // A mark's height for its shape (width over height): square marks the tallest,
  // long wordmarks less tall but not thin, so all read as one size.
  const markH = (a) => Math.min(150, 128 * Math.pow(Math.max(1, a), -0.4));
  const MARKS = {
    hf0: 'assets/clients/hf0.png', spellbook: 'assets/clients/spellbook.svg', 'toronto-society': 'assets/clients/toronto-society.png', falcon: 'assets/clients/falcon-mark.png', 'rubric-labs': 'assets/clients/rubric-labs.svg', behold: 'assets/clients/behold.svg',
    // From each company's own site (Coinbase and Nike from Simple Icons).
    fuser: 'assets/clients/fuser.svg', tapestry: 'assets/clients/tapestry.svg', anythingllm: 'assets/clients/anythingllm.svg', coinbase: 'assets/clients/coinbase.svg', nike: 'assets/clients/nike.svg',
    'blockchain-capital': 'assets/clients/blockchain-capital.svg', variant: 'assets/clients/variant.svg', fabric: 'assets/clients/fabric.svg', syndicate: 'assets/clients/syndicate.svg', superfluid: 'assets/clients/superfluid.svg',
    'late-checkout': 'assets/clients/late-checkout.svg', splits: 'assets/clients/splits.svg', boundless: 'assets/clients/boundless.svg', clanker: 'assets/clients/clanker.svg',
    hex: 'assets/clients/hex.svg', aivc: 'assets/clients/aivc.svg', basis: 'assets/clients/basis.svg',
  };
  // Where the client logos sit, loosely scattered: [x, y] on a wide screen
  // and [x, y] on a phone, in percent of their field.
  // [x, y] on wide screens; [mx, my] on a phone: a loose scatter in four bands
  // (3, 2, 3, 2), each logo a little off the line, the gaps between them even.
  const SCATTER = [[17, 9, 17, 5], [48, 2, 51, 10], [79, 10, 83, 3], [3, 45, 31, 31], [33, 40, 70, 35], [63, 49, 15, 57], [94, 42, 49, 61], [19, 82, 84, 54], [49, 92, 30, 85], [80, 80, 68, 89]];
  // Everyone in "Companies we've worked with", in the studio's own order
  // (any without a mark above are drawn as their names).
  const CLIENTS = [
    ['fuser', 'Fuser'], ['falcon', 'Falcon'], ['behold', 'Behold'], ['tapestry', 'Tapestry'], ['anythingllm', 'AnythingLLM'], ['coinbase', 'Coinbase'],
    ['nike', 'Nike'], ['blockchain-capital', 'Blockchain Capital'], ['variant', 'Variant'], ['fabric', 'Fabric'], ['syndicate', 'Syndicate'], ['superfluid', 'Superfluid'],
    ['hamster-garage', 'Hamster Garage'], ['late-checkout', 'Late Checkout Agency'], ['splits', 'Splits'], ['boundless', 'Boundless'], ['tepconic', 'Tepconic'], ['charitystack', 'CharityStack'],
    ['spellbook', 'Spellbook'], ['clanker', 'Clanker'], ['boom', 'Boom'], ['hex', 'Hex'], ['rubric-labs', 'Rubric Labs'], ['hf0', 'HF0'], ['toronto-society', 'The Toronto Society'], ['aivc', 'AIVC'], ['basis', 'Basis'],
  ].map(([slug, name]) => ({ slug, name }));
  const marks = new Map();   // slug -> { field, grow, start }
  // Logos are traced one at a time, each in an idle moment, so opening the
  // page never waits on tracing them all at once.
  let markTurn = Promise.resolve();
  const idleSlot = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(() => r(), { timeout: 600 }) : setTimeout(r, 40)));
  function markField(slug) {
    if (marks.has(slug)) return marks.get(slug).ready;
    const entry = { grow: 0, start: 0, field: null };
    marks.set(slug, entry);
    const turn = markTurn.then(idleSlot);
    entry.ready = turn.then(async () => {
      const cv = document.createElement('canvas'); cv.width = MW; cv.height = MH;
      const c = cv.getContext('2d', { willReadFrequently: true });
      const p = CLIENTS.find((w) => w.slug === slug);
      if (MARKS[slug]) {
        const img = new Image(); img.src = MARKS[slug]; await img.decode();
        // (A drawing, SVG, is drawn large first however small its stated size,
        // so it stays sharp.) Trim each file to the mark itself (some carry empty margins), then
        // give every mark the same area, so a square mark and a long wordmark
        // read as the same size; only a mark too long for the field is held in.
        const W0 = img.naturalWidth || 300, H0 = img.naturalHeight || 100, f = /\.svg$/.test(MARKS[slug]) ? 1200 / Math.max(W0, H0) : Math.min(1, 1200 / Math.max(W0, H0));
        const t = document.createElement('canvas'); t.width = Math.round(W0 * f); t.height = Math.round(H0 * f);
        const tc = t.getContext('2d', { willReadFrequently: true }); tc.drawImage(img, 0, 0, t.width, t.height);
        const ta = tc.getImageData(0, 0, t.width, t.height).data;
        let x0 = t.width, y0 = t.height, x1 = -1, y1 = -1;
        for (let y = 0; y < t.height; y++) for (let x = 0; x < t.width; x++) if (ta[(y * t.width + x) * 4 + 3] > 40) {
          if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
        if (x1 < 0) { x0 = 0; y0 = 0; x1 = t.width - 1; y1 = t.height - 1; }
        // Sized by eye rather than by area: a long wordmark is set taller than
        // equal area would allow, so it reads the same size as a round mark.
        const w = x1 - x0 + 1, h = y1 - y0 + 1, k = Math.min((MW - 40) / w, (MH - 40) / h, markH(w / h) / h);
        c.drawImage(t, x0, y0, w, h, (MW - w * k) / 2, (MH - h * k) / 2, w * k, h * k);
      } else {
        await document.fonts.ready;
        // Set so the name covers about the same area as the marks do (its ink
        // is about 0.7 of the size high), and never wider than the field.
        c.font = '400 100px "Times New Roman", Times, serif';
        const per = c.measureText(p.name).width / 100;
        let size = Math.min(markH(per / 0.7) / 0.7, (MW - 40) / per);
        c.font = `400 ${size}px "Times New Roman", Times, serif`;
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000';
        c.fillText(p.name, MW / 2, MH / 2 + size * 0.05);
      }
      const a = c.getImageData(0, 0, MW, MH).data, inside = new Uint8Array(MW * MH);
      for (let i = 0; i < MW * MH; i++) inside[i] = a[i * 4 + 3] > 127;
      const out = edt(inside, MW, MH), inn = edt(inside.map((x) => 1 - x), MW, MH), sd = new Float32Array(MW * MH);
      for (let i = 0; i < MW * MH; i++) sd[i] = Math.sqrt(out[i]) - Math.sqrt(inn[i]);
      entry.field = sd;
    });
    markTurn = entry.ready.catch(() => {});
    return entry.ready;
  }
  function drawMark(cv, F, p) {
    cv.lastDraw = ['k', [cv, F, p]];
    if (cv.width !== MW) { cv.width = MW; cv.height = MH; }
    const c = cv.getContext('2d'), img = buffer(c, MW, MH), px = img.data, rest = 1 - p, carry = rest * 10;
    for (let y = 0, n = 0, q = 3; y < MH; y++) for (let x = 0; x < MW; x++, n++, q += 4) {
      const g = ((y * ER / MH) | 0) * ER + ((x * ER / MW) | 0);
      const f = carry ? bilerp(F, MW, MH, x + flowX[g] * carry, y + flowY[g] * carry) : F[n];
      const lag = Math.min(1, Math.max(0, rest * 1.6 - (flowX[g] * 0.5 + 0.5) * 0.6)), d = f + lag * lag * 10 + lag * 2;
      px[q] = d >= 0.5 ? 0 : d <= -0.5 ? 255 : (0.5 - d) * 255;
    }
    c.globalCompositeOperation = 'copy'; c.putImageData(img, 0, 0);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = ink();
    c.fillRect(0, 0, MW, MH);
    c.globalCompositeOperation = 'source-over';
  }
  // Grow in over a second and a half when the cell comes into view; start
  // again from wisps once it has gone out of view.
  // Each grows as its place comes up the screen, wisps when it first shows
  // at the foot, whole by the time it's a little above the middle, and back
  // to wisps if the page is scrolled back up: the scroll draws it in.
  const reach = (el, from = 1, to = 0.45) => {
    const r = el.getBoundingClientRect(), H = window.innerHeight, u = (H * from - (r.top + r.height / 2)) / (H * (from - to));
    return Math.min(1, Math.max(0, u));
  };
  let markWatch, marksQueued = false;
  function growMarks() {
    marksQueued = false;
    let moving = false;
    main.querySelectorAll('.lp-mark').forEach((cv) => {
      const m = marks.get(cv.dataset.mark);
      if (!m?.field || !fields) return;
      // It catches up with the scroll a little each frame, so it grows in slowly.
      // (one well below the screen waits to be drawn until it comes near)
      if (!cv.dataset.drawn && cv.getBoundingClientRect().top > innerHeight * 2.2) { cv.dataset.far = 1; return; }
      const want = reach(cv, 1.45, 0.9), g = Math.abs(want - m.grow) < 0.003 ? want : m.grow + (want - m.grow) * (m.slow ? 0.035 : 0.09);
      if (g === want) m.slow = false;
      if (g === m.grow && cv.dataset.drawn) return;
      if (g !== want) moving = true;
      m.grow = g; cv.dataset.drawn = 1;
      drawMark(cv, m.field, g * g * (3 - 2 * g));
    });
    if (moving) markWatch();
  }
  function watchMarks() {
    window.removeEventListener('scroll', markWatch);
    markWatch = () => { if (!marksQueued) { marksQueued = true; requestAnimationFrame(growMarks); } };
    window.addEventListener('scroll', markWatch, { passive: true });
    Promise.all([...main.querySelectorAll('.lp-mark')].map((cv) => markField(cv.dataset.mark))).then(() => { main.querySelectorAll('.lp-mark').forEach((cv) => delete cv.dataset.drawn); growMarks(); });
  }
  // Redrawn in the new colour while the page's colour changes.
  function recolourMarks() {
    main.querySelectorAll('.lp-mark').forEach((cv) => { const m = marks.get(cv.dataset.mark); if (m?.field && fields) { const e = m.grow; drawMark(cv, m.field, e * e * (3 - 2 * e)); } });
    const foot = main.querySelector('.lp-sprouts');
    if (foot && footField && foot.dataset.drawn && !sproutStart) drawSprouts(foot, 0);
  }

  // Companies we've worked with: one shape, changing from each company's
  // mark into the next (held a moment, then melting over), round and round,
  // while it's on screen.
  const HOLD = 1250, MELT = 850, CW = MW / 2, CH = MH / 2;
  let clientWatch, clientRun = 0;
  // Drawn at half the marks' size (plenty for a place in the row).
  // g is how far the place has grown in (0 wisps, 1 whole), from the scroll.
  function drawBlend(cv, A, B, e, g = 1) {
    if (cv.width !== CW) { cv.width = CW; cv.height = CH; }
    const c = cv.getContext('2d'), img = buffer(c, CW, CH), px = img.data, rest = 1 - g;
    const mid = Math.sin(Math.PI * e), carry = mid * 14 + rest * 12, swell = mid * 2.5;
    for (let y = 0, q = 3; y < CH; y++) for (let x = 0; x < CW; x++, q += 4) {
      let X = x * 2, Y = y * 2, a, b;
      const gi = ((Y * ER / MH) | 0) * ER + ((X * ER / MW) | 0);
      if (carry) { const fx = X + flowX[gi] * carry, fy = Y + flowY[gi] * carry; a = bilerp(A, MW, MH, fx, fy); b = bilerp(B, MW, MH, fx, fy); }
      else { const m = Y * MW + X; a = A[m]; b = B[m]; }
      const lag = rest ? Math.min(1, Math.max(0, rest * 1.6 - (flowX[gi] * 0.5 + 0.5) * 0.6)) : 0;
      const d = (a + (b - a) * e - swell + lag * lag * 10 + lag * 2) / 2;
      px[q] = d >= 0.5 ? 0 : d <= -0.5 ? 255 : (0.5 - d) * 255;
    }
    c.globalCompositeOperation = 'copy'; c.putImageData(img, 0, 0);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = cv.dataset.ink || ink();
    c.fillRect(0, 0, CW, CH);
    c.globalCompositeOperation = 'source-over';
  }
  // In the menu (always) the row is whole as soon as it's open and keeps
  // changing while it stays open.
  function watchClients(scope = main, always = false) {
    const slots = [...scope.querySelectorAll('.lp-client-morph')];
    if (!always) clientWatch?.disconnect();
    if (!slots.length) return;
    Promise.all(CLIENTS.map((w) => markField(w.slug))).then(() => {
      const F = CLIENTS.map((w) => marks.get(w.slug).field), N = F.length, P = HOLD + MELT, K = slots.length, STEP = P / K;
      // The places change one after another, each taking the company that
      // has waited longest unshown, so no company is ever in two places at
      // once and every one comes round.
      const owned = slots.map((_, j) => j % N), waiting = CLIENTS.map((_, i) => i).filter((i) => !owned.includes(i)), changes = [];
      let made = 0;
      const advance = (c) => { while (made <= c) { const p = made % K, from = owned[p], to = waiting.length ? waiting.shift() : from; changes[made] = { from, to }; owned[p] = to; if (to !== from) waiting.push(from); made++; } };
      const at = (j, t) => {
        const m = Math.floor((t - j * STEP - HOLD) / P);
        if (m < 0) return { i: j % N, n: j % N, f: 0 };
        const c = m * K + j, { from, to } = (advance(c), changes[c]);
        return { i: from, n: to, f: Math.min(1, (t - m * P - j * STEP - HOLD) / MELT) };
      };
      const last = slots.map(() => '');
      // The row grows in with the scroll, one place a moment after another;
      // only once a place is whole does it start changing company.
      const section = scope.querySelector('.lp-clients, .ab-clients');
      // One clock for the row, started once every place has grown in.
      let started = 0;
      // How far they've grown is read from the logos' own field (the section
      // is taller than the screen, so its middle comes too late).
      const field = scope.querySelector('.lp-scattered, .lp-hexgrid') || section;
      // The page may have changed while the logos' shapes were made (a page
      // with no clients, such as Contact or Writing): then there is nothing to draw.
      if (!field || !slots[0].isConnected) return;
      const frame = (now) => { const G = always ? 1 : reach(field, 1.2, 0.8); slots.forEach((cv, j) => {
        const g0 = Math.min(1, Math.max(0, G * (1.05 + 0.08 * (K - 1)) - j * 0.08)), g = g0 * g0 * (3 - 2 * g0);
        if (g < 1) started = 0; else if (!started) started = now;
        const { i, n, f } = at(j, started ? Math.max(0, now - started) : 0), e = f * f * (3 - 2 * f), key = `${i}-${n}-${e.toFixed(3)}-${g.toFixed(3)}-${root.style.getPropertyValue('--text')}`;
        if (key === last[j]) return;
        last[j] = key;
        drawBlend(cv, F[i], F[n], e, g);
        const name = cv.nextElementSibling, want = CLIENTS[e < 0.5 ? i : n].name;
        if (name.textContent !== want) name.textContent = want;
        name.style.setProperty('--fade', Math.abs(e - 0.5) * 2 * g);
      }); };
      frame(performance.now());
      if (always) {
        const run = scope.run = (scope.run || 0) + 1;
        const tick = (now) => { if (run !== scope.run || !slots[0].isConnected) return; frame(now); requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
        return;
      }
      clientWatch = new IntersectionObserver(([e]) => {
        const run = ++clientRun;
        if (!e.isIntersecting) return;
        const tick = (now) => { if (run !== clientRun || !slots[0].isConnected) return; frame(now); requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      }, { threshold: 0 });
      clientWatch.observe(section);
    });
  }

  // Where each case study floats, across from the middle, side to side.
  const SPOTS = ['2%', '73%', '5%', '71%', '1%', '74%'];
  // With the words at the top instead (hero=top), the middle is free too.
  // Centred on the screen, the picture to the left and right in turn (to
  // the right the line comes first), so the picture is on the outside.
  const NUDGE = ['0px'];
  // A step's marks: its key, and whether it's the one across the middle now.
  const here = (key) => ` data-step="${key}"${key === step ? ' data-here' : ''}`;
  // The one picture each shows as it floats up: a single page or screen
  // (where the first is a pair or a row of several, another one).
  const COVER = { spellbook: 1, 'toronto-society': 1 };
  // A written case shows a snapshot of its essay where a picture would be:
  // the page as it opens, its title large and centred over its first paragraph.
  // A written case study's square: a line pulled from the piece, large,
  // with its title under it; clicked, the piece opens to read.
  const QUOTES = {
    aivc: 'Someone who figures out how to do their work in half the time should be handed harder problems, not a layoff notice.',
    basis: 'It is not enough to use AI, no matter how many tokens you’re burning.',
    fuser: 'Because the messy middle – the process of creativity – is where the magic happens.',
    falcon: 'The best designers have always known what should exist.',
  };
  // A written case shows only its pulled line, written in letter by letter
  // as the case comes into view; its mark sits under it, as every case's does.
  const essaySnap = (e, slug) => `<span class="lp-snap lp-quote pl-cover" style="--case: ${CASE_COLOURS[slug]?.startsWith('#') ? CASE_COLOURS[slug] : 'var(--e-clay)'}" aria-hidden="true"><span class="pl-q${(QUOTES[slug] || e.title).length > 90 ? ' pl-q-long' : ''}">“${chars(QUOTES[slug] || e.title, true)}”</span></span>`;
  // Every case says one thing: a written case its quote, any other its line.
  const caseText = (p) => (ESSAYS[p.slug] ? '' : p.line || '');
  // One case study floating up: its picture, its mark and its line.
  const floatHTML = (p, i) => `<div class="lp-float${i % 2 ? ' lp-flip' : ''}"${here(`case:${p.slug}`)} style="--x: ${SPOTS[i % SPOTS.length]}; --nudge: ${NUDGE[i % NUDGE.length]}"><button type="button" class="lp-block" data-show="${p.slug}" aria-pressed="${p.slug === state.sel}" aria-label="${esc(p.name)}">
        <span class="lp-ttl">${esc(p.name)}</span><span class="lp-pic">${ESSAYS[p.slug] ? essaySnap(ESSAYS[p.slug], p.slug) : p.pics.length ? media(p.pics[COVER[p.slug] || 0]) : `<span class="lp-pic-name">${esc(p.name)}</span>`}</span>
        <span class="lp-cap"><canvas class="lp-mark" data-mark="${p.slug}" aria-hidden="true"></canvas><span class="lp-cap-name">${esc(p.name)}</span>${caseText(p) ? `<span class="line">${esc(caseText(p))}</span>` : ''}${p.url ? `<span class="lp-visit" role="link" tabindex="0" data-visit="${esc(p.url)}">${esc(p.urlLabel || 'Visit the site')}</span>` : ''}</span></button></div>`;
  // In a single run, or (work=columns) dealt into two columns, the right
  // one set lower, so the boxes fall unevenly side by side.
  // work=index: the case studies as a plain list, a name and its line on
  // each row, its picture coming up beside it when pointed at.
  const indexHTML = () => `<div class="lp-index" aria-label="Work">${WORK.map((p) => `<button type="button" class="lp-row" data-show="${p.slug}">
        <span class="lp-row-name"><canvas class="lp-mark lp-row-mark" data-mark="${p.slug}" aria-hidden="true"></canvas><span>${esc(p.name)}</span></span><span class="lp-row-line">${ESSAYS[p.slug] && QUOTES[p.slug] ? `<span class="lp-row-quote">“${esc(QUOTES[p.slug])}”</span>` : esc(caseText(p))}</span>
        <span class="lp-row-view" aria-hidden="true">View</span></button>`).join('')}</div>`;
  function floatsHTML() {
    if (state.work === 'index') return indexHTML();
    // work=stagger: three loose columns, the middle one set lower; each case
    // a picture at its own size with its line under it, small.
    // The way the work shows unless asked otherwise (work=float brings back
    // the old one-at-a-time view).
    if (state.work === 'stagger' || state.work === '') {
      const item = (p, i) => `<button type="button" class="st-item" data-show="${p.slug}" aria-label="${esc(p.name)}"><span class="st-pic">${ESSAYS[p.slug] ? essaySnap(ESSAYS[p.slug], p.slug) : p.pics.length ? media(p.pics[COVER[p.slug] || 0]) : `<span class="lp-pic-name">${esc(p.name)}</span>`}</span><span class="st-cap"><canvas class="lp-mark st-mark" data-mark="${p.slug}" aria-hidden="true"></canvas><span class="st-name">${esc(p.name)}</span>${caseText(p) ? `<span class="st-line">${esc(caseText(p))}</span>` : ''}</span></button>`;
      // An uneven last row (one or two left over) is set on its own line,
      // centred under the three columns, so the end of the work sits in the
      // middle rather than to the left.
      const tail = WORK.length % 3, cut = WORK.length - tail;
      const col = (r) => `<div class="st-col">${WORK.map((p, i) => (i < cut && i % 3 === r ? item(p, i) : '')).join('')}</div>`;
      const end = tail ? `<div class="st-tail">${WORK.slice(cut).map((p, j) => `<div class="st-col">${item(p, cut + j)}</div>`).join('')}</div>` : '';
      return `<div class="st-cols" aria-label="Work">${col(0)}${col(1)}${col(2)}${end}</div>`;
    }
    if (state.work !== 'columns') return `<div class="lp-floats">${WORK.map(floatHTML).join('')}</div>`;
    const col = (r) => `<div class="lp-col">${WORK.map((p, i) => (i % 2 === r ? floatHTML(p, i) : '')).join('')}</div>`;
    return `<div class="lp-floats">${col(0)}${col(1)}</div>`;
  }
  function letterPage() {
    const at = (c, r, extra = '', inner = '', attrs = '') => `<div class="cell ${extra}" style="grid-column: ${c}; grid-row: ${r}"${attrs}>${inner}</div>`;
    const n = LINES.length;
    return topBar() + `<div class="lp-run">
      <div class="lp-hero"><canvas class="lp-emblem" aria-hidden="true"></canvas><div class="lp-say">${heroHTML(sayKey(step), arrived)}</div>
        <div class="lp-forms"><div class="lp-forms-in">${FORMS.map(() => '<div class="lp-form"><canvas class="lp-emblem lp-form-shape" aria-hidden="true"></canvas><div class="lp-form-say"></div></div>').join('')}</div></div></div>
      <div class="lp-fold"><canvas class="lp-emblem lp-fold-tree" aria-hidden="true"></canvas><p>${esc(LINES[0])}</p><button type="button" class="lp-replay">Read from the start</button></div>
      ${LINES.map((_, i) => `<div class="lp-step${i === n - 1 ? ' lp-step-last' : ''}"${here(`line:${i}`)}></div>`).join('')}
      ${floatsHTML()}
    </div>` + `<section class="lp-clients lp-hex lp-scatter" aria-label="Clients &amp; Collaborations"><h2 class="lp-clients-h">Clients &amp; Collaborations</h2><div class="lp-scattered">${
      // Ten places scattered loosely over the dark, not in rows: each changing
      // from one company into another. Each place has a spot on a wide screen
      // (x, y) and one on a phone (mx, my), in percent of the field.
      SCATTER.map(([x, y, mx, my], k) => `<div class="lp-slot" style="--x:${x};--y:${y};--mx:${mx};--my:${my}"><canvas class="lp-client-morph" data-slot="${k}" data-ink="${CREAM}" aria-hidden="true"></canvas><span class="lp-slot-name">${esc(CLIENTS[k].name)}</span></div>`).join('')
    }</div></section>` + footerHTML();
  }

  // Writing, Media and Contact keep the letterhead's columns, inside its
  // margins: the heading in the wide first column where the logo sits, and
  // each piece a row (title, then its line across two, the date, the byline).
  // A piece opens in place, its sections in the first column beside the text,
  // which comes from the piece's own page (writing-*.html).
  // Writing: the title and its line, then the pieces as a simple index,
  // each with a line pulled from it above one line of its title, who wrote
  // it and when, a thin line between each.
  // Writing, the reading room: the pieces as a close list of titles at the
  // right; at the left, held still while the list scrolls, a stage with the
  // line pulled from whichever piece is pointed at, written in letter by
  // letter under a glyph that turns into a new plant for each piece. Left
  // alone, the room turns through the pieces by itself, slowly.
  const quoteHTML = (w) => `“${chars(w.quote || w.dek, true)}”`;
  function writingList() {
    const P = WRITING.pieces, w0 = P[0];
    return `<div class="wr-room">
      <header class="wr-mast"><h1>Writing</h1><p>${WRITING.intro}</p></header>
      <div class="wr-split">
        <a class="wr-stage" href="/writing/${slugOf(w0.href)}" data-piece="${w0.href}" tabindex="-1" aria-hidden="true">
          <canvas class="wr-stage-g"></canvas>
          <span class="wr-stage-q">${quoteHTML(w0)}</span>
          <span class="wr-stage-src"><span class="wr-stage-t">${w0.title}</span><span class="wr-stage-by">${w0.byline.replace(/^by /, '')}</span></span>
        </a>
        <div class="wr-toc-wrap"><div class="wr-toc">${P.map((w, i) => `<a class="wr-entry${i ? '' : ' on'}" href="/writing/${slugOf(w.href)}" data-piece="${w.href}" data-i="${i}">
          <span class="wr-e-title">${w.title}</span><span class="wr-e-date">${w.date}</span>
          <span class="wr-e-dek">${w.dek}</span>
          <span class="wr-e-by">${w.byline.replace(/^by /, '')}</span>
          ${w.quote ? `<span class="wr-e-quote">“${w.quote}”</span>` : ''}</a>`).join('')}</div><span class="wr-bar" aria-hidden="true"><span class="wr-bar-t"></span></span></div>
      </div></div>`;
  }
  // The room's moving parts: which piece is on the stage, and its glyph.
  let roomRun = 0;
  function readingRoom() {
    const room = main.querySelector('.wr-room');
    if (!room) return;
    const run = ++roomRun, P = WRITING.pieces;
    const stage = room.querySelector('.wr-stage'), q = stage.querySelector('.wr-stage-q'), cv = stage.querySelector('.wr-stage-g');
    const entries = [...room.querySelectorAll('.wr-entry')];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Each piece has its own glyph: the visitor's own plants, or the site's shapes.
    // Each piece has its own glyph from what the visitor's place has written
    // with and on (WRITING_GLYPHS): birch bark, reed pens, palm leaves, quipu.
    const glyphOf = (i) => { const C = (WRITING_GLYPHS[placeKey] || WRITING_GLYPHS['']).split(' ').map((n) => AT[n]); return C[i % C.length]; };
    let on = 0, shownG = -1, morphing = 0, swapT = 0, idleT = 0, hover = false;
    const drawG = (from, to, t) => drawMorphHi(cv, from, to, t, ink(), 1.3);
    const morphTo = (k) => {
      if (!fields) return;
      ensureFields([k, shownG < 0 ? k : shownG]);
      if (shownG < 0 || still) { drawG(k, k, 0); shownG = k; return; }
      const from = shownG, t0 = performance.now(), my = ++morphing;
      shownG = k;
      // The glyph turns over the time the quote takes to write in, so the
      // two arrive together.
      const w = P[on], dur = Math.min(3400, Math.max(1400, (w.quote || w.dek || '').length * 16 + 900));
      const tick = (now) => {
        if (my !== morphing || run !== roomRun || !cv.isConnected) return;
        const e = Math.min(1, (now - t0) / dur), t = e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2;
        drawG(from, k, t);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const set = (i) => {
      if (i === on && shownG >= 0) return;
      on = i;
      const w = P[i];
      entries.forEach((e, j) => e.classList.toggle('on', j === i));
      stage.href = w.href; stage.dataset.piece = w.href;
      stage.classList.add('out');
      clearTimeout(swapT);
      swapT = setTimeout(() => {
        q.innerHTML = quoteHTML(w);
        stage.querySelector('.wr-stage-t').textContent = w.title;
        stage.querySelector('.wr-stage-by').textContent = w.byline.replace(/^by /, '');
        requestAnimationFrame(() => stage.classList.remove('out'));
      }, still ? 0 : 320);
      morphTo(glyphOf(i));
    };
    // Left alone, the room reads through the pieces by itself.
    const idle = () => { clearTimeout(idleT); if (still) return; idleT = setTimeout(function next() { if (run !== roomRun || !room.isConnected) return; if (!hover && !document.hidden) set((on + 1) % P.length); idleT = setTimeout(next, 7000); }, 9000); };
    // Pointing picks a piece only when the pointer itself moves and rests a
    // moment on it: when an entry opens, the ones below shift, and that shift
    // alone (the pointer still) must not pick the next one, or it flickers.
    const toc = room.querySelector('.wr-toc');
    let pickT = 0;
    toc.addEventListener('pointerenter', () => { hover = true; });
    toc.addEventListener('pointerleave', () => { hover = false; clearTimeout(pickT); });
    toc.addEventListener('pointermove', (ev) => {
      if (ev.pointerType !== 'mouse' || (!ev.movementX && !ev.movementY)) return;
      const e = ev.target.closest('.wr-entry');
      clearTimeout(pickT);
      if (!e || +e.dataset.i === on) return;
      pickT = setTimeout(() => { set(+e.dataset.i); idle(); }, 110);
    });
    entries.forEach((e) => e.addEventListener('focus', () => { set(+e.dataset.i); idle(); }));
    // The list scrolls in its own box beside the card (the page holds still
    // until the list's end); scrolling it puts the piece at the top of the
    // list on the card.
    // The thin bar beside the list: its thumb as long as the share of the
    // list in view, and as far down as the list has scrolled.
    const bar = room.querySelector('.wr-bar-t'), wrap = room.querySelector('.wr-toc-wrap');
    const barAt = () => {
      if (!bar || !toc.isConnected) return;
      const sh = toc.scrollHeight, ch = toc.clientHeight;
      wrap.classList.toggle('no-scroll', sh <= ch + 1);
      if (sh <= ch + 1) return;
      const h = Math.max(24, ch * ch / sh);
      bar.style.height = h + 'px';
      bar.style.transform = `translateY(${(toc.scrollTop / (sh - ch)) * (ch - h)}px)`;
    };
    barAt();
    new ResizeObserver(barAt).observe(toc);
    toc.addEventListener('scroll', barAt, { passive: true });
    toc.addEventListener('scroll', () => {
      if (toc.scrollHeight <= toc.clientHeight + 1) return;
      const top = toc.getBoundingClientRect().top, i = entries.findIndex((e) => e.getBoundingClientRect().bottom > top + 24);
      if (i >= 0 && i !== on) { clearTimeout(pickT); set(i); idle(); }
    }, { passive: true });
    makeFields().then(() => { if (run === roomRun) morphTo(glyphOf(0)); });
    // On a phone: a simple index, each piece with its own glyph above it,
    // morphing in from the tree as the piece comes into view.
    if (matchMedia('(max-width: 860px)').matches) {
      const seenG = new IntersectionObserver((es) => es.forEach((en) => {
        if (!en.isIntersecting) return;
        seenG.unobserve(en.target);
        const cv = en.target, k = +cv.dataset.k;
        makeFields().then(() => {
          ensureFields([0, k]);
          const t0 = performance.now();
          const tick = (now) => { if (!cv.isConnected) return; const e = Math.min(1, (now - t0) / 1500), t = e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2; drawMorphHi(cv, 0, k, t, ink(), 1); if (e < 1) requestAnimationFrame(tick); };
          drawMorphHi(cv, 0, 0, 0, ink(), 1); setTimeout(() => requestAnimationFrame(tick), 250);
        });
      }), { threshold: 0.5 });
      entries.forEach((e, i) => { const cv = document.createElement('canvas'); cv.className = 'wr-e-g'; cv.setAttribute('aria-hidden', 'true'); cv.dataset.k = glyphOf(i); e.prepend(cv); seenG.observe(cv); });
    }
    idle();
  }

  // Media: the series, two still to come.
  const MEDIA = [['Reading rooms', ''], ['Good Work Interview Series with Sigil', 'Coming soon'], ['Online Soup', 'Coming soon']];
  const mediaView = () => `<div class="wr-list"><header class="wr-head"><h1>Media</h1></header>
      ${MEDIA.map(([t, d]) => `<div class="wr-item"><span class="wr-title">${esc(t)}</span>${d ? `<span class="wr-dek">${esc(d)}</span>` : ''}</div>`).join('')}</div>`;
  // The footer, on every page: Subscribe (one email line, to the studio's
  // Substack), the glyph and the wordmark.
  const SUBSTACK = 'https://nativestudio.substack.com';
  const footerHTML = (email = true) => `<footer class="lp-footer">${email ? `<form class="lp-ask lp-sub" novalidate><div class="lp-ask-top"><label class="lp-ask-h" for="lp-sub-email">Subscribe</label></div><div class="lp-ask-line"><input id="lp-sub-email" type="email" name="email" autocomplete="email" placeholder="Your email" required spellcheck="false"><button type="submit" class="lp-seal lp-send" aria-label="Subscribe"><span class="lp-send-w" aria-hidden="true">Send</span><canvas class="lp-seal-g" aria-hidden="true"></canvas></button></div></form>` : ''}<div class="lp-foot-logo" role="img" aria-label="Native"><div class="lp-glyph-info" role="tooltip" hidden></div><span class="lp-foot-name" aria-live="polite"></span><canvas class="lp-foot-tree" aria-hidden="true"></canvas><span class="lp-foot-word"></span></div><div class="lp-foot-base"><span></span><span></span></div></footer>`;
  // The studio on X: its logo links there from the phone menu.
  const X_URL = 'https://x.com/nativestudio_';
  const X_MARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
  // The studio's booking page, linked from Contact.
  const CONTACT_URL = 'https://cal.com/team/nativeworks';
  // The inquiry form, on Contact: it goes to Netlify Forms (the "inquiry" form
  // in grid.html), or, if that can't be reached, opens the visitor's email.
  const inquiryForm = () => `<form class="lp-ask lp-inq" name="inquiry" novalidate><div class="inq-grid"><fieldset class="inq-areas"><legend>Area of interest</legend>${INQ_AREAS.map((x) => `<label class="inq-area"><input type="checkbox" name="area" value="${esc(x)}"><span>${esc(x)}</span></label>`).join('')}</fieldset><div class="inq-fields"><label class="inq-f"><span class="inq-l">Name</span><input name="name" autocomplete="name" placeholder="Name"></label><label class="inq-f"><span class="inq-l">Company</span><input name="company" autocomplete="organization" placeholder="Company"></label><label class="inq-f"><span class="inq-l">Email</span><input id="lp-ask-email" type="email" name="email" autocomplete="email" placeholder="Email" required spellcheck="false"></label><label class="inq-f inq-notes"><span class="inq-l">Notes</span><textarea name="notes" rows="1" placeholder="Notes (optional)"></textarea></label></div><button type="submit" class="lp-seal lp-send" aria-label="Submit"><span class="lp-send-w" aria-hidden="true">Submit</span><canvas class="lp-seal-g" aria-hidden="true"></canvas></button></div></form>`;
  // Contact: its own page laid out as About, with its own shape at the top
  // (Contact's glyph): the studio's two emails, a call to book, and the form.
  const contactView = () => `<div class="wr-list ab-page ct-page"><canvas class="lp-emblem pg-emblem" aria-hidden="true"></canvas>
      <header class="wr-head"><h1>Contact</h1></header>
      <div class="ab ab-in ct-in">
        <section><h2>Email</h2><ul class="ab-mail">${INQUIRIES.map((m) => `<li><a href="mailto:${m}">${m}</a></li>`).join('')}</ul></section>
        <section><h2>Book a call</h2><div class="wr-cal ct-cal"></div></section>
      </div></div>`;
  // About: what the studio believes at the top, then who it has worked with,
  // who it is, what it does and where, over its emblems changing shape
  // behind a veil of the page's colour.
  // Each person: their name, their role, and their bio, one paragraph or a
  // list of them ("Belief to come" where it isn't written yet).
  const TEAM = [
    ['Jihad Esmail', 'Founder', [
      'I believe that articulation is the first product. Your work must be downstream of your philosophy, your worldview, your ability to communicate what should be.',
      'I do not believe that work is neutral, that it exists simply to serve demand in the market – and if you believe that, your business will not survive.',
    ]],
    ['Tahreem Rehman', 'Creative Director', [
      'I believe good design is opinionated. It is beautiful, moves businesses forward, and ultimately makes the world a more pleasant place.',
      'My practice is rooted in ruthless iteration in pursuit of clarity, and always asking myself the following questions;',
      // the three questions as one list, a line each
      '1. Is it specific?<br>2. Is it memorable?<br>3. Does it communicate the idea through its form?',
    ]],
  ];
  // Where the studio is, each with the time there now and a small glyph of
  // a plant native to it: Chicago's oak (Illinois's tree), Toronto's
  // trillium (Ontario's flower).
  const PLACES_AT = [['Chicago', 'America/Chicago', 'oak'], ['Toronto', 'America/Toronto', 'trillium']];
  const cityTime = (tz) => new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(new Date());
  let placeClock = 0;
  function watchPlaces(scope = main) {
    const list = scope.querySelectorAll('.ab-places');
    if (!list.length) return;
    makeFields().then(() => {
      ensureFields(PLACES_AT.map(([, , n]) => AT[n]));
      scope.querySelectorAll('.ab-place-g').forEach((cv) => drawMorphHi(cv, AT[cv.dataset.plant], AT[cv.dataset.plant], 0, ink(), 0.5));
    });
    clearInterval(placeClock);
    placeClock = setInterval(() => {
      const t = document.querySelectorAll('.ab-places time[data-tz]');
      if (!t.length) { clearInterval(placeClock); return; }
      t.forEach((el) => { el.textContent = cityTime(el.dataset.tz); });
    }, 15000);
  }
  // What the studio does, in its two forms.
  const SERVICES = [
    ['Writing', ['Narrative Strategy & Positioning', 'Manifestos', 'Annual Report', 'Pillar Essays', 'Product Marketing']],
    ['Design', ['Branding', 'Merchandise', 'Website Design', 'Book Design', 'Art Direction']],
  ];
  // The parts both the About page and the menu show, after the belief.
  const clientsRow = (tag) => `<section class="ab-clients" aria-label="Clients &amp; Collaborations"><${tag}>Clients &amp; Collaborations</${tag}>
          <div class="ab-row">${[0, 1, 2, 3, 4, 5].map((j) => `<div class="lp-slot"><canvas class="lp-client-morph" aria-hidden="true"></canvas><span class="lp-slot-name">${esc(CLIENTS[j].name)}</span></div>`).join('')}</div></section>`;
  const studioParts = (tag) => `${clientsRow(tag)}
        <section><${tag}>Team</${tag}><ul class="ab-team">${TEAM.map(([n, r, b]) => `<li><span class="ab-who">${n}, ${r}</span>${[].concat(b || 'Belief to come.').map((x) => `<span class="soft">${x}</span>`).join('')}</li>`).join('')}</ul></section>
        <section><${tag}>Services</${tag}>${SERVICES.map(([form, list]) => `<div class="ab-service"><p class="ab-service-h">${form}</p><ul>${list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</section>
        <section><${tag}>Locations</${tag}><ul class="ab-places">${PLACES_AT.map(([city, tz, plant]) => `<li><canvas class="ab-place-g" data-plant="${plant}" aria-hidden="true"></canvas><span>${city}</span><time class="soft" data-tz="${tz}">${cityTime(tz)}</time></li>`).join('')}</ul></section>
        <section><${tag}>Inquiries</${tag}><ul class="ab-mail">${INQUIRIES.map((m) => `<li><a href="mailto:${m}">${m}</a></li>`).join('')}</ul></section>`;
  // The four areas a visitor can ask about in the footer form, grouped from SERVICES.
  const INQ_AREAS = ['Narrative & Positioning', 'Annual Reports & Publications', 'Brand Identity', 'Websites', 'Native Artifact', 'Other'];
  const INQUIRIES = ['jihad@native.works', 'tahreem@native.works'];
  // About: its own page laid out as Writing is, with its own shape at the
  // top; what the studio is (every sentence from the home page, in one
  // paragraph, to read again), who it has worked
  // with, who it is, what it does and where.
  function aboutView() {
    return `<div class="wr-list ab-page"><canvas class="lp-emblem pg-emblem" aria-hidden="true"></canvas>
      <header class="wr-head"><h1>About</h1>${[[0, 2], [2, 5], [5, LINES.length]].map(([a, b]) => `<p>${emph(esc(LINES.slice(a, b).join(' ')))}</p>`).join('')}</header>
      <div class="ab ab-in">${studioParts('h2')}</div></div>`;
  }
  // A page's own shape at its top: it grows in from its core, then leans a
  // little toward the next shape and back, slowly, while the page is open.
  let pageRun = 0;
  function pageEmblem(shape) {
    const cv = main.querySelector('.pg-emblem'), run = ++pageRun;
    if (!cv) return;
    makeFields().then(() => {
      // It grows in from its core once, then holds still.
      const t0 = performance.now();
      const tick = (now) => {
        if (run !== pageRun || !cv.isConnected) return;
        const g = Math.min(1, Math.max(0, now - t0) / 1800);
        drawMorph(cv, shape, shape, 0, g * g * (3 - 2 * g));
        if (g < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }
  const articles = new Map();
  // A piece's moving pictures play on their own, muted and looping: each is
  // started as soon as it can play, and if the browser held it back (low
  // power, data saver), again at the visitor's first touch, scroll or key.
  const playQuiet = (v) => { if (!v.paused || !v.hasAttribute('autoplay')) return; v.muted = true; v.playsInline = true; const go = v.play(); if (go) go.catch(() => {}); };
  document.addEventListener('canplay', (e) => { if (e.target.closest?.('.wr-top, .wr-body')) { playQuiet(e.target); if (e.target.closest('.wr-top')) inkVideo(e.target); } }, true);
  // A banner drawn light on a dark ground is redrawn, frame by frame, in the
  // page's own colours: its ground becomes the page and its drawing the
  // text's colour, following light and dark. (The video plays underneath;
  // without WebGL it is left to the blend in grid.css.)
  const rgbOf = (c) => { const m = c.match(/[\d.]+/g) || [0, 0, 0]; return [m[0] / 255, m[1] / 255, m[2] / 255]; };
  function inkVideo(v) {
    if (v.dataset.inked) return; v.dataset.inked = 1;
    const box = v.parentElement, cv = document.createElement('canvas');
    const gl = cv.getContext('webgl', { premultipliedAlpha: false, alpha: false, antialias: false });
    if (!gl) return;
    const sh = (t, src) => { const x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); return x; };
    const pg = gl.createProgram();
    gl.attachShader(pg, sh(gl.VERTEX_SHADER, 'attribute vec2 p; varying vec2 u; void main() { u = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5); gl_Position = vec4(p, 0.0, 1.0); }'));
    gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, 'precision mediump float; varying vec2 u; uniform sampler2D t; uniform vec3 bg; uniform vec3 fg; void main() { vec3 c = texture2D(t, u).rgb; float l = dot(c, vec3(0.299, 0.587, 0.114)); float k = smoothstep(0.06, 0.85, l); gl_FragColor = vec4(mix(bg, fg, k), 1.0); }'));
    gl.linkProgram(pg); if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) return;
    gl.useProgram(pg);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(pg, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((w) => gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE));
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((f) => gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR));
    const uBg = gl.getUniformLocation(pg, 'bg'), uFg = gl.getUniformLocation(pg, 'fg');
    cv.className = 'wr-top-ink'; cv.setAttribute('aria-hidden', 'true'); box.append(cv); box.classList.add('inked');
    const draw = () => {
      if (!cv.isConnected) return;
      const w = Math.min(v.videoWidth, Math.round(cv.clientWidth * devicePixelRatio)), h = Math.round(w * v.videoHeight / v.videoWidth);
      if (w && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      const cs = getComputedStyle(document.documentElement);
      gl.uniform3fv(uBg, rgbOf(cs.backgroundColor)); gl.uniform3fv(uFg, rgbOf(getComputedStyle(box).color));
      if (v.readyState >= 2) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(draw); else requestAnimationFrame(draw);
    };
    draw();
    // (a new colour is drawn at once, even between frames)
    new MutationObserver(() => { if (v.paused && v.readyState >= 2) { const cs = getComputedStyle(document.documentElement); gl.uniform3fv(uBg, rgbOf(cs.backgroundColor)); gl.uniform3fv(uFg, rgbOf(getComputedStyle(box).color)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
  }
  const nudgeQuiet = () => document.querySelectorAll(".wr-top video, .wr-body video").forEach(playQuiet);
  ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach((t) => addEventListener(t, nudgeQuiet, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) nudgeQuiet(); });
  // A source's note: pointing at a linked phrase in a piece sets its note in
  // the margin to the right of the text, level with the line, as plain text.
  let sideNote = null;
  const noteLink = (el) => (el.matches('a[data-note]') ? el : el.previousElementSibling);
  const showNote = (el) => {
    const a = noteLink(el); if (!a?.dataset.note) return;
    const piece = a.closest('.wr-piece'), art = piece?.querySelector('.wr-article');
    if (!art) return;
    const pr = piece.getBoundingClientRect(), ar = art.getBoundingClientRect(), lr = a.getClientRects()[0] || a.getBoundingClientRect();
    const gap = parseFloat(getComputedStyle(document.documentElement).fontSize) * 2.4;
    const room = pr.right - ar.right - gap * 2;
    if (room < 150) return;
    if (!sideNote) { sideNote = document.createElement('p'); sideNote.className = 'wr-note'; sideNote.setAttribute('role', 'note'); }
    sideNote.innerHTML = `<span class="wr-note-n">${a.dataset.fn}</span>${esc(a.dataset.note)}`;
    sideNote.style.left = `${ar.right - pr.left + gap}px`; sideNote.style.top = `${lr.top - pr.top}px`; sideNote.style.width = `${Math.min(room, 260)}px`;
    if (sideNote.parentNode !== piece) piece.append(sideNote);
    requestAnimationFrame(() => sideNote.classList.add('on'));
  };
  const hideNote = () => sideNote?.classList.remove('on');
  const NOTED = '.wr-body a[data-note], .wr-body .wr-fn';
  document.addEventListener('pointerover', (e) => { const a = e.target.closest?.(NOTED); if (a && e.pointerType !== 'touch') showNote(a); });
  document.addEventListener('pointerout', (e) => { if (e.target.closest?.(NOTED)) hideNote(); });
  // On a phone (or wherever the margin is too narrow), a number opens its
  // note under the paragraph it belongs to; again closes it.
  const openNote = (m) => {
    const a = noteLink(m), block = m.closest('p, li, blockquote, figure') || m;
    const was = block.nextElementSibling?.classList.contains('wr-note-in') && block.nextElementSibling.dataset.fn === m.dataset.fn;
    block.parentElement.querySelectorAll(':scope > .wr-note-in').forEach((x) => x.remove());
    document.querySelectorAll('.wr-fn.open').forEach((x) => x.classList.remove('open'));
    if (was) return;
    const n = document.createElement('p'); n.className = 'wr-note-in'; n.dataset.fn = m.dataset.fn;
    n.innerHTML = `<span class="wr-note-n">${m.dataset.fn}</span>${esc(a.dataset.note)} <a href="${a.href}" target="_blank" rel="noopener">Source</a>`;
    block.after(n); m.classList.add('open');
  };
  const narrowNotes = () => matchMedia('(max-width: 1100px), (hover: none)').matches;
  document.addEventListener('click', (e) => { const m = e.target.closest?.('.wr-body .wr-fn'); if (m && narrowNotes()) { e.preventDefault(); openNote(m); } });
  document.addEventListener('keydown', (e) => { const m = e.target.closest?.('.wr-body .wr-fn'); if (m && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (narrowNotes()) openNote(m); else showNote(m); } });
  document.addEventListener('focusin', (e) => { const a = e.target.closest?.(NOTED); if (a && !narrowNotes()) showNote(a); else hideNote(); });
  function writingPiece(href) {
    const w = WRITING.pieces.find((x) => x.href === href);
    if (!w) return writingList();
    const a = articles.get(href);
    const secs = a ? a.sections.map(([id, label]) => `<li><a href="#${id}" data-section="${id}">${label}</a></li>`).join('') : '';
    if (!a) fetch(href).then((r) => r.text()).then((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const body = doc.querySelector('.article-body');
      // The text sits in articles/, so its pictures and links are read from
      // there before its words come into this page; a link to another piece
      // opens it here, at /writing/<name>.
      const from = new URL(href, document.baseURI);
      body?.querySelectorAll('img[src], video[src], video[poster], source[src]').forEach((m) => ['src', 'poster'].forEach((k) => m.hasAttribute(k) && m.setAttribute(k, new URL(m.getAttribute(k), from).href)));
      body?.querySelectorAll('a[href]:not([href^="#"])').forEach((a) => {
        const u = new URL(a.getAttribute('href'), from);
        // (Netlify serves these links without .html, so either form is matched.)
        const bare = (path) => path.replace(/\.html$/, '');
        const p = u.origin === location.origin && WRITING.pieces.find((x) => bare(new URL(x.href, document.baseURI).pathname) === bare(u.pathname));
        if (p) { a.setAttribute('href', '/writing/' + slugOf(p.href)); a.dataset.piece = p.href; } else a.setAttribute('href', u.href);
      });
      // Each picture in a veil of the site's colour, lifted while it's pointed at.
      body?.querySelectorAll('img').forEach((img) => { const v = doc.createElement('span'); v.className = 'tint'; img.replaceWith(v); v.append(img); });
      // A banner marked to sit above the title is lifted out of the text and
      // set over the head instead.
      const top = body?.querySelector('.article-banner-top'); if (top) top.remove();
      // Each source with a note gets its number after the linked words (a
      // picture's link carries the number on the picture's note only).
      let fn = 0;
      body?.querySelectorAll('a[data-note]').forEach((l) => {
        l.dataset.fn = ++fn;
        if (l.querySelector('img')) return;
        const m = doc.createElement('sup'); m.className = 'wr-fn'; m.textContent = fn; m.dataset.fn = fn; m.tabIndex = 0; m.setAttribute('role', 'button'); m.setAttribute('aria-label', `Note ${fn}: ${l.dataset.note}`);
        l.after(m);
      });
      articles.set(href, {
        top: top ? top.outerHTML : '',
        body: body ? body.innerHTML : '',
        sections: [...doc.querySelectorAll('.article-nav li a')].map((x) => [x.getAttribute('href').slice(1), x.textContent]),
      });
      if (state.page === 'writing:' + href) { render(); followSections(); }
    });
    // The title, its line and who wrote it centred at the top, as the home
    // page's words are; the text in the reading column under it; the way
    // back and the sections held at the left.
    return `<div class="wr-piece">
      <aside class="wr-nav"><div class="wr-nav-in"><a class="wr-back" href="/writing" data-page="writing">All writing</a><canvas class="wr-mark" aria-hidden="true"></canvas><ul>${secs}</ul></div></aside>
      <article class="wr-article">${a && a.top ? `<div class="wr-top">${a.top}</div>` : ''}<header class="wr-head"><p class="wr-by-top">${w.byline.replace(/^by /i, 'By <span>')}</span> <i>on ${w.date}</i></p><p class="wr-date">${w.date}</p><h1>${w.title}</h1><p class="wr-dek">${w.dek}</p><p class="wr-meta"><span>${w.byline}</span></p></header>
        <div class="wr-body">${a ? a.body : ''}</div>${a ? `<section class="wr-book"><a class="wr-book-open cal-open" href="${CONTACT_URL}" target="_blank" rel="noopener" aria-expanded="false">Book a call</a><div class="wr-cal" hidden></div></section>` : ''}</article>
    </div>`;
  }

  // Drawing -------------------------------------------------------------
  const root = document.documentElement, main = document.querySelector('.main');
  // Moving to another page, its cells come in one after another down the
  // grid, each line drawing along as it does. The bar along the top stays
  // put between the inner pages.
  let shownPage = null, entering;
  function enter(from) {
    if (from === null || from === state.page) return;
    const stay = from && state.page;
    const cells = [...main.querySelectorAll('.cell')].filter((c) => !(stay && c.closest('.lp-head')));
    cells.forEach((c, i) => c.style.setProperty('--i', Math.min(i, 24)));
    main.classList.add('enter');
    clearTimeout(entering);
    entering = setTimeout(() => main.classList.remove('enter'), 1600);
    if (stay) main.querySelector('.lp-head')?.classList.add('still');
  }
  // The site's colour: the chosen one, or the case study the stage is on.
  function paint() {
    const own = !state.page && step.startsWith('case:') && CASE_COLOURS[step.slice(5)];
    // The inner pages keep the opening's white and Dark olive.
    // The ground stays one faint green-tinted paper the whole way down;
    // bg=change brings back the colours that change from case to case.
    const light = state.bg !== 'change' ? STILL_BG : state.page ? LIGHTS[0] : step.startsWith('line:') && LIGHTS[Math.min(+step.slice(5), LIGHTS.length - 1)];
    const [name, hex, inkHue] = light ? ['Light', light] : (own && (own.startsWith('#') ? ['Brand', own] : PALETTE.find(([n]) => n === own))) || PALETTE[+state.color];
    const t = tones(hex, inkHue);
    if (light) { t.text = hexToRgb(INK); t.soft = hexToRgb(INK_SOFT); }
    if (root.classList.contains('on-light') !== !!light && !root.classList.contains('still')) {
      root.classList.add('dusk');
      clearTimeout(paint.dusk);
      paint.dusk = setTimeout(() => root.classList.remove('dusk'), 7100);
    }
    root.classList.toggle('on-light', !!light);
    root.classList.toggle('bg-still', state.bg !== 'change');
    root.style.setProperty('--bg', hex);
    root.style.setProperty('--bg-trail', hex);
    for (const k of ['lo', 'text', 'soft', 'accent']) root.style.setProperty(`--${k}`, css(t[k]));
    if (typeof morph === 'function' && main.querySelector('.lp-hero > .lp-emblem')) morph(true);
    note.textContent = `${name}. Text contrast ${contrast(t.text, t.base).toFixed(1)}:1, descriptions ${contrast(t.soft, t.base).toFixed(1)}:1.`;
  }
  function render() {
    if (phone.matches) state.work = 'index';
    // A new page always scrolls: an open case, the menu and any glide still
    // under way are let go first.
    glideRun++;
    root.classList.remove('opened', 'gliding', 'menu-open');
    stepping = false; heading = '';
    if (state.page) state.sel = '';
    // An address for a piece that isn't there opens the list instead.
    if (state.page.startsWith('writing:') && !WRITING.pieces.some((x) => x.href === state.page.slice(8))) state.page = 'writing';
    paint();
    const page = state.page;
    // Writing has its own shape, the dandelion; About grows the Native tree.
    if (page === 'writing') { main.innerHTML = topBar() + writingList() + footerHTML(); readingRoom(); }
    else if (page === 'about') { main.innerHTML = topBar() + aboutView() + footerHTML(); pageEmblem(0); makeFields().then(() => watchClients(main, true)); watchPlaces(); }
    else if (page === 'media') { state.page = ''; return render(); }
    else if (page === 'contact') { main.innerHTML = topBar() + contactView() + footerHTML(); pageEmblem(place(7)); setTimeout(() => calMount(main.querySelector('.ct-page .wr-cal'))); }
    else if (page.startsWith('writing:')) { main.innerHTML = topBar() + writingPiece(page.slice(8)) + footerHTML(); markK = -1; requestAnimationFrame(followSections); }
    else {
      const opening = arrived;
      main.innerHTML = letterPage(); arrived = false; formOn.length = 0; if (paraFlow()) para(paraKey(step)); watchSteps(); watchFloats(); watchFoot(); maskData = null; morph(true); sproutAt = -1; sproutStart = 0; sprouting();
      if (fields) { watchMarks(); watchClients(); } footShown = 0; queueFoot(); drawSeal();
      if (folded) drawFoldTree();
      // A link to a case study opens on it.
      const linked = opening && state.sel && main.querySelector(`[data-step="case:${state.sel}"]`);
      if (linked) { heading = linked.dataset.step; requestAnimationFrame(() => { linked.scrollIntoView({ block: 'center' }); show(heading, true); heading = ''; openCase(state.sel); }); }
      // (As an index there is no block to scroll to: the case simply opens.)
      else if (opening && state.sel && WORK.some((w) => w.slug === state.sel)) requestAnimationFrame(() => openCase(state.sel));
    }
    // The footer's glyph and Send on the other pages too.
    if (state.page && main.querySelector('.lp-footer')) { watchFoot(); drawSeal(); }
    // On the home page the scroll comes to rest on each sentence in turn.
    root.classList.toggle('snap', !page);
    root.classList.toggle('can-skip', !page && !folded && riseAt < 0.5 && !workIn);
    // emblem=fill: the morphing shape fills the whole first column, to compare.
    root.classList.toggle('emblem-fill', state.emblem === 'fill');
    // The shape and the words are held small at the top; hero=middle holds
    // them large in the middle of the screen instead, to compare.
    root.classList.toggle('hero-top', state.hero !== 'middle');
    // work=columns: the case studies in two columns of uneven boxes, scrolled
    // through freely, each fading in as it comes up, to compare.
    root.classList.toggle('work-cols', state.work === 'columns');
    root.classList.toggle('work-index', state.work === 'index');
    root.classList.toggle('work-stagger', state.work === 'stagger' || state.work === '');
    // work=split: the words held at the top left, and the case studies in a
    // column down the right, each with its name above and its line below.
    root.classList.toggle('work-split', state.work === 'split');
    root.classList.toggle('flow-para', paraFlow());
    root.classList.toggle('flow-tree', state.flow === 'para-tree');
    const bar = main.querySelector('.lp-head');
    root.style.setProperty('--head-h', `${bar ? bar.offsetHeight : 0}px`);
    queueCyano();
    enter(shownPage);
    shownPage = page;
    syncControls();
    document.querySelectorAll('[data-page]').forEach((l) => {
      if (l.dataset.page && page.split(':')[0] === l.dataset.page) l.setAttribute('aria-current', 'page');
      else l.removeAttribute('aria-current');
    });
    const piece = page.startsWith('writing:') && WRITING.pieces.find((x) => x.href === page.slice(8));
    document.title = piece ? `${piece.title} — Native` : page === 'about' ? 'About — Native' : page === 'writing' ? 'Writing — Native' : page === 'contact' ? 'Contact — Native' : 'Native';
    writeURL();
  }
  // Back and Forward between pages.
  window.addEventListener('popstate', () => {
    const was = state.page;
    Object.assign(state, readURL());
    if (state.page !== was) { render(); window.scrollTo(0, 0); }
  });

  // The pages open in place; a piece's sections scroll within it.
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-page], [data-piece], [data-section]');
    if (!go || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (go.dataset.section) { document.getElementById(go.dataset.section)?.scrollIntoView({ behavior: 'smooth' }); return; }
    state.page = go.dataset.piece ? 'writing:' + go.dataset.piece : go.dataset.page;
    if (!state.page) state.sel = '';
    render();
    window.scrollTo(0, 0);
  });
  // A slow, eased glide down the page, so the emblem has time to change
  // shape on the way; the longer the way, the longer it takes, within reason.
  let glideRun = 0;
  function glideTo(el, then, fixed) {
    // Centred in the screen below the top bar, where the resting points are.
    const head = main.querySelector('.lp-head')?.offsetHeight || 0;
    const r = el.getBoundingClientRect(), from = window.scrollY;
    const to = Math.max(0, from + r.top + r.height / 2 - (window.innerHeight + head) / 2), far = Math.abs(to - from);
    const ms = fixed || Math.min(4200, 1400 + far * 0.45), t0 = performance.now(), run = ++glideRun;
    // The resting points are set aside for the trip, or they'd catch it.
    root.classList.add('gliding');
    const done = () => { root.classList.remove('gliding'); then?.(); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { window.scrollTo(0, to); done(); return; }
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    const tick = (now) => {
      if (run !== glideRun) return;
      const t = Math.min(1, (now - t0) / ms);
      window.scrollTo(0, from + (to - from) * ease(t));
      if (t < 1) requestAnimationFrame(tick); else done();
    };
    requestAnimationFrame(tick);
  }
  // Among the sentences, a scroll moves one sentence at a time, so none is
  // skipped however hard the wheel is spun; it glides there, holds a moment,
  // and only then takes the next. Past the last sentence, the page scrolls
  // as usual.
  let stepping = false, pushed = 0, touchY = null;
  // Whether a scroll this way is one to make a sentence at a time (it is
  // among the sentences, and not off either end of them).
  // The arrow up has nowhere to go from the first sentence.
  function markStepper() {
    document.querySelector('.lp-stepper [data-dir="-1"]')?.setAttribute('aria-disabled', String(step === 'line:0'));
  }
  function steps_(dir) {
    if (state.page || folded || !step.startsWith('line:')) return null;
    const blocks = [...main.querySelectorAll('.lp-step:not(.lp-step-end)')], i = +step.slice(5);
    if (i >= blocks.length || (dir < 0 && i === 0) || (dir > 0 && i === blocks.length - 1)) return null;
    return { blocks, i };
  }
  function nudge(dir, e) {
    const at = steps_(dir);
    if (!at) return;
    const { blocks, i } = at;
    e.preventDefault();
    if (stepping) return;
    stepping = true;
    const to = blocks[i + dir];
    heading = to.dataset.step;
    glideTo(to, () => { heading = ''; show(to.dataset.step); setTimeout(() => { stepping = false; }, 600); }, 900);
  }
  // The tool panels (colours, fonts) scroll on their own, untouched.
  // So do the location card and the specimen card: a swipe in them scrolls
  // them, never the opening behind.
  const inPanel = (e) => e.target.closest?.('.controls, .f-tool, .lp-place, .lp-specimen');
  window.addEventListener('wheel', (e) => {
    if (inPanel(e)) return;
    if (!e.deltaY || !steps_(Math.sign(e.deltaY))) { pushed = 0; return; }
    if (Math.sign(e.deltaY) !== Math.sign(pushed)) pushed = 0;
    pushed += e.deltaY;
    if (Math.abs(pushed) < 30) { if (stepping || Math.abs(pushed) > 0) e.preventDefault(); return; }
    const dir = Math.sign(pushed); pushed = 0;
    nudge(dir, e);
  }, { passive: false });
  window.addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (inPanel(e)) return;
    if (touchY === null) return;
    const dy = touchY - e.touches[0].clientY;
    if (!dy || !steps_(Math.sign(dy))) return;
    if (Math.abs(dy) < 40) { e.preventDefault(); return; }
    touchY = null;
    nudge(Math.sign(dy), e);
  }, { passive: false });

  // A case's link to its site, from inside its block, opens the site
  // rather than the case.
  const visit = (e) => {
    const v = e.target.closest('[data-visit]');
    if (!v) return;
    e.preventDefault(); e.stopPropagation();
    if (v.dataset.visit && v.dataset.visit !== '#') window.open(v.dataset.visit, '_blank', 'noopener');
  };
  document.addEventListener('click', visit, true);
  // Subscribe sends the address to the studio's Substack (its own sign-up,
  // which writes to confirm); an inquiry goes to Netlify Forms, and if that
  // can't be reached, the visitor's own email opens, written to the studio
  // (INQUIRIES) with what they chose and filled in.
  const formPost = (url, data, opts = {}) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString(), ...opts });
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('.lp-ask');
    if (!f) return;
    e.preventDefault();
    const i = f.querySelector('input[type="email"]'), email = i.value.trim(), ok = !!email && i.checkValidity();
    f.classList.toggle('lp-ask-bad', !ok);
    if (!ok) { i.focus(); return; }
    f.classList.add('lp-ask-sent');
    const done = (word) => { f.classList.add('lp-ask-done'); f.querySelector('.lp-send-w').textContent = word; f.querySelectorAll('input, textarea, button').forEach((x) => { x.disabled = true; }); };
    if (f.classList.contains('lp-sub')) {
      formPost(`${SUBSTACK}/api/v1/free`, { email }, { mode: 'no-cors' })
        .then(() => { i.value = ''; i.placeholder = 'Subscribed'; done('Subscribed'); })
        .catch(() => { window.open(`${SUBSTACK}/subscribe?email=${encodeURIComponent(email)}`, '_blank', 'noopener'); f.classList.remove('lp-ask-sent'); });
      return;
    }
    const v = (n) => (f.elements[n]?.value || '').trim();
    const areas = [...f.querySelectorAll('input[name="area"]:checked')].map((x) => x.value);
    formPost('/', { 'form-name': 'inquiry', 'bot-field': '', name: v('name'), company: v('company'), email, areas: areas.join(', '), notes: v('notes') })
      .then((r) => { if (!r.ok) throw new Error(r.status); done('Sent'); })
      .catch(() => {
        const body = [areas.length ? `Interested in: ${areas.join(', ')}` : '', v('name') ? `Name: ${v('name')}` : '', v('company') ? `Company: ${v('company')}` : '', `Reply to: ${email}`, v('notes') ? `\n${v('notes')}` : ''].filter(Boolean).join('\n');
        location.href = `mailto:${INQUIRIES.join(',')}?subject=${encodeURIComponent('Inquiry' + (v('company') ? ' from ' + v('company') : ''))}&body=${encodeURIComponent(body + '\n\n')}`;
        setTimeout(() => f.classList.remove('lp-ask-sent'), 2200);
      });
  });
  // Under each piece, Book a call opens the studio's calendar (cal.com) in
  // place, so no one leaves the site; again closes it. Contact shows it open.
  // Its script loads only the first time it's opened.
  let calN = 0;
  const calLoad = () => {
    if (window.Cal) return;
    (function (C, A, L) { const p = (a, ar) => a.q.push(ar); const d = C.document; C.Cal = C.Cal || function () { const cal = C.Cal; const ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const ns = ar[1]; api.q = api.q || []; if (typeof ns === 'string') { cal.ns[ns] = cal.ns[ns] || api; p(cal.ns[ns], ar); p(cal, ['initNamespace', ns]); } else p(cal, ar); return; } p(cal, ar); }; })(window, 'https://app.cal.com/embed/embed.js', 'init');
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('.cal-open');
    if (!b) return;
    e.preventDefault();
    const box = b.closest('section').querySelector('.wr-cal'), open = box.hidden;
    box.hidden = !open; b.setAttribute('aria-expanded', open);
    if (open) calMount(box);
  });
  // Contact has the calendar there from the start.
  function calMount(box, own = {}) {
    if (!box || box.dataset.on) return;
    box.dataset.on = '1'; box.id = 'wr-cal-' + ++calN;
    calLoad();
    // (The phone's bar hands over its own two colours, the page's reversed.)
    const dim = (col) => { const m = col.match(/\d+(\.\d+)?/g) || []; return col.startsWith('#') ? parseInt(col.slice(1, 3), 16) < 128 : (+m[0] + +m[1] + +m[2]) / 3 < 128; };
    const ns = 'book' + calN, theme = (own.paper ? dim(own.paper) : root.classList.contains('dark')) ? 'dark' : 'light';
    Cal('init', ns, { origin: 'https://cal.com' });
    Cal.ns[ns]('inline', { elementOrSelector: '#' + box.id, calLink: 'team/nativeworks/general-inquiry', config: { layout: 'month_view', theme } });
    // In the site's colours: its paper and its one ink, the days open to
    // book in ink and the rest in the soft colour, with no boxes or lines.
    const cs = getComputedStyle(root), c = (k) => cs.getPropertyValue(k).trim();
    const rgb = (col) => (col.match(/\d+(\.\d+)?/g) || [0, 0, 0]).slice(0, 3).map(Number);
    const between = (a, b, t) => `rgb(${rgb(a).map((v, i) => Math.round(v * t + rgb(b)[i] * (1 - t))).join(', ')})`;
    const paper = own.paper || c('--bg'), ink = own.ink || c('--text'), soft = own.paper ? between(ink, paper, 0.6) : c('--soft');
    const vars = { 'cal-bg': paper, 'cal-bg-subtle': paper, 'cal-bg-muted': paper, 'cal-bg-emphasis': paper, 'cal-bg-inverted': ink, 'cal-text': ink, 'cal-text-emphasis': ink, 'cal-text-subtle': soft, 'cal-text-muted': soft, 'cal-text-inverted': paper, 'cal-border': paper, 'cal-border-subtle': paper, 'cal-border-emphasis': ink, 'cal-border-booker': paper, 'cal-brand': ink, 'cal-brand-emphasis': ink, 'cal-brand-text': paper };
    Cal.ns[ns]('ui', { theme, hideEventTypeDetails: false, layout: 'month_view', cssVarsPerTheme: { light: vars, dark: vars }, styles: { body: { background: 'transparent' } } });
  }
  // Notes start as one line on the rule and grow as the visitor writes.
  document.addEventListener('input', (e) => { const t = e.target; if (t.matches?.('.lp-inq textarea')) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; } });
  // The seal inks in once the address is a whole one.
  document.addEventListener('input', (e) => {
    const f = e.target.closest?.('.lp-ask');
    if (!f) return;
    const i = f.querySelector('input[type="email"]');
    f.classList.remove('lp-ask-bad');
    f.classList.toggle('lp-ask-ready', !!i.value.trim() && i.checkValidity());
  });
  // Send is a fish native to the visitor's place (the region's fish), facing
  // right like an arrow; it morphs in from their first plant as the foot
  // comes into view.
  let sendRun = 0;
  function drawSeal() {
    const run = ++sendRun;
    main.querySelectorAll('.lp-seal-g').forEach((cv) => sealOne(cv, run));
  }
  function sealOne(cv, run, col = ink) {
    makeFields().then(() => {
      if (!cv.isConnected || run !== sendRun) return;
      const from = PLACE ? PLACE[0] : 0, to = PLACE ? PLACE.find((k) => FISH.has(KEY_OF[k])) ?? AT.herring : AT.herring;
      ensureFields([from, to]);
      drawMorphHi(cv, from, from, 0, col(), 1);
      const go = () => {
        const t0 = performance.now();
        const tick = (now) => { if (run !== sendRun || !cv.isConnected) return; const e = Math.min(1, (now - t0) / 1600), t = e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2; drawMorphHi(cv, from, to, t, col(), 1); if (e < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      };
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { drawMorphHi(cv, to, to, 0, col(), 1); return; }
      const seen = new IntersectionObserver(([en]) => { if (!en.isIntersecting) return; seen.disconnect(); setTimeout(go, 300); }, { threshold: 0.6 });
      seen.observe(cv);
    });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.closest?.('[data-visit]')) visit(e); }, true);
  // Straight down to the first case study.
  document.addEventListener('click', (e) => {
    if (e.target.closest('.lp-replay')) { e.preventDefault(); unfold(); return; }
    if (!e.target.closest('[data-to-work]')) return;
    e.preventDefault();
    toWork();
  });
  function toWork() {
    if (state.sel && !state.page) closeCase();
    if (state.page) { state.page = ''; render(); window.scrollTo(0, 0); }
    // Straight to the work, the sentences folded away above it.
    fold();
    // As an index (always, on a phone): straight to its first company.
    const row = main.querySelector('.lp-index .lp-row');
    if (row) {
      heading = 'index'; root.classList.add('gliding');
      window.scrollTo(0, window.scrollY + row.getBoundingClientRect().top - innerHeight * 0.18);
      show(`line:${LINES.length - 1}`);
      requestAnimationFrame(() => { root.classList.remove('gliding'); heading = ''; rise(); });
      return;
    }
    const first = main.querySelector('.st-cols, .lp-float');
    if (!first) return;
    // Straight there, no glide: the first case in the middle of the screen.
    heading = first.dataset.step;
    const r = first.getBoundingClientRect();
    root.classList.add('gliding');
    // The columns: their top just under the bar.
    const head = document.querySelector('.lp-top')?.getBoundingClientRect().bottom || 0;
    window.scrollTo(0, window.scrollY + (first.classList.contains('st-cols') ? r.top - head - 24 : r.top + r.height / 2 - innerHeight / 2));
    if (first.dataset.step) show(first.dataset.step);
    requestAnimationFrame(() => { root.classList.remove('gliding'); heading = ''; rise(); });
  }
  // A case study picked: brought to the middle, the site in its colour, and
  // all its pictures opened over the page, until it's closed.
  function openCase(slug) {
    const p = WORK.find((w) => w.slug === slug);
    if (!p) return;
    state.sel = slug;
    syncPicked();
    let o = main.querySelector('.lp-open');
    if (!o) { o = document.createElement('div'); o.className = 'lp-open'; main.append(o); }
    o.innerHTML = `<button type="button" class="lp-close" data-close aria-label="Close"><span class="x-g" aria-hidden="true"></span></button>${caseHTML(p)}`;
    // On a phone, a Back link at the foot of the case, under its pictures or text.
    o.querySelector('.lp-shown')?.insertAdjacentHTML('beforeend', '<div class="lp-back-wrap"><button type="button" class="lp-back" data-close>Back</button></div>');
    root.classList.add('opened');
    requestAnimationFrame(() => o.classList.add('in'));
    // An essay's paragraphs come up out of the page colour as they scroll in.
    const essay = o.querySelector('.lp-essay');
    if (essay) {
      const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { root: essay.closest('.lp-shown'), rootMargin: '0px 0px -6% 0px' });
      essay.querySelectorAll('p, h3, figure').forEach((el) => seen.observe(el));
    }
  }
  function closeCase() {
    const o = main.querySelector('.lp-open');
    state.sel = '';
    syncPicked();
    root.classList.remove('opened');
    if (o) { o.classList.remove('in'); setTimeout(() => o.remove(), 500); }
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) { closeCase(); return; }
    // On a phone, a tap on the open case anywhere but its pictures, words and
    // links goes back too.
    if (phone.matches && root.classList.contains('opened') && e.target.closest('.lp-open') && !e.target.closest('img, video, figure, canvas, h2, h3, p, li, a, button, .lp-works-info')) { closeCase(); return; }
    const b = e.target.closest('[data-show]');
    if (!b) return;
    const key = 'case:' + b.dataset.show, host = b.closest('[data-step]');
    if (host && step !== key) { heading = key; glideTo(host, () => { heading = ''; show(key); }); }
    openCase(b.dataset.show);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.sel) closeCase(); });

  // Controls: the colour, and a link to it -------------------------------
  const panel = document.querySelector('.controls'), note = panel.querySelector('.c-note');
  // The colour panel is put away; tool=1 brings it back to work with.
  panel.hidden = state.tool !== '1';
  const swatches = panel.querySelector('.c-swatches');
  swatches.innerHTML = PALETTE.map(([n, hex], i) => `<button type="button" data-v="${i}" title="${n}" aria-label="${n}" style="background: ${hex}"></button>`).join('');
  swatches.addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]');
    if (!b) return;
    state.color = b.dataset.v;
    render();
  });
  function syncControls() {
    swatches.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === state.color));
  }
  const toggle = panel.querySelector('.c-toggle');
  // Minimised to a small tab, and kept that way across reloads.
  const setClosed = (closed) => {
    panel.toggleAttribute('data-closed', closed);
    toggle.setAttribute('aria-expanded', !closed);
    try { localStorage.setItem('grid-controls-closed', closed ? '1' : ''); } catch {}
  };
  const flip = () => setClosed(!panel.hasAttribute('data-closed'));
  try { if (localStorage.getItem('grid-controls-closed')) setClosed(true); } catch {}
  toggle.addEventListener('click', flip);
  document.addEventListener('keydown', (e) => { if (e.key === 'g' && !e.metaKey && !e.ctrlKey && e.target.tagName !== 'INPUT') flip(); });
  panel.querySelector('.c-copy').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Copied'; }
    catch { e.target.textContent = 'Copy from the address bar'; }
    setTimeout(() => { e.target.textContent = 'Copy link to this'; }, 1600);
  });

  // The pages in one thin row along the very top, spread from edge to edge
  // in a faded grey, held there as the page scrolls.
  const topNav = document.createElement('nav');
  topNav.className = 'lp-top'; topNav.setAttribute('aria-label', 'Site');
  // Each page has its own glyph from the site's shapes: the tree, an olive
  // branch, the fern (as on About), the dandelion (as on Writing), maple
  // seeds, river stones.
  const g = (k) => `<span class="nav-g" data-g="${k}" aria-hidden="true"></span>`;
  topNav.innerHTML = `<span class="lp-side"><a href="/" data-page="" class="lp-home" aria-label="Native, home"><span class="nav-home" aria-hidden="true"></span></a><a href="#" data-to-work>${g(1)}Work</a><a href="/about" data-page="about">${g(2)}About</a></span><span class="lp-side"><a href="/writing" data-page="writing">${g(6)}Writing</a><a class="nav-soon" role="link" aria-disabled="true" tabindex="0" aria-describedby="nav-soon-media">${g(4)}Media<span class="soon-w" id="nav-soon-media">Coming soon</span></a><a href="/contact" data-page="contact">${g(7)}Contact</a><a href="${X_URL}" target="_blank" rel="noopener" class="lp-x-m" aria-label="Native on X">${X_MARK}</a></span>`;
  // On a phone the pages fold away behind one small glyph at the top right:
  // three lines, as a menu's mark, that keep turning into three reeds, three
  // twigs, three pods, three flat stones, three ripples, three willow leaves.
  const menuBtn = document.createElement('button');
  menuBtn.type = 'button'; menuBtn.className = 'lp-menu'; menuBtn.setAttribute('aria-label', 'Menu'); menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.innerHTML = '<canvas aria-hidden="true"></canvas>';
  // Along the top on a phone: where the viewer is and the time there at the
  // left (once they've let the site know), and the menu's glyph at the right. On a wide screen only the middle
  // shows, in the gap between the two halves of the pages.
  const bar = document.createElement('div');
  bar.className = 'lp-bar';
  bar.innerHTML = '<span class="lp-mid"></span><span class="lp-where" hidden data-ask-place role="button" tabindex="0" aria-label="See glyphs native to where you are"><span class="lp-where-name"></span><time class="lp-where-time"></time></span>';
  bar.append(menuBtn);
  bar.querySelector('.lp-mid').append(bar.querySelector('.lp-where'));
  topNav.prepend(bar);
  let whereClock = 0;
  function showWhere() {
    const w = bar.querySelector('.lp-where');
    clearInterval(whereClock);
    // Not allowed (yet): a plain "Location" stands in its place, to click and allow any time.
    if (!PLACE) { w.querySelector('.lp-where-name').textContent = 'Location'; w.querySelector('.lp-where-time').textContent = ''; w.classList.add('lp-where-unset'); w.hidden = false; return; }
    w.classList.remove('lp-where-unset');
    const name = (placeName || REGIONS[placeKey][0]).replace(/^the /, '');
    w.querySelector('.lp-where-name').textContent = name[0].toUpperCase() + name.slice(1);
    const t = w.querySelector('.lp-where-time'), fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => { t.textContent = fmt.format(new Date()); };
    tick(); whereClock = setInterval(tick, 1000);
    w.hidden = false;
  }
  const setMenu = (open) => { root.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', String(open)); };
  menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  topNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  cycleGlyph(menuBtn.querySelector('canvas'), () => (root.classList.contains('nav-dark') && !root.classList.contains('menu-open') ? CREAM : root.classList.contains('on-light') || root.classList.contains('at-foot') || root.classList.contains('menu-open') ? GLYPH_GREEN : getComputedStyle(menuBtn).color), 0, ['reeds', 'twigs', 'pods', 'flatStones', 'ripples', 'willow'].map((n) => AT[n]), 0.6);
  document.body.append(topNav);
  // A thin banner above the top bar: five projects the studio would love to
  // start. Clicked, a panel drops down from it with the five (Escape, a click
  // outside it or the banner again closes it).
  const PROJECTS = [
    ['Open a business in your browser.', 'A playable website where you launch a bakery, dental practice, machine shop, or some other business, and navigate the decisions that determine whether it survives in the age of AI.'],
    ['The software factory.', 'Essays and interviews exploring how exceptional engineers and teams use agents, factories, and swarms to build better software, faster.'],
    ['A computer store for the next computer.', 'A neighborhood pop-up where people can try personal AI, explore local models, and get their computers set up. Part retail experience, part brand campaign.'],
    ['What makes a good data center?', 'A research project and microsite exploring the technology and policy that could make data centers welcome neighbors.'],
    ['A year of working differently.', 'An annual report tracing how a fast-moving company’s workflows changed over a year: the tools it adopted, the habits it abandoned, and how its teams learned to ship and adapt.'],
  ];
  const banner = document.createElement('button');
  banner.type = 'button'; banner.className = 'lp-banner'; banner.setAttribute('aria-expanded', 'false'); banner.setAttribute('aria-controls', 'lp-projects');
  banner.textContent = 'Five projects we’d love to start';
  const projects = document.createElement('div');
  projects.className = 'lp-projects'; projects.id = 'lp-projects'; projects.setAttribute('role', 'region'); projects.setAttribute('aria-label', 'Five projects we’d love to start');
  projects.innerHTML = `<div class="lp-projects-in"><p class="lp-projects-h">A selection of projects we’d love to start before the year ends:</p><ol>${PROJECTS.map(([t, d]) => `<li><strong>${esc(t)}</strong> ${esc(d)}</li>`).join('')}</ol><p class="lp-projects-end">…if any of these resonate, <a href="${CONTACT_URL}" target="_blank" rel="noopener">reach out</a>! Let’s bring it to life for your business.</p><form class="lp-ask lp-projects-ask" novalidate><input type="hidden" name="notes" value="From the five projects banner"><div class="lp-ask-top"><label class="lp-ask-h" for="lp-projects-email">Inquire</label></div><div class="lp-ask-line"><input id="lp-projects-email" type="email" name="email" autocomplete="email" placeholder="Your email" required spellcheck="false"><button type="submit" class="lp-seal lp-send" aria-label="Send"><span class="lp-send-w" aria-hidden="true">Send</span><canvas class="lp-seal-g" aria-hidden="true"></canvas></button></div></form><button type="button" class="lp-projects-close">Close</button></div>`;
  document.body.prepend(projects); document.body.prepend(banner);
  root.classList.add('has-banner');
  const setProjects = (open) => {
    root.classList.toggle('projects-open', open); banner.setAttribute('aria-expanded', String(open)); projects.inert = !open;
    // the Send fish morphs in once the panel is down (as in the footer)
    if (open && !projects.dataset.seal) { projects.dataset.seal = 1; sealOne(projects.querySelector('.lp-seal-g'), sendRun, () => getComputedStyle(projects).color); }
    if (!open && projects.contains(document.activeElement)) banner.focus();
  };
  projects.querySelector('.lp-projects-close').addEventListener('click', () => setProjects(false));
  setProjects(false);
  banner.addEventListener('click', () => setProjects(!root.classList.contains('projects-open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('projects-open')) { setProjects(false); banner.focus(); } });
  document.addEventListener('click', (e) => { if (root.classList.contains('projects-open') && !e.target.closest('.lp-projects, .lp-banner')) setProjects(false); });
  // How to see the work: as it is (one at a time, scrolled through) or as
  // an index. Shown along the bottom once the work is on screen.
  const viewSwitch = document.createElement('div');
  viewSwitch.className = 'lp-view'; viewSwitch.setAttribute('role', 'group'); viewSwitch.setAttribute('aria-label', 'View the work');
  viewSwitch.innerHTML = '<button type="button" data-view="">Scroll</button><button type="button" data-view="index">Index</button>';
  document.body.append(viewSwitch);
  const skip = document.createElement('button');
  skip.type = 'button'; skip.className = 'lp-skip'; skip.textContent = 'Skip';
  skip.addEventListener('click', () => toWork());
  document.body.append(skip);
  // Above Skip while the sentences play: an arrow up to the sentence before
  // and one down to the next, instead of scrolling. Down from the last
  // sentence goes on to the work.
  const stepper = document.createElement('div');
  stepper.className = 'lp-stepper'; stepper.setAttribute('role', 'group'); stepper.setAttribute('aria-label', 'Sentences');
  // Each arrow is a glyph: the leaf of broadleaf arrowhead, Sagittaria
  // latifolia, a Great Lakes wetland plant whose leaf is an arrow, its blade
  // pointed, two lobes swept back at the base, on a long stalk; its veins run
  // from the stalk into the tip and each lobe. Drawn once, worn as a mask so
  // it takes the button's colour.
  const arrowLeaf = (() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 200; const c = cv.getContext('2d'); c.scale(2, 2); c.fillStyle = '#000';
    c.beginPath(); c.moveTo(50, 4);
    c.bezierCurveTo(58, 14, 67, 30, 68, 46); c.bezierCurveTo(70, 58, 75, 67, 81, 75); c.bezierCurveTo(72, 70, 62, 62, 53, 57);
    c.lineTo(47, 57); c.bezierCurveTo(38, 62, 28, 70, 19, 75); c.bezierCurveTo(25, 67, 30, 58, 32, 46); c.bezierCurveTo(33, 30, 42, 14, 50, 4);
    c.closePath(); c.fill();
    stem(c, [[50, 54], [50.6, 76], [50, 97]], 3.4);
    cut(c, () => {
      sline(c, [[50, 54], [50, 9]], 1.1);
      for (const s of [-1, 1]) { sline(c, [[50, 55], [50 + s * 14, 61], [50 + s * 26, 70]], 0.9); sline(c, [[50, 52], [50 + s * 10, 34], [50 + s * 4, 12]], 0.6); sline(c, [[50, 53], [50 + s * 15, 46], [50 + s * 16, 30]], 0.55); }
    });
    return cv.toDataURL();
  })();
  const stepArrow = (dir) => `<span class="step-g${dir > 0 ? ' down' : ''}" aria-hidden="true" style="--leaf: url(${arrowLeaf})"></span>`;
  stepper.innerHTML = `<button type="button" data-dir="-1" aria-label="Previous">${stepArrow(-1)}</button><button type="button" data-dir="1" aria-label="Next">${stepArrow(1)}</button>`;
  stepper.addEventListener('click', (e) => {
    const b = e.target.closest('[data-dir]');
    if (!b) return;
    const dir = +b.dataset.dir;
    if (steps_(dir)) nudge(dir, e);
    else if (dir > 0 && !stepping) toWork();
  });
  document.body.append(stepper);
  // On a phone, a small square floating at the bottom right once the visitor
  // scrolls: "Find your believers", to Contact.
  // Tapped, the bar grows up the screen and becomes the studio's calendar
  // (cal.com), in the bar's own colours; Close folds it back to the bar.
  const believers = document.createElement('div');
  believers.className = 'lp-believers';
  believers.innerHTML = '<div class="lb-top"><button type="button" class="lb-w" aria-expanded="false">Find your believers</button><button type="button" class="lb-x">Close</button></div><div class="lb-cal wr-cal"></div>';
  document.body.append(believers);
  const believersOpen = (on) => {
    if (on === root.classList.contains('believers-open')) return;
    if (on) { const cs = getComputedStyle(believers); calMount(believers.querySelector('.lb-cal'), { paper: cs.backgroundColor, ink: cs.color }); }
    root.classList.toggle('believers-open', on);
    believers.querySelector('.lb-w').setAttribute('aria-expanded', String(on));
  };
  believers.querySelector('.lb-w').addEventListener('click', () => believersOpen(!root.classList.contains('believers-open')));
  believers.querySelector('.lb-x').addEventListener('click', () => believersOpen(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') believersOpen(false); });
  addEventListener('popstate', () => believersOpen(false));
  // On the home page only once the opening is behind the visitor (scrolled
  // past or skipped, when it folds away); on the other pages once they scroll.
  // It steps away once the footer comes into view (the footer has its own email line).
  markBelievers = () => { const ft = main.querySelector('.lp-footer'), atFoot = !!ft && ft.getBoundingClientRect().top < innerHeight - 40; root.classList.toggle('show-believers', scrollY > innerHeight * 0.4 && (!!state.page || folded) && !atFoot); };
  addEventListener('scroll', markBelievers, { passive: true }); markBelievers();
  markStepper();
  const markView = () => viewSwitch.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === (state.work === 'index' ? 'index' : ''))));
  viewSwitch.addEventListener('click', (e) => {
    const b = e.target.closest('[data-view]');
    if (!b || b.dataset.view === (state.work === 'index' ? 'index' : '')) return;
    state.work = b.dataset.view;
    // Chosen, the index's logos morph in again from wisps.
    if (state.work === 'index') marks.forEach((m) => { m.grow = 0; m.slow = true; });
    render(); markView();
    const first = main.querySelector('.lp-index, .st-cols, .lp-float');
    if (first) {
      heading = first.dataset.step || 'index';
      root.classList.add('gliding');
      window.scrollTo(0, window.scrollY + first.getBoundingClientRect().top - (state.work === 'index' ? 0 : innerHeight * 0.1));
      show(`line:${LINES.length - 1}`);
      requestAnimationFrame(() => { root.classList.remove('gliding'); heading = ''; rise(); });
    }
  });
  markView();
  // The glyphs are drawn once into a mask and filled with the link's own
  // colour, so they fade and change colour with it for free. Pointed at,
  // a glyph leans part way into the next shape and back.
  const navCv = document.createElement('canvas');
  // (saved as a picture in the background, toBlob, rather than toDataURL,
  // which holds the page up while it encodes)
  const navPaint = (el, k, t, gr) => {
    drawMorph(navCv, k, nextIn(k), t, gr);
    const seq = (el.paintSeq = (el.paintSeq || 0) + 1);
    navCv.toBlob((b) => {
      if (!b || seq !== el.paintSeq) return;
      const url = URL.createObjectURL(b);
      el.style.setProperty('--g', `url(${url})`);
      if (el.paintUrl) URL.revokeObjectURL(el.paintUrl);
      el.paintUrl = url;
    });
  };
  makeFields().then(() => {
    // Home, in the top left corner: the tree, small, in the links' colour.
    const home = topNav.querySelector('.nav-home');
    if (home) {
      drawMorph(navCv, 0, 0, 0, 1); home.style.setProperty('--g', `url(${navCv.toDataURL()})`);
      // The tree turns through the glyphs native to the visitor and back, in the links' colour.
      const link = home.closest('.lp-home'), cv = document.createElement('canvas');
      cv.className = 'nav-home-cv'; cv.setAttribute('aria-hidden', 'true'); cv.dataset.plain = '1';
      link.append(cv); link.classList.add('has-cv');
      cycleGlyph(cv, () => getComputedStyle(link).color, 0, null, 0.55);
    }
    topNav.querySelectorAll('.nav-g').forEach((el, i) => {
      const t0 = performance.now() + 300 + i * 160;
      Object.defineProperty(el, 'k', { get: () => place(+el.dataset.g) });
      const grow = (now) => {
        const u = Math.min(1, Math.max(0, now - t0) / 1200);
        if (now >= t0) navPaint(el, el.k, 0, u * u * (3 - 2 * u));
        if (u < 1) requestAnimationFrame(grow);
      };
      requestAnimationFrame(grow);
      const host = el.parentElement;
      let to = 0, at = 0, raf = 0;
      const lean = () => {
        at += (to - at) * 0.14;
        if (Math.abs(to - at) < 0.004) at = to;
        navPaint(el, el.k, at, 1);
        raf = at === to ? 0 : requestAnimationFrame(lean);
      };
      host.addEventListener('pointerenter', () => { to = 0.35; if (!raf) raf = requestAnimationFrame(lean); });
      host.addEventListener('pointerleave', () => { to = 0; if (!raf) raf = requestAnimationFrame(lean); });
    });
  });
  // Plants from where the viewer is, asked once, in the middle of the screen
  // before anything else. Allowing it reads only the device's time zone (nothing is sent
  // anywhere), which gives the country and its part of the world; the answer
  // is kept for the next visit. ?place=eastAsia (or any region) previews
  // one, and ?place=ask asks again.
  const PLACE_KEY = 'native-place-3';
  // A region that spans several parts of the world is named for the visitor's
  // own part, by country (the same glyphs either way).
  const PART_NAMES = {
    northernEurope: [['Northern Europe', 'NO SE FI DK IS FO AX EE LV LT'], ['Western Europe', 'GB IE FR BE NL LU DE GG JE IM'], ['Central and Eastern Europe', 'PL CZ SK HU BY UA RU MD RO']],
  };
  const partName = (region, cc) => (PART_NAMES[region] || []).find(([, codes]) => cc && codes.split(' ').includes(cc))?.[0] || '';
  const keptPlace = (() => { try { return JSON.parse(localStorage.getItem(PLACE_KEY) || 'null'); } catch { return null; } })();
  const previewPlace = new URLSearchParams(SEARCH).get('place');
  if (REGIONS[previewPlace]) setPlace(previewPlace);
  else if (keptPlace?.region && previewPlace !== 'ask') { setPlace(keptPlace.region); placeName = keptPlace.name || partName(keptPlace.region, keptPlace.cc); }
  showWhere();
  function repaintPlace() {
    if (!fields) return;
    const hero = main.querySelector('.lp-hero > .lp-emblem');
    if (hero) drawMain(hero, shown_k);
    topNav.querySelectorAll('.nav-g').forEach((el) => navPaint(el, el.k, 0, 1));
  }
  // The card, asked two seconds after a first visit, or any time by
  // clicking the place and time at the top.
  if (previewPlace === 'ask' || (!keptPlace && !REGIONS[previewPlace])) askPlace(3000);
  document.addEventListener('click', (e) => { if (e.target.closest('[data-ask-place]')) { e.preventDefault(); askPlace(0); } });
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('[data-ask-place]')) { e.preventDefault(); askPlace(0); } });
  function askPlace(wait) {
    if (document.querySelector('.lp-place')) return;
    const ask = document.createElement('div');
    ask.className = 'lp-place'; ask.setAttribute('role', 'dialog'); ask.setAttribute('aria-modal', 'true'); ask.setAttribute('aria-labelledby', 'lp-place-say');
    ask.innerHTML = '<div class="lp-place-in"><canvas class="lp-place-g" aria-hidden="true"></canvas><p class="lp-place-say" id="lp-place-say">See glyphs native to where you are</p><div class="lp-place-do"><button type="button" data-place="yes">Allow</button><button type="button" data-place="no">No thanks</button></div></div>';
    document.body.append(ask);
    // It fades in three seconds after the page opens.
    setTimeout(() => { ask.classList.add('on'); root.classList.add('asking'); ask.querySelector('[data-place="yes"]')?.focus({ preventScroll: true }); }, wait || 30);
    cycleGlyph(ask.querySelector('.lp-place-g'), () => GLYPH_GREEN);
    // The place table is fetched as soon as the card is made, so Allow answers at once.
    const zonesP = fetch('assets/places.json').then((r) => r.json()).catch(() => ({}));
    // While the question is read, the region's glyphs are worked out in a quiet
    // moment, so Allow has nothing heavy left to do when it's pressed.
    zonesP.then((zones) => {
      const r = (zones[Intl.DateTimeFormat().resolvedOptions().timeZone] || '').split(' ')[1];
      if (!REGIONS[r]) return;
      const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300));
      idle(() => makeFields().then(() => ensureFields(REGIONS[r][1].split(' ').map((x) => AT[x]))));
    });
    const keep = (v) => { try { localStorage.setItem(PLACE_KEY, JSON.stringify(v)); } catch {} };
    const bye = (ms) => setTimeout(() => { ask.classList.remove('on'); root.classList.remove('asking'); setTimeout(() => ask.remove(), 900); }, ms);
    ask.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const out = ask.querySelector('[data-place="no"], [data-place="go"]'); if (out) out.click(); else bye(0); } });
    ask.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-place], [data-region]');
      if (!b) return;
      if (b.dataset.place === 'go') { bye(0); return; }
      if (b.dataset.place === 'no') { ask.querySelector('.lp-place-do').remove(); keep({ region: '' }); bye(0); showWhere(); return; }
      // Choose another region (the time zone can't tell Seattle from
      // California, or a VPN from home): every region, by name.
      if (b.dataset.place === 'pick') { pickRegion(); return; }
      if (b.dataset.region) { showRegion(b.dataset.region, '', b.dataset.name || ''); return; }
      // Allowed: the question fades out while the place is looked up, then the
      // card grows from its size to the list's, and the list comes in.
      let hit = '';
      try { const zones = await zonesP; hit = zones[Intl.DateTimeFormat().resolvedOptions().timeZone] || ''; } catch {}
      const [cc = '', region = ''] = hit.split(' ');
      if (!REGIONS[region]) { pickRegion(); return; }
      showRegion(region, cc);
    });
    // The card's contents change in one motion: what was there stays where it
    // was and fades as the card eases to the new contents' size, the new ones
    // held at their final width so nothing rewraps as it grows.
    function morphCard(html) {
      const card = ask.querySelector('.lp-place-in');
      const from = card.getBoundingClientRect();
      const ghost = document.createElement('div'); ghost.className = 'lp-place-ghost';
      ghost.style.cssText = `position:absolute;left:0;top:0;width:${from.width}px;height:${from.height}px;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none`;
      while (card.firstChild) ghost.append(card.firstChild);
      card.classList.add('shown');
      card.innerHTML = html;
      const to = card.getBoundingClientRect();
      card.style.position = 'relative'; card.append(ghost);
      const held = [...card.querySelectorAll(':scope > .lp-place-say, :scope > .lp-place-set, :scope > .lp-place-regions')];
      held.forEach((el) => { el.style.width = el.getBoundingClientRect().width + 'px'; el.style.flex = 'none'; });
      card.style.width = from.width + 'px'; card.style.height = from.height + 'px'; card.style.overflow = 'hidden';
      void card.offsetWidth;
      card.classList.remove('growing'); void card.offsetWidth;
      card.classList.add('growing'); ghost.classList.add('out');
      card.style.width = to.width + 'px'; card.style.height = to.height + 'px';
      clearTimeout(card.settle);
      card.settle = setTimeout(() => { ghost.remove(); card.classList.remove('growing'); card.style.width = card.style.height = card.style.overflow = card.style.position = ''; held.forEach((el) => { el.style.width = el.style.flex = ''; }); }, 950);
      return card;
    }
    function pickRegion() {
      const name = (k) => { const n = REGIONS[k][0]; return n.charAt(0).toUpperCase() + n.slice(1); };
      const choices = Object.keys(REGIONS).flatMap((k) => (PART_NAMES[k] ? PART_NAMES[k].map(([nm]) => [k, nm]) : [[k, '']]));
      const current = (k, nm) => k === placeKey && (!nm || nm === placeName);
      const card = morphCard(`<p class="lp-place-say" id="lp-place-say">Choose a region</p><ul class="lp-place-regions">${choices.map(([k, nm]) => `<li><button type="button" data-region="${k}"${nm ? ` data-name="${esc(nm)}"` : ''}${current(k, nm) ? ' aria-current="true"' : ''}>${esc(nm || name(k))}</button></li>`).join('')}</ul>`);
      card.querySelector('[data-region]')?.focus({ preventScroll: true });
    }
    // The ten they will be seeing, each named under it, then on to the site
    // (or to choose another region).
    async function showRegion(region, cc, picked = '') {
      placeName = picked || partName(region, cc);
      keep({ region, cc, name: picked });
      setPlace(region); await makeFields(); showWhere();
      // The rest of the page takes the new glyphs once the card has finished moving.
      setTimeout(() => { repaintPlace(); queueCyano(); drawSeal(); }, 1500);
      const card = morphCard(`<p class="lp-place-say" id="lp-place-say">Glyphs native to ${esc(placeName || REGIONS[region][0])}</p><ul class="lp-place-set">${REGIONS[region][1].split(' ').map((n, i) => `<li style="--i:${i}"><canvas aria-hidden="true"></canvas><span>${esc(plantName(n))}</span></li>`).join('')}</ul><div class="lp-place-do"><button type="button" data-place="go">Continue</button><button type="button" data-place="pick">Choose a different region</button></div>`);
      // Each grows in out of its core, one after another.
      const t0 = performance.now() + 350, cvs = [...card.querySelectorAll('.lp-place-set canvas')];
      const grow = (now) => {
        if (!card.isConnected || !cvs[0].isConnected) return;
        let more = false;
        cvs.forEach((cv, i) => { const u = Math.min(1, Math.max(0, (now - t0 - i * 80) / 1000)); if (u < 1) more = true; if (cv.u !== u) { cv.u = u; drawMorph(cv, PLACE[i], PLACE[i], 0, 1 - Math.pow(1 - u, 3)); } });
        if (more) requestAnimationFrame(grow);
      };
      requestAnimationFrame(grow);
      card.querySelector('[data-place="go"]').focus({ preventScroll: true });
    }
  }
  // Palettes to try (the glyphs never green): each is paper, ink, soft ink, nav, glyph,
  // clay (the Trusted by ground), cream, soft cream, haze, card.
  const PALETTES = [
    // The default: icy lavender paper, cool near-black glyphs and text.
    ['Glacier', '#e7eaf3', '#0a0d12', '#3c4148', '#0a0d12', '#0a0d12', '#0c1116', '#e7eaf3', '#b5bccb', '#9aa6c4', '#f4f6fa'],
    // Glacier 2, from the blue colour field (a deep navy block over a middle
    // blue and a chalk white one, all on a blue ground): the blue ground
    // with chalk-white glyphs and words, Trusted by on the navy.
    ['Glacier 2', '#2f4a92', '#e6e9f4', '#a9b6d9', '#e6e9f4', '#e3e7f3', '#18224f', '#e6e9f4', '#9fb0d8', '#5f7cc6', '#3a57a0'],
    // Glacier 2 turned light: the chalk white as paper, navy glyphs, Trusted by on the blue.
    ['Glacier 2, light', '#dfe3f0', '#141c42', '#3e4a74', '#141c42', '#1d2a5e', '#2f4a92', '#e6e9f4', '#a9b6d9', '#5f7cc6', '#eef1f8'],
    // From the red and green colour field: oxblood, a lit red, a deep green
    // and a blue at the edge. The glyphs are never the green.
    ['Field, oxblood', '#5a0f12', '#f2e6dc', '#c9a9a2', '#f2e6dc', '#ff4a32', '#0e3a2b', '#f2e6dc', '#a9c2b6', '#2f5bd0', '#66161a'],
    ['Field, green ground', '#0e3a2b', '#f1e7dc', '#a9c2b6', '#f1e7dc', '#ff4a32', '#5a0f12', '#f2e6dc', '#c9a9a2', '#2f5bd0', '#134634'],
    ['Field, light', '#efe6de', '#2a0b0d', '#6e4b4a', '#2a0b0d', '#9a1414', '#0e3a2b', '#f2e6dc', '#a9c2b6', '#2f5bd0', '#f7f1ec'],
    ['Earth', '#f3eadb', '#3b2318', '#7a5c48', '#4a2a1c', '#7a3519', '#3a2117', '#f7ecd8', '#d8bfa4', '#c98a42', '#fbf6ec'],
    ['Terracotta & bone', '#f4ece1', '#2f1d16', '#7d6556', '#3f2219', '#b04a2a', '#4a2318', '#f8efe3', '#dcc0a8', '#d9824f', '#fbf7f1'],
    ['Ochre & ink', '#f5ecd6', '#2b2118', '#6f604c', '#3a2c1f', '#a8741a', '#2e2419', '#f7eed9', '#d8c49c', '#d6a03c', '#fcf8ee'],
    ['Sienna dusk', '#efe4d6', '#3a1f1a', '#806155', '#4a2820', '#8f3b2b', '#2d1714', '#f5e9dc', '#d6b8a6', '#c4744f', '#f9f3ec'],
    ['Adobe', '#f1e3d3', '#4a2b20', '#8a6a5c', '#5a3326', '#c0623f', '#5a2f22', '#f8ece0', '#e2c3ad', '#e09a6c', '#fbf5ee'],
    ['Walnut & sand', '#efe6d8', '#2a1d15', '#74604f', '#3a2a1e', '#5e3a22', '#241811', '#f3eadb', '#d3bfa6', '#b98a5a', '#faf6ef'],
    ['Rust & linen', '#f2ebe2', '#332019', '#7b675b', '#45281d', '#9c3d1f', '#3d1d12', '#f7f0e7', '#dcc4b2', '#cf6b3a', '#fbf8f4'],
    ['Clay & plum', '#f1e8e2', '#3a2026', '#806670', '#4a2a32', '#7a2f3b', '#2f1820', '#f6ece8', '#d8bcc0', '#b8656d', '#fbf7f5'],
    ['Desert rose', '#f4e7e1', '#43282a', '#8a6d6b', '#553436', '#b45f58', '#4b2a2a', '#f8eeea', '#e0c2bd', '#d99a8a', '#fcf7f5'],
    ['Umber & gold', '#f2ead8', '#2d2216', '#776650', '#3d2f1f', '#8a5a1e', '#2a1f14', '#f6eedc', '#d9c7a4', '#c99a4b', '#fbf8ef'],
    ['Charcoal & copper', '#efebe6', '#24201d', '#6e6760', '#332d29', '#9a5232', '#221c19', '#f4f0eb', '#d4cbc3', '#c27a52', '#f9f7f4'],
    ['Tobacco', '#ede2d0', '#33241a', '#7a6550', '#43301f', '#6e4423', '#2a1c12', '#f2e8d8', '#d6c2a6', '#b88550', '#f9f4ec'],
    // From the sage envelope: green paper with black type and black glyphs,
    // and Trusted by on black with sage logos.
    ['Envelope', '#7ba793', '#0f1210', '#22302a', '#0f1210', '#0f1210', '#050506', '#8fb8a4', '#6f9584', '#4d7564', '#8db3a0'],
    ['Envelope, pale', '#c9dccf', '#101311', '#3a4a42', '#101311', '#101311', '#050506', '#a9cbb9', '#7da08d', '#7ba793', '#e2ece5'],
    // From the trainer: powder blue, butter, dusty rose, slate and plum.
    ['Trainer', '#b9cdd6', '#2e2228', '#4d4652', '#2e2228', '#a5525e', '#3b5d72', '#f3e7b5', '#d9c3c8', '#d9909a', '#d5e2e8'],
    // From the risograph print: cream and navy only.
    ['Riso navy', '#f6e3d2', '#14195c', '#3f4482', '#14195c', '#14195c', '#14195c', '#f6e3d2', '#c9c0d4', '#6a6fb0', '#fbefe5'],
    // From the dark mountains: icy lavender paper, near-black ink, a lime spark.
    // From the tiled bath: white paper, red-orange glyphs, emerald Trusted by.
    ['Tile & towel', '#f4f1ea', '#1d3326', '#566b5d', '#1d3326', '#c6371d', '#1f6b40', '#f6f2ea', '#bcd6c4', '#e06a45', '#fbf9f4'],
    // From the moth: knit-white paper, dark umber, salmon-pink glyphs.
    ['Moth', '#efebe6', '#2e2118', '#6f6058', '#2e2118', '#c4675a', '#33241a', '#f4ece6', '#d9b8ab', '#e39a88', '#faf8f5'],
    // Copper glyphs (polished metal), with grounds chosen to set them off.
    ['Copper & ink', '#efe9e1', '#1d1916', '#6a615a', '#1d1916', '#b5642f', '#161311', '#f2ebe2', '#c8b8aa', '#d08a52', '#faf7f2', 1],
    ['Copper & bone', '#ebe4d6', '#2a2019', '#75675a', '#2a2019', '#b5642f', '#241a14', '#f1e9dc', '#cdbba6', '#d39058', '#f8f4ec', 1],
    ['Copper & navy', '#e9e6e0', '#151b33', '#545a72', '#151b33', '#b5642f', '#121a33', '#f0ece5', '#b9bdd0', '#d18b55', '#f8f6f2', 1],
    ['Copper & oxblood', '#f0e8e3', '#2b1315', '#735a5b', '#2b1315', '#b5642f', '#3a1216', '#f4ebe6', '#d3b5b3', '#d08a52', '#faf6f3', 1],
    ['Copper & stone', '#e3dfd8', '#262422', '#68645f', '#262422', '#b5642f', '#24221f', '#ece8e1', '#c2bcb3', '#cf8c58', '#f4f1ec', 1],
    ['Copper & slate', '#dde3e8', '#1b232b', '#58636d', '#1b232b', '#b5642f', '#1e2a35', '#e9eef2', '#b3c0cb', '#d48d57', '#f2f5f7', 1],
    ['Copper & moth', '#efebe6', '#2e2118', '#6f6058', '#2e2118', '#b5642f', '#33241a', '#f4ece6', '#d9b8ab', '#e39a88', '#faf8f5', 1],
    ['Copper & riso', '#f6e3d2', '#14195c', '#3f4482', '#14195c', '#b5642f', '#14195c', '#f6e3d2', '#c9c0d4', '#d8925a', '#fbefe5', 1],
    // The other way round: a very dark ground, light text, bright glyphs.
    ['Night & ember', '#14100e', '#efe4d6', '#a8988a', '#efe4d6', '#f08a4b', '#251a14', '#f3e7d8', '#9d8d80', '#f08a4b', '#1e1815'],
    ['Ink & bone', '#0f0f10', '#ece6dc', '#9a948c', '#ece6dc', '#f4ecdc', '#1d1c1b', '#ece6dc', '#8f8a83', '#f4ecdc', '#191919'],
    ['Midnight riso', '#0e1240', '#f6e3d2', '#b9b3cf', '#f6e3d2', '#f6c9a8', '#1a1f5e', '#f6e3d2', '#a7a3c4', '#f6c9a8', '#161a52'],
    ['Plum night & rose', '#1a1016', '#f1dfe3', '#a88f98', '#f1dfe3', '#f29aa6', '#2b1822', '#f3e3e6', '#9f8790', '#f29aa6', '#24151d'],
    ['Oxblood & butter', '#1e0c0e', '#f5e9c8', '#b49e8f', '#f5e9c8', '#f3d27a', '#311417', '#f5e9c8', '#a8928a', '#f3d27a', '#2a1214'],
    ['Charcoal & coral', '#161616', '#eeeae4', '#9b968f', '#eeeae4', '#ff7a5c', '#252423', '#eeeae4', '#8f8a84', '#ff7a5c', '#202020'],
    ['Umber & gold', '#1b130c', '#f1e4cc', '#a99880', '#f1e4cc', '#e8b44f', '#2b1e13', '#f1e4cc', '#9a8a74', '#e8b44f', '#251a10'],
    // From the glazed tiles: orange rims, speckled blue-grey, plum pools.
    ['Glaze', '#e6e4e1', '#2a1e26', '#6b6470', '#2a1e26', '#c96a28', '#2b2030', '#f0dcc8', '#a9b0bd', '#e0843a', '#f2f1ef', 'glaze'],
    ['Glaze, dark', '#1e1820', '#ecdfd2', '#a69aa2', '#ecdfd2', '#e08a3e', '#2a3140', '#f0dcc8', '#a9b0bd', '#e0843a', '#251e27', 'glaze'],
    ['Kiln', '#e9e6e2', '#2b2230', '#6c6570', '#2b2230', '#d0742c', '#3d4658', '#f2e2d2', '#aeb6c4', '#8f9db1', '#f4f2ef'],
    ['Slate & ember', '#2d3340', '#efe6dc', '#a9a8ae', '#efe6dc', '#ec8d40', '#3a2232', '#f2e4d6', '#a49aa8', '#ec8d40', '#343b49'],
    ['Plum glaze', '#2a1a26', '#f0e2d6', '#ab98a2', '#f0e2d6', '#9fb0c6', '#3d4658', '#f2e2d6', '#aeb6c4', '#e0843a', '#33212e'],
    // From the mourning cloak butterfly on weathered wood: maroon, black,
    // bright blue, butter, and the wood's grey.
    ['Mourning cloak', '#bdb6aa', '#1a1214', '#4e4648', '#1a1214', '#5e1622', '#2a0f14', '#f1e3b4', '#c9b8a4', '#3f8fd8', '#cbc5ba'],
    ['Mourning cloak, wing', '#bdb6aa', '#1a1214', '#4e4648', '#1a1214', '#5e1622', '#2a0f14', '#f1e3b4', '#c9b8a4', '#3f8fd8', '#cbc5ba', 'wing'],
    ['Maroon night', '#1c0d10', '#f1e3b4', '#b3a28e', '#f1e3b4', '#4aa3e8', '#3a121a', '#f1e3b4', '#a8977f', '#4aa3e8', '#26121a'],
    ['Maroon night, wing', '#1c0d10', '#f1e3b4', '#b3a28e', '#f1e3b4', '#4aa3e8', '#3a121a', '#f1e3b4', '#a8977f', '#4aa3e8', '#26121a', 'wing'],
    ['Butter edge', '#f1e8c9', '#24161a', '#6e5e58', '#24161a', '#6a1a26', '#24161a', '#f4ead0', '#c9b79a', '#3f8fd8', '#f8f2de'],
  ];
  const PAL_KEYS = ['paper', 'ink', 'ink-soft', 'nav', 'glyph', 'clay', 'cream', 'cream-soft', 'haze', 'card'];
  const hsl = (h, s2, l) => { s2 /= 100; l /= 100; const k = (n) => (n + h / 30) % 12, a = s2 * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return '#' + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join(''); };
  // A new earthy palette at random: warm reds, rusts, browns, ochres and
  // clays only (hues kept well away from olive, greens and blues).
  function earthyPalette() {
    const r = (a, b) => a + Math.random() * (b - a), h = Math.random() < 0.85 ? r(4, 34) : r(338, 360), g = Math.min(36, (h + r(-12, 12) + 360) % 360 > 300 ? (h + r(-12, 12) + 360) % 360 : h + r(-12, 12));
    return ['Shuffled', hsl(h, r(28, 45), r(90, 94)), hsl(h, r(35, 50), r(12, 17)), hsl(h, r(15, 25), r(38, 46)), hsl(h, r(35, 45), r(18, 23)), hsl(g, r(50, 68), r(26, 40)), hsl(h, r(35, 48), r(11, 16)), hsl(h, r(45, 60), r(91, 94)), hsl(h, r(30, 40), r(72, 78)), hsl((h + 14) % 360, r(50, 62), r(50, 60)), hsl(h, r(45, 60), r(96, 98))];
  }
  const toHsl = (hex) => { const v = parseInt(hex.slice(1), 16), r = (v >> 16) / 255, g = ((v >> 8) & 255) / 255, b = (v & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let h = 0; if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, d ? (d / (1 - Math.abs(2 * l - 1))) * 100 : 0, l * 100]; };
  // The text is always a darker shade of the palette's accent (the glyphs'
  // colour): the same hue, deep for the words and a little lighter for the
  // softer lines (never lighter than a very dark accent). On a dark ground
  // it is a pale tint of it instead.
  function inkFromAccent(pal) {
    const [h, sat, al] = toHsl(pal[5]), dark = toHsl(pal[1])[2] < 40, s2 = Math.min(55, Math.max(18, sat * 0.6)), deep = Math.min(14, al * 0.85 + 1);
    pal = pal.slice();
    if (dark) { pal[2] = hsl(h, Math.min(45, s2), 90); pal[3] = hsl(h, Math.min(30, s2), 68); pal[4] = pal[2]; }
    else { pal[2] = hsl(h, s2, deep); pal[3] = hsl(h, Math.min(35, s2), Math.min(38, deep + 22)); pal[4] = hsl(h, s2, deep + 3); }
    return pal;
  }
  // Dark mode: the palette turned round (the paper becomes the ink and the
  // ink the paper; Trusted by goes light with dark logos), the glyphs a
  // little aglow. Chosen with the dot at the bottom right, kept in
  // native-mode; light is the default.
  let MODE = (() => { try { return localStorage.getItem('native-mode') || 'light'; } catch { return 'light'; } })();
  // The dark ground is a deep navy, the same under the header and the page.
  const DARK_GROUND = '#0d1120';
  const darkOf = (p) => [p[0] + ', dark', DARK_GROUND, p[1], p[8], p[1], p[1], p[7], p[6], p[3], p[9], p[6]];
  let lightPal = null;
  function applyMode() {
    root.classList.toggle('dark', MODE === 'dark');
    applyPalette(MODE === 'dark' ? darkOf(lightPal) : lightPal, MODE === 'dark');
  }
  function applyPalette(pal, dark) {
    if (!dark) lightPal = pal.slice();
    pal = inkFromAccent(pal);
    PAL_KEYS.forEach((k, i) => root.style.setProperty(`--e-${k}`, pal[i + 1]));
    [, STILL_BG, INK, INK_SOFT, , GLYPH_GREEN, , CREAM] = pal; COPPER = pal[11] ? (pal[11] === 'glaze' || pal[11] === 'wing' ? pal[11] : 'copper') : false;
    inkAt = -1;
    paint();
    // The tree drawn once where the opening folded away takes the new colours too.
    if (typeof folded !== 'undefined' && folded) drawFoldTree();
    // So does the large tree on the About page, drawn once as the page opens.
    { const pe = main.querySelector('.pg-emblem'); if (pe) makeFields().then(() => { if (pe.isConnected) drawMorph(pe, 0, 0, 0, 1); }); }
    // The home page's client logos in the band's own ink (cream over the dark
    // band in light mode, dark over the light band in dark mode).
    document.querySelectorAll('.lp-client-morph[data-slot]').forEach((cv) => { cv.dataset.ink = CREAM; });
    if (typeof repaintPlace === 'function') repaintPlace();
    if (!dark) try { localStorage.setItem('native-palette', JSON.stringify(lightPal)); } catch {}
  }
  { let kept = null; try { kept = JSON.parse(localStorage.getItem('native-palette') || 'null'); } catch {} lightPal = Array.isArray(kept) && kept.length >= 11 ? kept : PALETTES[0]; root.classList.toggle('dark', MODE === 'dark'); setTimeout(applyMode, 0); }
  // The texture explorer (?textures) lives apart, in explore/textures.js,
  // which is not part of the site; these few lines hand it what it needs.
  const exploringTextures = new URLSearchParams(SEARCH).has('textures');
  const queueCyano = () => window.NativeTex?.queue();
  if (exploringTextures) {
    window.NativeHooks = { get EMBLEMS() { return EMBLEMS; }, get AT() { return AT; }, get KEY_OF() { return KEY_OF; }, get PLACE() { return PLACE; }, get placeKey() { return placeKey; }, REGIONS, plantName, esc, makeFields, state };
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'explore/textures.css'; document.head.append(css);
    const js = document.createElement('script'); js.src = 'explore/textures.js'; document.body.append(js);
  }
  // The glyphs' ink speckle as a tile, so the word at the foot is printed
  // with the same flecked ink as the glyphs beside it.
  { const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
    const c = cv.getContext("2d"), im = c.createImageData(N, N), d = im.data, C = 4, cw = Math.ceil(N / C), clump = Float32Array.from({ length: cw * cw }, () => Math.random());
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const cl = clump[((y / C) | 0) * cw + ((x / C) | 0)], r = Math.random(), o = (y * N + x) * 4;
      d[o + 3] = r < 0.16 + 0.3 * cl ? 255 * (1 - (0.45 + 0.5 * Math.random())) : 255;
    }
    c.putImageData(im, 0, 0);
    root.style.setProperty('--fleck', `url(${cv.toDataURL()})`); }
  // Close, as a glyph: two pen strokes crossed, drawn once into a mask.
  { const cv = document.createElement('canvas'); cv.width = cv.height = 200; const c = cv.getContext('2d'); c.scale(2, 2); c.fillStyle = '#000';
    stem(c, [[20, 18], [48, 52], [82, 84]], 7); stem(c, [[80, 20], [50, 48], [18, 82]], 7);
    root.style.setProperty('--x-g', `url(${cv.toDataURL()})`); }
  const modeBtn = document.createElement('button');
  modeBtn.type = 'button'; modeBtn.className = 'lp-mode';
  const markMode = () => { modeBtn.setAttribute('aria-label', MODE === 'dark' ? 'Light mode' : 'Dark mode'); modeBtn.setAttribute('aria-pressed', String(MODE === 'dark')); };
  modeBtn.innerHTML = '<span class="nav-mode" aria-hidden="true"></span>'; markMode();
  // The switch is instant, the whole page at once: colour fades are held off
  // for the moment of the change.
  // Every glyph drawn once and left (a tree, a mark, a place, a card) is
  // drawn again at once in the new mode: the same shape, its colour swapped
  // for the new mode's matching one, so nothing keeps the old mode's ink.
  const NAMED_INKS = () => { const cs = getComputedStyle(root); return { ink: ink(), glyph: GLYPH_GREEN, cream: CREAM, inkc: INK, nav: (cs.getPropertyValue('--e-nav') || '').trim(), text: (root.style.getPropertyValue('--text') || '').trim() }; };
  function redrawAll(before) {
    inkAt = -1;
    const after = NAMED_INKS();
    document.querySelectorAll('canvas').forEach((cv) => {
      const d = cv.lastDraw; if (!d || !cv.isConnected) return;
      try {
        if (d[0] === 'm') drawMorph(...d[1]);
        else if (d[0] === 'k') drawMark(...d[1]);
        else { const a = d[1].slice(); const k = Object.keys(before).find((n) => before[n] && before[n] === a[4]); if (k) a[4] = after[k]; cv.key = ''; cv.redrawing = true; drawMorphHi(...a); cv.redrawing = false; cv.lastDraw = ['h', a]; }
      } catch {}
    });
  }
  modeBtn.addEventListener('click', () => { root.classList.add('mode-snap'); const before = NAMED_INKS(); MODE = MODE === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('native-mode', MODE); } catch {} markMode(); applyMode(); markGlyph(); redrawAll(before); requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('mode-snap'))); });
  // It sits at the top, just before where the visitor is and the time.
  topNav.querySelector('.lp-mid').prepend(modeBtn);
  // The button shows the sun in light mode and a crescent moon in dark.
  let modeSun = '';
  const modeMoon = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 200; const c = cv.getContext('2d'); c.scale(2, 2); c.fillStyle = '#000';
    blob(c, 48, 52, 36, 36, 0, 2, 0.03); cut(c, () => blob(c, 66, 38, 31, 31, 0.3, 4, 0.03)); blob(c, 78, 70, 4.5, 4.5, 0, 1, 0.1); blob(c, 86, 54, 2.6, 2.6, 0, 3, 0.1);
    return `url(${cv.toDataURL()})`; })();
  const markGlyph = () => modeBtn.firstChild.style.setProperty('--g', MODE === 'dark' ? modeMoon : modeSun);
  makeFields().then(() => { const cv = document.createElement('canvas'); drawMorph(cv, AT.sun, AT.sun, 0, 1); modeSun = `url(${cv.toDataURL()})`; markGlyph(); });
  // The palette explorer, for trying colours (?palettes in the address):
  // pick one of the earthy palettes, shuffle a new one, or set each colour.
  if (new URLSearchParams(SEARCH).has('palettes')) {
    const box = document.createElement('section');
    box.className = 'pal-tool'; box.setAttribute('aria-label', 'Palettes');
    const sw = (pal) => [1, 2, 5, 6, 9].map((i) => `<i style="background:${pal[i]}"></i>`).join('');
    box.innerHTML = `<button type="button" class="pal-h" data-fold aria-expanded="true">Palettes</button><ul class="pal-list">${PALETTES.map((pal, i) => `<li><button type="button" data-pal="${i}"><span class="pal-sw">${sw(pal)}</span>${pal[0]}</button></li>`).join('')}</ul>
      <div class="pal-do"><button type="button" data-shuffle>Shuffle an earthy one</button><button type="button" data-copper>Copper glyphs on or off</button><button type="button" data-glaze>Glaze glyphs on or off</button><button type="button" data-wing>Wing glyphs on or off</button><button type="button" data-copy>Copy values</button></div>
      <div class="pal-pick">${[['Paper', 1], ['Text', 2], ['Glyphs', 5], ['Trusted by', 6], ['Haze', 9]].map(([n, i]) => `<label><input type="color" data-i="${i}">${n}</label>`).join('')}</div>`;
    document.body.append(box);
    let cur = PALETTES[0];
    try { const kept = JSON.parse(localStorage.getItem('native-palette') || 'null'); if (Array.isArray(kept) && kept.length >= 11) cur = kept; } catch {}
    const sync = () => box.querySelectorAll('[data-i]').forEach((inp) => { inp.value = cur[+inp.dataset.i]; });
    const use = (pal) => { cur = pal.slice(); applyPalette(cur); sync(); };
    box.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if ('fold' in b.dataset) { const open = box.toggleAttribute('data-folded'); b.setAttribute('aria-expanded', String(!open)); return; }
      if (b.dataset.pal) use(PALETTES[+b.dataset.pal]);
      else if ('shuffle' in b.dataset) use(earthyPalette());
      else if ('copper' in b.dataset) { const pal = cur.slice(0, 11); if (cur[11] !== 1 && cur[11] !== 'copper') pal.push(1); use(pal); }
      else if ('glaze' in b.dataset) { const pal = cur.slice(0, 11); if (cur[11] !== 'glaze') pal.push('glaze'); use(pal); }
      else if ('wing' in b.dataset) { const pal = cur.slice(0, 11); if (cur[11] !== 'wing') pal.push('wing'); use(pal); }
      else if ('copy' in b.dataset) { const t = PAL_KEYS.map((k, i) => `--e-${k}: ${cur[i + 1]};`).join('\n'); navigator.clipboard?.writeText(t).then(() => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy values'; }, 1500); }, () => {}); }
    });
    box.addEventListener('input', (e) => { const inp = e.target.closest('[data-i]'); if (!inp) return; cur[+inp.dataset.i] = inp.value; cur[0] = 'Custom'; applyPalette(cur); });
    sync();
  }
  // The first colours arrive at once, without fading in from the defaults.
  root.classList.add('still');
  render();
  phone.addEventListener('change', () => { if (phone.matches && state.work !== 'index') { state.work = 'index'; render(); markView(); } });
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('still')));
  // Preview only (?promo): a film of the location feature for posting, on a
  // timeline that can be stepped frame by frame (window.promoFrame(t), for
  // recording) or played (?promo alone). The tree fills the frame and becomes a
  // white trillium; the camera pulls back to show it as one tile of a region's
  // ten, under "Glyphs native to …"; the tiles turn region by region; at the
  // end they return to the tree, the camera goes back in, and the wordmark.
  // Which film (?promo=a..h, or record-a..h to step it for recording; ?promo alone is a).
  const PROMO = (() => { const v = new URLSearchParams(SEARCH).get('promo'); return v === null ? null : (v.replace(/^record-?/, '') || 'a'); })();
  const PROMO_REC = /record/.test(new URLSearchParams(SEARCH).get('promo') || '');
  if (PROMO === 'a') makeFields().then(async () => {
    await document.fonts.ready;
    const RS = ['greatLakes', 'pacificNW', 'desert', 'southAmerica', 'mediterranean', 'eastAsia', 'africa', 'australia'];
    const sets = RS.map((r) => REGIONS[r][1].split(' ').map((n) => AT[n]));
    const TREE = AT.tree;
    ensureFields([TREE, ...sets.flat()]);
    // Five tiles above a full-width title bar in the middle, five below.
    const W = 1080, PAD = 60, GAP = 22, CELL = (W - 2 * PAD - 4 * GAP) / 5, BAR = Math.round(CELL * 0.62), TOPY = (W - (2 * CELL + BAR + 2 * GAP)) / 2, ROW2 = TOPY + CELL + GAP + BAR + GAP;
    // The tiles: the title spans the first two cells of the top row; the
    // glyphs fill the other ten. Grounds from the site's palette, never green.
    const PAPER = '#e7eaf3', CARD = '#f4f6fa', INKC = '#0c0e11', HAZE = '#9aa6c4', SOFT = '#b5bccb', CLAY = '#1b2029';
    // [column, row]: the trillium (the first glyph) in the middle of the top row.
    const spots = [[2, 0], [0, 0], [1, 0], [3, 0], [4, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1]];
    const grounds = [CARD, INKC, HAZE, PAPER, CLAY, SOFT, INKC, CARD, HAZE, CLAY];
    const inkOn = (g) => (g === INKC || g === CLAY ? PAPER : INKC);
    const HERO = 0; // the trillium's tile (whiteTrillium is the first Great Lakes glyph)
    const stage = document.createElement('div');
    stage.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${W}px;z-index:9999;overflow:hidden;background:${INKC};font-family:var(--font-text)`;
    const wall = document.createElement('div');
    wall.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${W}px;transform-origin:0 0;will-change:transform`;
    stage.append(wall);
    const title = document.createElement('div');
    title.style.cssText = `position:absolute;left:${PAD}px;top:${TOPY + CELL + GAP}px;width:${W - 2 * PAD}px;height:${BAR}px;background:${PAPER};color:${INKC};font-size:38px;line-height:1.15`;
    const tA = document.createElement('span'), tB = document.createElement('span');
    for (const t of [tA, tB]) { t.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 30px'; title.append(t); }
    wall.append(title);
    const tiles = spots.map(([cx, cy], k) => {
      const d = document.createElement('div');
      d.style.cssText = `position:absolute;left:${PAD + cx * (CELL + GAP)}px;top:${cy ? ROW2 : TOPY}px;width:${CELL}px;height:${CELL}px;background:${grounds[k]};display:grid;place-items:center`;
      const cv = document.createElement('canvas'); const size = CELL * 0.74;
      cv.style.cssText = `width:${size}px;height:${size}px;display:block`;
      d.append(cv); wall.append(d);
      return { d, cv, ink: inkOn(grounds[k]), S: k === HERO ? 2.6 : 1.3 };
    });
    // The tree at rest is the logo itself (the drawn tree softens when this
    // large); it is laid exactly over the drawn tree, found from its ink, and
    // the two hand over while the tree changes.
    const heroTile = tiles[HERO];
    drawMorphHi(heroTile.cv, TREE, TREE, 0, INKC, heroTile.S);
    const box = (() => { const c = heroTile.cv.getContext('2d'), w = heroTile.cv.width, d = c.getImageData(0, 0, w, w).data; let x0 = w, y0 = w, x1 = 0, y1 = 0; for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 100) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return [x0 / w, y0 / w, (x1 + 1) / w, (y1 + 1) / w]; })();
    heroTile.key = '';
    const logo = document.createElement('div');
    const cs = CELL * 0.74, co = (CELL - cs) / 2;
    logo.style.cssText = `position:absolute;left:${co + box[0] * cs}px;top:${co + box[1] * cs}px;width:${(box[2] - box[0]) * cs}px;height:${(box[3] - box[1]) * cs}px;background:${INKC};-webkit-mask:url(assets/brand/native-logo-trim.png) left center/auto 100% no-repeat, var(--fleck) 0 0/64px repeat;-webkit-mask-composite:source-in;mask:url(assets/brand/native-logo-trim.png) left center/auto 100% no-repeat, var(--fleck) 0 0/64px repeat;mask-composite:intersect;clip-path:inset(2px);transform-origin:${(0.5 - box[0]) / (box[2] - box[0]) * 100}% ${(0.5 - box[1]) / (box[3] - box[1]) * 100}%`;
    heroTile.d.style.position = 'absolute'; heroTile.d.append(logo);
    // The end: the wordmark under the tree, on the paper.
    const word = document.createElement('div');
    word.style.cssText = `position:absolute;left:50%;top:${W * 0.7}px;width:${W * 0.46}px;height:${W * 0.12}px;translate:-50% 0;background:${INKC};-webkit-mask:url(assets/brand/native-wordmark-foot.png) center/contain no-repeat;mask:url(assets/brand/native-wordmark-foot.png) center/contain no-repeat;opacity:0`;
    stage.append(word);
    document.body.append(stage);
    const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    const io = (x) => { x = Math.min(1, Math.max(0, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    const seg = (t, a, b) => (t - a) / (b - a);
    // The camera: scale s about the hero tile so that, at its closest, the
    // tile fills the frame.
    const hx = PAD + spots[HERO][0] * (CELL + GAP), hy = spots[HERO][1] ? ROW2 : TOPY, FULL = W / CELL;
    // The hero tile's centre slides from the middle of the frame (z = 1) to
    // its place in the wall (z = 0) as the scale eases between them.
    const camera = (z) => { const s2 = 1 + (FULL - 1) * z, cx = hx + CELL / 2, cy = hy + CELL / 2; const tx = cx + (W / 2 - cx) * z - s2 * cx, ty = cy + (W / 2 - cy) * z - s2 * cy; wall.style.transform = `translate(${tx}px,${ty}px) scale(${s2})`; };
    const HOLD = 1.6, TURN = 1.0, STEP = 2.6, R0 = 4.8;
    const END_T = R0 + (RS.length - 1) * STEP + HOLD + 4.8;
    window.promoLength = END_T;
    let lastTitle = '';
    const say = (a, b, u) => { const ta = `Glyphs native to ${REGIONS[RS[a]][0]}`, tb = `Glyphs native to ${REGIONS[RS[b]][0]}`; if (tA.textContent !== ta) tA.textContent = ta; if (tB.textContent !== tb) tB.textContent = tb; tA.style.opacity = 1 - ease(u / 0.5); tB.style.opacity = a === b ? 0 : ease((u - 0.42) / 0.5); };
    window.promoFrame = (t) => {
      // 1) the tree fills the frame, and turns into the trillium.
      // 2) the camera pulls back from 3.0s to 4.8s.
      // 3) region by region, each tile turns to the next region's glyph.
      // 4) back to the tree, the camera goes in, the wordmark comes.
      const lastStart = R0 + (RS.length - 1) * STEP, toTree0 = lastStart + HOLD, inStart = toTree0 + 1.3;
      let zoom = t < 3.0 ? 1 : t < R0 ? 1 - io(seg(t, 3.0, R0)) : t < inStart ? 0 : io(seg(t, inStart, inStart + 1.8));
      camera(zoom);
      stage.style.background = INKC;
      title.style.opacity = t < 3.4 ? 0 : t < inStart ? ease(seg(t, 3.4, 4.4)) : 1 - ease(seg(t, inStart, inStart + 0.6));
      tiles.forEach((tl, k) => {
        const d = tl.d, other = k !== HERO;
        d.style.opacity = other ? (t < 3.0 ? 0 : t < inStart + 0.4 ? ease(seg(t, 3.0, 3.8)) : 1 - ease(seg(t, inStart + 0.4, inStart + 1.2))) : 1;
        let a, b, u;
        if (t < R0) { if (k === HERO) { a = TREE; b = sets[0][k]; u = io(seg(t, 1.5, 3.0)); } else { a = b = sets[0][k]; u = 0; } }
        else if (t < toTree0) {
          const r = Math.min(RS.length - 1, Math.floor((t - R0) / STEP)), local = t - R0 - r * STEP;
          a = sets[r][k];
          if (r < RS.length - 1 && local > HOLD) { b = sets[r + 1][k]; u = io(seg(local - HOLD - k * 0.05, 0, TURN - 0.1)); } else { b = a; u = 0; }
        } else { a = sets[RS.length - 1][k]; b = TREE; u = io(seg(t - toTree0 - k * 0.04, 0, 1.0)); }
        const key = a + ':' + b + ':' + u.toFixed(3) + ':' + tl.ink;
        if (tl.key !== key) { tl.key = key; drawMorphHi(tl.cv, a, b, u, tl.ink, tl.S); }
      });
      // The hero tile is paper at the start and the end, its glyph in ink.
      const hero = tiles[HERO];
      hero.d.style.background = PAPER; hero.ink = INKC;
      // The title text, crossing from region to region.
      if (t >= R0 && t < toTree0) { const r = Math.min(RS.length - 1, Math.floor((t - R0) / STEP)), local = t - R0 - r * STEP; say(r, r < RS.length - 1 && local > HOLD ? r + 1 : r, r < RS.length - 1 && local > HOLD ? seg(local, HOLD, HOLD + TURN) : 0); }
      else say(t < R0 ? 0 : RS.length - 1, t < R0 ? 0 : RS.length - 1, 0);
      // The opening: everything but the hero tile is out of frame anyway; the
      // tree fades up from the paper.
      const treeOut = ease(seg(t, 1.45, 1.75)), treeBack = ease(seg(t, toTree0 + 1.05, toTree0 + 1.35));
      const logoOn = t < 3 ? (1 - treeOut) * ease(t / 0.9) : treeBack;
      logo.style.opacity = logoOn;
      hero.cv.style.opacity = t < 3 ? treeOut : 1 - treeBack;
      // The close: the wordmark under the tree, the tree drawn a little higher.
      const wordIn = ease(seg(t, inStart + 1.6, inStart + 2.4));
      word.style.opacity = 0;   // (no wordmark: the film ends on the tree)
    };
    window.promoFrame(0);
    if (!PROMO_REC) { const t0 = performance.now(); const go = (now) => { window.promoFrame(((now - t0) / 1000) % END_T); requestAnimationFrame(go); }; requestAnimationFrame(go); }
    window.promoReady = true;
  });
  // Preview only (?promo=b, ?promo=record-b): a second film, a field guide.
  // The tree becomes a white trillium; then one large glyph at a time, its
  // common and Latin names under it and the region above, three from each
  // region, with the region's ten in a strip along the foot; then the tree
  // and the wordmark.
  if (PROMO === 'b') makeFields().then(async () => {
    await document.fonts.ready;
    const RS = ['greatLakes', 'pacificNW', 'desert', 'mediterranean', 'eastAsia', 'australia'];
    const sets = RS.map((r) => REGIONS[r][1].split(' ').map((n) => AT[n]));
    const keys = RS.map((r) => REGIONS[r][1].split(' '));
    const PICK = [0, 1, 7];   // a flower or leaf, a tree, a creature from each
    const TREE = AT.tree;
    ensureFields([TREE, ...sets.flat()]);
    const W = 1080, PAPER = '#e7eaf3', INKC = '#0c0e11', SOFTC = '#3a4353', FAINT = '#a9b1c6';
    const latin = (k) => { const n = NOTES[k] || ''; const m = /^([^:]+):/.exec(n); return SPECIMEN_SCI[k] || (m ? m[1].replace(/\s*\([^)]*\)\s*$/, '').trim() : ''); };
    const stage = document.createElement('div');
    stage.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${W}px;z-index:9999;overflow:hidden;background:${PAPER};color:${INKC}`;
    const big = document.createElement('canvas'); big.style.cssText = `position:absolute;left:${(W - 500) / 2}px;top:150px;width:500px;height:500px`;
    const region = document.createElement('div'); region.style.cssText = `position:absolute;left:0;right:0;top:78px;text-align:center;font-family:var(--font-text);font-size:30px;color:${SOFTC}`;
    const nameA = document.createElement('div'), nameB = document.createElement('div');
    for (const d of [nameA, nameB]) d.style.cssText = `position:absolute;left:0;right:0;top:690px;text-align:center;font-family:var(--font-title);font-size:50px;line-height:1.1`;
    const latA = document.createElement('div'), latB = document.createElement('div');
    for (const d of [latA, latB]) d.style.cssText = `position:absolute;left:0;right:0;top:756px;text-align:center;font-family:var(--font-text);font-size:26px;color:${SOFTC}`;
    const strip = document.createElement('div'); strip.style.cssText = `position:absolute;left:0;right:0;top:880px;display:flex;justify-content:center;gap:22px`;
    const cells = [...Array(10)].map(() => { const c = document.createElement('canvas'); c.style.cssText = 'width:72px;height:72px;display:block'; strip.append(c); return c; });
    const logo = document.createElement('div');
    const word = document.createElement('div');
    // The pop-up as visitors see it: its glyph, the question, Allow / No thanks.
    const card = document.createElement('div');
    card.style.cssText = `position:absolute;left:${(W - 560) / 2}px;top:${(W - 560) / 2}px;width:560px;height:560px;box-sizing:border-box;background:#f4f6fa;border:1px solid color-mix(in srgb, #0a0d12 30%, transparent);box-shadow:0 0 30px color-mix(in srgb, #9aa6c4 45%, transparent);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:var(--font-title);color:${INKC}`;
    const cg = document.createElement('canvas'); cg.style.cssText = 'width:170px;height:170px;display:block;margin-bottom:34px';
    const cq = document.createElement('p'); cq.textContent = 'See glyphs native to where you are'; cq.style.cssText = 'margin:0;font-size:34px';
    const cdo = document.createElement('div'); cdo.style.cssText = 'display:flex;gap:56px;margin-top:30px;font-size:28px';
    const allow = document.createElement('span'); allow.textContent = 'Allow'; allow.style.cssText = 'text-decoration:underline transparent;text-underline-offset:0.25em;text-decoration-thickness:1px;display:inline-block';
    const nope = document.createElement('span'); nope.textContent = 'No thanks';
    cdo.append(allow, nope); card.append(cg, cq, cdo);
    stage.append(region, big, nameA, nameB, latA, latB, strip, logo, word, card);
    document.body.append(stage);
    // The exact logo for the tree at rest, laid over the drawn tree.
    drawMorphHi(big, TREE, TREE, 0, INKC, 2.6);
    const bx = (() => { const c = big.getContext('2d'), w = big.width, d = c.getImageData(0, 0, w, w).data; let x0 = w, y0 = w, x1 = 0, y1 = 0; for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 100) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return [x0 / w, y0 / w, (x1 + 1) / w, (y1 + 1) / w]; })();
    logo.style.cssText = `position:absolute;left:${(W - 500) / 2 + bx[0] * 500}px;top:${150 + bx[1] * 500}px;width:${(bx[2] - bx[0]) * 500}px;height:${(bx[3] - bx[1]) * 500}px;background:${INKC};-webkit-mask:url(assets/brand/native-logo-trim.png) left center/auto 100% no-repeat, var(--fleck) 0 0/64px repeat;-webkit-mask-composite:source-in;mask:url(assets/brand/native-logo-trim.png) left center/auto 100% no-repeat, var(--fleck) 0 0/64px repeat;mask-composite:intersect;clip-path:inset(2px)`;
    word.style.cssText = `position:absolute;left:50%;top:700px;width:${W * 0.42}px;height:${W * 0.11}px;translate:-50% 0;background:${INKC};-webkit-mask:url(assets/brand/native-wordmark-foot.png) center/contain no-repeat;mask:url(assets/brand/native-wordmark-foot.png) center/contain no-repeat;opacity:0`;
    const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    const io = (x) => { x = Math.min(1, Math.max(0, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    const seg = (t, a, b) => (t - a) / (b - a);
    // The order of glyphs shown: three from each region.
    const seq = []; RS.forEach((r, ri) => PICK.forEach((p) => seq.push({ ri, k: sets[ri][p], key: keys[ri][p], at: p })));
    const HOLD = 1.0, MORPH = 0.7, STEP = HOLD + MORPH, T0 = 4.4;
    const tour = T0 + seq.length * STEP, END_T = tour + MORPH + 2.8;
    window.promoLength = END_T;
    const setText = (el, v) => { if (el.textContent !== v) el.textContent = v; };
    window.promoFrame = (t) => {
      // which glyph, and how far into the change to the next
      let i = Math.floor((t - T0) / STEP), local = t - T0 - i * STEP;
      let a, b, u, cur, next;
      if (t < T0) { a = b = seq[0].k; u = 0; cur = next = seq[0]; }
      else if (i < seq.length) { cur = seq[i]; next = seq[i + 1]; a = cur.k; if (next && local > HOLD) { b = next.k; u = io(seg(local, HOLD, STEP)); } else if (!next && local > HOLD) { b = TREE; u = io(seg(local, HOLD, STEP)); } else { b = a; u = 0; } }
      else { a = b = TREE; u = 0; cur = next = seq[seq.length - 1]; }
      const key = a + ':' + b + ':' + u.toFixed(3);
      if (big.key !== key) { big.key = key; drawMorphHi(big, a, b, u, INKC, 2.6); }
      // the logo at rest at the start and end
      const startLogo = 0;
      // the pop-up: in, its glyph turns from the tree to the trillium, Allow
      // is pointed at and pressed, then it gives way to the large glyph
      const cIn = ease(seg(t, 0.1, 0.8)), cOut = ease(seg(t, 3.2, 3.8));
      card.style.opacity = cIn * (1 - cOut);
      card.style.transform = `translateY(${(1 - cIn) * 14}px) scale(${1 - cOut * 0.04})`;
      const ck = 'c' + io(seg(t, 1.0, 2.2)).toFixed(3);
      if (cg.key !== ck) { cg.key = ck; drawMorphHi(cg, TREE, seq[0].k, io(seg(t, 1.0, 2.2)), INKC, 1); }
      allow.style.textDecorationColor = t > 2.5 ? INKC : 'transparent';
      allow.style.transform = t > 2.95 && t < 3.15 ? 'scale(0.94)' : 'none';
      const endLogo = t > tour + MORPH ? ease(seg(t, tour + MORPH - 0.05, tour + MORPH + 0.3)) : 0;
      logo.style.opacity = Math.max(startLogo, endLogo);
      big.style.opacity = t < 3.3 ? 0 : t < T0 ? ease(seg(t, 3.3, 4.0)) : 1 - endLogo;
      // texts: region above, names below, crossing at each change
      const inT = ease(seg(t, 3.7, 4.3)), outT = 1 - ease(seg(t, tour - 0.2, tour + 0.4));
      const show = Math.min(inT, outT);
      const swap = next && local > HOLD ? ease(seg(local, HOLD + 0.15, STEP - 0.05)) : 0;
      setText(nameA, NAMES[cur.key] || ''); setText(latA, latin(cur.key));
      setText(nameB, next ? NAMES[next.key] || '' : ''); setText(latB, next ? latin(next.key) : '');
      nameA.style.opacity = latA.style.opacity = show * (1 - Math.min(1, swap * 2));
      nameB.style.opacity = latB.style.opacity = show * Math.max(0, swap * 2 - 1);
      const regChange = next && next.ri !== cur.ri ? swap : 0;
      setText(region, `Glyphs native to ${REGIONS[RS[regChange > 0.5 ? next.ri : cur.ri]][0]}`);
      region.style.opacity = show * (regChange ? Math.abs(1 - regChange * 2) : 1);
      // the strip: the region's ten, the one showing in ink, the rest soft;
      // it turns to the next region's ten with the change
      strip.style.opacity = show;
      cells.forEach((c, j) => {
        const ra = cur.ri, rb = regChange ? next.ri : ra, uu = regChange ? io(seg(local, HOLD + j * 0.03, STEP)) : 0;
        const lit = (regChange > 0.5 ? next.at : (swap > 0.5 && next ? next.at : cur.at)) === j && !(regChange > 0.5 && false);
        const col = lit ? INKC : FAINT;
        const kk = sets[ra][j] + ':' + sets[rb][j] + ':' + uu.toFixed(3) + ':' + col;
        if (c.key !== kk) { c.key = kk; drawMorphHi(c, sets[ra][j], sets[rb][j], uu, col, 0.75); }
      });
      // the close: the wordmark under the tree, the tree a little higher
      const w = ease(seg(t, tour + MORPH + 0.6, tour + MORPH + 1.4));
      word.style.opacity = 0;   // (no wordmark: the film ends on the tree)
    };
    window.promoFrame(0);
    if (!/record/.test(new URLSearchParams(SEARCH).get('promo'))) { const t0 = performance.now(); const go = (now) => { window.promoFrame(((now - t0) / 1000) % END_T); requestAnimationFrame(go); }; requestAnimationFrame(go); }
    window.promoReady = true;
  });
  // Preview only (?promo=c, ?promo=record-c): a third film, quiet. A tall
  // page of paper and one glyph in its ink, changing slowly from the tree
  // through two of each region's species and back to the tree; the only
  // words, the region's name, small at the top in the middle.
  if (PROMO === 'c') makeFields().then(async () => {
    await document.fonts.ready;
    const RS = ['greatLakes', 'pacificNW', 'desert', 'mediterranean', 'eastAsia', 'australia'];
    const PICK = [[0, 8], [0, 7], [0, 9], [5, 8], [3, 8], [2, 9]];
    const TREE = AT.tree, ALL = Object.keys(REGIONS);
    const seq = []; RS.forEach((r, ri) => { const ks = REGIONS[r][1].split(' '); PICK[ri].forEach((p) => seq.push({ ri, k: AT[ks[p]], r, p })); });
    ensureFields([TREE, ...ALL.flatMap((r) => REGIONS[r][1].split(' ').map((n) => AT[n]))]);
    // &look=blue (for X): square, white with dark blue ink, the region's name
    // large in Items Text well under the glyph, and the film ends on the
    // pull-back to every region.
    const BLUE = new URLSearchParams(SEARCH).get('look') === 'blue';
    const W = 1080, H = BLUE ? 1080 : 1350, PAPER = BLUE ? '#ffffff' : '#e7eaf3', INKC = BLUE ? '#1b2370' : '#0c0e11', SOFTC = BLUE ? '#4a518f' : '#3a4353', G = BLUE ? 560 : 640, GY = BLUE ? 120 : (H - G) / 2 + 40;
    const stage = document.createElement('div');
    stage.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px;z-index:9999;overflow:hidden;background:${PAPER}`;
    // Halfway, the whole sheet: every region's ten, in blocks three across,
    // each region named under its block.
    const sheet = document.createElement('div');
    sheet.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;opacity:0`;
    const SX = BLUE ? 70 : 60, BG = 44, BW = (W - 2 * SX - 2 * BG) / 3, CELL = BW / 5, BH = 2 * CELL + 40, RG = (H - 120 - 6 * BH) / 5;
    const cellAt = {};
    ALL.forEach((r, ri) => {
      const bx = SX + (ri % 3) * (BW + BG), by = 70 + Math.floor(ri / 3) * (BH + RG);
      REGIONS[r][1].split(' ').forEach((n, k) => {
        const cv = document.createElement('canvas'); const x = bx + (k % 5) * CELL, y = by + Math.floor(k / 5) * CELL;
        cv.style.cssText = `position:absolute;left:${x + CELL * 0.08}px;top:${y + CELL * 0.08}px;width:${CELL * 0.84}px;height:${CELL * 0.84}px`;
        sheet.append(cv); cellAt[r + ':' + k] = { cv, x: x + CELL * 0.08, y: y + CELL * 0.08, s: CELL * 0.84, k: AT[n] };
      });
      const lab = document.createElement('div'); lab.textContent = REGIONS[r][0].charAt(0).toUpperCase() + REGIONS[r][0].slice(1);
      lab.style.cssText = `position:absolute;left:${bx}px;top:${by + 2 * CELL + 8}px;width:${BW}px;text-align:center;font-family:var(--font-text);font-size:${BLUE ? 14.5 : 17}px;color:${SOFTC};white-space:nowrap;overflow:hidden;text-overflow:ellipsis`;
      lab.className = 'sheet-lab'; sheet.append(lab);
    });
    const glyph = document.createElement('canvas'); glyph.style.cssText = `position:absolute;left:${(W - G) / 2}px;top:${GY}px;width:${G}px;height:${G}px`;
    const nA = document.createElement('div'), nB = document.createElement('div');
    for (const d of [nA, nB]) d.style.cssText = BLUE ? `position:absolute;left:0;right:0;top:${GY + G + 70}px;text-align:center;font-family:var(--font-text);font-size:64px;line-height:1.1;color:${INKC}` : `position:absolute;left:0;right:0;top:170px;text-align:center;font-family:var(--font-text);font-size:36px;letter-spacing:0.01em;color:${SOFTC}`;
    const logo = document.createElement('div');
    stage.append(sheet, glyph, nA, nB, logo);
    document.body.append(stage);
    // the sheet drawn once; the two glyphs the camera passes through drawn sharp
    const OUT = seq[5], IN = seq[6];
    Object.values(cellAt).forEach((c) => { const sharp = c === cellAt[OUT.r + ':' + OUT.p] || c === cellAt[IN.r + ':' + IN.p]; drawMorphHi(c.cv, c.k, c.k, 0, INKC, sharp ? 2.6 : 0.6); });
    drawMorphHi(glyph, TREE, TREE, 0, INKC, 2.6);
    const bx = (() => { const c = glyph.getContext('2d'), w = glyph.width, d = c.getImageData(0, 0, w, w).data; let x0 = w, y0 = w, x1 = 0, y1 = 0; for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 100) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return [x0 / w, y0 / w, (x1 + 1) / w, (y1 + 1) / w]; })();
    logo.style.cssText = `position:absolute;left:${(W - G) / 2 + bx[0] * G}px;top:${GY + bx[1] * G}px;width:${(bx[2] - bx[0]) * G}px;height:${(bx[3] - bx[1]) * G}px;background:${INKC};-webkit-mask:url(assets/brand/native-logo-trim.png) left center/auto 100% no-repeat, var(--fleck) 0 0/64px repeat;-webkit-mask-composite:source-in;mask:url(assets/brand/native-logo-trim.png) left center/auto 100% no-repeat, var(--fleck) 0 0/64px repeat;mask-composite:intersect;clip-path:inset(2px)`;
    const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    const io = (x) => { x = Math.min(1, Math.max(0, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    const seg = (t, a, b) => (t - a) / (b - a);
    const name = (ri) => { const n = REGIONS[RS[ri]][0]; return n.charAt(0).toUpperCase() + n.slice(1); };
    // The camera: a sheet cell grows to the large glyph's size and place (z = 1).
    const camera = (cell, z) => { const f = G / cell.s, s2 = 1 + (f - 1) * z, cx = cell.x + cell.s / 2, cy = cell.y + cell.s / 2, tx = W / 2, ty = GY + G / 2; sheet.style.transform = `translate(${cx + (tx - cx) * z - s2 * cx}px,${cy + (ty - cy) * z - s2 * cy}px) scale(${s2})`; };
    const HOLD = BLUE ? 0.75 : 1.5, MORPH = BLUE ? 0.65 : 1.2, STEP = HOLD + MORPH, T0 = BLUE ? 1.2 : 2.2;
    // part one: tree, then the first six; the pull-back; part two: from the
    // seventh to the last, then the tree.
    const one = [TREE, ...seq.slice(0, 6).map((x) => x.k)], two = [...seq.slice(6).map((x) => x.k), TREE];
    const oneEnd = T0 + (one.length - 1) * STEP + HOLD, ZOUT = BLUE ? 1.9 : 2.4, SHEET = 3.6, ZIN = 2.4;
    const twoStart = BLUE ? Infinity : oneEnd + ZOUT + SHEET + ZIN, END_T = BLUE ? oneEnd + ZOUT + 2.6 : twoStart + (two.length - 1) * STEP + 1.6;
    window.promoLength = END_T;
    const shownOne = (j) => (j >= 1 ? seq[j - 1].ri : -1), shownTwo = (j) => (j < two.length - 1 ? seq[6 + j].ri : -1);
    const setNames = (from, to, mid, fade) => {
      if (mid && from !== to) { nA.textContent = from >= 0 ? name(from) : ''; nB.textContent = to >= 0 ? name(to) : ''; nA.style.opacity = from >= 0 ? 1 - ease(fade / 0.55) : 0; nB.style.opacity = to >= 0 ? ease((fade - 0.45) / 0.55) : 0; }
      else { const r = mid ? from : to; nA.textContent = r >= 0 ? name(r) : ''; nA.style.opacity = r >= 0 ? 1 : 0; nB.style.opacity = 0; }
    };
    window.promoFrame = (t) => {
      let a, b, u, z = 1, cell = null, titleK = 1;
      if (t < T0) { a = b = TREE; u = 0; setNames(-1, -1, false, 0); }
      else if (t < oneEnd) {
        const i = Math.min(one.length - 1, Math.floor((t - T0) / STEP)), local = t - T0 - i * STEP;
        if (i < one.length - 1 && local < MORPH) { a = one[i]; b = one[i + 1]; u = io(seg(local, 0, MORPH)); setNames(shownOne(i), shownOne(i + 1), true, seg(local, 0, MORPH)); }
        else { a = b = one[i + (i < one.length - 1 ? 1 : 0)]; u = 0; setNames(-1, shownOne(Math.min(one.length - 1, i + (i < one.length - 1 && local >= MORPH ? 1 : 0))), false, 0); }
      } else if (t < twoStart) {
        // the pull-back to the sheet, the sheet, and the way back in
        a = b = OUT.k; u = 0;
        if (t < oneEnd + ZOUT) { z = 1 - io(seg(t, oneEnd, oneEnd + ZOUT)); cell = cellAt[OUT.r + ':' + OUT.p]; }
        else if (t < oneEnd + ZOUT + SHEET) { z = 0; cell = cellAt[OUT.r + ':' + OUT.p]; }
        else { z = io(seg(t, oneEnd + ZOUT + SHEET, twoStart)); cell = cellAt[IN.r + ':' + IN.p]; a = b = IN.k; }
        titleK = Math.max(0, z * 2 - 1);
        const r = t < oneEnd + ZOUT + SHEET ? OUT.ri : IN.ri; nA.textContent = name(r); nB.style.opacity = 0;
      } else {
        const i = Math.min(two.length - 1, Math.floor((t - twoStart) / STEP)), local = t - twoStart - i * STEP;
        if (i < two.length - 1 && local > HOLD) { a = two[i]; b = two[i + 1]; u = io(seg(local, HOLD, STEP)); setNames(shownTwo(i), shownTwo(i + 1), true, seg(local, HOLD, STEP)); }
        else { a = b = two[i]; u = 0; setNames(-1, shownTwo(i), false, 0); }
      }
      if (cell) { camera(cell, z); sheet.style.opacity = 1; if (BLUE) { const lo = ease((0.14 - z) / 0.14).toFixed(3); sheet.querySelectorAll('.sheet-lab').forEach((l) => { l.style.opacity = lo; }); } } else sheet.style.opacity = 0;
      // the large glyph hands to the sheet as the camera leaves it, and back
      const big = cell ? ease((z - 0.94) / 0.06) : 1;
      if (cell) { nA.style.opacity = titleK; }
      const key = a + ':' + b + ':' + u.toFixed(3);
      if (glyph.key !== key) { glyph.key = key; drawMorphHi(glyph, a, b, u, INKC, 2.6); }
      const startLogo = ease(t / 1.0) * (1 - ease(seg(t, T0, T0 + 0.25)));
      const endAt = twoStart + (two.length - 2) * STEP + STEP;
      const endLogo = BLUE ? 0 : ease(seg(t, endAt - 0.05, endAt + 0.3));
      logo.style.opacity = Math.max(startLogo, endLogo);
      glyph.style.opacity = t < T0 ? 0 : (1 - endLogo) * big;
    };
    window.promoFrame(0);
    if (!/record/.test(new URLSearchParams(SEARCH).get('promo'))) { const t0 = performance.now(); const go = (now) => { window.promoFrame(((now - t0) / 1000) % END_T); requestAnimationFrame(go); }; requestAnimationFrame(go); }
    window.promoReady = true;
  });
  // Preview only (?fields): a glyph's shape field by name, for tracing it
  // to a vector outline (window.nativeField(name) -> [size, values]).
  if (new URLSearchParams(SEARCH).has('fields')) makeFields().then(() => { window.nativeField = (n) => { const k = AT[n]; if (k === undefined) return null; ensureFields([k]); return [ER, Array.from(fields[k], (v) => Math.round(v * 100) / 100)]; }; window.nativeFieldsReady = true; });
  // Preview only: five more films (?promo=d..h; record-d..h to step them).
  // d: where are you (the sun round the world, each region's glyph and its
  // time at one moment); e: one species and its specimen card (&species=);
  // f: the tree becomes everything; g: an article's pull quote (&n=); h: the
  // opening sentences under the tree.
  if (PROMO && 'defghijk'.includes(PROMO)) makeFields().then(async () => {
    await document.fonts.ready;
    const Q = new URLSearchParams(SEARCH);
    // &dark=1: the site's dark mode, the navy ground with light ink
    const DARKF = new URLSearchParams(SEARCH).get('dark') === '1';
    const PAPER = DARKF ? '#0d1120' : '#e7eaf3', INKC = DARKF ? '#e0e3eb' : '#0c0e11', SOFTC = DARKF ? '#9da5be' : '#3a4353';
    const SIZES = { d: [1080, 1350], e: [1080, 1080], f: [1080, 1080], g: [1080, 1350], h: [1920, 1080], i: [1920, 1080], j: [2400, 1260], k: [1080, 1350] };
    const [W, H] = SIZES[PROMO];
    const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    const io = (x) => { x = Math.min(1, Math.max(0, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    const seg = (t, a, b) => (t - a) / (b - a);
    const stage = document.createElement('div');
    stage.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px;z-index:9999;overflow:hidden;background:${PAPER};color:${INKC}`;
    document.body.append(stage);
    const el = (css, text = '') => { const d = document.createElement('div'); d.style.cssText = css; if (text) d.textContent = text; stage.append(d); return d; };
    const canvas = (x, y, sz) => { const c = document.createElement('canvas'); c.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${sz}px;height:${sz}px`; stage.append(c); return c; };
    // the exact logo laid over the drawn tree in a canvas
    const logoOver = (cv, x, y, sz) => {
      drawMorphHi(cv, AT.tree, AT.tree, 0, INKC, 2.6);
      const c = cv.getContext('2d'), w = cv.width, d = c.getImageData(0, 0, w, w).data; let x0 = w, y0 = w, x1 = 0, y1 = 0;
      for (let yy = 0; yy < w; yy++) for (let xx = 0; xx < w; xx++) if (d[(yy * w + xx) * 4 + 3] > 100) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
      cv.key = '';
      // the logo itself, laid exactly over the drawn tree
      const ew = (x1 + 1 - x0) / w * sz, eh = (y1 + 1 - y0) / w * sz;
      const box = el(`position:absolute;left:${x + x0 / w * sz}px;top:${y + y0 / w * sz}px;width:${ew}px;height:${eh}px;background:${INKC};opacity:0`);
      box.style.cssText += `;-webkit-mask:url(assets/brand/native-logo-trim.png) left center/auto 100% no-repeat, var(--fleck) 0 0/64px repeat;-webkit-mask-composite:source-in;mask:url(assets/brand/native-logo-trim.png) left center/auto 100% no-repeat, var(--fleck) 0 0/64px repeat;mask-composite:intersect;clip-path:inset(2px)`;
      return box;
    };
    const draw = (cv, a, b, u, S = 2.6) => { const k = a + ':' + b + ':' + u.toFixed(3); if (cv.key !== k) { cv.key = k; drawMorphHi(cv, a, b, u, INKC, S); } };
    // letters written in one after another
    const letters = (box, text) => { box.innerHTML = [...text].map((ch) => `<span>${ch === ' ' ? ' ' : esc(ch)}</span>`).join(''); return [...box.children]; };
    const writeIn = (spans, t, start, per = 0.014, fade = 0.6) => spans.forEach((sp, i) => { sp.style.opacity = ease(seg(t, start + i * per, start + i * per + fade)); });
    const cap = (n) => n.charAt(0).toUpperCase() + n.slice(1);
    const TREE_IMG = Promise.resolve();
    let frame = null, END = 10;

    if (PROMO === 'd') {
      // the sun round the world: east to west, one moment, each place's time
      const STOPS = [['newZealand', 'Pacific/Auckland'], ['australia', 'Australia/Sydney'], ['eastAsia', 'Asia/Tokyo'], ['southeastAsia', 'Asia/Singapore'], ['southAsia', 'Asia/Kolkata'], ['middleEast', 'Asia/Dubai'], ['africa', 'Africa/Nairobi'], ['mediterranean', 'Europe/Rome'], ['northernEurope', 'Europe/London'], ['southAmerica', 'America/Sao_Paulo'], ['greatLakes', 'America/Toronto'], ['desert', 'America/Mexico_City'], ['california', 'America/Los_Angeles'], ['pacificNW', 'America/Vancouver'], ['pacific', 'Pacific/Honolulu']];
      const ks = STOPS.map(([r]) => AT[REGIONS[r][1].split(' ')[0]]);
      ensureFields([AT.tree, ...ks]);
      const G = 600, gx = (W - G) / 2, gy = 300;
      const cv = canvas(gx, gy, G);
      const nA = el(`position:absolute;left:0;right:0;top:170px;text-align:center;font-family:var(--font-text);font-size:38px;color:${SOFTC}`), nB = el(nA.style.cssText);
      const tA = el(`position:absolute;left:0;right:0;top:${gy + G + 70}px;text-align:center;font-family:var(--font-title);font-size:64px;font-variant-numeric:tabular-nums`), tB = el(tA.style.cssText);
      const BASE = Date.UTC(2026, 10, 10, 18, 0, 0);
      const fmt = (tz, t) => new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(new Date(BASE + t * 60000));
      const HOLD = 0.55, MORPH = 0.55, STEP = HOLD + MORPH, T0 = 0.6;
      END = T0 + STOPS.length * STEP + 0.6;
      frame = (t) => {
        const i = Math.min(STOPS.length - 1, Math.max(0, Math.floor((t - T0) / STEP))), local = t - T0 - i * STEP, next = Math.min(STOPS.length - 1, i + 1);
        const u = i < STOPS.length - 1 && local > HOLD ? io(seg(local, HOLD, STEP)) : 0;
        draw(cv, ks[i], ks[next], u);
        const showIn = ease(seg(t, 0, 0.5));
        cv.style.opacity = showIn;
        nA.textContent = cap(REGIONS[STOPS[i][0]][0]); nB.textContent = cap(REGIONS[STOPS[next][0]][0]);
        tA.textContent = fmt(STOPS[i][1], t); tB.textContent = fmt(STOPS[next][1], t);
        const outA = u > 0 ? ease(seg(u, 0.05, 0.45)) : 0, inB = u > 0 ? ease(seg(u, 0.55, 0.95)) : 0;
        nA.style.opacity = tA.style.opacity = showIn * (1 - outA); nB.style.opacity = tB.style.opacity = showIn * inB;
      };
    } else if (PROMO === 'e') {
      // one species: the glyph comes in, then its specimen card fills in
      const key = Q.get('species') || 'whiteTrillium', k = AT[key];
      ensureFields([k]);
      const G = 470, cv = canvas((W - G) / 2, 80, G);
      const note = NOTES[key] || '', m = /^([^:]+):/.exec(note);
      const cells = [['Family', SPECIMEN[key]], ['Scientific name', SPECIMEN_SCI[key] || (m ? m[1].replace(/\s*\([^)]*\)\s*$/, '').trim() : '')], ['Common name', plantName(key)]];
      if (SPECIMEN_LOCAL[key]) cells.push(['Local name', SPECIMEN_LOCAL[key]]);
      const RW = 900, rx = (W - RW) / 2, cw = RW / cells.length, ry = 600;
      el(`position:absolute;left:${rx}px;top:${ry}px;width:${RW}px;height:1px;background:color-mix(in srgb, ${INKC} 22%, transparent)`).classList.add('rule');
      el(`position:absolute;left:${rx}px;top:${ry + 118}px;width:${RW}px;height:1px;background:color-mix(in srgb, ${INKC} 22%, transparent)`).classList.add('rule');
      const parts = cells.map(([h, v], i) => { const box = el(`position:absolute;left:${rx + i * cw}px;top:${ry + 22}px;width:${cw}px;text-align:center;font-family:var(--font-title)`); box.innerHTML = `<div style="font-size:20px;color:${SOFTC}">${esc(h)}</div><div style="font-size:30px;margin-top:12px">${esc(v)}</div>`; return box; });
      const desc = el(`position:absolute;left:${(W - 820) / 2}px;top:${ry + 160}px;width:820px;text-align:center;font-family:var(--font-text);font-size:25px;line-height:1.55;color:${SOFTC}`, SPECIMEN_DESC[key] || '');
      const rules = [...stage.querySelectorAll('.rule')];
      END = 10;
      frame = (t) => {
        draw(cv, k, k, 0);
        const g = ease(seg(t, 0.2, 1.8));
        cv.style.opacity = g; cv.style.transform = `translateY(${(1 - g) * 18}px) scale(${0.9 + g * 0.1})`;
        rules.forEach((r) => { r.style.transform = `scaleX(${ease(seg(t, 2.0, 2.9))})`; });
        parts.forEach((p, i) => { const u = ease(seg(t, 2.3 + i * 0.35, 3.0 + i * 0.35)); p.style.opacity = u; p.style.transform = `translateY(${(1 - u) * 8}px)`; });
        const du = ease(seg(t, 4.2, 5.2)); desc.style.opacity = du; desc.style.transform = `translateY(${(1 - du) * 8}px)`;
      };
    } else if (PROMO === 'f') {
      // the tree becomes everything: a glyph from every region, quickly, and back
      const picks = Object.keys(REGIONS).map((r) => AT[REGIONS[r][1].split(' ')[0]]).concat([AT.sugarMapleKeys, AT.kookaburra]);
      ensureFields([AT.tree, ...picks]);
      const G = 480, x = (W - G) / 2, y = (H - G) / 2, cv = canvas(x, y, G), logo = logoOver(cv, x, y, G);
      const seq = [AT.tree, ...picks, AT.tree], HOLD = 0.13, MORPH = 0.3, STEP = HOLD + MORPH, T0 = 1.3;
      END = T0 + (seq.length - 1) * STEP + 1.6;
      frame = (t) => {
        const i = Math.min(seq.length - 1, Math.max(0, Math.floor((t - T0) / STEP))), local = t - T0 - i * STEP;
        const a = seq[i], b = seq[Math.min(seq.length - 1, i + 1)], u = t < T0 || i >= seq.length - 1 ? 0 : io(seg(local, 0, MORPH));
        draw(cv, t < T0 ? AT.tree : a, t < T0 ? AT.tree : b, u);
        const endAt = T0 + (seq.length - 2) * STEP + MORPH;
        const lo = Math.max(ease(t / 0.8) * (1 - ease(seg(t, T0 - 0.05, T0 + 0.1))), ease(seg(t, endAt, endAt + 0.25)));
        logo.style.opacity = lo; cv.style.opacity = t < T0 ? 0 : 1 - ease(seg(t, endAt, endAt + 0.25));
      };
    } else if (PROMO === 'g') {
      // an article's pull quote, written in under its glyph, then its title
      const n = +(Q.get('n') || 0), P = WRITING.pieces.filter((w) => w.quote), w = P[n % P.length];
      const WG = WRITING_GLYPHS.greatLakes.split(' ').map((x) => AT[x]), k = WG[WRITING.pieces.indexOf(w) % WG.length];
      ensureFields([k]);
      // &items=1: the quote large in Items Text, the block centred, and the
      // glyph morphing out of the tree (the newer cards' style)
      const ITEMS = Q.get('items') === '1';
      const G = 300, cv = canvas((W - G) / 2, 150, G);
      const qb = el(ITEMS ? `position:absolute;left:${(W - 900) / 2}px;top:520px;width:900px;text-align:center;font-family:var(--font-text);font-size:76px;line-height:1.18;text-wrap:balance` : `position:absolute;left:${(W - 880) / 2}px;top:520px;width:880px;text-align:center;font-family:var(--font-title);font-size:58px;line-height:1.16`);
      const spans = letters(qb, `“${w.quote}”`);
      if (ITEMS) {
        // centre the glyph, the quote, the title and the byline as one block
        const blockH = G + 50 + qb.offsetHeight + 150, top = Math.round((H - blockH) / 2);
        cv.style.top = top + 'px'; qb.style.top = top + G + 50 + 'px';
      }
      const qTop = parseFloat(qb.style.top);
      const tb = el(`position:absolute;left:0;right:0;top:${qTop + qb.offsetHeight + 70}px;text-align:center;font-family:var(--font-text);font-size:${ITEMS ? 34 : 28}px`, w.title);
      const bb = el(`position:absolute;left:0;right:0;top:${qTop + qb.offsetHeight + (ITEMS ? 124 : 116)}px;text-align:center;font-family:var(--font-text);font-size:${ITEMS ? 26 : 22}px;color:${SOFTC}`, w.byline.replace(/^by /, ''));
      if (ITEMS) ensureFields([AT.tree]);
      END = 2.4 + spans.length * 0.022 + 3.6;
      frame = (t) => {
        if (ITEMS) { draw(cv, AT.tree, k, io(seg(t, 0.2, 1.4))); cv.style.opacity = ease(seg(t, 0, 0.3)); }
        else { draw(cv, k, k, 0); const g = ease(seg(t, 0.1, 1.2)); cv.style.opacity = g; cv.style.transform = `scale(${0.92 + g * 0.08})`; }
        writeIn(spans, t, 1.0, 0.022, 0.55);
        const e = 1.0 + spans.length * 0.022 + 0.4;
        tb.style.opacity = ease(seg(t, e, e + 0.6)); bb.style.opacity = ease(seg(t, e + 0.2, e + 0.8));
      };
    } else if (PROMO === 'h') {
      // the opening: each sentence written in under the tree, read, and away
      const G = 190, x = (W - G) / 2, y = 250, cv = canvas(x, y, G), logo = logoOver(cv, x, y, G);
      const lines = LINES.map((ln) => { const b = el(`position:absolute;left:${(W - 1180) / 2}px;top:520px;width:1180px;text-align:center;font-family:var(--font-title);font-size:46px;line-height:1.3`); return { b, spans: letters(b, plain(ln)), len: plain(ln).length }; });
      const times = []; let at = 1.4;
      lines.forEach((L) => { const write = L.len * 0.011 + 0.75, read = 1.1 + L.len * 0.026; times.push([at, at + write + read]); at += write + read + 0.55; });
      END = at + 1.2;
      frame = (t) => {
        logo.style.opacity = ease(t / 1.0); cv.style.opacity = 0;
        lines.forEach((L, i) => { const [s0, s1] = times[i]; const on = t >= s0 - 0.01 && t < s1 + 0.6; L.b.style.display = on ? 'block' : 'none'; if (!on) return; writeIn(L.spans, t, s0, 0.011, 0.75); L.b.style.opacity = 1 - ease(seg(t, s1, s1 + 0.5)); });
      };
    } else if (PROMO === 'i') {
      // the opening at its own pace, the tree morphing into a new glyph at
      // each sentence and back to the tree for the last
      const G = 190, x = (W - G) / 2, y = 250, cv = canvas(x, y, G), logo = logoOver(cv, x, y, G);
      const names = ['whiteTrillium', 'sugarMaple', 'monarch', 'whitePine', 'lakeTroutTrue'];
      const seq = LINES.map((_, i) => (i === 0 || i === LINES.length - 1 ? AT.tree : AT[names[(i - 1) % names.length]]));
      ensureFields([AT.tree, ...seq]);
      const lines = LINES.map((ln) => { const b = el(`position:absolute;left:${(W - 1180) / 2}px;top:520px;width:1180px;text-align:center;font-family:var(--font-title);font-size:46px;line-height:1.3`); return { b, spans: letters(b, plain(ln)), len: plain(ln).length }; });
      const times = []; let at = 1.4;
      lines.forEach((L) => { const write = L.len * 0.0085 + 0.55, read = 1.1 + L.len * 0.026; times.push([at, at + write + read]); at += write + read + 0.55; });
      END = at + 1.2;
      const MORPH = 0.4;
      frame = (t) => {
        // which glyph, and the morph to the next as one sentence hands to the next
        let a = seq[0], b = seq[0], u = 0;
        for (let i = 0; i < lines.length; i++) {
          const m0 = times[i][1] + 0.1;
          if (t >= times[i][0] - 0.01) { a = b = seq[i]; u = 0; }
          if (i < lines.length - 1 && t >= m0 && t < m0 + MORPH) { a = seq[i]; b = seq[i + 1]; u = io(seg(t, m0, m0 + MORPH)); }
        }
        draw(cv, a, b, u);
        const isTree = a === AT.tree && b === AT.tree;
        logo.style.opacity = isTree ? ease(t / 1.0) : 0; cv.style.opacity = isTree ? 0 : 1;
        lines.forEach((L, i) => { const [s0, s1] = times[i]; const on = t >= s0 - 0.01 && t < s1 + 0.6; L.b.style.display = on ? 'block' : 'none'; if (!on) return; writeIn(L.spans, t, s0, 0.0085, 0.55); L.b.style.opacity = 1 - ease(seg(t, s1, s1 + 0.5)); });
      };
    } else if (PROMO === 'j') {
      // The link preview (og:video), drawn at twice 1200 x 630 for a sharp
      // downscale. The still (og:image) is the first and last frame: the logo
      // over the site's first line. Two versions (&v=1, &v=2):
      // v1 (5 s): the line goes, the logo runs through glyphs from every
      //   region, quick at first and slowing into the logo, and the line
      //   writes in again letter by letter.
      // v2 (6 s): the line blurs away, the glyphs run, a quick cut through
      //   the work follows (slowing), the logo comes back and the line
      //   morphs in out of a blur.
      const V = +(Q.get('v') || 2);
      if (V >= 3) {
        // v3 (6 s): the tree alone, big in the middle, morphing through a
        //   glyph from four regions at an even pace and back to the tree.
        // v4 (6 s): the same, as the footer's lockup: the glyph beside the
        //   Native wordmark, which stays still.
        const STEP = 1.1, MORPHT = 0.55, T0 = 0.5;
        const pool = ['whiteTrillium', 'oliveBranch', 'cherryTrue', 'kingProtea'].map((x) => AT[x]).filter((k) => k !== undefined);
        const seq = [AT.tree, ...pool, AT.tree];
        ensureFields(seq);
        let cv2, logo2;
        if (V === 3) {
          const G2 = 460 * 2, x = (W - G2) / 2, y = Math.round((H - G2 * 0.7) / 2 - G2 * 0.128);
          cv2 = canvas(x, y, G2); logo2 = logoOver(cv2, x, y, G2);
        } else {
          const L = 940 * 2, gw = 0.2146 * L, ww = 0.7433 * L, wh = ww * 568 / 1995, G2 = Math.round(gw * 1.25);
          const x0 = (W - (gw + 0.0421 * L + ww)) / 2, wordTop = Math.round((H - wh) / 2), wordBottom = wordTop + wh;
          const gx2 = Math.round(x0 + gw / 2 - G2 / 2), gy2 = Math.round(wordBottom - G2 * 0.84);
          cv2 = canvas(gx2, gy2, G2); logo2 = logoOver(cv2, gx2, gy2, G2);
          const word = el(`position:absolute;left:${x0 + gw + 0.0421 * L}px;top:${wordTop}px;width:${ww}px;height:${wh}px;background:${INKC};-webkit-mask:url(assets/brand/native-wordmark-foot.png) 0 0/100% 100% no-repeat, var(--fleck) 0 0/256px repeat;-webkit-mask-composite:source-in;mask:url(assets/brand/native-wordmark-foot.png) 0 0/100% 100% no-repeat, var(--fleck) 0 0/256px repeat;mask-composite:intersect;clip-path:inset(0.5px)`);
        }
        END = T0 + (seq.length - 1) * STEP;
        frame = (t) => {
          t = ((t % END) + END) % END;
          const k = Math.min(seq.length - 2, Math.max(0, Math.floor((t - T0) / STEP))), lt = t - T0 - k * STEP;
          const u = t < T0 ? 0 : io(seg(lt, 0, MORPHT));
          draw(cv2, t < T0 ? AT.tree : seq[k], t < T0 ? AT.tree : seq[k + 1], u, 2.6);
          // the exact logo whenever the tree stands still
          const lastIn = T0 + (seq.length - 2) * STEP;
          const lo = Math.max(1 - ease(seg(t, T0 - 0.02, T0 + 0.1)), ease(seg(t, lastIn + MORPHT - 0.25, lastIn + MORPHT + 0.05)));
          logo2.style.opacity = lo; cv2.style.opacity = 1 - lo;
        };
      } else {
      const K = 2, G = 280 * K, gx = (W - G) / 2, gy = 119 * K;
      const TAG = LINES[0].replace(/\*/g, '');
      const picks = Object.keys(REGIONS).map((r) => AT[REGIONS[r][1].split(' ')[0]]).filter((k) => k !== undefined);
      ensureFields([AT.tree, ...picks]);
      const cv = canvas(gx, gy, G), logo = logoOver(cv, gx, gy, G);
      const say = el(`position:absolute;left:${(W - 1060 * K) / 2}px;top:${gy + G * 0.828 + 34 * K}px;width:${1060 * K}px;text-align:center;font-family:var(--font-title);font-size:${36 * K}px;line-height:1.24;text-wrap:balance;color:${INKC}`);
      if (V === 1) {
        const seq = [AT.tree, ...picks, AT.tree];
        const spans = letters(say, TAG);
        const OUT0 = 0.5, OUT1 = 0.85, RUN0 = 0.8, RUN1 = 3.0, IN0 = 3.1, PER = 0.008, FADE = 0.35;
        END = 5;
        frame = (t) => {
          t = ((t % END) + END) % END;
          let a = AT.tree, b = AT.tree, u = 0;
          if (t > RUN0 && t < RUN1) {
            const x = (t - RUN0) / (RUN1 - RUN0), p = (seq.length - 1) * (1 - (1 - x) * (1 - x));
            const k = Math.min(seq.length - 2, Math.floor(p)), f = p - k;
            a = seq[k]; b = seq[k + 1]; u = f * f * (3 - 2 * f);
          }
          draw(cv, a, b, u, 2.6);
          const lo = 1 - ease(seg(t, RUN0 - 0.02, RUN0 + 0.1)) + ease(seg(t, RUN1 - 0.3, RUN1 + 0.04));
          logo.style.opacity = Math.min(1, lo); cv.style.opacity = 1 - Math.min(1, lo);
          if (t < IN0) { const o = 1 - ease(seg(t, OUT0, OUT1)); spans.forEach((sp) => { sp.style.opacity = o; }); }
          else writeIn(spans, t, IN0, PER, FADE);
        };
      } else {
        const seq = [AT.tree, ...picks.slice(0, 11)];
        // each letter its own block (so it can blur and rise), each word kept whole
        say.innerHTML = TAG.split(' ').map((w) => `<span style="white-space:nowrap">${[...w].map((ch) => `<span style="display:inline-block">${esc(ch)}</span>`).join('')}</span>`).join(' ');
        const spans = [...say.querySelectorAll('span span')];
        // the work, one picture from each piece, cut in a frame at the centre
        const SHOTS = ['assets/work/hf0-cover.webp', 'assets/work/spellbook-001.webp', 'assets/work/tts-site-01-home-light.webp', 'assets/work/rubric-live-what-can-you-build-with-jev.webp', 'assets/work/hf0-spread-008.webp', 'assets/work/basis-cover.webp', 'assets/work/spellbook-pair.webp'];
        const FW = 640 * K, FH = 380 * K, fx = (W - FW) / 2, fy = (H - FH) / 2;
        const shots = await Promise.all(SHOTS.map(async (src) => { const im = new Image(); im.src = src; try { await im.decode(); } catch {} im.style.cssText = `position:absolute;left:${fx}px;top:${fy}px;width:${FW}px;height:${FH}px;object-fit:cover;opacity:0`; stage.append(im); return im; }));
        const OUT0 = 0.5, OUT1 = 0.85, RUN0 = 0.8, RUN1 = 2.05, CUT0 = 2.0, CUT1 = 3.45, IN0 = 3.65, PER = 0.009, MORPH = 0.6;
        END = 6;
        // the cuts slow as they go: each a little longer than the one before
        const cutLen = SHOTS.map((_, k) => 1 + k * 0.22), cutSum = cutLen.reduce((x, y) => x + y, 0);
        const cutAt = []; { let x = CUT0; cutLen.forEach((l) => { cutAt.push(x); x += (l / cutSum) * (CUT1 - CUT0); }); cutAt.push(CUT1); }
        frame = (t) => {
          t = ((t % END) + END) % END;
          let a = AT.tree, b = AT.tree, u = 0;
          if (t > RUN0 && t < RUN1) {
            const p = (seq.length - 1) * seg(t, RUN0, RUN1), k = Math.min(seq.length - 2, Math.floor(p)), f = p - k;
            a = seq[k]; b = seq[k + 1]; u = f * f * (3 - 2 * f);
          } else if (t >= RUN1 && t < CUT1) { a = b = seq[seq.length - 1]; }
          draw(cv, a, b, u, 2.6);
          let shown = -1;
          for (let k = 0; k < shots.length; k++) if (t >= cutAt[k] && t < cutAt[k + 1]) shown = k;
          // (the picture before stays underneath until the next has fully come in, so no cut dips to the paper)
          shots.forEach((im, k) => { im.style.opacity = k === shown ? Math.min(1, ease(seg(t, cutAt[k], cutAt[k] + 0.05))) : k === shown - 1 && t < cutAt[shown] + 0.05 ? 1 : k === shots.length - 1 && t >= CUT1 ? 1 - ease(seg(t, CUT1, CUT1 + 0.2)) : 0; });
          const glyphOn = 1 - ease(seg(t, CUT0, CUT0 + 0.08));
          const lo = Math.max(1 - ease(seg(t, RUN0 - 0.02, RUN0 + 0.1)), ease(seg(t, CUT1 + 0.05, CUT1 + 0.35)));
          logo.style.opacity = lo; cv.style.opacity = t < CUT0 ? (1 - lo) * glyphOn : 0;
          spans.forEach((sp, k) => {
            let o, bl;
            if (t < IN0) { const x = ease(seg(t, OUT0, OUT1)); o = 1 - x; bl = x * 10; }
            else { const x = ease(seg(t, IN0 + k * PER, IN0 + k * PER + MORPH)); o = x; bl = (1 - x) * 12; }
            sp.style.opacity = o.toFixed(3); sp.style.filter = bl > 0.05 ? `blur(${(bl * K).toFixed(2)}px)` : 'none';
            sp.style.transform = t >= IN0 && o < 1 ? `translateY(${((1 - o) * 6 * K).toFixed(2)}px)` : 'none';
          });
        };
      }
      }
    } else if (PROMO === 'k') {
      // The opening lines as cards, one after another: on each, six glyphs
      // (one region's) morph in out of the tree, then the line comes in,
      // set large in Items Text. &card=n holds card n settled, for a still.
      const RG = ['greatLakes', 'pacificNW', 'mediterranean', 'eastAsia', 'africa', 'australia', 'alps'];
      const sets = LINES.map((_, i) => REGIONS[RG[i % RG.length]][1].split(' ').map((x) => AT[x]).filter((k) => k !== undefined).slice(0, 6));
      ensureFields([AT.tree, ...sets.flat()]);
      const GS = 200, GAP = 46, gx0 = (W - (3 * GS + 2 * GAP)) / 2, gy0 = 150;
      const cards = LINES.map((ln, i) => {
        const card = el(`position:absolute;inset:0;opacity:0`);
        const cvs = sets[i].map((k, j) => { const c = document.createElement('canvas'); c.style.cssText = `position:absolute;left:${gx0 + (j % 3) * (GS + GAP)}px;top:${gy0 + Math.floor(j / 3) * (GS + 20)}px;width:${GS}px;height:${GS}px`; card.append(c); return c; });
        const len = ln.replace(/\*/g, '').length, fs = len < 60 ? 76 : len < 140 ? 60 : 50;
        const tx = document.createElement('div');
        tx.style.cssText = `position:absolute;left:${(W - 900) / 2}px;top:${gy0 + 2 * GS + 20 + 90}px;width:900px;text-align:center;font-family:var(--font-text);font-size:${fs}px;line-height:1.24;text-wrap:balance;color:${INKC}`;
        tx.innerHTML = emph(esc(ln)).split(' ').map((w) => `<span style="display:inline-block;white-space:nowrap">${w}</span>`).join(' ');
        card.append(tx);
        // the region's name over its six glyphs
        const rg = document.createElement('div');
        rg.style.cssText = `position:absolute;left:0;right:0;text-align:center;font-family:var(--font-text);font-size:32px;color:${SOFTC}`;
        rg.textContent = cap(REGIONS[RG[i % RG.length]][0]);
        card.append(rg);
        // the name, the glyphs and the line together, centred on the card
        const RH = 32 * 1.3 + 44, blockH = RH + 2 * GS + 20 + 90 + tx.offsetHeight, top = Math.round((H - blockH) / 2) - 10;
        rg.style.top = top + 'px';
        cvs.forEach((c, j) => { c.style.top = top + RH + Math.floor(j / 3) * (GS + 20) + 'px'; });
        tx.style.top = top + RH + 2 * GS + 20 + 90 + 'px';
        rg.className = 'k-region';
        const words = [...tx.children];
        const hold = 1.8 + len * 0.016;
        return { card, cvs, words, ks: sets[i], len: 1.4 + words.length * 0.05 + 0.7 + hold };
      });
      const starts = []; { let a = 0; cards.forEach((c) => { starts.push(a); a += c.len; }); END = a; }
      const FADE = 0.45;
      const show = (c, lt) => {
        // six glyphs, each morphing out of the tree, one after another
        c.cvs.forEach((cv, j) => { const u = io(seg(lt, 0.1 + j * 0.12, 0.1 + j * 0.12 + 1.0)); draw(cv, AT.tree, c.ks[j], u, 2.6); cv.style.opacity = ease(seg(lt, j * 0.12, j * 0.12 + 0.3)); });
        c.card.querySelector('.k-region').style.opacity = ease(seg(lt, 0, 0.5));
        // then the line, word by word, out of a blur
        c.words.forEach((w, k) => { const x = ease(seg(lt, 1.0 + k * 0.05, 1.0 + k * 0.05 + 0.7)); w.style.opacity = x.toFixed(3); w.style.filter = x < 0.995 ? `blur(${((1 - x) * 10).toFixed(2)}px)` : 'none'; w.style.transform = x < 0.995 ? `translateY(${((1 - x) * 10).toFixed(2)}px)` : 'none'; });
      };
      const only = Q.get('card');
      frame = (t) => {
        if (only !== null) { const i = +only; cards.forEach((c, k) => { c.card.style.opacity = k === i ? 1 : 0; }); show(cards[i], 99); return; }
        t = ((t % END) + END) % END;
        cards.forEach((c, i) => {
          const lt = t - starts[i], on = lt >= 0 && lt < c.len;
          if (!on) { c.card.style.opacity = 0; return; }
          c.card.style.opacity = Math.min(ease(seg(lt, 0, 0.25)), 1 - ease(seg(lt, c.len - FADE, c.len))) ;
          show(c, lt);
        });
      };    }
    window.promoLength = END;
    window.promoFrame = frame;
    await TREE_IMG; await new Promise((r) => setTimeout(r, 200));
    frame(0);
    if (!PROMO_REC) { const t0 = performance.now(); const go = (now) => { frame(((now - t0) / 1000) % END); requestAnimationFrame(go); }; requestAnimationFrame(go); }
    window.promoReady = true;
  });
  // Preview only (?glyphsheet=tree,mapleLeaf,...): the named glyphs side by
  // side at the vagueness asked for, to compare.
  const sheetOf = new URLSearchParams(SEARCH).get('glyphsheet');
  if (sheetOf) makeFields().then(() => {
    const ks = sheetOf.split(',').map((n) => AT[n]).filter((k) => k !== undefined);
    ensureFields(ks);
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;z-index:999;display:flex;gap:2vw;align-items:center;justify-content:center;background:var(--e-paper)';
    // (?glyphsize= draws them larger, for exporting.)
    const gs = +new URLSearchParams(SEARCH).get('glyphsize') || 2.6;
    ks.forEach((k) => { const cv = document.createElement('canvas'); cv.style.width = '15vw'; cv.dataset.key = Object.keys(AT).find((n) => AT[n] === k) || ''; box.append(cv); drawMorphHi(cv, k, k, 0, GLYPH_GREEN, gs); });
    document.body.append(box);
  });
})();
