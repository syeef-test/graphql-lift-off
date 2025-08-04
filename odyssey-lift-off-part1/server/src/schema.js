const gql = require("graphql-tag");


const typeDefs = gql`

  type Query {
    "Get tracks array for homepage grid"
    tracksForHome: [Track!]!
  }

 "A track is a group of Modules that teaches about a specific topic"
type Track {
  id: ID!
  "the track's title"
  title: String!
  "the track's main author"
  author: Author!
  "thumbnail image url for the track"
  thumbnail: String
  "the track's approximate length in minutes"
  length: Int
  "the number of modules in the track"
  modulesCount: Int
}


  "Author of a complete Track"
  type Author {
    id: ID!
    "Author's first and last name"
    name: String!
    "Author's profile picture url"
    photo: String
  }


`;
module.exports = typeDefs;