/**
 * Rahul's 2026 Wrapped — Single source of truth.
 *
 * How to customize:
 * 1. Swap or edit any title, releaseYear, synopsis, cast, creator, and tags as needed.
 * 2. Set `posterUrl` to an image URL or local path in `public/posters/` (e.g. "/posters/odyssey.jpg").
 *    Leave `posterUrl: ""` to show the editorial slot card.
 * 3. Paste any YouTube link (youtube.com/watch?v=..., youtu.be/..., shorts) into `trailerUrl`.
 * 4. Set any sub-section array to `[]` to hide that sub-section automatically.
 */

export const CATEGORIES = [
  {
    id: 'movies',
    label: 'Movies',
    tagline: 'Theatrical releases, festival standouts, and first-time watches.',
  },
  {
    id: 'series',
    label: 'Series',
    tagline: 'New seasons, limited dramas, and standout storytelling.',
  },
  {
    id: 'anime',
    label: 'Anime',
    tagline: 'Seasonal favorites, films, and long-awaited adaptations.',
  },
  {
    id: 'games',
    label: 'Games',
    tagline: 'Worlds explored, campaigns finished, and memorable moments.',
  },
];

export const SECTIONS = [
  {
    key: 'bestOf2026',
    title: 'Best of 2026',
    subtitle: 'Standout titles released in 2026.',
    colorDark: '#38bdf8',
    colorLight: '#0284c7',
    tintDark: 'rgba(56, 189, 248, 0.16)',
    tintLight: 'rgba(2, 132, 199, 0.12)',
    tintHoverDark: 'rgba(56, 189, 248, 0.28)',
    tintHoverLight: 'rgba(2, 132, 199, 0.20)',
  },
  {
    key: 'bestWatchedIn2026',
    title: 'Best Watched in 2026',
    subtitle: 'Older titles from previous years experienced for the first time in 2026.',
    gamesTitle: 'Best Played in 2026',
    gamesSubtitle: 'Older games from previous years played for the first time in 2026.',
    colorDark: '#34d399',
    colorLight: '#059669',
    tintDark: 'rgba(52, 211, 153, 0.15)',
    tintLight: 'rgba(5, 150, 105, 0.11)',
    tintHoverDark: 'rgba(52, 211, 153, 0.26)',
    tintHoverLight: 'rgba(5, 150, 105, 0.19)',
  },
  {
    key: 'inTheatres',
    title: 'In Theatres',
    subtitle: 'Every movie watched in cinemas in 2026.',
    colorDark: '#fbbf24',
    colorLight: '#d97706',
    tintDark: 'rgba(251, 191, 36, 0.15)',
    tintLight: 'rgba(217, 119, 6, 0.11)',
    tintHoverDark: 'rgba(251, 191, 36, 0.26)',
    tintHoverLight: 'rgba(217, 119, 6, 0.19)',
  },
  {
    key: 'worstOf2026',
    title: 'Worst of 2026',
    subtitle: 'The biggest misses and disappointments of the year.',
    colorDark: '#fb7185',
    colorLight: '#e11d48',
    tintDark: 'rgba(251, 113, 133, 0.15)',
    tintLight: 'rgba(225, 29, 72, 0.11)',
    tintHoverDark: 'rgba(251, 113, 133, 0.26)',
    tintHoverLight: 'rgba(225, 29, 72, 0.19)',
  },
];

export const wrappedData = {
  "movies": {
    "bestOf2026": [
      {
        "id": "movies-best-1",
        "title": "Baththa",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "bestOf2026",
        "posterUrl": "/posters/movies-best-1.jpg",
        "directorOrCreator": "Balaji Tharaneetharan",
        "runtimeOrFormat": "Tamil · Feature",
        "synopsis": "A sharp, character-driven drama helmed by Balaji Tharaneetharan with Vijay Sethupathi and Lijomol Jose anchoring an intimate, memorable ensemble.",
        "trailerUrl": "https://www.youtube.com/watch?v=SQp3Li13tw0",
        "tags": [
          "Drama",
          "Tamil"
        ],
        "cast": [
          {
            "name": "Vijay Sethupathi",
            "role": "Lead"
          },
          {
            "name": "Lijomol Jose",
            "role": "Co-Lead"
          },
          {
            "name": "Arjun Chidambaram",
            "role": "Supporting"
          },
          {
            "name": "Balaji Tharaneetharan",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-best-2",
        "title": "With Love",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "bestOf2026",
        "posterUrl": "/posters/movies-best-2.jpg",
        "directorOrCreator": "Madhan",
        "runtimeOrFormat": "Tamil · Rom-Com",
        "synopsis": "A warm, modern romantic comedy following Sathya and Monisha as lingering feelings, missed timing, and quiet humor bring them back together.",
        "trailerUrl": "https://www.youtube.com/watch?v=je1xB5ColOQ",
        "tags": [
          "Romance",
          "Comedy"
        ],
        "cast": [
          {
            "name": "Abishan Jeevinth",
            "role": "Sathya"
          },
          {
            "name": "Anaswara Rajan",
            "role": "Monisha"
          },
          {
            "name": "Harish Kumar",
            "role": "Supporting"
          },
          {
            "name": "Madhan",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-best-3",
        "title": "Dhurandhar 2",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "bestOf2026",
        "posterUrl": "/posters/movies-best-3.jpg",
        "directorOrCreator": "Aditya Dhar",
        "runtimeOrFormat": "Hindi · Action Thriller",
        "synopsis": "Continuing the high-stakes espionage saga, Dhurandhar: The Revenge raises the intensity with relentless covert operations and powerhouse confrontations.",
        "trailerUrl": "https://www.youtube.com/watch?v=NHk7scrb_9I",
        "tags": [
          "Action",
          "Thriller"
        ],
        "cast": [
          {
            "name": "Ranveer Singh",
            "role": "Lead"
          },
          {
            "name": "Sanjay Dutt",
            "role": "Co-Star"
          },
          {
            "name": "R. Madhavan",
            "role": "Co-Star"
          },
          {
            "name": "Aditya Dhar",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-best-4",
        "title": "Satluj",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "bestOf2026",
        "posterUrl": "/posters/movies-best-4.jpg",
        "directorOrCreator": "Honey Trehan",
        "runtimeOrFormat": "Hindi · Biographical Drama",
        "synopsis": "A gripping biographical drama chronicling human rights activist Jaswant Singh Khalra’s relentless pursuit of truth and accountability in 1990s Punjab.",
        "trailerUrl": "https://www.youtube.com/watch?v=DnAleP0sHbc",
        "tags": [
          "Biographical",
          "Drama"
        ],
        "cast": [
          {
            "name": "Diljit Dosanjh",
            "role": "Jaswant Singh Khalra"
          },
          {
            "name": "Arjun Rampal",
            "role": "Samudra Singh"
          },
          {
            "name": "Geetika Vidya Ohlyan",
            "role": "Paramjit Kaur Khalra"
          },
          {
            "name": "Honey Trehan",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-best-5",
        "title": "The Odyssey",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "bestOf2026",
        "posterUrl": "/posters/movies-best-5.jpg",
        "directorOrCreator": "Christopher Nolan",
        "runtimeOrFormat": "2h 55m · IMAX 70mm",
        "synopsis": "Christopher Nolan brings Homer’s epic poem to sweeping large-format scale, charting Odysseus’s perilous ten-year voyage home after the fall of Troy.",
        "trailerUrl": "https://www.youtube.com/watch?v=f_bKjZeJBBI",
        "tags": [
          "Epic",
          "Adventure"
        ],
        "cast": [
          {
            "name": "Matt Damon",
            "role": "Odysseus"
          },
          {
            "name": "Tom Holland",
            "role": "Telemachus"
          },
          {
            "name": "Anne Hathaway",
            "role": "Penelope"
          },
          {
            "name": "Christopher Nolan",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-best-6",
        "title": "Mai Vaapas Aaunga",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "bestOf2026",
        "posterUrl": "/posters/movies-best-6.jpg",
        "directorOrCreator": "Imtiaz Ali",
        "runtimeOrFormat": "Hindi · Drama",
        "synopsis": "An emotional, soulful Imtiaz Ali drama spanning memory, longing, and homecoming across generations.",
        "trailerUrl": "https://www.youtube.com/watch?v=PRUTWluKRW8",
        "tags": [
          "Drama",
          "Romance"
        ],
        "cast": [
          {
            "name": "Diljit Dosanjh",
            "role": "Lead"
          },
          {
            "name": "Naseeruddin Shah",
            "role": "Co-Star"
          },
          {
            "name": "Sharvari",
            "role": "Co-Star"
          },
          {
            "name": "Imtiaz Ali",
            "role": "Writer / Director"
          }
        ]
      },
      {
        "id": "movies-best-7",
        "title": "The Invite",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "bestOf2026",
        "posterUrl": "/posters/movies-best-7.jpg",
        "directorOrCreator": "Olivia Wilde",
        "runtimeOrFormat": "English · Dark Comedy",
        "synopsis": "A struggling couple invites their enigmatic upstairs neighbors over for dinner, igniting a sharp, provocative evening of confessions and chaos.",
        "trailerUrl": "https://www.youtube.com/watch?v=OJ19I9q_hOQ",
        "tags": [
          "Dark Comedy",
          "Drama"
        ],
        "cast": [
          {
            "name": "Seth Rogen",
            "role": "Joe"
          },
          {
            "name": "Olivia Wilde",
            "role": "Angela"
          },
          {
            "name": "Penélope Cruz",
            "role": "Neighbor"
          },
          {
            "name": "Edward Norton",
            "role": "Neighbor"
          }
        ]
      },
      {
        "id": "movies-best-8",
        "title": "La Bola Negra",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "bestOf2026",
        "posterUrl": "/posters/movies-best-8.jpg",
        "directorOrCreator": "Javier Calvo & Javier Ambrossi",
        "runtimeOrFormat": "Spanish · Historical Drama",
        "synopsis": "Inspired by Federico García Lorca’s unfinished play, three interconnected stories across 1932, 1937, and 2017 trace love, identity, and resilience in Spain.",
        "trailerUrl": "https://www.youtube.com/watch?v=lBVxKt0gKDY",
        "tags": [
          "Historical",
          "Drama"
        ],
        "cast": [
          {
            "name": "Guitarricadelafuente",
            "role": "Sebastián"
          },
          {
            "name": "Miguel Bernardeau",
            "role": "Co-Star"
          },
          {
            "name": "Penélope Cruz",
            "role": "Co-Star"
          },
          {
            "name": "Glenn Close",
            "role": "Co-Star"
          }
        ]
      },
      {
        "id": "movies-best-9",
        "title": "Vaazha 2",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "bestOf2026",
        "posterUrl": "/posters/movies-best-9.jpg",
        "directorOrCreator": "Savin S.A.",
        "runtimeOrFormat": "Malayalam · Comedy Drama",
        "synopsis": "Expanding on the beloved comedy-drama spirit, Vaazha II: Biopic of a Billion Bros delivers chaotic friendship, relatable misadventures, and heart.",
        "trailerUrl": "https://www.youtube.com/watch?v=0ESCE9ExwyA",
        "tags": [
          "Comedy",
          "Malayalam"
        ],
        "cast": [
          {
            "name": "Hashir H.",
            "role": "Lead"
          },
          {
            "name": "Alan Bin Siraj",
            "role": "Co-Lead"
          },
          {
            "name": "Ajin Joy",
            "role": "Co-Lead"
          },
          {
            "name": "Savin S.A.",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-best-10",
        "title": "Spider-Man: Brand New Day",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "bestOf2026",
        "posterUrl": "/posters/movies-best-10.jpg",
        "directorOrCreator": "Destin Daniel Cretton",
        "runtimeOrFormat": "2h 28m · Action",
        "synopsis": "Stripped of his old support network, Peter Parker navigates a grounded new chapter in New York where street-level threats collide with explosive set-pieces.",
        "trailerUrl": "https://www.youtube.com/watch?v=62bIsvRcPv0",
        "tags": [
          "Action",
          "Superhero"
        ],
        "cast": [
          {
            "name": "Tom Holland",
            "role": "Peter Parker"
          },
          {
            "name": "Zendaya",
            "role": "MJ"
          },
          {
            "name": "Sadie Sink",
            "role": "Co-Star"
          },
          {
            "name": "Destin Daniel Cretton",
            "role": "Director"
          }
        ]
      }
    ],
    "bestWatchedIn2026": [
      {
        "id": "movies-watched-1",
        "title": "No Country for Old Men",
        "releaseYear": 2007,
        "category": "Movies",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/movies-watched-1.jpg",
        "directorOrCreator": "Joel Coen & Ethan Coen",
        "runtimeOrFormat": "2h 02m",
        "synopsis": "A hunter stumbles upon a drug deal gone wrong and two million dollars in the Texas desert, unleashing relentless hitman Anton Chigurh across an unforgiving landscape.",
        "trailerUrl": "https://www.youtube.com/watch?v=38A__WT3-o0",
        "tags": [
          "Crime",
          "Thriller"
        ],
        "cast": [
          {
            "name": "Javier Bardem",
            "role": "Anton Chigurh"
          },
          {
            "name": "Josh Brolin",
            "role": "Llewelyn Moss"
          },
          {
            "name": "Tommy Lee Jones",
            "role": "Sheriff Ed Tom Bell"
          },
          {
            "name": "Joel & Ethan Coen",
            "role": "Directors"
          }
        ]
      },
      {
        "id": "movies-watched-2",
        "title": "There Will Be Blood",
        "releaseYear": 2007,
        "category": "Movies",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/movies-watched-2.jpg",
        "directorOrCreator": "Paul Thomas Anderson",
        "runtimeOrFormat": "2h 38m",
        "synopsis": "An obsessive silver-miner-turned-oilman builds an empire in early 20th-century California, locked in a blistering duel of ambition and faith with a local preacher.",
        "trailerUrl": "https://www.youtube.com/watch?v=FeSLPELpMeM",
        "tags": [
          "Drama",
          "Classic"
        ],
        "cast": [
          {
            "name": "Daniel Day-Lewis",
            "role": "Daniel Plainview"
          },
          {
            "name": "Paul Dano",
            "role": "Eli Sunday"
          },
          {
            "name": "Dillon Freasier",
            "role": "H.W. Plainview"
          },
          {
            "name": "Paul Thomas Anderson",
            "role": "Writer / Director"
          }
        ]
      },
      {
        "id": "movies-watched-3",
        "title": "About Time",
        "releaseYear": 2013,
        "category": "Movies",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/movies-watched-3.jpg",
        "directorOrCreator": "Richard Curtis",
        "runtimeOrFormat": "2h 03m",
        "synopsis": "At 21, Tim learns the men in his family can travel back in time—and uses the gift to find love and cherish the quiet beauty of ordinary days.",
        "trailerUrl": "https://www.youtube.com/watch?v=T7A810duHvw",
        "tags": [
          "Romance",
          "Drama"
        ],
        "cast": [
          {
            "name": "Domhnall Gleeson",
            "role": "Tim Lake"
          },
          {
            "name": "Rachel McAdams",
            "role": "Mary"
          },
          {
            "name": "Bill Nighy",
            "role": "Tim’s Father"
          },
          {
            "name": "Richard Curtis",
            "role": "Writer / Director"
          }
        ]
      },
      {
        "id": "movies-watched-4",
        "title": "Before Sunset",
        "releaseYear": 2004,
        "category": "Movies",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/movies-watched-4.jpg",
        "directorOrCreator": "Richard Linklater",
        "runtimeOrFormat": "1h 20m",
        "synopsis": "Nine years after their brief night in Vienna, Jesse and Céline reunite in Paris for one fleeting real-time afternoon walk before his flight departs.",
        "trailerUrl": "https://www.youtube.com/watch?v=7YJg7oAqWio",
        "tags": [
          "Romance",
          "Drama"
        ],
        "cast": [
          {
            "name": "Ethan Hawke",
            "role": "Jesse"
          },
          {
            "name": "Julie Delpy",
            "role": "Céline"
          },
          {
            "name": "Richard Linklater",
            "role": "Director"
          },
          {
            "name": "Kim Krizan",
            "role": "Co-Writer"
          }
        ]
      },
      {
        "id": "movies-watched-5",
        "title": "Pather Panchali",
        "releaseYear": 1955,
        "category": "Movies",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/movies-watched-5.jpg",
        "directorOrCreator": "Satyajit Ray",
        "runtimeOrFormat": "2h 05m · Bengali",
        "synopsis": "In rural Bengal, young Apu and his sister Durga grow up amid poverty, wonder, and quiet resilience in Satyajit Ray’s luminous debut masterpiece.",
        "trailerUrl": "https://www.youtube.com/watch?v=KQ7l3SFA0Rs",
        "tags": [
          "Classic",
          "World Cinema"
        ],
        "cast": [
          {
            "name": "Subir Banerjee",
            "role": "Apu"
          },
          {
            "name": "Uma Dasgupta",
            "role": "Durga"
          },
          {
            "name": "Karuna Banerjee",
            "role": "Sarbajaya"
          },
          {
            "name": "Satyajit Ray",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-watched-6",
        "title": "Troy",
        "releaseYear": 2004,
        "category": "Movies",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/movies-watched-6.png",
        "directorOrCreator": "Wolfgang Petersen",
        "runtimeOrFormat": "2h 43m",
        "synopsis": "An epic clash of pride, honor, and legend as Greece’s greatest warrior Achilles marches on the walled city of Troy against Prince Hector.",
        "trailerUrl": "https://www.youtube.com/watch?v=znTLzRJimeY",
        "tags": [
          "Historical",
          "Action"
        ],
        "cast": [
          {
            "name": "Brad Pitt",
            "role": "Achilles"
          },
          {
            "name": "Eric Bana",
            "role": "Hector"
          },
          {
            "name": "Orlando Bloom",
            "role": "Paris"
          },
          {
            "name": "Wolfgang Petersen",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-watched-7",
        "title": "My Sassy Girl",
        "releaseYear": 2001,
        "category": "Movies",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/movies-watched-7.jpg",
        "directorOrCreator": "Kwak Jae-young",
        "runtimeOrFormat": "2h 03m · Korean",
        "synopsis": "An awkward college student’s life flips upside down after rescuing a chaotic, heartbroken young woman on a subway platform in Seoul.",
        "trailerUrl": "https://www.youtube.com/watch?v=u-MMB2JIN3s",
        "tags": [
          "Rom-Com",
          "Classic"
        ],
        "cast": [
          {
            "name": "Jun Ji-hyun",
            "role": "The Girl"
          },
          {
            "name": "Cha Tae-hyun",
            "role": "Gyun-woo"
          },
          {
            "name": "Kwak Jae-young",
            "role": "Writer / Director"
          },
          {
            "name": "Shin Chul",
            "role": "Producer"
          }
        ]
      },
      {
        "id": "movies-watched-8",
        "title": "Yi Yi",
        "releaseYear": 2000,
        "category": "Movies",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/movies-watched-8.jpg",
        "directorOrCreator": "Edward Yang",
        "runtimeOrFormat": "2h 53m · Taiwanese",
        "synopsis": "Across one transformative year in Taipei, three generations of the Jian family navigate first love, midlife regret, and the quiet truth of what goes unseen.",
        "trailerUrl": "https://www.youtube.com/watch?v=f46txO0dlOo",
        "tags": [
          "Drama",
          "Masterpiece"
        ],
        "cast": [
          {
            "name": "Wu Nien-jen",
            "role": "NJ"
          },
          {
            "name": "Elaine Jin",
            "role": "Min-Min"
          },
          {
            "name": "Jonathan Chang",
            "role": "Yang-Yang"
          },
          {
            "name": "Edward Yang",
            "role": "Writer / Director"
          }
        ]
      },
      {
        "id": "movies-watched-9",
        "title": "Dead Poets Society",
        "releaseYear": 1989,
        "category": "Movies",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/movies-watched-9.png",
        "directorOrCreator": "Peter Weir",
        "runtimeOrFormat": "2h 08m",
        "synopsis": "An unorthodox English teacher inspires students at a rigid 1959 boarding school to seize the day, find their own voices, and live with passion.",
        "trailerUrl": "https://www.youtube.com/watch?v=SSKdtkf1Jb8",
        "tags": [
          "Drama",
          "Coming of Age"
        ],
        "cast": [
          {
            "name": "Robin Williams",
            "role": "John Keating"
          },
          {
            "name": "Robert Sean Leonard",
            "role": "Neil Perry"
          },
          {
            "name": "Ethan Hawke",
            "role": "Todd Anderson"
          },
          {
            "name": "Peter Weir",
            "role": "Director"
          }
        ]
      }
    ],
    "inTheatres": [
      {
        "id": "movies-theatre-1",
        "title": "Dhurandhar Revenge",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "inTheatres",
        "posterUrl": "/posters/movies-best-3.jpg",
        "directorOrCreator": "Aditya Dhar",
        "runtimeOrFormat": "In Cinemas · Hindi",
        "synopsis": "Watched on the big screen—Ranveer Singh and an explosive ensemble power through Aditya Dhar’s relentless espionage sequel.",
        "trailerUrl": "https://www.youtube.com/watch?v=NHk7scrb_9I",
        "tags": [
          "Action",
          "Theatre"
        ],
        "cast": [
          {
            "name": "Ranveer Singh",
            "role": "Lead"
          },
          {
            "name": "Sanjay Dutt",
            "role": "Co-Star"
          },
          {
            "name": "R. Madhavan",
            "role": "Co-Star"
          },
          {
            "name": "Aditya Dhar",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-theatre-2",
        "title": "Project Hail Mary",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "inTheatres",
        "posterUrl": "/posters/movies-theatre-2.jpg",
        "directorOrCreator": "Phil Lord & Christopher Miller",
        "runtimeOrFormat": "In Cinemas · 2h 26m",
        "synopsis": "A lone astronaut wakes up light-years from Earth with fading memories and an extraordinary mission to save humanity.",
        "trailerUrl": "https://www.youtube.com/watch?v=6DEvMClQV7w",
        "tags": [
          "Sci-Fi",
          "Theatre"
        ],
        "cast": [
          {
            "name": "Ryan Gosling",
            "role": "Ryland Grace"
          },
          {
            "name": "Sandra Hüller",
            "role": "Eva Stratt"
          },
          {
            "name": "Phil Lord",
            "role": "Co-Director"
          },
          {
            "name": "Drew Goddard",
            "role": "Screenplay"
          }
        ]
      },
      {
        "id": "movies-theatre-3",
        "title": "The Odyssey",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "inTheatres",
        "posterUrl": "/posters/movies-best-5.jpg",
        "directorOrCreator": "Christopher Nolan",
        "runtimeOrFormat": "IMAX 70mm · 2h 55m",
        "synopsis": "Experienced in theatres at massive IMAX scale—Nolan’s mythic adaptation of Homer’s Odyssey.",
        "trailerUrl": "https://www.youtube.com/watch?v=f_bKjZeJBBI",
        "tags": [
          "Epic",
          "IMAX"
        ],
        "cast": [
          {
            "name": "Matt Damon",
            "role": "Odysseus"
          },
          {
            "name": "Tom Holland",
            "role": "Telemachus"
          },
          {
            "name": "Anne Hathaway",
            "role": "Penelope"
          },
          {
            "name": "Christopher Nolan",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-theatre-4",
        "title": "Spider-Man: Brand New Day",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "inTheatres",
        "posterUrl": "/posters/movies-best-10.jpg",
        "directorOrCreator": "Destin Daniel Cretton",
        "runtimeOrFormat": "In Cinemas · IMAX",
        "synopsis": "Peter Parker’s next chapter on the big screen, blending grounded New York street action with massive crowd-pleasing theatre moments.",
        "trailerUrl": "https://www.youtube.com/watch?v=62bIsvRcPv0",
        "tags": [
          "Action",
          "IMAX"
        ],
        "cast": [
          {
            "name": "Tom Holland",
            "role": "Peter Parker"
          },
          {
            "name": "Zendaya",
            "role": "MJ"
          },
          {
            "name": "Sadie Sink",
            "role": "Co-Star"
          },
          {
            "name": "Destin Daniel Cretton",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-theatre-5",
        "title": "Avengers: Endgame",
        "releaseYear": 2019,
        "category": "Movies",
        "section": "inTheatres",
        "posterUrl": "/posters/movies-theatre-5.jpg",
        "directorOrCreator": "Anthony & Joe Russo",
        "runtimeOrFormat": "Re-Release Cinema Screening · 3h 01m",
        "synopsis": "Caught in theatres during its special cinema run—reliving the three-hour Infinity Saga finale in a packed auditorium.",
        "trailerUrl": "https://www.youtube.com/watch?v=TcMBFSGVi1c",
        "tags": [
          "Action",
          "Cinema Run"
        ],
        "cast": [
          {
            "name": "Robert Downey Jr.",
            "role": "Tony Stark"
          },
          {
            "name": "Chris Evans",
            "role": "Steve Rogers"
          },
          {
            "name": "Scarlett Johansson",
            "role": "Natasha Romanoff"
          },
          {
            "name": "Anthony & Joe Russo",
            "role": "Directors"
          }
        ]
      },
      {
        "id": "movies-theatre-6",
        "title": "Ramayana",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "inTheatres",
        "posterUrl": "/posters/movies-theatre-6.jpg",
        "directorOrCreator": "Nitesh Tiwari",
        "runtimeOrFormat": "In Cinemas · IMAX",
        "synopsis": "Nitesh Tiwari’s monumental theatrical retelling of the timeless Indian epic on the grandest visual and musical canvas.",
        "trailerUrl": "https://www.youtube.com/watch?v=-O6dvUbfP8c",
        "tags": [
          "Epic",
          "Mythology"
        ],
        "cast": [
          {
            "name": "Ranbir Kapoor",
            "role": "Lord Rama"
          },
          {
            "name": "Sai Pallavi",
            "role": "Sita"
          },
          {
            "name": "Yash",
            "role": "Ravana"
          },
          {
            "name": "Nitesh Tiwari",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-theatre-7",
        "title": "Avengers: Doomsday",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "inTheatres",
        "posterUrl": "/posters/movies-theatre-7.jpg",
        "directorOrCreator": "Anthony & Joe Russo",
        "runtimeOrFormat": "In Cinemas · IMAX",
        "synopsis": "The Russo Brothers return as Earth’s heroes, the Fantastic Four, and multiverse allies collide against Robert Downey Jr.’s Doctor Doom.",
        "trailerUrl": "https://www.youtube.com/watch?v=Wb8Tq_HD4E8",
        "tags": [
          "Sci-Fi",
          "Action"
        ],
        "cast": [
          {
            "name": "Robert Downey Jr.",
            "role": "Doctor Doom"
          },
          {
            "name": "Pedro Pascal",
            "role": "Reed Richards"
          },
          {
            "name": "Chris Hemsworth",
            "role": "Thor"
          },
          {
            "name": "Anthony & Joe Russo",
            "role": "Directors"
          }
        ]
      },
      {
        "id": "movies-theatre-8",
        "title": "Dune 3",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "inTheatres",
        "posterUrl": "/posters/movies-theatre-8.jpg",
        "directorOrCreator": "Denis Villeneuve",
        "runtimeOrFormat": "In Cinemas · IMAX",
        "synopsis": "Denis Villeneuve concludes his monumental Arrakis trilogy in Dune: Part Three, confronting the tragic weight of Paul Atreides’s empire.",
        "trailerUrl": "https://www.youtube.com/watch?v=jd2m1CeOclA",
        "tags": [
          "Sci-Fi",
          "IMAX"
        ],
        "cast": [
          {
            "name": "Timothée Chalamet",
            "role": "Paul Atreides"
          },
          {
            "name": "Zendaya",
            "role": "Chani"
          },
          {
            "name": "Florence Pugh",
            "role": "Princess Irulan"
          },
          {
            "name": "Denis Villeneuve",
            "role": "Director"
          }
        ]
      }
    ],
    "worstOf2026": [
      {
        "id": "movies-worst-1",
        "title": "Toxic",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "worstOf2026",
        "posterUrl": "/posters/movies-worst-1.jpg",
        "directorOrCreator": "Geetu Mohandas",
        "runtimeOrFormat": "Feature Film",
        "synopsis": "Despite massive hype and a star-studded ensemble, style-over-substance storytelling and uneven pacing kept it from landing.",
        "trailerUrl": "https://www.youtube.com/watch?v=0PfErHA3zzQ",
        "tags": [
          "Action",
          "Crime"
        ],
        "cast": [
          {
            "name": "Yash",
            "role": "Raya"
          },
          {
            "name": "Kiara Advani",
            "role": "Nadia"
          },
          {
            "name": "Nayanthara",
            "role": "Ganga"
          },
          {
            "name": "Geetu Mohandas",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-worst-2",
        "title": "Welcome to the Jungle",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "worstOf2026",
        "posterUrl": "/posters/movies-worst-2.jpg",
        "directorOrCreator": "Ahmed Khan",
        "runtimeOrFormat": "Hindi · Comedy",
        "synopsis": "An overstuffed ensemble comedy that leaned on noisy slapstick and nostalgia without capturing any of the original’s effortless spark.",
        "trailerUrl": "https://www.youtube.com/watch?v=BCFRhTYeYgY",
        "tags": [
          "Comedy",
          "Ensemble"
        ],
        "cast": [
          {
            "name": "Akshay Kumar",
            "role": "Lead"
          },
          {
            "name": "Suniel Shetty",
            "role": "Co-Star"
          },
          {
            "name": "Paresh Rawal",
            "role": "Co-Star"
          },
          {
            "name": "Ahmed Khan",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-worst-3",
        "title": "Bhoot Bangla",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "worstOf2026",
        "posterUrl": "/posters/movies-worst-3.jpg",
        "directorOrCreator": "Priyadarshan",
        "runtimeOrFormat": "Hindi · Horror-Comedy",
        "synopsis": "Reuniting an iconic comedy team on paper wasn’t enough to salvage predictable scares and dated comedic beats.",
        "trailerUrl": "",
        "tags": [
          "Horror-Comedy"
        ],
        "cast": [
          {
            "name": "Akshay Kumar",
            "role": "Arjun Acharya"
          },
          {
            "name": "Tabu",
            "role": "Co-Star"
          },
          {
            "name": "Paresh Rawal",
            "role": "Co-Star"
          },
          {
            "name": "Priyadarshan",
            "role": "Director"
          }
        ]
      },
      {
        "id": "movies-worst-4",
        "title": "Awarapan 2",
        "releaseYear": 2026,
        "category": "Movies",
        "section": "worstOf2026",
        "posterUrl": "/posters/movies-worst-4.jpg",
        "directorOrCreator": "Nitin Kakkar",
        "runtimeOrFormat": "Hindi · Action Drama",
        "synopsis": "A long-awaited sequel that struggled to recapture the raw emotional ache and cult soul of the 2007 original.",
        "trailerUrl": "https://www.youtube.com/watch?v=qkaSXCqdecM",
        "tags": [
          "Action",
          "Drama"
        ],
        "cast": [
          {
            "name": "Emraan Hashmi",
            "role": "Shivam Pandit"
          },
          {
            "name": "Disha Patani",
            "role": "Zara"
          },
          {
            "name": "Shabana Azmi",
            "role": "Nafisa"
          },
          {
            "name": "Nitin Kakkar",
            "role": "Director"
          }
        ]
      }
    ]
  },
  "series": {
    "bestOf2026": [
      {
        "id": "series-best-1",
        "title": "The Pitt (Season 2)",
        "releaseYear": 2026,
        "category": "Series",
        "section": "bestOf2026",
        "posterUrl": "/posters/series-best-1.jpg",
        "directorOrCreator": "R. Scott Gemmill",
        "runtimeOrFormat": "15 Episodes · HBO Max",
        "synopsis": "Returning to the relentless Pittsburgh trauma center, Season 2 raises the stakes with real-time tension, humane writing, and razor-sharp ensemble performances.",
        "trailerUrl": "https://www.youtube.com/watch?v=HJAL69ZS438",
        "tags": [
          "Medical",
          "Drama"
        ],
        "cast": [
          {
            "name": "Noah Wyle",
            "role": "Dr. Michael Robinavitch"
          },
          {
            "name": "Tracey Ifeachor",
            "role": "Dr. Heather Collins"
          },
          {
            "name": "Patrick Ball",
            "role": "Dr. Frank Langdon"
          },
          {
            "name": "R. Scott Gemmill",
            "role": "Showrunner"
          }
        ]
      },
      {
        "id": "series-best-2",
        "title": "Lanterns",
        "releaseYear": 2026,
        "category": "Series",
        "section": "bestOf2026",
        "posterUrl": "/posters/series-best-2.png",
        "directorOrCreator": "Chris Mundy & Damon Lindelof",
        "runtimeOrFormat": "8 Episodes · HBO",
        "synopsis": "Two intergalactic peacekeepers—a grizzled veteran and a sharp new recruit—are pulled into a dark, grounded earthbound murder mystery across the American heartland.",
        "trailerUrl": "https://www.youtube.com/watch?v=-05WmSAmLK4",
        "tags": [
          "Mystery",
          "Sci-Fi"
        ],
        "cast": [
          {
            "name": "Aaron Pierre",
            "role": "John Stewart"
          },
          {
            "name": "Kyle Chandler",
            "role": "Hal Jordan"
          },
          {
            "name": "Kelly Macdonald",
            "role": "Sheriff Kerry"
          },
          {
            "name": "Chris Mundy",
            "role": "Showrunner"
          }
        ]
      },
      {
        "id": "series-best-3",
        "title": "A Knight of the Seven Kingdoms",
        "releaseYear": 2026,
        "category": "Series",
        "section": "bestOf2026",
        "posterUrl": "/posters/series-best-3.jpg",
        "directorOrCreator": "Ira Parker",
        "runtimeOrFormat": "6 Episodes · HBO",
        "synopsis": "A century before Game of Thrones, a humble hedge knight and his young squire wander Westeros—delivering warmth, grit, and intimate storytelling.",
        "trailerUrl": "https://www.youtube.com/watch?v=tlpSeSBe83U",
        "tags": [
          "Fantasy",
          "Adventure"
        ],
        "cast": [
          {
            "name": "Peter Claffey",
            "role": "Ser Duncan the Tall"
          },
          {
            "name": "Dexter Sol Ansell",
            "role": "Egg"
          },
          {
            "name": "Finn Bennett",
            "role": "Aerion Targaryen"
          },
          {
            "name": "Ira Parker",
            "role": "Showrunner"
          }
        ]
      },
      {
        "id": "series-best-4",
        "title": "East of Eden",
        "releaseYear": 2026,
        "category": "Series",
        "section": "bestOf2026",
        "posterUrl": "/posters/series-best-4.jpg",
        "directorOrCreator": "Zoe Kazan",
        "runtimeOrFormat": "Limited Series · Netflix",
        "synopsis": "A sweeping, atmospheric retelling of John Steinbeck’s generational epic exploring family rivalry, temptation, and inheritance across California’s Salinas Valley.",
        "trailerUrl": "https://www.youtube.com/watch?v=M9NWvGZViCg",
        "tags": [
          "Limited Series",
          "Drama"
        ],
        "cast": [
          {
            "name": "Florence Pugh",
            "role": "Cathy Ames"
          },
          {
            "name": "Christopher Abbott",
            "role": "Adam Trask"
          },
          {
            "name": "Mike Faist",
            "role": "Charles Trask"
          },
          {
            "name": "Zoe Kazan",
            "role": "Showrunner"
          }
        ]
      },
      {
        "id": "series-best-5",
        "title": "Hacks (Final Season)",
        "releaseYear": 2026,
        "category": "Series",
        "section": "bestOf2026",
        "posterUrl": "/posters/series-best-5.jpg",
        "directorOrCreator": "Lucia Aniello, Paul W. Downs & Jen Statsky",
        "runtimeOrFormat": "10 Episodes · HBO Max",
        "synopsis": "Deborah Vance and Ava bring their chaotic, deeply loyal partnership to a hilarious and bittersweet finale worthy of one of the decade’s sharpest comedies.",
        "trailerUrl": "https://www.youtube.com/watch?v=UmTz91jGd_c",
        "tags": [
          "Comedy",
          "Drama"
        ],
        "cast": [
          {
            "name": "Jean Smart",
            "role": "Deborah Vance"
          },
          {
            "name": "Hannah Einbinder",
            "role": "Ava Daniels"
          },
          {
            "name": "Carl Clemons-Hopkins",
            "role": "Marcus"
          },
          {
            "name": "Paul W. Downs",
            "role": "Jimmy LuSaque"
          }
        ]
      }
    ],
    "bestWatchedIn2026": [
      {
        "id": "series-watched-1",
        "title": "Severance",
        "releaseYear": 2022,
        "category": "Series",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/series-watched-1.jpg",
        "directorOrCreator": "Dan Erickson & Ben Stiller",
        "runtimeOrFormat": "2 Seasons · Apple TV+",
        "synopsis": "Employees at Lumon Industries undergo a surgical procedure separating work memories from personal life—until an unsettling mystery unravels both halves.",
        "trailerUrl": "https://www.youtube.com/watch?v=xEQP4VVuyrY",
        "tags": [
          "Sci-Fi",
          "Thriller"
        ],
        "cast": [
          {
            "name": "Adam Scott",
            "role": "Mark Scout"
          },
          {
            "name": "Britt Lower",
            "role": "Helly R."
          },
          {
            "name": "Tramell Tillman",
            "role": "Seth Milchick"
          },
          {
            "name": "John Turturro",
            "role": "Irving Bailiff"
          }
        ]
      },
      {
        "id": "series-watched-2",
        "title": "Andor",
        "releaseYear": 2022,
        "category": "Series",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/series-watched-2.png",
        "directorOrCreator": "Tony Gilroy",
        "runtimeOrFormat": "2 Seasons · Disney+",
        "synopsis": "A grounded political espionage thriller following Cassian Andor’s transformation from cynical thief into a vital spark of organized rebellion.",
        "trailerUrl": "https://www.youtube.com/watch?v=PboKpnin_Wg",
        "tags": [
          "Espionage",
          "Sci-Fi"
        ],
        "cast": [
          {
            "name": "Diego Luna",
            "role": "Cassian Andor"
          },
          {
            "name": "Stellan Skarsgård",
            "role": "Luthen Rael"
          },
          {
            "name": "Genevieve O’Reilly",
            "role": "Mon Mothma"
          },
          {
            "name": "Tony Gilroy",
            "role": "Creator"
          }
        ]
      },
      {
        "id": "series-watched-3",
        "title": "Dark",
        "releaseYear": 2017,
        "category": "Series",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/series-watched-3.jpg",
        "directorOrCreator": "Baran bo Odar & Jantje Friese",
        "runtimeOrFormat": "3 Seasons · Netflix",
        "synopsis": "When children vanish in a quiet German town, four interconnected families uncover a multi-generational time-loop conspiracy stretching across decades.",
        "trailerUrl": "https://www.youtube.com/watch?v=Vxduc1dSi8M",
        "tags": [
          "Mystery",
          "Time Travel"
        ],
        "cast": [
          {
            "name": "Louis Hofmann",
            "role": "Jonas Kahnwald"
          },
          {
            "name": "Lisa Vicari",
            "role": "Martha Nielsen"
          },
          {
            "name": "Andreas Pietschmann",
            "role": "The Stranger"
          },
          {
            "name": "Baran bo Odar",
            "role": "Director"
          }
        ]
      },
      {
        "id": "series-watched-4",
        "title": "Shōgun",
        "releaseYear": 2024,
        "category": "Series",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/series-watched-4.jpg",
        "directorOrCreator": "Rachel Kondo & Justin Marks",
        "runtimeOrFormat": "10 Episodes · FX",
        "synopsis": "In 1600 Japan, an English navigator washes ashore into a high-stakes feudal power struggle between Lord Yoshii Toranaga and rival regents.",
        "trailerUrl": "https://www.youtube.com/watch?v=yAN5uspO_hk",
        "tags": [
          "Historical",
          "Drama"
        ],
        "cast": [
          {
            "name": "Hiroyuki Sanada",
            "role": "Lord Yoshii Toranaga"
          },
          {
            "name": "Anna Sawai",
            "role": "Toda Mariko"
          },
          {
            "name": "Cosmo Jarvis",
            "role": "John Blackthorne"
          },
          {
            "name": "Tadanobu Asano",
            "role": "Kashigi Yabushige"
          }
        ]
      },
      {
        "id": "series-watched-5",
        "title": "Chernobyl",
        "releaseYear": 2019,
        "category": "Series",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/series-watched-5.jpg",
        "directorOrCreator": "Craig Mazin",
        "runtimeOrFormat": "5 Episodes · HBO",
        "synopsis": "A haunting, meticulously researched dramatization of the 1986 nuclear catastrophe and the scientists and ordinary citizens who fought to contain it.",
        "trailerUrl": "https://www.youtube.com/watch?v=-BGsPzZiBfE",
        "tags": [
          "Limited Series",
          "History"
        ],
        "cast": [
          {
            "name": "Jared Harris",
            "role": "Valery Legasov"
          },
          {
            "name": "Stellan Skarsgård",
            "role": "Boris Shcherbina"
          },
          {
            "name": "Emily Watson",
            "role": "Ulana Khomyuk"
          },
          {
            "name": "Craig Mazin",
            "role": "Creator"
          }
        ]
      }
    ],
    "inTheatres": [],
    "worstOf2026": [
      {
        "id": "series-worst-1",
        "title": "The Beauty",
        "releaseYear": 2026,
        "category": "Series",
        "section": "worstOf2026",
        "posterUrl": "/posters/series-worst-1.png",
        "directorOrCreator": "Ryan Murphy",
        "runtimeOrFormat": "FX / Hulu",
        "synopsis": "Despite an intriguing body-horror premise and a glossy cast, messy pacing and shallow satire kept the series from delivering a satisfying payoff.",
        "trailerUrl": "https://www.youtube.com/watch?v=MaI346QWimY",
        "tags": [
          "Sci-Fi",
          "Thriller"
        ],
        "cast": [
          {
            "name": "Evan Peters",
            "role": "Cooper Madsen"
          },
          {
            "name": "Rebecca Hall",
            "role": "Jordan Bennett"
          },
          {
            "name": "Ashton Kutcher",
            "role": "The Corporation"
          },
          {
            "name": "Ryan Murphy",
            "role": "Co-Creator"
          }
        ]
      },
      {
        "id": "series-worst-2",
        "title": "Euphoria (Season 3)",
        "releaseYear": 2026,
        "category": "Series",
        "section": "worstOf2026",
        "posterUrl": "/posters/series-worst-2.jpg",
        "directorOrCreator": "Sam Levinson",
        "runtimeOrFormat": "HBO",
        "synopsis": "After years of delays, the time-jumped return struggled with fragmented storylines and repetitive character beats that lacked earlier emotional weight.",
        "trailerUrl": "https://www.youtube.com/watch?v=0BXlGs4og8A",
        "tags": [
          "Drama"
        ],
        "cast": [
          {
            "name": "Zendaya",
            "role": "Rue Bennett"
          },
          {
            "name": "Sydney Sweeney",
            "role": "Cassie Howard"
          },
          {
            "name": "Jacob Elordi",
            "role": "Nate Jacobs"
          },
          {
            "name": "Sam Levinson",
            "role": "Creator"
          }
        ]
      },
      {
        "id": "series-worst-3",
        "title": "Carrie",
        "releaseYear": 2026,
        "category": "Series",
        "section": "worstOf2026",
        "posterUrl": "/posters/series-worst-3.png",
        "directorOrCreator": "Mike Flanagan",
        "runtimeOrFormat": "8 Episodes · Prime Video",
        "synopsis": "While stylishly shot, stretching a tightly wound Stephen King classic across eight episodes diluted the dread into familiar streaming-era padding.",
        "trailerUrl": "https://www.youtube.com/watch?v=Cu9dbSM_gww",
        "tags": [
          "Horror",
          "Adaptation"
        ],
        "cast": [
          {
            "name": "Summer H. Howell",
            "role": "Carrie White"
          },
          {
            "name": "Samantha Sloyan",
            "role": "Margaret White"
          },
          {
            "name": "Siena Agudong",
            "role": "Sue Snell"
          },
          {
            "name": "Mike Flanagan",
            "role": "Showrunner"
          }
        ]
      },
      {
        "id": "series-worst-4",
        "title": "Widow’s Bay (Back Half)",
        "releaseYear": 2026,
        "category": "Series",
        "section": "worstOf2026",
        "posterUrl": "/posters/series-worst-4.png",
        "directorOrCreator": "Katie Dippold",
        "runtimeOrFormat": "Apple TV+",
        "synopsis": "An eerie coastal town mystery that started strong with great atmosphere before losing momentum in a rushed, over-explained finale.",
        "trailerUrl": "https://www.youtube.com/watch?v=6pg92Sna-7s",
        "tags": [
          "Mystery",
          "Supernatural"
        ],
        "cast": [
          {
            "name": "Matthew Rhys",
            "role": "Mayor Tom Loftis"
          },
          {
            "name": "Kate O’Flynn",
            "role": "Co-Star"
          },
          {
            "name": "Hiro Murai",
            "role": "Director"
          },
          {
            "name": "Katie Dippold",
            "role": "Creator"
          }
        ]
      }
    ]
  },
  "anime": {
    "bestOf2026": [
      {
        "id": "anime-best-1",
        "title": "Frieren: Beyond Journey’s End (Season 2)",
        "releaseYear": 2026,
        "category": "Anime",
        "section": "bestOf2026",
        "posterUrl": "/posters/anime-best-1.jpg",
        "directorOrCreator": "Madhouse",
        "runtimeOrFormat": "Season 2",
        "synopsis": "Frieren, Fern, and Stark venture deeper into the Northern Plateau, blending quiet philosophical reflection on time with breathtaking bursts of magical combat.",
        "trailerUrl": "https://www.youtube.com/watch?v=n6HZo_33YaQ",
        "tags": [
          "Fantasy",
          "Adventure"
        ],
        "cast": [
          {
            "name": "Atsumi Tanezaki",
            "role": "Frieren"
          },
          {
            "name": "Kana Ichinose",
            "role": "Fern"
          },
          {
            "name": "Chiaki Kobayashi",
            "role": "Stark"
          },
          {
            "name": "Madhouse",
            "role": "Animation Studio"
          }
        ]
      },
      {
        "id": "anime-best-2",
        "title": "JoJo’s Bizarre Adventure: Steel Ball Run",
        "releaseYear": 2026,
        "category": "Anime",
        "section": "bestOf2026",
        "posterUrl": "/posters/anime-best-2.png",
        "directorOrCreator": "David Production",
        "runtimeOrFormat": "Part 7 Adaptation",
        "synopsis": "Across 1890 America, Johnny Joestar and Gyro Zeppeli enter a brutal transcontinental horse race concealing a dark conspiracy and the power of the Spin.",
        "trailerUrl": "https://www.youtube.com/watch?v=k4mcxk8IZ2Y",
        "tags": [
          "Action",
          "Western"
        ],
        "cast": [
          {
            "name": "Johnny Joestar",
            "role": "Protagonist"
          },
          {
            "name": "Gyro Zeppeli",
            "role": "Co-Lead"
          },
          {
            "name": "Funny Valentine",
            "role": "Antagonist"
          },
          {
            "name": "David Production",
            "role": "Animation Studio"
          }
        ]
      },
      {
        "id": "anime-best-3",
        "title": "Jujutsu Kaisen: The Culling Game",
        "releaseYear": 2026,
        "category": "Anime",
        "section": "bestOf2026",
        "posterUrl": "/posters/anime-best-3.jpg",
        "directorOrCreator": "MAPPA",
        "runtimeOrFormat": "Season 3 · Part 1",
        "synopsis": "Following the Shibuya Incident, sorcerers are plunged into Kenjaku’s deadly colony battles in an action-heavy season packed with standout animation.",
        "trailerUrl": "https://www.youtube.com/watch?v=OogqtP3BvJY",
        "tags": [
          "Action",
          "Shonen"
        ],
        "cast": [
          {
            "name": "Junya Enoki",
            "role": "Yuji Itadori"
          },
          {
            "name": "Megumi Ogata",
            "role": "Yuta Okkotsu"
          },
          {
            "name": "Yuma Uchida",
            "role": "Megumi Fushiguro"
          },
          {
            "name": "MAPPA",
            "role": "Animation Studio"
          }
        ]
      },
      {
        "id": "anime-best-4",
        "title": "Witch Hat Atelier",
        "releaseYear": 2026,
        "category": "Anime",
        "section": "bestOf2026",
        "posterUrl": "/posters/anime-best-4.jpg",
        "directorOrCreator": "BUG FILMS",
        "runtimeOrFormat": "TV Series",
        "synopsis": "Young Coco discovers magic isn’t an innate gift—it’s drawn with ink—drawing her into a lush, hand-crafted fantasy world of wonder and forbidden spells.",
        "trailerUrl": "https://www.youtube.com/watch?v=Vi3BYgM_PWg",
        "tags": [
          "Fantasy",
          "Coming of Age"
        ],
        "cast": [
          {
            "name": "Coco",
            "role": "Apprentice Witch"
          },
          {
            "name": "Qifrey",
            "role": "Master Magician"
          },
          {
            "name": "Ayumu Watanabe",
            "role": "Director"
          },
          {
            "name": "BUG FILMS",
            "role": "Animation Studio"
          }
        ]
      },
      {
        "id": "anime-best-5",
        "title": "Bleach: TYBW — The Calamity",
        "releaseYear": 2026,
        "category": "Anime",
        "section": "bestOf2026",
        "posterUrl": "/posters/anime-best-5.png",
        "directorOrCreator": "Pierrot Films",
        "runtimeOrFormat": "Final Cour",
        "synopsis": "The Thousand-Year Blood War reaches its explosive climax with cinematic sakuga, expanded manga battles, and long-awaited Bankai reveals.",
        "trailerUrl": "https://www.youtube.com/watch?v=0H3aIzOpIdo",
        "tags": [
          "Action",
          "Supernatural"
        ],
        "cast": [
          {
            "name": "Masakazu Morita",
            "role": "Ichigo Kurosaki"
          },
          {
            "name": "Takayuki Sugō",
            "role": "Yhwach"
          },
          {
            "name": "Noriaki Sugiyama",
            "role": "Uryu Ishida"
          },
          {
            "name": "Pierrot Films",
            "role": "Animation Studio"
          }
        ]
      }
    ],
    "bestWatchedIn2026": [
      {
        "id": "anime-watched-1",
        "title": "Steins;Gate",
        "releaseYear": 2011,
        "category": "Anime",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/anime-watched-1.png",
        "directorOrCreator": "White Fox",
        "runtimeOrFormat": "24 Episodes",
        "synopsis": "An eccentric self-proclaimed mad scientist accidentally invents a way to send text messages into the past, triggering devastating butterfly-effect timelines.",
        "trailerUrl": "https://www.youtube.com/watch?v=uMYhjVwp0Fk",
        "tags": [
          "Sci-Fi",
          "Thriller"
        ],
        "cast": [
          {
            "name": "Mamoru Miyano",
            "role": "Rintaro Okabe"
          },
          {
            "name": "Asami Imai",
            "role": "Kurisu Makise"
          },
          {
            "name": "Kana Hanazawa",
            "role": "Mayuri Shiina"
          },
          {
            "name": "White Fox",
            "role": "Animation Studio"
          }
        ]
      },
      {
        "id": "anime-watched-2",
        "title": "Vinland Saga",
        "releaseYear": 2019,
        "category": "Anime",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/anime-watched-2.png",
        "directorOrCreator": "Wit Studio / MAPPA",
        "runtimeOrFormat": "48 Episodes",
        "synopsis": "Driven by vengeance in 11th-century Europe, young Thorfinn’s blood-soaked journey evolves into one of anime’s deepest meditations on violence and redemption.",
        "trailerUrl": "https://www.youtube.com/watch?v=pahdCwHJjaU",
        "tags": [
          "Historical",
          "Drama"
        ],
        "cast": [
          {
            "name": "Yuto Uemura",
            "role": "Thorfinn"
          },
          {
            "name": "Naoya Uchida",
            "role": "Askeladd"
          },
          {
            "name": "Akio Ōtsuka",
            "role": "Thorkell"
          },
          {
            "name": "Shūhei Yabuta",
            "role": "Director"
          }
        ]
      },
      {
        "id": "anime-watched-3",
        "title": "Monster",
        "releaseYear": 2004,
        "category": "Anime",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/anime-watched-3.jpg",
        "directorOrCreator": "Madhouse",
        "runtimeOrFormat": "74 Episodes",
        "synopsis": "A brilliant neurosurgeon chooses to save a young boy’s life over a politician’s—only to spend years hunting the cold-blooded killer that boy becomes.",
        "trailerUrl": "https://www.youtube.com/watch?v=1Fl5a-dq4Oc",
        "tags": [
          "Psychological",
          "Mystery"
        ],
        "cast": [
          {
            "name": "Hidenobu Kiuchi",
            "role": "Dr. Kenzo Tenma"
          },
          {
            "name": "Nozomu Sasaki",
            "role": "Johan Liebert"
          },
          {
            "name": "Mamiko Noto",
            "role": "Nina Fortner"
          },
          {
            "name": "Madhouse",
            "role": "Animation Studio"
          }
        ]
      },
      {
        "id": "anime-watched-4",
        "title": "Haikyu!!",
        "releaseYear": 2014,
        "category": "Anime",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/anime-watched-4.jpg",
        "directorOrCreator": "Production I.G",
        "runtimeOrFormat": "4 Seasons",
        "synopsis": "Short-statured spiker Shoyo Hinata teams up with rival setter Tobio Kageyama to revive Karasuno High’s fallen volleyball powerhouse.",
        "trailerUrl": "https://www.youtube.com/watch?v=FIdSK3Jwy1U",
        "tags": [
          "Sports",
          "Shonen"
        ],
        "cast": [
          {
            "name": "Ayumu Murase",
            "role": "Shoyo Hinata"
          },
          {
            "name": "Kaito Ishikawa",
            "role": "Tobio Kageyama"
          },
          {
            "name": "Susumu Mitsunaka",
            "role": "Director"
          },
          {
            "name": "Production I.G",
            "role": "Animation Studio"
          }
        ]
      },
      {
        "id": "anime-watched-5",
        "title": "Cyberpunk: Edgerunners",
        "releaseYear": 2022,
        "category": "Anime",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/anime-watched-5.jpg",
        "directorOrCreator": "Studio Trigger",
        "runtimeOrFormat": "10 Episodes",
        "synopsis": "In a neon-drenched Night City ruled by corporate greed and cybernetic obsession, a street kid risks everything to become a legendary mercenary.",
        "trailerUrl": "https://www.youtube.com/watch?v=JtqIas3bYhg",
        "tags": [
          "Cyberpunk",
          "Action"
        ],
        "cast": [
          {
            "name": "KENN",
            "role": "David Martinez"
          },
          {
            "name": "Aoi Yūki",
            "role": "Lucy"
          },
          {
            "name": "Hiroyuki Imaishi",
            "role": "Director"
          },
          {
            "name": "Studio Trigger",
            "role": "Animation Studio"
          }
        ]
      }
    ],
    "inTheatres": [],
    "worstOf2026": [
      {
        "id": "anime-worst-1",
        "title": "Overgeared (Late Cour Drop)",
        "releaseYear": 2026,
        "category": "Anime",
        "section": "worstOf2026",
        "posterUrl": "",
        "directorOrCreator": "Seasonal Adaptation",
        "runtimeOrFormat": "12 Episodes",
        "synopsis": "Started with fun VR-MMO energy before rushing through early arcs with uneven mid-season pacing and cut corners.",
        "trailerUrl": "https://www.youtube.com/watch?v=oZRFJZyxBN8",
        "tags": [
          "Fantasy",
          "Game"
        ],
        "cast": [
          {
            "name": "Shin Youngwoo / Grid",
            "role": "Protagonist"
          },
          {
            "name": "Yura",
            "role": "Co-Star"
          },
          {
            "name": "Production Committee",
            "role": "Adaptation"
          },
          {
            "name": "Park Saenal",
            "role": "Original Author"
          }
        ]
      },
      {
        "id": "anime-worst-2",
        "title": "Shiboyugi",
        "releaseYear": 2026,
        "category": "Anime",
        "section": "worstOf2026",
        "posterUrl": "/posters/anime-worst-2.jpg",
        "directorOrCreator": "Studio Deen",
        "runtimeOrFormat": "12 Episodes",
        "synopsis": "A death-game thriller with an intriguing premise that leaned too heavily on shock value and repetitive exposition.",
        "trailerUrl": "https://www.youtube.com/watch?v=Fa_sl00b-uo",
        "tags": [
          "Thriller",
          "Death Game"
        ],
        "cast": [
          {
            "name": "Yuki",
            "role": "Lead Player"
          },
          {
            "name": "Sota Ueno",
            "role": "Director"
          },
          {
            "name": "Yushi Ukai",
            "role": "Original Author"
          },
          {
            "name": "Studio Deen",
            "role": "Animation Studio"
          }
        ]
      },
      {
        "id": "anime-worst-3",
        "title": "Generic Isekai Adaptation",
        "releaseYear": 2026,
        "category": "Anime",
        "section": "worstOf2026",
        "posterUrl": "",
        "directorOrCreator": "Seasonal Production",
        "runtimeOrFormat": "12 Episodes",
        "synopsis": "Swap this slot with the seasonal fantasy show you dropped halfway through 2026 due to stiff animation and predictable tropes.",
        "trailerUrl": "",
        "tags": [
          "Isekai",
          "Fantasy"
        ],
        "cast": [
          {
            "name": "Overpowered MC",
            "role": "Protagonist"
          },
          {
            "name": "Party Member",
            "role": "Supporting"
          },
          {
            "name": "Demon Lord",
            "role": "Antagonist"
          },
          {
            "name": "Seasonal Studio",
            "role": "Animation"
          }
        ]
      },
      {
        "id": "anime-worst-4",
        "title": "Rushed Sequel Cour",
        "releaseYear": 2026,
        "category": "Anime",
        "section": "worstOf2026",
        "posterUrl": "",
        "directorOrCreator": "Seasonal Production",
        "runtimeOrFormat": "12 Episodes",
        "synopsis": "Swap this slot with a 2026 sequel or recap-heavy season that failed to live up to its first season’s momentum.",
        "trailerUrl": "",
        "tags": [
          "Action",
          "Sequel"
        ],
        "cast": [
          {
            "name": "Lead Cast",
            "role": "Main Character"
          },
          {
            "name": "Director",
            "role": "Series Direction"
          },
          {
            "name": "Writer",
            "role": "Series Composition"
          },
          {
            "name": "Animation Studio",
            "role": "Studio"
          }
        ]
      }
    ]
  },
  "games": {
    "bestOf2026": [
      {
        "id": "games-best-1",
        "title": "Grand Theft Auto VI",
        "releaseYear": 2026,
        "category": "Games",
        "section": "bestOf2026",
        "posterUrl": "/posters/games-best-1.png",
        "directorOrCreator": "Rockstar Games",
        "runtimeOrFormat": "PS5 / Xbox Series X|S",
        "synopsis": "Returning to sun-soaked Vice City and Leonida, Lucia and Jason’s crime saga set a new benchmark for open-world density, reactive storytelling, and detail.",
        "trailerUrl": "https://www.youtube.com/watch?v=rz1B4B2yBZY",
        "tags": [
          "Open World",
          "GOTY"
        ],
        "cast": [
          {
            "name": "Rockstar North",
            "role": "Lead Developer"
          },
          {
            "name": "Lucia",
            "role": "Co-Protagonist"
          },
          {
            "name": "Jason",
            "role": "Co-Protagonist"
          },
          {
            "name": "Rockstar Games",
            "role": "Publisher"
          }
        ]
      },
      {
        "id": "games-best-2",
        "title": "Marvel’s Wolverine",
        "releaseYear": 2026,
        "category": "Games",
        "section": "bestOf2026",
        "posterUrl": "/posters/games-best-2.jpg",
        "directorOrCreator": "Insomniac Games",
        "runtimeOrFormat": "26h Campaign · PS5",
        "synopsis": "A brutal, grounded action-adventure digging into Logan’s fractured past with visceral claw combat and sharp cinematic pacing.",
        "trailerUrl": "https://www.youtube.com/watch?v=ZgLZE7LZZcc",
        "tags": [
          "Action-Adventure",
          "Single-Player"
        ],
        "cast": [
          {
            "name": "Insomniac Games",
            "role": "Developer"
          },
          {
            "name": "Liam McIntyre",
            "role": "Logan / Wolverine"
          },
          {
            "name": "Brian Horton",
            "role": "Creative Director"
          },
          {
            "name": "Sony Interactive",
            "role": "Publisher"
          }
        ]
      },
      {
        "id": "games-best-3",
        "title": "Resident Evil Requiem",
        "releaseYear": 2026,
        "category": "Games",
        "section": "bestOf2026",
        "posterUrl": "/posters/games-best-3.jpg",
        "directorOrCreator": "Capcom",
        "runtimeOrFormat": "16h Survival Horror",
        "synopsis": "Capcom delivers relentless atmospheric dread, tight resource management, and unforgettable boss encounters in a standout survival-horror entry.",
        "trailerUrl": "https://www.youtube.com/watch?v=POz1-EmLsTY",
        "tags": [
          "Survival Horror",
          "Action"
        ],
        "cast": [
          {
            "name": "Capcom",
            "role": "Developer / Publisher"
          },
          {
            "name": "Grace Ashcroft",
            "role": "Lead Protagonist"
          },
          {
            "name": "Koshi Nakanishi",
            "role": "Director"
          },
          {
            "name": "RE Engine Team",
            "role": "Technology"
          }
        ]
      },
      {
        "id": "games-best-4",
        "title": "Phantom Blade Zero",
        "releaseYear": 2026,
        "category": "Games",
        "section": "bestOf2026",
        "posterUrl": "/posters/games-best-4.jpg",
        "directorOrCreator": "S-GAME",
        "runtimeOrFormat": "28h Action RPG",
        "synopsis": "Given just 66 days to live, an elite assassin carves through a dark wuxia-punk world with lightning-fast Kung Fu swordplay and seamless parries.",
        "trailerUrl": "https://www.youtube.com/watch?v=qgJBFa952mY",
        "tags": [
          "Action RPG",
          "Kung Fu"
        ],
        "cast": [
          {
            "name": "S-GAME",
            "role": "Developer"
          },
          {
            "name": "Soul",
            "role": "Protagonist"
          },
          {
            "name": "Liang Qiwei",
            "role": "Game Director"
          },
          {
            "name": "Kenji Tanigaki",
            "role": "Action Choreography"
          }
        ]
      },
      {
        "id": "games-best-5",
        "title": "Control Resonant",
        "releaseYear": 2026,
        "category": "Games",
        "section": "bestOf2026",
        "posterUrl": "/posters/games-best-5.png",
        "directorOrCreator": "Remedy Entertainment",
        "runtimeOrFormat": "22h Campaign",
        "synopsis": "Remedy expands its mind-bending Paranormal universe with surreal brutalist architecture, supernatural combat, and layered narrative mysteries.",
        "trailerUrl": "https://www.youtube.com/watch?v=SqvAvOAd1VA",
        "tags": [
          "Supernatural",
          "Action"
        ],
        "cast": [
          {
            "name": "Remedy Entertainment",
            "role": "Developer"
          },
          {
            "name": "Courtney Hope",
            "role": "Jesse Faden"
          },
          {
            "name": "Sam Lake",
            "role": "Creative Director"
          },
          {
            "name": "Poets of the Fall",
            "role": "Music"
          }
        ]
      }
    ],
    "bestWatchedIn2026": [
      {
        "id": "games-watched-1",
        "title": "Elden Ring",
        "releaseYear": 2022,
        "category": "Games",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/games-watched-1.jpg",
        "directorOrCreator": "FromSoftware",
        "runtimeOrFormat": "95h Playthrough",
        "synopsis": "Finally conquering the Lands Between—unmatched sense of discovery, unforgettable legacy dungeons, and brutal boss triumphs.",
        "trailerUrl": "https://www.youtube.com/watch?v=qqiC88f9ogU",
        "tags": [
          "Action RPG",
          "Soulslike"
        ],
        "cast": [
          {
            "name": "FromSoftware",
            "role": "Developer"
          },
          {
            "name": "Hidetaka Miyazaki",
            "role": "Director"
          },
          {
            "name": "George R.R. Martin",
            "role": "Worldbuilding"
          },
          {
            "name": "Bandai Namco",
            "role": "Publisher"
          }
        ]
      },
      {
        "id": "games-watched-2",
        "title": "Red Dead Redemption 2",
        "releaseYear": 2018,
        "category": "Games",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/games-watched-2.jpg",
        "directorOrCreator": "Rockstar Games",
        "runtimeOrFormat": "75h Story",
        "synopsis": "Arthur Morgan’s tragic frontier journey as the Van der Linde gang unravels across one of the most alive, detail-rich worlds ever crafted.",
        "trailerUrl": "https://www.youtube.com/watch?v=eaW0tYpxyp0",
        "tags": [
          "Narrative",
          "Open World"
        ],
        "cast": [
          {
            "name": "Roger Clark",
            "role": "Arthur Morgan"
          },
          {
            "name": "Benjamin Byron Davis",
            "role": "Dutch van der Linde"
          },
          {
            "name": "Rob Wiethoff",
            "role": "John Marston"
          },
          {
            "name": "Rockstar Games",
            "role": "Developer"
          }
        ]
      },
      {
        "id": "games-watched-3",
        "title": "Hades",
        "releaseYear": 2020,
        "category": "Games",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/games-watched-3.jpg",
        "directorOrCreator": "Supergiant Games",
        "runtimeOrFormat": "45h+",
        "synopsis": "Fighting out of the Underworld as Zagreus, every failed run pushes crisp isometric combat, Olympian boons, and character relationships forward.",
        "trailerUrl": "https://www.youtube.com/watch?v=Bz8l935Bv0Y",
        "tags": [
          "Roguelike",
          "Indie"
        ],
        "cast": [
          {
            "name": "Supergiant Games",
            "role": "Developer"
          },
          {
            "name": "Darren Korb",
            "role": "Zagreus / Composer"
          },
          {
            "name": "Logan Cunningham",
            "role": "Lord Hades"
          },
          {
            "name": "Greg Kasavin",
            "role": "Writer"
          }
        ]
      },
      {
        "id": "games-watched-4",
        "title": "Balatro",
        "releaseYear": 2024,
        "category": "Games",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/games-watched-4.jpg",
        "directorOrCreator": "LocalThunk",
        "runtimeOrFormat": "Endless Runs",
        "synopsis": "A dangerously addictive poker-inspired roguelike deckbuilder where rule-breaking Jokers turn simple hands into absurd score multipliers.",
        "trailerUrl": "https://www.youtube.com/watch?v=6tRJjrA-eC0",
        "tags": [
          "Deckbuilder",
          "Indie"
        ],
        "cast": [
          {
            "name": "LocalThunk",
            "role": "Solo Developer"
          },
          {
            "name": "Playstack",
            "role": "Publisher"
          },
          {
            "name": "Luis Clemente",
            "role": "Composer"
          },
          {
            "name": "150+ Jokers",
            "role": "Deck Mechanics"
          }
        ]
      },
      {
        "id": "games-watched-5",
        "title": "The Witcher 3: Wild Hunt",
        "releaseYear": 2015,
        "category": "Games",
        "section": "bestWatchedIn2026",
        "posterUrl": "/posters/games-watched-5.jpg",
        "directorOrCreator": "CD Projekt Red",
        "runtimeOrFormat": "100h+ Complete",
        "synopsis": "Geralt of Rivia’s search for Ciri across war-torn Velen, Novigrad, and Skellige—still unmatched in side-quest writing and world atmosphere.",
        "trailerUrl": "https://www.youtube.com/watch?v=1-l29HlKkXU",
        "tags": [
          "RPG",
          "Open World"
        ],
        "cast": [
          {
            "name": "Doug Cockle",
            "role": "Geralt of Rivia"
          },
          {
            "name": "Jo Wyatt",
            "role": "Ciri"
          },
          {
            "name": "Denise Gough",
            "role": "Yennefer"
          },
          {
            "name": "CD Projekt Red",
            "role": "Developer"
          }
        ]
      }
    ],
    "inTheatres": [],
    "worstOf2026": [
      {
        "id": "games-worst-1",
        "title": "Sonic Frontiers: Definitive Edition (Switch 2)",
        "releaseYear": 2026,
        "category": "Games",
        "section": "worstOf2026",
        "posterUrl": "/posters/games-worst-1.jpg",
        "directorOrCreator": "Sonic Team / Sega",
        "runtimeOrFormat": "Switch 2 Port",
        "synopsis": "Despite being pitched as a definitive next-gen package, lingering pop-in issues and the lack of an upgrade path for existing owners left fans frustrated.",
        "trailerUrl": "https://www.youtube.com/watch?v=vx2THi542j8",
        "tags": [
          "Platformer",
          "Port"
        ],
        "cast": [
          {
            "name": "Sonic Team",
            "role": "Developer"
          },
          {
            "name": "Roger Craig Smith",
            "role": "Sonic"
          },
          {
            "name": "Morio Kishimoto",
            "role": "Director"
          },
          {
            "name": "Sega",
            "role": "Publisher"
          }
        ]
      },
      {
        "id": "games-worst-2",
        "title": "Dead or Alive 6: Last Round",
        "releaseYear": 2026,
        "category": "Games",
        "section": "worstOf2026",
        "posterUrl": "/posters/games-worst-2.jpg",
        "directorOrCreator": "Team Ninja / Koei Tecmo",
        "runtimeOrFormat": "Fighting",
        "synopsis": "Repackaged legacy content with minimal meaningful mechanical improvements while leaning back into heavy DLC monetization.",
        "trailerUrl": "https://www.youtube.com/watch?v=86i390bkQ90",
        "tags": [
          "Fighting",
          "Re-release"
        ],
        "cast": [
          {
            "name": "Team Ninja",
            "role": "Developer"
          },
          {
            "name": "Koei Tecmo",
            "role": "Publisher"
          },
          {
            "name": "Kasumi",
            "role": "Roster Lead"
          },
          {
            "name": "Ryu Hayabusa",
            "role": "Co-Fighter"
          }
        ]
      },
      {
        "id": "games-worst-3",
        "title": "Shutdown Live-Service Shooter",
        "releaseYear": 2026,
        "category": "Games",
        "section": "worstOf2026",
        "posterUrl": "",
        "directorOrCreator": "Live-Service Studio",
        "runtimeOrFormat": "Multiplayer",
        "synopsis": "Swap this slot with any live-service shooter you tried in 2026 that struggled with empty lobbies, server issues, or fast player drop-off.",
        "trailerUrl": "",
        "tags": [
          "Live Service",
          "Shooter"
        ],
        "cast": [
          {
            "name": "Development Team",
            "role": "Studio"
          },
          {
            "name": "Live Ops",
            "role": "Seasonal Content"
          },
          {
            "name": "Matchmaking",
            "role": "Online"
          },
          {
            "name": "Publisher",
            "role": "Distribution"
          }
        ]
      },
      {
        "id": "games-worst-4",
        "title": "Unoptimized PC Port",
        "releaseYear": 2026,
        "category": "Games",
        "section": "worstOf2026",
        "posterUrl": "",
        "directorOrCreator": "AAA Publisher",
        "runtimeOrFormat": "PC Release",
        "synopsis": "Swap this slot with the 2026 release that launched with shader-compilation stutters, crashes, or half-baked performance.",
        "trailerUrl": "",
        "tags": [
          "Action",
          "PC"
        ],
        "cast": [
          {
            "name": "Port Studio",
            "role": "Optimization"
          },
          {
            "name": "Game Director",
            "role": "Direction"
          },
          {
            "name": "QA Team",
            "role": "Testing"
          },
          {
            "name": "Publisher",
            "role": "Release"
          }
        ]
      }
    ]
  }
};

/**
 * Helper to look up any item across all categories and sections by its ID.
 */
export function findItemById(itemId) {
  for (const category of CATEGORIES) {
    const group = wrappedData[category.id];
    if (!group) continue;
    for (const section of SECTIONS) {
      const found = (group[section.key] || []).find((entry) => entry.id === itemId);
      if (found) {
        return { item: found, categoryMeta: category, sectionMeta: section };
      }
    }
  }
  return null;
}
