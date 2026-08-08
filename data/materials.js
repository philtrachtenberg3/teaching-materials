/* ================================================================
   YOUR MATERIALS
   ----------------------------------------------------------------
   This is the only file you need to edit to add new materials.

   To add one, copy the TEMPLATE below and paste it into the list.
   Fill in the fields. Keep the commas and quotes exactly as shown.

   TEMPLATE:
   {
     title: "Activity name",
     description: "One or two sentences about what it is.",
     levels: ["2nd ESO"],            // one or more — see LEVELS below
     topics: ["Passive voice"],      // language focus — one or more
     type:   "Worksheet", "Game", "Paired activity", "Speaking task", "Project", "Presentation"            // ONE activity type
     skills: ["Grammar"],            // one or more
     attachments: [                  // one or more files/links for this activity
       {label:"Handout", format:"pdf",  url:"https://..."},
       {label:"Website", format:"website", url:"https://..."}
     ],
     tags:   ["review", "exam"]      // free keywords for search
   },

   ATTACHMENTS
   Give each activity ONE OR MORE attachments. Each one needs:
     label:  short text shown on its "Open ___" button (e.g. "Handout",
             "Cutout", "Slides", "Answer key" — whatever makes sense)
     format: pdf | doc | slides | website   (controls the icon/badge
             shown in the card's top-right corner)
     url:    link to the file or site ("#" = not linked yet)
   If an activity has just one file, use a single-item array, e.g.
     attachments: [{label:"PDF", format:"pdf", url:"materials/foo.pdf"}]

   LEVELS    : 1st ESO, 2nd ESO, 3rd ESO, 4th ESO, 1st Bachillerato, 2nd Bachillerato
   FORMAT    : pdf, doc, slides, website
   Filter chips build themselves from whatever you type here — so
   keep spelling consistent (e.g. always "Reported speech").
   ================================================================ */

const materials = [
  {
    title:"Adjectives Practice - Level 1 (2nd ESO)",
    description:"Students learn adjectives with 3 activities: (1) match the definition, (2) memory game with opposites, (3) sort into positive/negative/neutral",
    levels:["2nd ESO"], topics:["Adjectives"], type:"Interactive website",
    skills:["Vocabulary"], attachments:[{label:"Website", format:"website", url:"materials/adjectives-practice-lev-1/adjectives-game-Lev1.html"}],
    tags:["interactive", "online", "adjectives", "memory", "sort", "definition"]
  },
  {
    title:"Adjectives Practice - Level 2 (3rd ESO)",
    description:"Students learn adjectives with 3 activities: (1) match the definition, (2) memory game with opposites, (3) sort into positive/negative/neutral",
    levels:["3rd ESO"], topics:["Adjectives"], type:"Interactive website",
    skills:["Vocabulary"], attachments:[{label:"Website", format:"website", url:"materials/adjectives-practice-lev-2/adjectives-game-Lev2.html"}],
    tags:["interactive", "online", "adjectives", "memory", "sort", "definition"]
  },
  {
    title:"Welcome to America",
    description:"Presentation about how 'big' everything is in America, including food, land, sports, etc... Includes quiz on food/parts of the country. At the end, there are several controversial conversation topics about America, including healthcare, politics, guns, etc...",
    levels:["3rd ESO", "4th ESO", "1st Bachillerato"], topics:["American culture"], type:"Presentation",
    skills:["Culture","Vocabulary"], attachments:[{label:"Slides", format:"slides", url:"materials/america/america_presentation_v2.pptx"}],
    tags:["usa","food","healthcare", "geography", "culture"]
  },
  {
    title:"Christmas in America",
    description:"Activity where 4 groups receive different categories related to Christmas in America (each including traditions, food, music, and movies).",
    levels:["2nd ESO", "3rd ESO", "4th ESO", "1st Bachillerato"], topics:["American culture"], type:"Group activity",
    skills:["Culture", "Holiday"], attachments:[{label:"Document", format:"doc", url:"materials/america/christmas/Christmas_in_America_Activity_Pack_v3.docx"}],
    tags:["christmas","holiday","movies", "music", "food", "traditions"]
  },
  {
    title:"Eggnog Recipe",
    description:"Simple presentation about making eggnog for Christmas",
    levels:["1st ESO", "2nd ESO", "3rd ESO", "4th ESO"], topics:["American culture"], type:"Presentation",
    skills:["Culture", "Holiday", "Food"], attachments:[{label:"Slides", format:"slides", url:"materials/america/christmas/american-christmas-eggnog.pptx"}],
    tags:["christmas", "holiday", "food", "drinks"]
  },
  {
    title:"CIA/FBI Primer",
    description:"A presentation on the CIA/FBI in America, their purposes, and many of the external coups and internal tensions they have caused",
    levels:["3rd ESO", "4th ESO", "1st Bachillerato"], topics:["American culture"], type:"Presentation",
    skills:["Culture","Government", "Spies"], attachments:[{label:"Slides", format:"slides", url:"materials/america/cia_fbi_presentation.pptx"}],
    tags:["america", "cia", "fbi", "agencies", "government"]
  },
  {
    title:"Color Match Game",
    description:"A fun game for art class where a picture is shown and students need to use red, green, and blue sliders to get as close to the color as possible. Can be played with teams.",
    levels:["1st ESO", "2nd ESO"], topics:["Art", "Color Match"], type:"Game",
    skills:["color match", "art", "competition"], attachments:[{label:"Website", format:"website", url:"materials/art/color-match-game-v2.html"}],
    tags:["art", "game", "color match", "sliders", "fun"]
  },
  {
    title:"Comparatives / Superlatives",
    description:"A \"High School Superlatives\" game for students to practice superlatives (ex. best, worst, most fashionable), and comparatives (ex. smarter than, more organized than). Students vote for which student in the class should get the given superlative",
    levels:["1st ESO", "2nd ESO", "3rd ESO"], topics:["Comparatives", "Superlatives"], type:"Speaking task",
    skills:["Whole Class", "Voting", "Grammar"], attachments:[{label:"Slides", format:"slides", url:"materials/Comparatives_Superlatives_Final_v2.pptx"}],
    tags:["whole class", "comparatives", "superlatives", "whole class", "voting", "fun"]
  },
  {
    title:"Compound Words Games",
    description:"[Note: I never ended up playing this in class] A set of games to get students familiar with compound words, including picture equations, dominoes, memory cards, bingo, and an answer key. Examples include sunflower, bookworm, firefighter, butterfly, etc...",
    levels:["2nd ESO", "3rd ESO"], topics:["Compound Words"], type:"Game",
    skills:["Vocabulary", "Competition"], attachments:[{label:"Document", format:"doc", url:"materials/Compound_Words_Games_ESO.docx"}],
    tags:["compound words", "games", "bingo", "matching", "dominoes"]
  },
  {
    title:"Conditionals Primer - 0, 1st, 2nd, 3rd",
    description:"A quick primer explaining each conditional (0, 1st, 2nd, and 3rd), and some more detailed examples and comparisons for 2nd and 3rd conditional.",
    levels:["3rd ESO", "4th ESO", "1st Bachillerato"], topics:["Conditionals"], type:"Interactive website",
    skills:["Grammar"], attachments:[{label:"Website", format:"website", url:"materials/conditionals/conditionals_primer.html"}],
    tags:["conditionals", "grammar", "primer", "0 conditional", "1st conditional", "2nd conditional", "3rd conditional"]
  },
  {
    title:"Conditionals Practice Activities - 0, 1st, 2nd, 3rd",
    description:"Several activities for students to practice each conditional, including choosing a category and writing sentences with each conditional and creating a \"story chain\" with each type of conditional. A specific activites for 3rd Conditional on different types of regrets.",
    levels:["4th ESO", "1st Bachillerato"], topics:["Conditionals"], type:"Worksheet",
    skills:["Grammar"], attachments:[{label:"PDF", format:"pdf", url:"materials/conditionals/conditionals_activities.pdf"}],
    tags:["grammar", "conditionals", "activities", "regrets", "story chain"]
  },
  {
    title:"Controversial Statements",
    description:"A two-part activity for classroom discussion and debate: (1) Where Do We Draw The Line - a series of questions about using AI in writing and art where students vote whether they think something is cheating or fair. (2) Controversial Statements: 7 controversial statements for students to strongly agree, agree, disagree, or strongly disagree with",
    levels:["3rd ESO", "4th ESO", "1st Bachillerato"], topics:["Controversial Statements"], type:"Group activity",
    skills:["Debate", "Conversation"], attachments:[{label:"Website", format:"website", url:"materials/controversial_statements_wdydtl.html"}],
    tags:["controversial statements", "debate", "draw the line", "discussion", "ai", "cheating"]
  },
  {
    title:"What Do We Value? activity",
    description:"A debate/discussion activity around what do we value in life? 3 prompts about what we value when it comes to (1) how much people get paid, (2) whether music is authentic if the artist hasn't lived the song, and (3) whether you can be inspired by a culture without exploiting it. Students should start talking in pairs and come to an agreement, then talk with another pair, then discuss as a class.",
    levels:["4th ESO", "1st Bachillerato"], topics:["Controversial Statements"], type:"Group activity",
    skills:["Debate", "Conversation", "Morality"], attachments:[{label:"Website", format:"website", url:"materials/advanced-debate.html"}],
    tags:["controversial statements", "debate", "discussion", "morality", "values"]
  },
  {
    title:"Describing People activity",
    description:"A series of several pictures - real and animated - for students to practice using vocabulary to describe people (ex. tall, short, brown-haired, glasses, moustache, etc...)",
    levels:["1st ESO", "2nd ESO"], topics:["Describing people"], type:"Speaking task",
    skills:["Vocabulary"], attachments:[{label:"Slides", format:"slides", url:"materials/Describing_People.pptx"}],
    tags:["describing people", "vocabulary", "descriptions"]
  },
  {
    title:"Groundhog Day",
    description:"A presentation on Groundhog Day in the US, including the history and traditions",
    levels:["1st ESO","2nd ESO", "3rd ESO"], topics:["American culture", "Holidays"], type:"Presentation",
    skills:["Culture", "Vocabulary"], attachments:[{label:"Slides", format:"slides", url:"materials/groundhog_day_presentation.pptx"}],
    tags:["holidays", "america", "groundhog"]
  },
  {
    title:"Idiomatic Phrases in English",
    description:"A matching activity where students receive 25 different idiomatic phrases and need to match them with their actual meaning. Also has a 3rd part of the activity with a silly drawing of the literal description of the idiom",
    levels:["3rd ESO", "4th ESO", "1st Bachillerato"], topics:["Idioms", "Phrases"], type:"Group activity",
    skills:["Matching","Vocabulary", "Idioms"], attachments:[{label:"Document", format:"doc", url:"materials/English_Idioms_Activity_Pack_Editable.docx"}],
    tags:["activity", "matching", "idioms", "group"]
  },
  {
    title:"Inventions Project",
    description:"A project (created by another teacher Ana) for students to research a well-known invention and present on their research.",
    levels:["3rd ESO", "4th ESO"], topics:["Inventions"], type:"Project",
    skills:["Presenting", "Research"], attachments:[{label:"Slides", format:"slides", url:"materials/Invention_Research_Project.pptx"}],
    tags:["inventions", "project", "research", "group"]
  },
  {
    title:"Superstitions Around The World",
    description:"A fun activity to have students read aloud 18 different superstitions around the world, and play an act-it-out game. I had someone in the class write on a card: (1) the superstition, (2) where it's from, and (3) if it's positive or negative. And then in teams, students had to act out the superstition and guess the three categories.",
    levels:["2nd ESO", "3rd ESO"], topics:["Interests", "Culture"], type:"Group activity",
    skills:["Speaking", "Acting"], attachments:[{label:"Website", format:"website", url:"https://artsandculture.google.com/story/18-superstitions-from-around-the-world/kAUxTWmzJ9QvLg?hl=en"}],
    tags:["superstitions", "speaking", "acting", "fun", "interests"]
  },
  {
    title:"St. Patrick's Day Ireland Presentation",
    description:"A presentation about Ireland (and St. Patrick) for St. Patrick's Day. Includes history, geography, myths & legends, traditions & celebrations, culture. Ends with limerick writing. [Created with help of AI]",
    levels:["2nd ESO", "3rd ESO", "4th ESO"], topics:["Culture"], type:"Presentation",
    skills:["Culture"], attachments:[{label:"Slides", format:"slides", url:"materials/ireland/ireland_presentation.pptx"}],
    tags:["culture", "ireland", "myths", "st patrick", "history"]
  },

  {
    title:"Food and Silverware Vocabulary",
    description:"Website to review food and silverware terminology from the textbook (meat & seafood, breakfasts, silverware). Highlights food-related terminology like 'a plate of...', 'a bowl of...'. And the phrase 'going to', since students were learning this at the time [Created with help of AI]",
    levels:["1st ESO"], topics:["Food"], type:"Interactive website",
    skills:["Vocabulary", "Grammar"], attachments:[{label:"Website", format:"website", url:"materials/food/food_vocab_review.html"}],
    tags:["food", "drinks", "silverware"]
  },
  {
    title:"Masterchef Activity",
    description:"Fun activity for students learning foods & silverware. Groups receive 4-5 ingredients & 2-3 silverware items, and need to create full meals and present to the class. Another topic contains a worksheet for the Masterchef activity [Created with help of AI]",
    levels:["1st ESO"], topics:["Food"], type:"Group activity",
    skills:["Vocabulary", "Creativity"], attachments:[{label:"Document", format:"doc", url:"materials/food/masterchef_grab_bag.docx"}],
    tags:["food", "drinks", "silverware", "creative"]
  },
  {
    title:"Masterchef Worksheet & Voting",
    description:"Worksheet accompanying the Masterchef activity. On page 3, students can write out how the dish will taste, what it will look like, etc... And on page 4, they can vote on their favorite dishes from the class [Created with help of AI]",
    levels:["1st ESO"], topics:["Food"], type:"Worksheet",
    skills:["Vocabulary", "Writing"], attachments:[{label:"Document", format:"doc", url:"materials/food/masterchef_worksheet.docx"}],
    tags:["food", "drinks", "silverware", "writing"]
  },
  {
    title:"Modal Verbs Hot Seat",
    description:"Fun activity for students learning modals verbs. A word from a category is presented on the screen (ex. profession, place, life situation, sport). Students are in teams, and 1 person from the current team is facing away from the screen (so they can't see the word). Their team needs to use modal verbs to get the person to guess the word (ex. for a pilot: This person must fly the plane safely; this person should communicate with other planes; etc...) [Created with help of AI]",
    levels:["2nd ESO", "3rd ESO", "4th ESO"], topics:["Modal Verbs"], type:"Game",
    skills:["Grammar", "Vocabulary"], attachments:[{label:"Website", format:"website", url:"materials/modal-hot-seat.html"}],
    tags:["modals", "professions", "life-situations", "sports", "places", "guessing"]
  },
  {
    title:"Chain Story Activity",
    description:"Activity for students to create a story chain using the prompt provided on the screen. It will be an event in the past, and students should continue the story using past continuous and past simple to set the scenes. [Created with help of AI]",
    levels:["1st ESO", "2nd ESO"], topics:["Past Continuous"], type:"Group activity",
    skills:["Grammar", "Storytelling"], attachments:[{label:"Website", format:"website", url:"materials/past_continuous/past_continuous_display.html"}],
    tags:["past-continuous", "chain", "story"]
  },
  {
    title:"Alibi Game (past continuous)",
    description:"Two-part activity for students to practice past continuous. A 'crime' was committed, and 2 students need to be the 'suspects'. They create an alibi story as to where they were, what they were doing, etc... Another worksheet includes sample questions the 'detectives' can ask. Includes 3 different scenarios. Students like being creative here! [Created with help of AI]",
    levels:["1st ESO", "2nd ESO"], topics:["Past Continuous"], type:"Game",
    skills:["Grammar", "Storytelling"], attachments:[{label:"Website", format:"website", url:"materials/past_continuous/alibi_game_handouts.pdf"}],
    tags:["past-continuous", "alibi", "detective", "crime"]
  },
  {
    title:"Alibi Game Handout",
    description:"The class handout for the Alibi Game. Includes questions for 'detectives' to ask, areas to take notes, and ideas for the 'suspects' to consider. Includes handouts for each of the 3 'crime' scenarios [Created with help of AI]",
    levels:["1st ESO", "2nd ESO"], topics:["Past Continuous"], type:"Worksheet",
    skills:["Grammar", "Storytelling"], attachments:[{label:"PDF", format:"pdf", url:"materials/past_continuous/alibi_game_handouts.pdf"}],
    tags:["past-continuous", "alibi", "detective", "crime"]
  },
  {
    title:"Past Simple - Positive and Negative",
    description:"A 10-question in-class activity to show the positive and negative versions of past simple verbs (ex. went vs. didn't go). Multiple choice questions only [Created with help of AI]",
    levels:["1st ESO"], topics:["Past Simple"], type:"Group activity",
    skills:["Grammar"], attachments:[{label:"Website", format:"website", url:"materials/past_simple_worksheet_pos_neg.html"}],
    tags:["past-simple", "exercises", "positive", "negative"]
  },
  {
    title:"Personality Adjectives - Class Activity",
    description:"A series of activities for 23 personality-related adjectives. Includes a general vocab review, multiple choice definitions, opposites matching, and positive/negative association [Created with help of AI]",
    levels:["1st ESO", "2nd ESO"], topics:["Personality"], type:"Interactive website",
    skills:["Vocabulary"], attachments:[{label:"Website", format:"website", url:"materials/personality/personality-adjectives-wholeclass.html"}],
    tags:["personality", "adjectives", "interactive", "opposites"]
  },
  {
    title:"Personality Adjectives - Worksheet",
    description:"Practice using personality adjectives, including a fill-in-the-blank, Guess Who (with Spanish celebrities/footballers), Definitions, and a ranking qualities activity [Created with help of AI]",
    levels:["1st ESO", "2nd ESO"], topics:["Personality"], type:"Worksheet",
    skills:["Vocabulary"], attachments:[{label:"Website", format:"website", url:"materials/personality/personality-adjectives-worksheet.html"}],
    tags:["personality", "adjectives", "fill-in-the-blank", "definitions", "guess-who"]
  },
  {
    title:"Pictionary",
    description:"Students can play two games in teams: Blind Drawing, where one student is drawing but can't see the icon, and their team must describe the shapes to draw, and then the drawer must guess the icon. Second game is pictionary, where the drawer receives an action or an emotion and must draw it for their team to guess [Created with help of AI]",
    levels:["1st ESO", "2nd ESO"], topics:["Art"], type:"Interactive website",
    skills:["Vocabulary", "Drawing","Describing"], attachments:[{label:"Website", format:"website", url:"materials/art/art-class-games_pictionary-v2.html"}],
    tags:["art", "drawing", "pictionary", "blind-drawing", "competition"]
  },
  {
    title:"Pictogram Story Drawing",
    description:"Students are in pairs, pick a card from the list, and have to draw the sequence of events on the card using pictograms. Other student needs to guess the story. This was designed for bilingual art class to learn about pictograms [Created with help of AI]",
    levels:["1st ESO", "2nd ESO"], topics:["Art"], type:"Interactive website",
    skills:["Drawing","Describing", "Art"], attachments:[{label:"Website", format:"website", url:"materials/art/pictogram_story_cards.html"}],
    tags:["art", "drawing", "pictogram", "story"]
  },
  {
    title:"Song Listening Activity",
    description:"Listen to the song Runaway by Jon Muq, complete a fill-in-the-blank for several terms, complete several short-answer questions, and discuss as a class [Created with help of AI]",
    levels:["1st ESO", "2nd ESO"], topics:["Music"], type:"Worksheet",
    skills:["Listening", "Music"], attachments:[{label:"Document", format:"doc", url:"materials/Runaway_Song_Worksheet_Template.docx"}],
    tags:["song", "music", "runaway"]
  },
  {
    title:"American Football",
    description:"A presentation on American football, including some background, how to play, the Super Bowl, and a bit of the culture around the sport [Originally created by student teacher of Ana, with some edits by me. I created slides 8-15, and repurposed some of the others]",
    levels:["2nd ESO", "3rd ESO"], topics:["American culture"], type:"Presentation",
    skills:["Culture", "Sports"], attachments:[{label:"Slides", format:"slides", url:"materials/sports/American Football.pptx"}],
    tags:["football", "culture", "america"]
  },
  {
    title:"Baseball",
    description:"A presentation on baseball, including the history, rules/terminology, and famous players. Includes a 'create your own sport' activity at the end",
    levels:["2nd ESO", "3rd ESO"], topics:["American culture"], type:"Presentation",
    skills:["Culture", "Sports"], attachments:[{label:"Slides", format:"slides", url:"materials/sports/BASEBALL.pptx"}],
    tags:["baseball", "culture", "america"]
  },
  {
    title:"Super Bowl 2026 & Puerto Rico",
    description:"A presentation on the 2026 Super Bowl (mostly focused on commercials and the halftime show). A short section on Bad Bunny, and we watch the full halftime show. Then, there is a section on Puerto Rico, including the history/colonization and imagery from Puerto Rico in the halftime show [Created with help of AI]",
    levels:["3rd ESO", "4th ESO"], topics:["American culture"], type:"Presentation",
    skills:["Culture", "Sports"], attachments:[{label:"Slides", format:"slides", url:"materials/sports/superbowl_lesson.pptx"}],
    tags:["football", "culture", "america", "super-bowl", "bad-bunny"]
  },
  {
    title:"Story Strips - Irregular Verbs",
    description:"A fun activity for students to practice conjugating irregular verbs. Comes with 3 stories in sequence, and the next page has the verbs in their infinitive form. Students must, in teams, put the story in the correct order, add the correct verb, and conjugate correctly in the past tense [Created with help of AI]",
    levels:["2nd ESO", "3rd ESO"], topics:["Past Simple"], type:"Group activity",
    skills:["Conjugation", "Storytelling"], attachments:[{label:"Document", format:"doc", url:"materials/story-strips/irregular_verb_stories_v2.pdf"}],
    tags:["past-simple", "story-strips", "sequence", "order", "story"]
  },
  {
    title:"IT Inclusive Language",
    description:"A presentation with terminology used in technology speak which originate from sexist or racist terms. Includes 14 terms with connotations in racism, sexism, ableism, or violence [Created with help of AI]",
    levels:["2nd ESO", "3rd ESO", "4th ESO"], topics:["Technology"], type:"Interactive website",
    skills:["Vocabulary", "Terminology", "Inclusion"], attachments:[{label:"Website", format:"website", url:"materials/technology/inclusive-it-quiz.html"}],
    tags:["technology", "terminology", "inclusion"]
  },
  {
    title:"Thanksgiving",
    description:"A presentation about American Thanksgiving, including history, traditions, and debate [Created with help of AI]",
    levels:["1st ESO", "2nd ESO", "3rd ESO"], topics:["American culture"], type:"Presentation",
    skills:["Culture", "Vocabulary", "History"], attachments:[{label:"Slides", format:"slides", url:"materials/america/thanksgiving/Thanksgiving_History_Traditions.pptx"}],
    tags:["thanksgiving", "america", "culture", "holiday"]
  },
  {
    title:"The Missing Ring",
    description:"A mystery activity for students to practice using modal verbs in the past or present (ex. should, may, could have). Students are organized in 6 teams, each with a different set of clues about who stole the ring. Groups must talk and piece together who committed the crime [Created with help of AI]",
    levels:["3rd ESO", "4th ESO", "1st Bachillerato"], topics:["Modal Verbs"], type:"Group activity",
    skills:["Grammar", "Problem Solving"], attachments:[{label:"Document", format:"doc", url:"materials/the_missing_ring.docx"}],
    tags:["modals", "grammar", "mystery", "stolen-ring"]
  },
  {
    title:"Ted Lasso S1E1",
    description:"A worksheet about Season 1, Episode 1 of Ted Lasso (Apple TV Plus). Includes vocabulary, idioms, short answers, and a reflection question [Created with help of AI]",
    levels:["2nd ESO", "3rd ESO", "4th ESO"], topics:["Television"], type:"Worksheet",
    skills:["Listening", "Understanding"], attachments:[{label:"Document", format:"doc", url:"materials/Ted_Lasso_S1E1_Worksheet_SHORT_v2.docx"}],
    tags:["ted-lasso", "television", "culture", "fun"]
  },

  {
    title:"Other Activities",
    description:"Shark Tank, Schooling in the US, Resistance, Scattergories, Roman history story strips, data sovereignty, Limerick writing ",
    levels:["3rd ESO", "4th ESO", "1st Bachillerato"], topics:["Other"], type:"Group activity",
    skills:["Matching","Vocabulary", "Idioms"], attachments:[{label:"Document", format:"doc", url:"#"}],
    tags:["activity", "matching", "idioms", "group"]
  }
];
