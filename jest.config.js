module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: [
    '**/AI/**/*.test.ts',
    '**/ml_platform/**/*.test.ts',
    '**/agent_intelligence/**/*.test.ts',
    '**/agent_communication/**/*.test.ts'
  ],
  moduleNameMapper: {
    '^@infinityx/(.*)$': '<rootDir>/AI/packages/$1/src',
  },
};
