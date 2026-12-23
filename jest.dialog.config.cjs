module.exports = {
  testRegex: '.*\\.test\\.cjs$',
  transform: {
    '^.+\\.[jt]sx?$': [
      'babel-jest',
      { presets: ['@babel/preset-env', '@babel/preset-react', '@babel/preset-typescript'] },
    ],
  },
  testEnvironment: 'node',
};
