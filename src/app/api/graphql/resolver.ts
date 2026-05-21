export const resolvers = {
  Query: {
    getProjects: async (_parent: any, _args: any, context: any) => {
      return await context.prisma.project.findMany();
    },
    getSkills: async (_parent: any, _args: any, context: any) => {
      return await context.prisma.skill.findMany();
    },
  },
};
