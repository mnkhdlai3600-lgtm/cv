export const typeDefs = `#graphql
  type Project {
    id: ID!
    title: String!
    description: String!
    techStack: [String!]!
    githubLink: String
    liveLink: String
    createdAt: String
  }

  type Skill {
    id: ID!
    name: String!
    category: String!
    icon: String!
  }

  type Query {
    getProjects: [Project!]!
    getSkills: [Skill!]!
  }
`;
