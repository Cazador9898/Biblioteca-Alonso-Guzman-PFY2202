module.exports = {
 testEnvironment:'jsdom', testEnvironmentOptions:{url:'http://localhost:5173/'},
 testMatch:['<rootDir>/tests/jest/**/*.test.{js,jsx}'],
 setupFiles:['<rootDir>/tests/jest/polyfills.cjs'], setupFilesAfterEnv:['<rootDir>/tests/jest/setupTests.js'],
 moduleNameMapper:{'^.*config/runtimeEnv\.js$':'<rootDir>/tests/jest/runtimeEnvMock.js','\.(css|scss|svg)$':'<rootDir>/tests/jest/styleMock.cjs'},
 collectCoverage:true,
 collectCoverageFrom:['src/**/*.{js,jsx}','!src/main.jsx','!src/config/**'],
 coverageDirectory:'coverage', coverageReporters:['text','text-summary','lcov','html','json-summary'],
 coverageThreshold:{global:{statements:70.01,functions:70.01,lines:70.01}}
};
