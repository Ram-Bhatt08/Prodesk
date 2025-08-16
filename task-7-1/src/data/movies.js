// /src/data/movies.js

const movies = [
  {
    id: 1,
    title: "Inception",
    poster: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fencrypted-tbn3.gstatic.com%2Fimages%3Fq%3Dtbn%3AANd9GcQovCe0H45fWwAtV31ajOdXRPTxSsMQgPIQ3lcZX_mAW0jXV3kH&psig=AOvVaw3FCQQQ_4smkq5NlC_bn1nV&ust=1752764088158000&source=images&cd=vfe&opi=89978449&ved=0CBEQjRxqFwoTCLiF15jRwY4DFQAAAAAdAAAAABAE",
    description:
      "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.",
    showtimes: ["10:00 AM", "1:00 PM", "5:00 PM", "9:00 PM"],
  },
  {
    id: 2,
    title: "The Dark Knight",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description:
      "Batman battles the Joker, who seeks to destroy Gotham through chaos and anarchy.",
    showtimes: ["11:00 AM", "2:30 PM", "6:30 PM", "10:30 PM"],
  },
  {
    id: 3,
    title: "Interstellar",
    poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    description:
      "A team of explorers travel through a wormhole in space to ensure humanity’s survival.",
    showtimes: ["9:00 AM", "12:00 PM", "4:00 PM", "8:00 PM"],
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    description:
      "The Avengers assemble once more to reverse Thanos’ actions and restore balance to the universe.",
    showtimes: ["10:30 AM", "2:00 PM", "6:00 PM", "9:30 PM"],
  },
  {
    id: 5,
    title: "Joker",
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description:
      "A mentally troubled comedian turns to a life of crime and chaos in Gotham City.",
    showtimes: ["11:00 AM", "3:00 PM", "7:00 PM", "10:00 PM"],
  },
  {
    id: 6,
    title: "Parasite",
    poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    description:
      "A poor family schemes to become employed by a wealthy household by posing as unrelated, highly qualified individuals.",
    showtimes: ["10:15 AM", "1:45 PM", "5:15 PM", "8:45 PM"],
  },
  {
    id: 7,
    title: "Titanic",
    poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    description:
      "A young couple from different social classes fall in love aboard the ill-fated R.M.S. Titanic.",
    showtimes: ["9:30 AM", "1:00 PM", "4:30 PM", "8:00 PM"],
  },
  {
    id: 8,
    title: "The Matrix",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    description:
      "A computer hacker learns about the true nature of his reality and his role in the war against its controllers.",
    showtimes: ["10:00 AM", "12:30 PM", "3:30 PM", "7:00 PM"],
  },
  {
    id: 9,
    title: "The Shawshank Redemption",
    poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    showtimes: ["11:15 AM", "2:45 PM", "6:15 PM", "9:45 PM"],
  },
  {
    id: 10,
    title: "Fight Club",
    poster: "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
    description:
      "An insomniac office worker and a soap maker form an underground fight club that evolves into something much more.",
    showtimes: ["10:45 AM", "2:15 PM", "5:45 PM", "9:15 PM"],
  },
  {
    id: 11,
    title: "Forrest Gump",
    poster: "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
    description:
      "The presidencies of Kennedy and Johnson, Vietnam, Watergate, and other events unfold through the perspective of an Alabama man.",
    showtimes: ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM"],
  },
  {
    id: 12,
    title: "Django Unchained",
    poster: "https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg",
    description:
      "With the help of a German bounty hunter, a freed slave sets out to rescue his wife from a brutal plantation owner.",
    showtimes: ["10:30 AM", "1:30 PM", "5:30 PM", "9:00 PM"],
  },
  {
    id: 13,
    title: "Guardians of the Galaxy",
    poster: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
    description:
      "A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe.",
    showtimes: ["11:00 AM", "2:00 PM", "6:00 PM", "10:00 PM"],
  },
  {
    id: 14,
    title: "The Lion King",
    poster: "https://image.tmdb.org/t/p/w500/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg",
    description:
      "Lion prince Simba flees his kingdom only to learn the true meaning of responsibility and bravery.",
    showtimes: ["9:00 AM", "12:00 PM", "3:00 PM", "6:00 PM"],
  },
  {
    id: 15,
    title: "The Godfather",
    poster: "https://image.tmdb.org/t/p/w500/eEslKSwcqmiNS6va24Pbxf2UKmJ.jpg",
    description:
      "The aging patriarch of an organized crime dynasty transfers control of his empire to his reluctant son.",
    showtimes: ["12:00 PM", "3:30 PM", "7:00 PM", "10:30 PM"],
  },
];

export default movies;
