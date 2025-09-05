const path = require('path');

module.exports = {
  mode: 'development',
  entry: path.resolve(__dirname, 'assets/js/theme.js'), // entry point for React
output: {
  filename: 'theme-bundle.js', // match with base.html
  path: path.resolve(__dirname, 'assets/dist'), 
},
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: 'babel-loader',
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.scss$/,
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
      {
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  devtool: 'source-map',
};
