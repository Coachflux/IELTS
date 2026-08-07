const AppData = {
  vocabulary: [
    { word: "analyse", definition: "to examine something in detail to understand it better", example: "Students must analyse the data before drawing conclusions.", category: "Education", difficulty: "medium" },
    { word: "assess", definition: "to evaluate or estimate the nature, ability, or quality of something", example: "The teacher will assess your essay based on four criteria.", category: "Education", difficulty: "easy" },
    { word: "curriculum", definition: "the subjects comprising a course of study in a school or college", example: "The new curriculum includes more practical components.", category: "Education", difficulty: "medium" },
    { word: "dissertation", definition: "a long essay on a particular subject, especially one written for a university degree", example: "She spent six months researching her dissertation on climate policy.", category: "Education", difficulty: "hard" },
    { word: "pedagogy", definition: "the method and practice of teaching", example: "Modern pedagogy emphasises interactive learning over lectures.", category: "Education", difficulty: "hard" },
    { word: "scholarship", definition: "a grant or payment made to support a student's education", example: "He won a full scholarship to study engineering at Cambridge.", category: "Education", difficulty: "easy" },
    { word: "seminar", definition: "a conference or meeting for discussion or training", example: "The department holds a weekly seminar on recent research findings.", category: "Education", difficulty: "easy" },
    { word: "thesis", definition: "a statement or theory that is put forward as a premise to be maintained or proved", example: "Her thesis argues that social media affects adolescent mental health.", category: "Education", difficulty: "medium" },
    { word: "tuition", definition: "teaching or instruction, especially of individual pupils or small groups", example: "Private tuition can help students prepare for entrance exams.", category: "Education", difficulty: "easy" },
    { word: "academic", definition: "relating to education and scholarship", example: "His academic achievements earned him a place at Oxford.", category: "Education", difficulty: "easy" },
    { word: "biodiversity", definition: "the variety of plant and animal life in a particular habitat", example: "Rainforests are essential for maintaining global biodiversity.", category: "Environment", difficulty: "medium" },
    { word: "carbon footprint", definition: "the amount of carbon dioxide released into the atmosphere by an individual or organisation", example: "Many companies are trying to reduce their carbon footprint.", category: "Environment", difficulty: "easy" },
    { word: "deforestation", definition: "the action of clearing a wide area of trees", example: "Deforestation in the Amazon threatens countless species.", category: "Environment", difficulty: "medium" },
    { word: "ecosystem", definition: "a biological community of interacting organisms and their environment", example: "Coral reefs support diverse marine ecosystems.", category: "Environment", difficulty: "easy" },
    { word: "emissions", definition: "the production and discharge of something, especially gas or radiation", example: "Vehicle emissions contribute significantly to air pollution.", category: "Environment", difficulty: "easy" },
    { word: "erosion", definition: "the process of eroding or being eroded by wind, water, or other natural agents", example: "Soil erosion has damaged agricultural land in the region.", category: "Environment", difficulty: "medium" },
    { word: "habitat", definition: "the natural home or environment of an animal, plant, or other organism", example: "Urban expansion has destroyed the natural habitat of many birds.", category: "Environment", difficulty: "easy" },
    { word: "sustainable", definition: "able to be maintained at a certain rate or level without depleting resources", example: "We must develop sustainable energy sources for the future.", category: "Environment", difficulty: "medium" },
    { word: "conservation", definition: "prevention of wasteful use of a resource", example: "Wildlife conservation efforts have saved several species from extinction.", category: "Environment", difficulty: "medium" },
    { word: "renewable", definition: "capable of being replaced by natural ecological cycles", example: "Solar and wind are renewable sources of energy.", category: "Environment", difficulty: "easy" },
    { word: "algorithm", definition: "a process or set of rules followed in calculations or problem-solving", example: "Social media platforms use algorithms to personalise content.", category: "Technology", difficulty: "medium" },
    { word: "artificial intelligence", definition: "the theory and development of computer systems able to perform tasks requiring human intelligence", example: "Artificial intelligence is transforming healthcare diagnostics.", category: "Technology", difficulty: "easy" },
    { word: "automation", definition: "the use of largely automatic equipment in a system", example: "Factory automation has reduced production costs dramatically.", category: "Technology", difficulty: "medium" },
    { word: "cybersecurity", definition: "the state of being protected against criminal or unauthorised use of electronic data", example: "Businesses invest heavily in cybersecurity to protect customer data.", category: "Technology", difficulty: "medium" },
    { word: "digital", definition: "involving or relating to the use of computer technology", example: "The shift to digital learning accelerated during the pandemic.", category: "Technology", difficulty: "easy" },
    { word: "innovation", definition: "the introduction of new methods, ideas, or products", example: "Technological innovation drives economic growth in developed nations.", category: "Technology", difficulty: "easy" },
    { word: "interface", definition: "a point where two systems meet and interact", example: "The user interface should be intuitive and accessible.", category: "Technology", difficulty: "medium" },
    { word: "network", definition: "a group of interconnected people or things", example: "Professional networks can help graduates find employment.", category: "Technology", difficulty: "easy" },
    { word: "virtual", definition: "not physically existing but made by software to appear to do so", example: "Virtual reality is used for training surgeons.", category: "Technology", difficulty: "easy" },
    { word: "encryption", definition: "the process of converting information into code to prevent unauthorised access", example: "End-to-end encryption ensures message privacy.", category: "Technology", difficulty: "hard" },
    { word: "chronic", definition: "persisting for a long time or constantly recurring", example: "Chronic diseases place a significant burden on healthcare systems.", category: "Health", difficulty: "medium" },
    { word: "diagnosis", definition: "the identification of the nature of an illness or problem", example: "Early diagnosis improves the chances of successful treatment.", category: "Health", difficulty: "easy" },
    { word: "epidemic", definition: "a widespread occurrence of an infectious disease in a community", example: "The flu epidemic affected thousands of people last winter.", category: "Health", difficulty: "easy" },
    { word: "immune system", definition: "the body's defence against infectious organisms", example: "A balanced diet helps strengthen the immune system.", category: "Health", difficulty: "easy" },
    { word: "malnutrition", definition: "lack of proper nutrition caused by not having enough to eat", example: "Malnutrition remains a serious problem in developing countries.", category: "Health", difficulty: "medium" },
    { word: "obesity", definition: "the state of being grossly fat or overweight", example: "Obesity rates have risen sharply in Western countries.", category: "Health", difficulty: "easy" },
    { word: "prevention", definition: "the action of stopping something from happening", example: "Prevention is more cost-effective than treatment.", category: "Health", difficulty: "easy" },
    { word: "sedentary", definition: "tending to spend much time seated; somewhat inactive", example: "A sedentary lifestyle increases the risk of heart disease.", category: "Health", difficulty: "medium" },
    { word: "vaccination", definition: "treatment with a vaccine to produce immunity against a disease", example: "Vaccination programmes have eradicated smallpox globally.", category: "Health", difficulty: "easy" },
    { word: "wellbeing", definition: "the state of being comfortable, healthy, or happy", example: "Employers are increasingly concerned with staff wellbeing.", category: "Health", difficulty: "easy" },
    { word: "entrepreneur", definition: "a person who sets up a business, taking on financial risks", example: "The entrepreneur launched a successful tech startup.", category: "Business", difficulty: "medium" },
    { word: "globalisation", definition: "the process by which businesses develop international influence", example: "Globalisation has created both opportunities and challenges.", category: "Business", difficulty: "medium" },
    { word: "infrastructure", definition: "the basic physical and organisational structures needed for operation", example: "Poor infrastructure hinders economic development.", category: "Business", difficulty: "medium" },
    { word: "investment", definition: "the action or process of investing money for profit", example: "Foreign investment boosted the country's manufacturing sector.", category: "Business", difficulty: "easy" },
    { word: "recession", definition: "a period of temporary economic decline", example: "The global recession led to widespread job losses.", category: "Business", difficulty: "easy" },
    { word: "revenue", definition: "income, especially when of an organisation and of a substantial nature", example: "The company's revenue increased by 20% this quarter.", category: "Business", difficulty: "easy" },
    { word: "subsidy", definition: "a sum of money granted to assist an industry or business", example: "Government subsidies help farmers during difficult periods.", category: "Business", difficulty: "medium" },
    { word: "tariff", definition: "a tax or duty to be paid on a particular class of imports or exports", example: "The new tariff on steel imports angered trading partners.", category: "Business", difficulty: "medium" },
    { word: "unemployment", definition: "the state of being unemployed", example: "Youth unemployment is a pressing social issue.", category: "Business", difficulty: "easy" },
    { word: "workforce", definition: "the people engaged in or available for work", example: "A skilled workforce is essential for competitive industries.", category: "Business", difficulty: "easy" },
    { word: "hypothesis", definition: "a supposition made on the basis of limited evidence", example: "The hypothesis was tested through controlled experiments.", category: "Science", difficulty: "medium" },
    { word: "methodology", definition: "a system of methods used in a particular area of study", example: "The research methodology was clearly explained in the paper.", category: "Science", difficulty: "medium" },
    { word: "phenomenon", definition: "a fact or situation that is observed to exist or happen", example: "Climate change is a complex phenomenon with multiple causes.", category: "Science", difficulty: "medium" },
    { word: "random", definition: "made, done, or happening without method or conscious decision", example: "Participants were selected using random sampling.", category: "Science", difficulty: "easy" },
    { word: "sample", definition: "a small part or quantity intended to show what the whole is like", example: "The scientist collected soil samples from five locations.", category: "Science", difficulty: "easy" },
    { word: "statistics", definition: "the practice of collecting and analysing numerical data", example: "Statistics show a correlation between income and education.", category: "Science", difficulty: "easy" },
    { word: "theory", definition: "a supposition or system of ideas intended to explain something", example: "Darwin's theory of evolution revolutionised biology.", category: "Science", difficulty: "easy" },
    { word: "variable", definition: "an element, feature, or factor that is liable to vary or change", example: "Temperature was the main variable in the experiment.", category: "Science", difficulty: "easy" },
    { word: "empirical", definition: "based on observation or experience rather than theory", example: "The study provides empirical evidence for the hypothesis.", category: "Science", difficulty: "hard" },
    { word: "quantitative", definition: "relating to, measuring, or measured by the quantity of something", example: "The research used both quantitative and qualitative methods.", category: "Science", difficulty: "medium" },
    { word: "assimilation", definition: "the process of taking in and fully understanding information", example: "Cultural assimilation can lead to the loss of traditional practices.", category: "Society", difficulty: "hard" },
    { word: "community", definition: "a group of people living in the same place or having a characteristic in common", example: "The local community came together to build the new park.", category: "Society", difficulty: "easy" },
    { word: "discrimination", definition: "the unjust treatment of different categories of people", example: "Laws prohibit discrimination based on gender or race.", category: "Society", difficulty: "medium" },
    { word: "diversity", definition: "the state of being diverse; variety", example: "Workplace diversity brings different perspectives and ideas.", category: "Society", difficulty: "easy" },
    { word: "equality", definition: "the state of being equal, especially in status or rights", example: "Gender equality remains an important goal worldwide.", category: "Society", difficulty: "easy" },
    { word: "heritage", definition: "valued traditions and culture passed down from previous generations", example: "The ancient temple is an important part of our cultural heritage.", category: "Society", difficulty: "easy" },
    { word: "immigration", definition: "the action of coming to live permanently in a foreign country", example: "Immigration policies vary significantly between countries.", category: "Society", difficulty: "easy" },
    { word: "minority", definition: "a smaller number or part; a group differing from the majority", example: "Minority languages are at risk of disappearing.", category: "Society", difficulty: "easy" },
    { word: "prejudice", definition: "preconceived opinion that is not based on reason or experience", example: "Education can help reduce prejudice in society.", category: "Society", difficulty: "medium" },
    { word: "urbanisation", definition: "the process of making an area more urban", example: "Rapid urbanisation has created challenges for city planners.", category: "Society", difficulty: "medium" },
    { word: "authority", definition: "the power or right to give orders, make decisions, and enforce obedience", example: "The government has the authority to impose taxes.", category: "Government", difficulty: "easy" },
    { word: "bureaucracy", definition: "a system of government in which most decisions are made by state officials", example: "Excessive bureaucracy slows down the planning process.", category: "Government", difficulty: "hard" },
    { word: "constitution", definition: "a body of fundamental principles according to which a state is governed", example: "The constitution guarantees freedom of speech.", category: "Government", difficulty: "medium" },
    { word: "democracy", definition: "a system of government by the whole population", example: "Democracy requires active participation from citizens.", category: "Government", difficulty: "easy" },
    { word: "legislation", definition: "laws considered collectively", example: "New legislation was introduced to protect consumer rights.", category: "Government", difficulty: "medium" },
    { word: "policy", definition: "a course or principle of action adopted by an organisation", example: "The environmental policy sets targets for carbon reduction.", category: "Government", difficulty: "easy" },
    { word: "regulation", definition: "a rule or directive made and maintained by an authority", example: "Strict regulations govern the disposal of industrial waste.", category: "Government", difficulty: "easy" },
    { word: "sanction", definition: "a threatened penalty for disobeying a law or rule", example: "Economic sanctions were imposed on the regime.", category: "Government", difficulty: "medium" },
    { word: "sovereignty", definition: "supreme power or authority", example: "The dispute concerns the sovereignty of the islands.", category: "Government", difficulty: "hard" },
    { word: "welfare", definition: "the health, happiness, and fortunes of a person or group", example: "The welfare system provides support for those in need.", category: "Government", difficulty: "easy" },
    { word: "ambiguous", definition: "open to more than one interpretation", example: "The instructions were ambiguous and caused confusion.", category: "General", difficulty: "medium" },
    { word: "coherent", definition: "logical and consistent; forming a unified whole", example: "Your essay needs a coherent argument throughout.", category: "General", difficulty: "medium" },
    { word: "comprehensive", definition: "complete and including all or nearly all elements", example: "The report provides a comprehensive analysis of the issue.", category: "General", difficulty: "easy" },
    { word: "controversial", definition: "giving rise or likely to give rise to public disagreement", example: "The proposed law is highly controversial.", category: "General", difficulty: "easy" },
    { word: "conventional", definition: "based on or in accordance with what is generally done or believed", example: "Conventional wisdom suggests that practice improves performance.", category: "General", difficulty: "easy" },
    { word: "crucial", definition: "decisive or critical, especially in the success or failure of something", example: "Time management is crucial during the IELTS exam.", category: "General", difficulty: "easy" },
    { word: "demonstrate", definition: "to clearly show the existence or truth of something by giving proof", example: "The study demonstrates a link between sleep and memory.", category: "General", difficulty: "easy" },
    { word: "eliminate", definition: "to completely remove or get rid of something", example: "The new process aims to eliminate waste.", category: "General", difficulty: "easy" },
    { word: "establish", definition: "to set up on a firm or permanent basis", example: "The research was conducted to establish a causal relationship.", category: "General", difficulty: "easy" },
    { word: "fundamental", definition: "forming a necessary base or core; of central importance", example: "Reading is a fundamental skill for academic success.", category: "General", difficulty: "easy" },
    { word: "implication", definition: "the conclusion that can be drawn from something", example: "The implications of this discovery are far-reaching.", category: "General", difficulty: "medium" },
    { word: "inevitable", definition: "certain to happen; unavoidable", example: "Technological change is inevitable in modern society.", category: "General", difficulty: "medium" },
    { word: "justify", definition: "to show or prove to be right or reasonable", example: "Can you justify your decision with evidence?", category: "General", difficulty: "medium" },
    { word: "notion", definition: "a conception of or belief about something", example: "The notion that money brings happiness is widely debated.", category: "General", difficulty: "medium" },
    { word: "paradox", definition: "a seemingly absurd or contradictory statement that may be true", example: "It is a paradox that standing is more tiring than walking.", category: "General", difficulty: "hard" },
    { word: "perspective", definition: "a particular attitude toward or way of regarding something", example: "From an economic perspective, the policy makes sense.", category: "General", difficulty: "easy" },
    { word: "predominant", definition: "present as the strongest or main element", example: "The predominant colour in the painting is blue.", category: "General", difficulty: "medium" },
    { word: "prerequisite", definition: "a thing that is required as a prior condition for something else", example: "A degree is a prerequisite for this position.", category: "General", difficulty: "medium" },
    { word: "subsequent", definition: "coming after something in time; following", example: "Subsequent research confirmed the initial findings.", category: "General", difficulty: "medium" },
    { word: "underlying", definition: "significant as a cause or basis of something but not necessarily obvious", example: "We need to understand the underlying causes of poverty.", category: "General", difficulty: "medium" }
  ],

  quizzes: {
    vocabulary: [
      { id: "v1", type: "multiple", difficulty: "easy", question: "What does 'analyse' mean?", options: ["To memorise information", "To examine in detail", "To ignore completely", "To copy exactly"], answer: 1, explanation: "'Analyse' means to examine something in detail to understand it better." },
      { id: "v2", type: "multiple", difficulty: "easy", question: "Which word means 'the variety of plant and animal life'?", options: ["Ecosystem", "Biodiversity", "Habitat", "Emissions"], answer: 1, explanation: "Biodiversity refers to the variety of life in a particular habitat." },
      { id: "v3", type: "multiple", difficulty: "medium", question: "What is the meaning of 'pedagogy'?", options: ["Student assessment", "Teaching methods", "School building", "Exam preparation"], answer: 1, explanation: "Pedagogy is the method and practice of teaching." },
      { id: "v4", type: "multiple", difficulty: "medium", question: "Which word describes something that is 'open to more than one interpretation'?", options: ["Coherent", "Ambiguous", "Comprehensive", "Conventional"], answer: 1, explanation: "Ambiguous means open to more than one interpretation." },
      { id: "v5", type: "multiple", difficulty: "hard", question: "What does 'empirical' mean?", options: ["Based on theory", "Based on observation", "Based on opinion", "Based on tradition"], answer: 1, explanation: "Empirical evidence is based on observation or experience rather than theory." },
      { id: "v6", type: "multiple", difficulty: "easy", question: "Which word means 'the state of being equal in status or rights'?", options: ["Diversity", "Equality", "Discrimination", "Heritage"], answer: 1, explanation: "Equality means the state of being equal, especially in status or rights." },
      { id: "v7", type: "multiple", difficulty: "medium", question: "What does 'subsequent' mean?", options: ["Previous", "Following", "Simultaneous", "Unrelated"], answer: 1, explanation: "Subsequent means coming after something in time." },
      { id: "v8", type: "multiple", difficulty: "hard", question: "Which word means 'a seemingly absurd statement that may be true'?", options: ["Hypothesis", "Paradox", "Theory", "Notion"], answer: 1, explanation: "A paradox is a seemingly absurd or contradictory statement that may be true." },
      { id: "v9", type: "fillblank", difficulty: "medium", question: "The government introduced new ________ to protect consumer rights.", options: ["legislation", "infrastructure", "revenue", "subsidy"], answer: 0, explanation: "Legislation refers to laws considered collectively." },
      { id: "v10", type: "fillblank", difficulty: "hard", question: "The research provides ________ evidence for the hypothesis.", options: ["empirical", "conventional", "ambiguous", "subsequent"], answer: 0, explanation: "Empirical evidence is based on observation or experience." },
      { id: "v11", type: "multiple", difficulty: "easy", question: "What does 'sustainable' mean?", options: ["Expensive", "Maintainable without depletion", "Temporary", "Complex"], answer: 1, explanation: "Sustainable means able to be maintained without depleting resources." },
      { id: "v12", type: "multiple", difficulty: "medium", question: "Which word is closest in meaning to 'crucial'?", options: ["Optional", "Critical", "Minor", "Unclear"], answer: 1, explanation: "Crucial means decisive or critical, especially for success or failure." }
    ],
    grammar: [
      { id: "g1", type: "multiple", difficulty: "easy", question: "Choose the correct sentence:", options: ["She don't like coffee.", "She doesn't likes coffee.", "She doesn't like coffee.", "She not like coffee."], answer: 2, explanation: "With third person singular in present simple, use 'doesn't' + base verb." },
      { id: "g2", type: "multiple", difficulty: "easy", question: "Which is the correct past participle of 'write'?", options: ["writed", "wrote", "written", "writing"], answer: 2, explanation: "The past participle of 'write' is 'written' (e.g., has written)." },
      { id: "g3", type: "multiple", difficulty: "medium", question: "Choose the correct conditional sentence:", options: ["If I will study, I pass.", "If I study, I will pass.", "If I studied, I will pass.", "If I will studied, I pass."], answer: 1, explanation: "First conditional: If + present simple, will + infinitive." },
      { id: "g4", type: "multiple", difficulty: "medium", question: "Which sentence uses the passive voice correctly?", options: ["The cake was baked by my mother.", "The cake baked by my mother.", "The cake is baking by my mother.", "The cake has bake by my mother."], answer: 0, explanation: "Passive voice: was/were + past participle (was baked)." },
      { id: "g5", type: "multiple", difficulty: "hard", question: "Identify the error: 'The data shows that temperatures is rising.'", options: ["data shows", "temperatures is", "that temperatures", "shows that"], answer: 1, explanation: "'Temperatures' is plural, so it should be 'temperatures are rising.'" },
      { id: "g6", type: "multiple", difficulty: "medium", question: "Which sentence correctly uses a relative clause?", options: ["The book what I read was interesting.", "The book which I read was interesting.", "The book I read it was interesting.", "The book that I read it was interesting."], answer: 1, explanation: "Use 'which' or 'that' for things in defining relative clauses." },
      { id: "g7", type: "multiple", difficulty: "hard", question: "Choose the correct form: 'By 2030, scientists _______ a cure.'", options: ["will discover", "will have discovered", "discover", "are discovering"], answer: 1, explanation: "Future perfect: will have + past participle for actions completed before a future time." },
      { id: "g8", type: "multiple", difficulty: "medium", question: "Which sentence uses articles correctly?", options: ["I am university student.", "I am a university student.", "I am an university student.", "I am the university student."], answer: 1, explanation: "Use 'a' before consonant sounds, even if the letter is a vowel (university starts with 'y' sound)." },
      { id: "g9", type: "multiple", difficulty: "easy", question: "Choose the correct comparative:", options: ["more easier", "easier", "most easy", "more easy"], answer: 1, explanation: "One-syllable adjectives form comparatives with -er (easier, not more easier)." },
      { id: "g10", type: "multiple", difficulty: "hard", question: "Which sentence correctly uses inversion?", options: ["Never I have seen such beauty.", "Never have I seen such beauty.", "Never I seen such beauty.", "Never seen I such beauty."], answer: 1, explanation: "After negative adverbs like 'never', we use inversion: auxiliary + subject + main verb." },
      { id: "g11", type: "multiple", difficulty: "medium", question: "Identify the correct reported speech: 'I am tired,' she said.", options: ["She said she is tired.", "She said she was tired.", "She said I am tired.", "She said she were tired."], answer: 1, explanation: "In reported speech, present simple changes to past simple." },
      { id: "g12", type: "multiple", difficulty: "hard", question: "Which sentence uses the subjunctive correctly?", options: ["I suggest that he goes home.", "I suggest that he go home.", "I suggest that he went home.", "I suggest that he going home."], answer: 1, explanation: "After 'suggest', 'demand', 'recommend', we use base form (subjunctive): 'that he go'." }
    ],
    reading: [
      { id: "r1", type: "tfng", difficulty: "medium", question: "Passage: 'The Industrial Revolution began in Britain in the late 18th century.' Statement: The Industrial Revolution started in Britain before 1800.", options: ["True", "False", "Not Given"], answer: 0, explanation: "Late 18th century means the 1700s, which is before 1800." },
      { id: "r2", type: "tfng", difficulty: "medium", question: "Passage: 'Many historians argue that the steam engine was the most important invention.' Statement: All historians believe the steam engine was the most important invention.", options: ["True", "False", "Not Given"], answer: 1, explanation: "'Many' does not mean 'all' - this contradicts the passage." },
      { id: "r3", type: "tfng", difficulty: "hard", question: "Passage: 'Factory conditions improved gradually throughout the 19th century.' Statement: Factory workers earned high wages during the Industrial Revolution.", options: ["True", "False", "Not Given"], answer: 2, explanation: "The passage mentions conditions improving but says nothing about wages." },
      { id: "r4", type: "multiple", difficulty: "medium", question: "What is the main purpose of the passage about renewable energy?", options: ["To criticise fossil fuels", "To explain the benefits of renewable energy", "To describe the history of energy use", "To compare different types of coal"], answer: 1, explanation: "The passage primarily explains why renewable energy is beneficial." },
      { id: "r5", type: "multiple", difficulty: "hard", question: "The author's attitude toward nuclear energy can best be described as:", options: ["Strongly supportive", "Completely opposed", "Balanced and objective", "Indifferent"], answer: 2, explanation: "The author presents both advantages and disadvantages without strong bias." },
      { id: "r6", type: "matching", difficulty: "medium", question: "Match the heading to the paragraph: Paragraph discusses how cities can reduce traffic through public transport improvements.", options: ["Environmental Consequences", "Urban Transportation Solutions", "Economic Growth Factors", "Historical Development"], answer: 1, explanation: "The paragraph focuses on solutions for urban transportation." },
      { id: "r7", type: "fillblank", difficulty: "medium", question: "According to the passage, deforestation is primarily caused by _______ and agricultural expansion.", options: ["logging", "climate change", "urbanisation", "tourism"], answer: 0, explanation: "The passage states logging and agricultural expansion as primary causes." },
      { id: "r8", type: "tfng", difficulty: "hard", question: "Passage: 'While some studies suggest a link, the relationship remains controversial.' Statement: The relationship has been definitively proven by scientists.", options: ["True", "False", "Not Given"], answer: 1, explanation: "'Controversial' and 'some studies' contradict 'definitively proven'." },
      { id: "r9", type: "multiple", difficulty: "medium", question: "Which of the following is NOT mentioned as a benefit of reading?", options: ["Improved vocabulary", "Better concentration", "Increased physical strength", "Enhanced empathy"], answer: 2, explanation: "Physical strength is not mentioned; the others are discussed as benefits." },
      { id: "r10", type: "multiple", difficulty: "hard", question: "The word 'mitigate' in paragraph 3 is closest in meaning to:", options: ["Worsen", "Ignore", "Reduce", "Cause"], answer: 2, explanation: "'Mitigate' means to make less severe; 'reduce' is the closest synonym." },
      { id: "r11", type: "tfng", difficulty: "medium", question: "Passage: 'The earliest evidence of writing dates to around 3200 BCE in Mesopotamia.' Statement: Writing was invented in Egypt.", options: ["True", "False", "Not Given"], answer: 1, explanation: "The passage states writing originated in Mesopotamia, not Egypt." },
      { id: "r12", type: "multiple", difficulty: "medium", question: "What does the author imply about traditional teaching methods?", options: ["They are completely ineffective", "They should be combined with modern approaches", "They are superior to all modern methods", "They have no place in education today"], answer: 1, explanation: "The author suggests blending traditional and modern methods for best results." }
    ],
    listening: [
      { id: "l1", type: "multiple", difficulty: "easy", question: "Audio: A student asks about library opening hours. When does the library close on weekdays?", options: ["6:00 PM", "8:00 PM", "10:00 PM", "Midnight"], answer: 2, explanation: "The speaker states the library closes at 10:00 PM on weekdays." },
      { id: "l2", type: "multiple", difficulty: "medium", question: "Audio: A tour guide describes a museum. What is the special exhibition about?", options: ["Ancient Egypt", "Modern Art", "Local History", "Natural Science"], answer: 0, explanation: "The guide mentions the special exhibition features artefacts from Ancient Egypt." },
      { id: "l3", type: "fillblank", difficulty: "medium", question: "Audio: The conference will be held in the _______ Building on the third floor.", options: ["Science", "Arts", "Business", "Engineering"], answer: 1, explanation: "The speaker states the conference is in the Arts Building, third floor." },
      { id: "l4", type: "multiple", difficulty: "hard", question: "Audio: Two students discuss their group project. What is the main problem they face?", options: ["Lack of time", "Disagreement about the topic", "One member not contributing", "No access to resources"], answer: 2, explanation: "They complain that one group member has not attended meetings or done any work." },
      { id: "l5", type: "multiple", difficulty: "easy", question: "Audio: A shop assistant helps a customer. What size does the customer need?", options: ["Small", "Medium", "Large", "Extra Large"], answer: 1, explanation: "The customer asks for a medium after trying the small." },
      { id: "l6", type: "matching", difficulty: "medium", question: "Audio: A lecturer describes four research methods. Match: 'Interviewing participants in their homes.'", options: ["Survey", "Case Study", "Ethnography", "Experiment"], answer: 2, explanation: "Studying people in their natural environment is ethnography." },
      { id: "l7", type: "multiple", difficulty: "medium", question: "Audio: A weather forecast. What will the weather be like tomorrow?", options: ["Sunny and warm", "Rainy with strong winds", "Cloudy but dry", "Snowy and cold"], answer: 1, explanation: "The forecast predicts rain and strong winds for tomorrow." },
      { id: "l8", type: "fillblank", difficulty: "hard", question: "Audio: The deadline for submitting the assignment has been extended to _______.", options: ["Monday", "Wednesday", "Friday", "Next week"], answer: 2, explanation: "The professor announces the new deadline is Friday." },
      { id: "l9", type: "multiple", difficulty: "medium", question: "Audio: A job interview. What previous experience does the applicant mention?", options: ["Retail sales", "Customer service", "Data analysis", "Teaching"], answer: 1, explanation: "The applicant mentions two years of customer service experience." },
      { id: "l10", type: "multiple", difficulty: "hard", question: "Audio: A panel discussion on urban planning. What does Speaker 2 believe is the biggest challenge?", options: ["Funding shortages", "Population growth", "Environmental regulations", "Public opposition"], answer: 1, explanation: "Speaker 2 argues that rapid population growth is the primary challenge." },
      { id: "l11", type: "tfng", difficulty: "medium", question: "Audio: A professor says, 'Attendance is not compulsory but highly recommended.' Statement: Students must attend every lecture.", options: ["True", "False", "Not Given"], answer: 1, explanation: "'Not compulsory' means attendance is not required, contradicting 'must attend'." },
      { id: "l12", type: "multiple", difficulty: "easy", question: "Audio: Airport announcement. Which gate should passengers go to?", options: ["Gate 12", "Gate 15", "Gate 22", "Gate 30"], answer: 2, explanation: "The announcement directs passengers to Gate 22." }
    ],
    general: [
      { id: "gen1", type: "multiple", difficulty: "easy", question: "How long does the IELTS Listening test last?", options: ["20 minutes", "30 minutes", "40 minutes", "60 minutes"], answer: 1, explanation: "The Listening test is approximately 30 minutes, plus 10 minutes transfer time." },
      { id: "gen2", type: "multiple", difficulty: "easy", question: "How many sections are in the IELTS Reading test?", options: ["2", "3", "4", "5"], answer: 1, explanation: "The Reading test contains 3 sections with increasing difficulty." },
      { id: "gen3", type: "multiple", difficulty: "medium", question: "In IELTS Writing Task 1 Academic, what must you do?", options: ["Write an essay", "Describe a chart or diagram", "Write a letter", "Answer multiple questions"], answer: 1, explanation: "Academic Task 1 requires describing visual information (chart/graph/diagram)." },
      { id: "gen4", type: "multiple", difficulty: "medium", question: "How long should IELTS Writing Task 2 be?", options: ["At least 150 words", "At least 250 words", "At least 300 words", "Exactly 400 words"], answer: 1, explanation: "Writing Task 2 requires at least 250 words. Task 1 requires at least 150." },
      { id: "gen5", type: "multiple", difficulty: "medium", question: "In the Speaking test, how many parts are there?", options: ["2", "3", "4", "5"], answer: 1, explanation: "The Speaking test has 3 parts: Introduction, Long Turn (cue card), and Discussion." },
      { id: "gen6", type: "multiple", difficulty: "hard", question: "What is the difference between IELTS Academic and General Training?", options: ["Listening and Speaking are different", "Reading and Writing are different", "All sections are different", "Only Speaking is different"], answer: 1, explanation: "Reading and Writing differ between Academic and GT; Listening and Speaking are the same." },
      { id: "gen7", type: "multiple", difficulty: "medium", question: "How is the Overall Band Score calculated?", options: ["Average of all four sections", "Highest section score", "Lowest section score", "Only Writing and Speaking"], answer: 0, explanation: "The Overall Band Score is the average of the four section scores." },
      { id: "gen8", type: "multiple", difficulty: "hard", question: "Which of these is NOT assessed in IELTS Writing?", options: ["Task Achievement", "Lexical Resource", "Pronunciation", "Grammatical Range"], answer: 2, explanation: "Pronunciation is assessed in Speaking, not Writing." },
      { id: "gen9", type: "multiple", difficulty: "medium", question: "How many questions are in the Listening test?", options: ["30", "40", "50", "60"], answer: 1, explanation: "The Listening test contains 40 questions total (10 per section)." },
      { id: "gen10", type: "multiple", difficulty: "easy", question: "What is the maximum band score in IELTS?", options: ["7.0", "8.0", "9.0", "10.0"], answer: 2, explanation: "The IELTS band scale ranges from 0 to 9." },
      { id: "gen11", type: "multiple", difficulty: "hard", question: "In Reading, what does 'Yes/No/Not Given' test?", options: ["Your opinion", "The writer's claims vs the text", "Grammar knowledge", "Vocabulary range"], answer: 1, explanation: "Y/N/NG tests whether statements agree with the writer's claims in the text." },
      { id: "gen12", type: "multiple", difficulty: "medium", question: "How long is the IELTS Speaking test?", options: ["5-10 minutes", "11-14 minutes", "15-20 minutes", "25-30 minutes"], answer: 1, explanation: "The Speaking test lasts between 11 and 14 minutes." }
    ]
  },

  readingPassages: [
    {
      id: "rp1",
      title: "The Future of Urban Agriculture",
      category: "Environment",
      difficulty: "medium",
      text: `As the world's population continues to grow, traditional farming faces unprecedented challenges. By 2050, it is estimated that nearly 70% of the global population will live in urban areas, placing immense pressure on rural agricultural systems to feed city dwellers. In response to this challenge, urban agriculture has emerged as a promising solution.

Urban agriculture refers to the practice of cultivating, processing, and distributing food in or around urban areas. This can take many forms, from rooftop gardens and vertical farms to community allotments and hydroponic systems. Proponents argue that urban farming reduces transportation costs, lowers carbon emissions, and provides fresh produce to communities that might otherwise lack access to nutritious food.

One particularly innovative approach is vertical farming, where crops are grown in stacked layers within controlled indoor environments. These facilities use LED lighting, climate control, and hydroponic or aeroponic systems to grow plants without soil. Vertical farms can produce crops year-round regardless of weather conditions, and they use up to 95% less water than traditional farming methods.

However, critics point out significant challenges. The initial setup costs for vertical farms are substantial, requiring significant investment in technology and infrastructure. Furthermore, these systems are currently limited to growing leafy greens and herbs; staple crops like wheat and rice remain impractical to cultivate in vertical systems. Energy consumption is another concern, as artificial lighting and climate control require considerable electricity.

Despite these limitations, many experts believe urban agriculture will play an increasingly important role in future food systems. As technology advances and costs decrease, vertical farming and other urban agricultural methods may become viable complements to traditional farming rather than replacements. The key lies in finding the right balance between innovation and practicality.`,
      questions: [
        { id: "rp1q1", type: "tfng", question: "By 2050, approximately 70% of the world's population is expected to live in urban areas.", answer: 0, explanation: "The passage states 'By 2050, it is estimated that nearly 70% of the global population will live in urban areas.'" },
        { id: "rp1q2", type: "tfng", question: "Vertical farming uses more water than traditional farming methods.", answer: 1, explanation: "The passage states vertical farms use 'up to 95% less water than traditional farming methods' - this contradicts the statement." },
        { id: "rp1q3", type: "tfng", question: "Wheat and rice can currently be grown efficiently in vertical farming systems.", answer: 1, explanation: "The passage states 'staple crops like wheat and rice remain impractical to cultivate in vertical systems.'" },
        { id: "rp1q4", type: "multiple", question: "What is one advantage of urban agriculture mentioned in the passage?", options: ["It requires no initial investment", "It reduces transportation costs", "It can grow any type of crop", "It uses more land than traditional farming"], answer: 1, explanation: "The passage mentions that urban farming 'reduces transportation costs' among other benefits." },
        { id: "rp1q5", type: "multiple", question: "What does the author suggest about the future of urban agriculture?", options: ["It will completely replace traditional farming", "It will become less important over time", "It will complement traditional farming", "It is not worth investing in"], answer: 2, explanation: "The author states urban agriculture may become 'viable complements to traditional farming rather than replacements.'" }
      ]
    },
    {
      id: "rp2",
      title: "The Psychology of Decision Making",
      category: "Science",
      difficulty: "hard",
      text: `Human decision-making has long fascinated psychologists and economists alike. Traditional economic theory assumes that individuals are rational actors who make choices to maximise their utility. However, decades of research in behavioural economics have revealed that human decisions are systematically influenced by cognitive biases and heuristics—mental shortcuts that often lead to suboptimal outcomes.

One of the most well-documented biases is loss aversion, first identified by psychologists Daniel Kahneman and Amos Tversky. Their research demonstrated that people feel the pain of losing something approximately twice as intensely as the pleasure of gaining something of equal value. This asymmetry explains why individuals might refuse a fair gamble, preferring to avoid potential losses rather than pursue equivalent gains.

Another influential concept is the anchoring effect, where people rely too heavily on the first piece of information they receive. In one famous experiment, participants were asked to estimate the percentage of African countries in the United Nations. Before answering, they watched a roulette wheel that was rigged to land on either 10 or 65. Those who saw 10 gave significantly lower estimates than those who saw 65, despite the number being entirely irrelevant to the question.

The availability heuristic also shapes our decisions. People tend to judge the probability of events based on how easily examples come to mind. After seeing news coverage of plane crashes, for instance, individuals may overestimate the danger of flying despite statistical evidence that it is far safer than driving.

Understanding these biases has practical applications. Policymakers can design 'choice architectures' that nudge people toward better decisions without restricting their freedom. For example, automatically enrolling employees in pension schemes while allowing them to opt out significantly increases participation rates compared to requiring active opt-in. Similarly, presenting healthy food options at eye level in cafeterias can improve dietary choices.

However, critics caution against excessive paternalism. They argue that nudging can be manipulative and that individuals should be educated to recognise their own biases rather than having decisions made for them. The debate continues about where to draw the line between helpful guidance and unwarranted interference in personal choice.`,
      questions: [
        { id: "rp2q1", type: "tfng", question: "Traditional economic theory suggests that people always make rational decisions.", answer: 0, explanation: "The passage states traditional theory assumes 'individuals are rational actors who make choices to maximise their utility.'" },
        { id: "rp2q2", type: "tfng", question: "According to Kahneman and Tversky, people experience gains and losses with equal emotional intensity.", answer: 1, explanation: "The passage states people feel loss 'approximately twice as intensely as the pleasure of gaining something of equal value.'" },
        { id: "rp2q3", type: "tfng", question: "The roulette wheel experiment proved that people are good at ignoring irrelevant information.", answer: 1, explanation: "The experiment showed the opposite - people were influenced by completely irrelevant numbers." },
        { id: "rp2q4", type: "multiple", question: "What does the availability heuristic cause people to do?", options: ["Ignore all statistics", "Judge probability based on memorable examples", "Always choose the safest option", "Rely on expert advice"], answer: 1, explanation: "The passage states people 'judge the probability of events based on how easily examples come to mind.'" },
        { id: "rp2q5", type: "multiple", question: "What is one criticism of 'nudging' mentioned in the passage?", options: ["It is too expensive to implement", "It can be seen as manipulative", "It never works in practice", "It only affects young people"], answer: 1, explanation: "Critics argue that 'nudging can be manipulative' and prefer educating people about biases." }
      ]
    },
    {
      id: "rp3",
      title: "The History of Tea",
      category: "Culture",
      difficulty: "easy",
      text: `Tea is the second most consumed beverage in the world after water, with a history stretching back nearly 5,000 years. According to Chinese legend, Emperor Shen Nung discovered tea in 2737 BCE when leaves from a wild tree blew into his pot of boiling water. Whether this story is true or not, tea cultivation certainly began in China, where it was initially used for medicinal purposes.

By the Tang Dynasty (618-907 CE), tea had become China's national drink. The scholar Lu Yu wrote the first definitive book on tea, 'The Classic of Tea,' during this period, codifying cultivation methods and preparation techniques. Tea drinking spread to Japan through Buddhist monks who had studied in China, and the Japanese tea ceremony eventually developed as a highly ritualised practice.

Tea reached Europe in the 16th century through Portuguese priests and merchants who encountered it in China. However, it was the Dutch who first imported tea commercially to Europe in 1610. The beverage quickly became fashionable among the aristocracy in France and England. By the mid-17th century, tea was being sold in London coffee houses, though it remained expensive due to high import taxes.

The British passion for tea had profound global consequences. The British East India Company monopolised the tea trade and eventually began cultivating tea in India to break China's monopoly. This led to the development of Assam and Darjeeling teas, which remain popular today. The high taxes on tea in the American colonies contributed to the Boston Tea Party of 1773, a pivotal event leading to the American Revolution.

Today, tea is grown in over 60 countries, with China and India remaining the largest producers. The beverage continues to evolve, with new varieties and preparation methods constantly emerging. From its mythical origins to its status as a global commodity, tea's journey reflects the interconnectedness of human civilisation.`,
      questions: [
        { id: "rp3q1", type: "tfng", question: "Tea is the most consumed beverage in the world.", answer: 1, explanation: "The passage states tea is 'the second most consumed beverage in the world after water.'" },
        { id: "rp3q2", type: "tfng", question: "The first book about tea was written during the Tang Dynasty.", answer: 0, explanation: "Lu Yu wrote 'The Classic of Tea' during the Tang Dynasty." },
        { id: "rp3q3", type: "tfng", question: "The British East India Company grew tea in China.", answer: 1, explanation: "The company began cultivating tea in India, not China, to break China's monopoly." },
        { id: "rp3q4", type: "multiple", question: "How did tea first reach Europe?", options: ["Through British traders", "Through Dutch merchants", "Through Portuguese priests and merchants", "Through Japanese monks"], answer: 2, explanation: "Portuguese priests and merchants first brought tea to Europe in the 16th century." },
        { id: "rp3q5", type: "multiple", question: "What does the passage suggest about tea's role in history?", options: ["It was only important in Asia", "It had no political significance", "It influenced global trade and politics", "It was always inexpensive"], answer: 2, explanation: "The passage discusses tea's influence on trade monopolies, colonial taxes, and the American Revolution." }
      ]
    }
  ],

  listeningSections: [
    {
      id: "ls1",
      title: "Library Orientation",
      category: "Education",
      difficulty: "easy",
      audioNote: "[Audio transcript - In a real app, audio files would play here]",
      transcript: `Welcome to the University Library orientation. My name is Sarah, and I'll be guiding you through our facilities and services today.

The library is open from 8:00 AM to 10:00 PM Monday through Friday. On weekends, we open at 10:00 AM and close at 6:00 PM. During exam periods, we extend our hours until midnight on weekdays.

You can borrow up to 15 books at a time for a period of two weeks. If no one has reserved the book, you can renew it online for another two weeks. Late returns incur a fine of 50 pence per day per book.

We have three floors. The ground floor contains reference materials, newspapers, and the help desk. The first floor has books related to arts and humanities, while the second floor houses science and technology collections. There are 200 study spaces available, including 50 individual study carrels that can be booked in advance through our website.

Our digital resources include access to over 50 academic databases, e-books, and online journals. You can access these from any computer on campus or remotely using your student login. If you need help with research, our subject librarians offer one-to-one appointments that you can book online.

Finally, the library cafe on the ground floor serves coffee, sandwiches, and snacks from 9:00 AM to 4:00 PM. We ask that you keep drinks in sealed containers when in the reading rooms.

Are there any questions?`,
      questions: [
        { id: "ls1q1", type: "multiple", question: "What are the library's weekday opening hours?", options: ["8 AM - 6 PM", "8 AM - 10 PM", "10 AM - 6 PM", "8 AM - midnight"], answer: 1, explanation: "The library is open from 8:00 AM to 10:00 PM Monday through Friday." },
        { id: "ls1q2", type: "multiple", question: "How many books can a student borrow at one time?", options: ["5", "10", "15", "20"], answer: 2, explanation: "Students can borrow up to 15 books at a time." },
        { id: "ls1q3", type: "multiple", question: "Where are the science and technology books located?", options: ["Ground floor", "First floor", "Second floor", "Basement"], answer: 2, explanation: "Science and technology collections are on the second floor." },
        { id: "ls1q4", type: "fillblank", question: "Late returns cost _______ per day per book.", options: ["25 pence", "50 pence", "1 pound", "2 pounds"], answer: 1, explanation: "The fine is 50 pence per day per book for late returns." },
        { id: "ls1q5", type: "multiple", question: "When does the library cafe close?", options: ["2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"], answer: 2, explanation: "The cafe serves until 4:00 PM." }
      ]
    },
    {
      id: "ls2",
      title: "Environmental Science Lecture",
      category: "Environment",
      difficulty: "medium",
      audioNote: "[Audio transcript - In a real app, audio files would play here]",
      transcript: `Good morning, everyone. Today we're going to discuss coral reef ecosystems and the threats they face from climate change.

Coral reefs are among the most biodiverse ecosystems on Earth, supporting approximately 25% of all marine species despite covering less than 1% of the ocean floor. They provide essential services including coastal protection, tourism revenue, and fisheries that support millions of people globally.

The primary threat to coral reefs is rising sea temperatures. Corals have a symbiotic relationship with microscopic algae called zooxanthellae, which live in their tissues and provide them with nutrients through photosynthesis. When water temperatures rise even slightly above normal levels, corals become stressed and expel these algae, causing them to turn white—a phenomenon known as coral bleaching.

If temperatures remain elevated for extended periods, the corals may die. Since the 1980s, mass bleaching events have become increasingly frequent and severe. The 2016 and 2017 bleaching events affected two-thirds of the Great Barrier Reef, the world's largest coral system.

Ocean acidification presents another serious threat. As atmospheric carbon dioxide dissolves in seawater, it forms carbonic acid, lowering the pH of the ocean. This makes it more difficult for corals and other marine organisms to build calcium carbonate skeletons and shells.

Conservation efforts include establishing marine protected areas, reducing local pollution, and developing coral restoration techniques. Some scientists are also exploring assisted evolution—breeding heat-tolerant corals that might survive in warmer waters.

However, these local interventions can only do so much. Without significant reductions in global greenhouse gas emissions, scientists predict that 70-90% of coral reefs could be lost by 2050. The future of these remarkable ecosystems depends on the choices we make in the coming decade.

Any questions before we move on?`,
      questions: [
        { id: "ls2q1", type: "multiple", question: "What percentage of marine species do coral reefs support?", options: ["10%", "15%", "25%", "50%"], answer: 2, explanation: "Coral reefs support approximately 25% of all marine species." },
        { id: "ls2q2", type: "multiple", question: "What causes coral bleaching?", options: ["Overfishing", "Rising sea temperatures", "Plastic pollution", "Oil spills"], answer: 1, explanation: "Rising sea temperatures cause corals to expel algae, resulting in bleaching." },
        { id: "ls2q3", type: "fillblank", question: "The 2016 and 2017 bleaching events affected _______ of the Great Barrier Reef.", options: ["one-third", "two-thirds", "half", "all"], answer: 1, explanation: "Two-thirds of the Great Barrier Reef was affected." },
        { id: "ls2q4", type: "multiple", question: "What is 'assisted evolution' in the context of coral conservation?", options: ["Moving corals to colder waters", "Breeding heat-tolerant corals", "Adding nutrients to the water", "Building artificial reefs"], answer: 1, explanation: "Assisted evolution involves breeding heat-tolerant corals." },
        { id: "ls2q5", type: "tfng", question: "Ocean acidification occurs when carbon dioxide dissolves in seawater.", answer: 0, explanation: "The passage states atmospheric CO2 dissolves in seawater forming carbonic acid." }
      ]
    }
  ],

  writingTasks: {
    task1: [
      {
        id: "wt1_1",
        type: "chart",
        title: "Bar Chart: University Applications",
        prompt: "The bar chart below shows the number of applications received by three different university departments over a five-year period. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        chartDescription: "[Bar Chart: Engineering increased from 200 in 2018 to 450 in 2022. Business remained stable at around 300. Arts declined from 350 to 200.]",
        sampleAnswer: `The bar chart illustrates the number of applications received by three university departments (Engineering, Business, and Arts) over a five-year period from 2018 to 2022.\n\nOverall, Engineering saw the most dramatic growth, while Arts experienced a significant decline. Business applications remained relatively stable throughout the period.\n\nIn 2018, Arts received the highest number of applications at approximately 350, compared to 300 for Business and only 200 for Engineering. However, this trend reversed over the following years. Engineering applications rose steadily each year, reaching 450 by 2022 and becoming the most popular department.\n\nConversely, Arts applications fell consistently, dropping to around 200 by 2022—the same level that Engineering had started at. Business applications fluctuated slightly but showed no clear trend, remaining close to 300 throughout the entire period.\n\nIn conclusion, student preferences shifted considerably over these five years, with Engineering becoming increasingly popular while Arts lost its appeal.`,
        bandScore: 7.5,
        keyFeatures: ["Overall trend summary", "Specific data comparisons", "Appropriate language for changes", "Clear paragraph structure"]
      },
      {
        id: "wt1_2",
        type: "process",
        title: "Process Diagram: Recycling Plastic Bottles",
        prompt: "The diagram below shows the process of recycling plastic bottles. Summarise the information by selecting and reporting the main features.",
        chartDescription: "[Process: Collection -> Sorting -> Cleaning -> Shredding -> Melting -> Pellet formation -> New products]",
        sampleAnswer: `The diagram illustrates the various stages involved in recycling plastic bottles into new products.\n\nOverall, the process consists of seven main stages, beginning with the collection of used bottles and ending with the manufacture of new items.\n\nThe first step involves collecting discarded plastic bottles and transporting them to a recycling facility. Once there, the bottles are sorted by type and colour before being thoroughly cleaned to remove any labels or residue. Following this, the clean bottles are shredded into small pieces.\n\nThese plastic fragments are then heated until they melt. The molten plastic is subsequently formed into pellets, which serve as raw material for producing new plastic goods. In the final stage, these pellets are used to manufacture a range of products, including new bottles, containers, and clothing fibres.\n\nIn summary, plastic bottle recycling is a multi-stage process that transforms waste into reusable material through collection, sorting, cleaning, shredding, melting, and remoulding.`,
        bandScore: 7.0,
        keyFeatures: ["Overview of total stages", "Sequencing language", "Passive voice for processes", "Clear description of each stage"]
      }
    ],
    task2: [
      {
        id: "wt2_1",
        type: "opinion",
        title: "Crime and Punishment",
        prompt: "Some people think that the best way to reduce crime is to give longer prison sentences. Others believe there are better alternatives. Discuss both views and give your opinion.",
        sampleAnswer: `The appropriate punishment for criminals is a frequent topic of public debate. While some argue that extended prison terms are the most effective deterrent, others advocate for alternative approaches. This essay will examine both perspectives.\n\nThose who support longer prison sentences argue that harsh penalties serve multiple purposes. Firstly, they remove dangerous individuals from society, protecting the public from potential reoffending. Secondly, the threat of lengthy incarceration may discourage would-be criminals from committing offences in the first place.\n\nHowever, critics of this approach point to its limitations. Research consistently shows that long prison terms do not effectively rehabilitate offenders. Instead, prisoners often develop more criminal behaviour during incarceration and struggle to reintegrate into society upon release.\n\nAlternative strategies focus on addressing the root causes of crime. These include improving education and employment opportunities in disadvantaged communities, providing mental health support, and implementing restorative justice programmes where offenders make amends to victims.\n\nIn my opinion, while prison remains necessary for violent and dangerous criminals, it should not be the default solution for all offences. A balanced approach combining appropriate sentences for serious crimes with investment in prevention and rehabilitation would be more effective and economically sound.\n\nIn conclusion, although longer prison sentences may seem like a straightforward solution to crime, alternative strategies that address underlying social issues offer more sustainable long-term benefits.`,
        bandScore: 8.0,
        structure: ["Introduction - paraphrase + thesis", "Body 1 - View A with examples", "Body 2 - View B with examples", "Body 3 - Personal opinion", "Conclusion - summary"]
      },
      {
        id: "wt2_2",
        type: "discuss",
        title: "Space Exploration",
        prompt: "In the last century, the first man to walk on the moon said it was 'a giant leap for mankind'. However, some people think it has made little difference to our daily lives. To what extent do you agree or disagree?",
        sampleAnswer: `The Apollo 11 moon landing in 1969 was undoubtedly one of humanity's greatest achievements. While some argue that space exploration has had minimal impact on everyday life, I strongly disagree and believe its contributions have been substantial and far-reaching.\n\nAdmittedly, the immediate practical benefits of landing on the moon were not obvious to ordinary people. The vast financial resources invested in space programmes could arguably have been directed toward pressing issues on Earth, such as poverty reduction or healthcare improvement.\n\nNevertheless, the technological innovations driven by space research have transformed daily life in numerous ways. Satellite technology, originally developed for space missions, now powers global positioning systems, weather forecasting, and international communications. These applications affect billions of people daily.\n\nFurthermore, space exploration inspires scientific education and technological advancement. The challenges of space travel have led to breakthroughs in materials science, medicine, and computer engineering. For instance, memory foam and water purification systems originally designed for astronauts are now commonplace consumer products.\n\nIn conclusion, while space exploration may not produce immediate tangible benefits for every individual, its technological spin-offs, educational inspiration, and scientific contributions have profoundly shaped modern life. Therefore, I completely disagree with the notion that it has made little difference.`,
        bandScore: 8.5,
        structure: ["Introduction - context + clear position", "Body 1 - Acknowledge opposing view", "Body 2 - Technological benefits", "Body 3 - Educational and scientific value", "Conclusion - restate position"]
      }
    ],
    templates: {
      task1: {
        overview: ["Overall, it is clear that...", "The most noticeable trend is...", "The data reveals significant differences between..."],
        comparisons: ["In contrast,", "Similarly,", "Whereas X..., Y...", "Compared to..., ..."],
        changes: ["increased dramatically", "rose steadily", "remained stable", "fell sharply", "fluctuated", "peaked at", "reached a low of"],
        conclusion: ["In conclusion, the data shows that...", "To summarise, the main trends are..."]
      },
      task2: {
        introduction: ["It is often argued that...", "There is no doubt that...", "In recent years, ... has become..."],
        opinion: ["I strongly believe that...", "In my opinion, ...", "From my perspective,..."],
        examples: ["For example,", "A clear illustration of this is...", "This can be seen in..."],
        conclusion: ["In conclusion,", "To sum up,", "Taking everything into consideration,"]
      }
    }
  },

  speakingQuestions: {
    part1: [
      { topic: "Hometown", questions: ["Where is your hometown?", "What do you like most about your hometown?", "Has your hometown changed much since you were a child?", "Would you like to live in your hometown in the future?"] },
      { topic: "Study/Work", questions: ["Do you work or are you a student?", "What do you study / What is your job?", "Why did you choose that subject/career?", "What do you like most about your studies/work?"] },
      { topic: "Hobbies", questions: ["What do you like to do in your free time?", "Have your hobbies changed since you were younger?", "Do you prefer to do hobbies alone or with others?", "Is it important to have hobbies?"] },
      { topic: "Transport", questions: ["How do you usually travel around your city?", "What is public transport like where you live?", "Do you think people will use cars less in the future?", "What is your favourite mode of transport?"] },
      { topic: "Food", questions: ["What kind of food do you like?", "Do you prefer eating at home or in restaurants?", "Have your eating habits changed over the years?", "Is it important to eat healthy food?"] }
    ],
    part2: [
      { id: "p2_1", title: "Describe a memorable journey", cueCard: "Describe a memorable journey you have taken.\nYou should say:\n- where you went\n- who you were with\n- what you did\n- and explain why it was memorable", followUp: ["Do you enjoy travelling?", "What are the benefits of travelling?", "How has travel changed in your country?"] },
      { id: "p2_2", title: "Describe a skill you want to learn", cueCard: "Describe a skill you would like to learn in the future.\nYou should say:\n- what the skill is\n- why you want to learn it\n- how you would learn it\n- and explain how this skill would be useful to you", followUp: ["Is it easier to learn skills now than in the past?", "What skills are most important for children to learn?", "Should schools focus more on practical skills?"] },
      { id: "p2_3", title: "Describe a place you like to relax", cueCard: "Describe a place where you like to go to relax.\nYou should say:\n- where it is\n- what it looks like\n- what you do there\n- and explain why it helps you relax", followUp: ["Do people in your country have enough time to relax?", "What are the best ways to relax?", "Is relaxation important for health?"] },
      { id: "p2_4", title: "Describe an important decision", cueCard: "Describe an important decision you made.\nYou should say:\n- what the decision was\n- when you made it\n- why it was important\n- and explain how you felt about it", followUp: ["Do young people face more difficult decisions today?", "Who should help young people make decisions?", "Is it better to make decisions quickly or slowly?"] },
      { id: "p2_5", title: "Describe a book you enjoyed", cueCard: "Describe a book that you enjoyed reading.\nYou should say:\n- what the book was\n- what it was about\n- why you decided to read it\n- and explain what you liked about it", followUp: ["Do people in your country read a lot?", "What are the benefits of reading?", "Will physical books disappear in the future?"] }
    ],
    part3: [
      { topic: "Education", questions: ["What are the advantages of online learning?", "Should education be free for everyone?", "How has technology changed education?", "What skills should schools teach that they currently don't?"] },
      { topic: "Environment", questions: ["Whose responsibility is it to protect the environment?", "Do you think individuals or governments can do more?", "What are the main environmental challenges facing your country?", "How can cities become more environmentally friendly?"] },
      { topic: "Technology", questions: ["How has technology changed the way people communicate?", "What are the dangers of relying too much on technology?", "Should children be taught coding in school?", "Will artificial intelligence replace human workers?"] },
      { topic: "Work", questions: ["What makes a good working environment?", "Should companies offer flexible working hours?", "How has the nature of work changed in recent years?", "What is more important: job satisfaction or salary?"] },
      { topic: "Health", questions: ["How can governments encourage people to live healthier lives?", "Is healthcare a right or a privilege?", "What are the main health challenges today?", "Should unhealthy foods be taxed?"] }
    ]
  },

  badges: [
    { id: "first_quiz", name: "First Steps", description: "Complete your first quiz", icon: "🎯", condition: (data) => data.quizzesCompleted.length >= 1 },
    { id: "quiz_master", name: "Quiz Master", description: "Complete 10 quizzes", icon: "🏆", condition: (data) => data.quizzesCompleted.length >= 10 },
    { id: "perfect_score", name: "Perfect Score", description: "Get 100% on any quiz", icon: "⭐", condition: (data) => data.quizzesCompleted.some(q => q.score === 100) },
    { id: "vocab_starter", name: "Word Learner", description: "Learn 10 vocabulary words", icon: "📚", condition: (data) => data.vocabulary.known.length >= 10 },
    { id: "vocab_master", name: "Vocabulary Master", description: "Learn 50 vocabulary words", icon: "🎓", condition: (data) => data.vocabulary.known.length >= 50 },
    { id: "streak_3", name: "On Fire", description: "Maintain a 3-day study streak", icon: "🔥", condition: (data) => data.streak >= 3 },
    { id: "streak_7", name: "Weekly Warrior", description: "Maintain a 7-day study streak", icon: "⚡", condition: (data) => data.streak >= 7 },
    { id: "streak_30", name: "Monthly Master", description: "Maintain a 30-day study streak", icon: "👑", condition: (data) => data.streak >= 30 },
    { id: "time_1h", name: "Dedicated", description: "Study for 1 hour total", icon: "⏱️", condition: (data) => data.totalStudyTime >= 3600 },
    { id: "time_10h", name: "Committed", description: "Study for 10 hours total", icon: "🕐", condition: (data) => data.totalStudyTime >= 36000 },
    { id: "band_7", name: "Band 7 Achiever", description: "Achieve an estimated band score of 7.0+", icon: "🎖️", condition: (data) => data.quizzesCompleted.some(q => q.bandScore >= 7.0) },
    { id: "band_8", name: "Band 8 Elite", description: "Achieve an estimated band score of 8.0+", icon: "💎", condition: (data) => data.quizzesCompleted.some(q => q.bandScore >= 8.0) }
  ]
};
