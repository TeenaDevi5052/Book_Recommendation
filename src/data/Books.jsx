export const genres = ["Fantasy", "Mystery", "Science Fiction", "Romance", "Adventure"];

export const moods = ["Light & Fun", "Thrilling", "Emotional", "Thought-Provoking"];

export const books = [
  // Fantasy
  { id: 1, title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", genre: "Fantasy", mood: "Light & Fun", blurb: "A boy discovers he is a wizard and enrolls at a magical school." },
  { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", mood: "Light & Fun", blurb: "A hobbit joins a dwarf company on a quest for lost treasure." },
  { id: 3, title: "The Name of the Wind", author: "Patrick Rothfuss", genre: "Fantasy", mood: "Thrilling", blurb: "A gifted young man recounts how he became a legendary mage." },
  { id: 4, title: "A Wizard of Earthsea", author: "Ursula K. Le Guin", genre: "Fantasy", mood: "Thought-Provoking", blurb: "A young wizard learns the cost of meddling with dark magic." },
  { id: 5, title: "The Night Circus", author: "Erin Morgenstern", genre: "Fantasy", mood: "Emotional", blurb: "A mysterious circus that appears only at night hides a deadly duel." },
  { id: 6, title: "Mistborn: The Final Empire", author: "Brandon Sanderson", genre: "Fantasy", mood: "Thrilling", blurb: "A street thief with a rare magic power plans to overthrow an immortal ruler." },
  { id: 7, title: "The Ocean at the End of the Lane", author: "Neil Gaiman", genre: "Fantasy", mood: "Emotional", blurb: "A man returns to his childhood village and remembers a strange encounter." },
  { id: 8, title: "Howl's Moving Castle", author: "Diana Wynne Jones", genre: "Fantasy", mood: "Light & Fun", blurb: "A girl under a witch's curse finds herself in a wizard's magical castle." },
  { id: 9, title: "The Priory of the Orange Tree", author: "Samantha Shannon", genre: "Fantasy", mood: "Thrilling", blurb: "Rival factions race to stop an ancient threat from returning." },
  { id: 10, title: "Piranesi", author: "Susanna Clarke", genre: "Fantasy", mood: "Thought-Provoking", blurb: "A man living in an endless house of statues uncovers a hidden mystery." },

  // Mystery
  { id: 11, title: "The Hound of the Baskervilles", author: "Arthur Conan Doyle", genre: "Mystery", mood: "Thrilling", blurb: "Sherlock Holmes investigates a legendary beast haunting Dartmoor." },
  { id: 12, title: "And Then There Were None", author: "Agatha Christie", genre: "Mystery", mood: "Thrilling", blurb: "Ten strangers are lured to an island and killed one by one." },
  { id: 13, title: "Murder on the Orient Express", author: "Agatha Christie", genre: "Mystery", mood: "Thrilling", blurb: "Hercule Poirot must solve a murder on a train stuck in snow." },
  { id: 14, title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", genre: "Mystery", mood: "Thrilling", blurb: "A journalist and a hacker investigate a decades-old disappearance." },
  { id: 15, title: "Gone Girl", author: "Gillian Flynn", genre: "Mystery", mood: "Thrilling", blurb: "A wife vanishes on her anniversary and her husband becomes the suspect." },
  { id: 16, title: "The Maltese Falcon", author: "Dashiell Hammett", genre: "Mystery", mood: "Thought-Provoking", blurb: "A private detective gets tangled in a search for a priceless statue." },
  { id: 17, title: "The Thursday Murder Club", author: "Richard Osman", genre: "Mystery", mood: "Light & Fun", blurb: "Retirees in a village community solve cold cases for fun." },
  { id: 18, title: "In the Woods", author: "Tana French", genre: "Mystery", mood: "Emotional", blurb: "A detective investigates a murder in the same woods where he vanished as a child." },
  { id: 19, title: "The Big Sleep", author: "Raymond Chandler", genre: "Mystery", mood: "Thought-Provoking", blurb: "Philip Marlowe is hired by a wealthy family and drawn into blackmail." },
  { id: 20, title: "Big Little Lies", author: "Liane Moriarty", genre: "Mystery", mood: "Emotional", blurb: "Three mothers at a school are hiding secrets behind a perfect facade." },

  // Science Fiction
  { id: 21, title: "Dune", author: "Frank Herbert", genre: "Science Fiction", mood: "Thought-Provoking", blurb: "A young noble's family takes control of a desert planet with a precious resource." },
  { id: 22, title: "The Martian", author: "Andy Weir", genre: "Science Fiction", mood: "Light & Fun", blurb: "An astronaut stranded on Mars uses science and humor to survive." },
  { id: 23, title: "Foundation", author: "Isaac Asimov", genre: "Science Fiction", mood: "Thought-Provoking", blurb: "Scientists plan to preserve knowledge as a galactic empire collapses." },
  { id: 24, title: "Neuromancer", author: "William Gibson", genre: "Science Fiction", mood: "Thrilling", blurb: "A washed-up hacker takes one last job inside a vast digital world." },
  { id: 25, title: "The Left Hand of Darkness", author: "Ursula K. Le Guin", genre: "Science Fiction", mood: "Thought-Provoking", blurb: "An envoy travels to a planet where people have no fixed gender." },
  { id: 26, title: "Project Hail Mary", author: "Andy Weir", genre: "Science Fiction", mood: "Light & Fun", blurb: "A lone astronaut must save Earth, and he finds an unexpected friend." },
  { id: 27, title: "Klara and the Sun", author: "Kazuo Ishiguro", genre: "Science Fiction", mood: "Emotional", blurb: "An artificial friend observes the family she has been bought for." },
  { id: 28, title: "Ender's Game", author: "Orson Scott Card", genre: "Science Fiction", mood: "Thrilling", blurb: "A gifted child is trained in space combat to defend humanity." },
  { id: 29, title: "The Time Machine", author: "H.G. Wells", genre: "Science Fiction", mood: "Thought-Provoking", blurb: "A traveler journeys far into the future and finds a strange society." },
  { id: 30, title: "Children of Time", author: "Adrian Tchaikovsky", genre: "Science Fiction", mood: "Thrilling", blurb: "Humans and an evolving species of spiders meet on a terraformed planet." },

  // Romance
  { id: 31, title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", mood: "Light & Fun", blurb: "A witty heroine and a proud gentleman slowly overcome their first impressions." },
  { id: 32, title: "Me Before You", author: "Jojo Moyes", genre: "Romance", mood: "Emotional", blurb: "A caregiver and a paralyzed man form a bond that changes both their lives." },
  { id: 33, title: "The Notebook", author: "Nicholas Sparks", genre: "Romance", mood: "Emotional", blurb: "An elderly man reads his wife a love story from a faded notebook." },
  { id: 34, title: "Outlander", author: "Diana Gabaldon", genre: "Romance", mood: "Thrilling", blurb: "A nurse is swept back in time to 18th-century Scotland and meets a warrior." },
  { id: 35, title: "Normal People", author: "Sally Rooney", genre: "Romance", mood: "Emotional", blurb: "Two young people from different backgrounds navigate love over several years." },
  { id: 36, title: "It Ends with Us", author: "Colleen Hoover", genre: "Romance", mood: "Emotional", blurb: "A woman must decide what she is willing to accept in a relationship." },
  { id: 37, title: "Beach Read", author: "Emily Henry", genre: "Romance", mood: "Light & Fun", blurb: "Two rival writers swap genres and discover unexpected chemistry." },
  { id: 38, title: "Jane Eyre", author: "Charlotte Brontë", genre: "Romance", mood: "Emotional", blurb: "A governess falls for her mysterious employer and uncovers his secret." },
  { id: 39, title: "Persuasion", author: "Jane Austen", genre: "Romance", mood: "Thought-Provoking", blurb: "A woman gets a second chance at love after years of regret." },
  { id: 40, title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid", genre: "Romance", mood: "Emotional", blurb: "A reclusive film star reveals the truth about her marriages to a young journalist." },

  // Adventure
  { id: 41, title: "Treasure Island", author: "Robert Louis Stevenson", genre: "Adventure", mood: "Light & Fun", blurb: "A boy joins a voyage to find buried pirate treasure." },
  { id: 42, title: "Life of Pi", author: "Yann Martel", genre: "Adventure", mood: "Thought-Provoking", blurb: "A teenager survives a shipwreck alone on a lifeboat with a Bengal tiger." },
  { id: 43, title: "Into the Wild", author: "Jon Krakauer", genre: "Adventure", mood: "Thought-Provoking", blurb: "The true story of a young man who sets out to live off the Alaskan wilderness." },
  { id: 44, title: "Robinson Crusoe", author: "Daniel Defoe", genre: "Adventure", mood: "Light & Fun", blurb: "A shipwrecked sailor builds a new life on a remote island." },
  { id: 45, title: "The Lost World", author: "Arthur Conan Doyle", genre: "Adventure", mood: "Thrilling", blurb: "An expedition discovers a plateau where prehistoric creatures still live." },
  { id: 46, title: "Around the World in Eighty Days", author: "Jules Verne", genre: "Adventure", mood: "Light & Fun", blurb: "A gentleman bets he can circle the globe in eighty days." },
  { id: 47, title: "Into Thin Air", author: "Jon Krakauer", genre: "Adventure", mood: "Thrilling", blurb: "A firsthand account of a deadly disaster on Mount Everest." },
  { id: 48, title: "The Call of the Wild", author: "Jack London", genre: "Adventure", mood: "Emotional", blurb: "A domestic dog is forced into harsh life as a sled dog in the Klondike." },
  { id: 49, title: "Kon-Tiki", author: "Thor Heyerdahl", genre: "Adventure", mood: "Thought-Provoking", blurb: "Six men sail a balsa raft across the Pacific to test an ancient theory." },
  { id: 50, title: "The Count of Monte Cristo", author: "Alexandre Dumas", genre: "Adventure", mood: "Thrilling", blurb: "A wrongly imprisoned sailor escapes and plots revenge on his enemies." },
];