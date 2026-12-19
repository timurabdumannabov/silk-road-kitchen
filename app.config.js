module.exports = ({ config }) => ({
  ...config,
  web: { ...config.web, output: 'static', bundler: 'metro' },
  experiments: {
    ...config.experiments,
    ...(process.env.GITHUB_PAGES === '1' ? { baseUrl: '/silk-road-kitchen' } : {})
  }
});
