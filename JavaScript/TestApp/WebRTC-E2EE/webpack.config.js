const path = require("path");
const webpack = require("webpack");
const HtmlWebPackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { defineEntries } = require("./build-config");

module.exports = {
  entry: { main: "./src/js/main.js" },
  output: {
    path: path.join(__dirname, "dist"),
    publicPath: "dist/",
    filename: "[name].js",
  },
  mode: "development",
  target: "web",
  resolve: {
    extensions: [".mjs", ".js", ".json"],
  },
  module: {
    rules: [
      {
        test: /\.(mjs|js)$/,
        exclude: /node_modules/,
        type: "javascript/auto",
        use: { loader: "babel-loader" },
      },
      {
        test: /\.html$/,
        // Relative src/href (css/, scripts/, socket.io/) are served by Express, not bundled.
        use: [
          { loader: "html-loader", options: { minimize: false, attributes: false } },
        ],
      },
      { test: /\.jpg$/, use: [{ loader: "url-loader" }] },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader"],
      },
      {
        test: /\.(png|svg|gif)$/,
        use: ["file-loader"],
      },
    ],
  },
  plugins: [
    new webpack.DefinePlugin(defineEntries()),
    new HtmlWebPackPlugin({
      template: "./src/index.html",
      filename: "./index.html",
      inject: true,
    }),
    new MiniCssExtractPlugin({
      filename: "[name].css",
    }),
  ],
};
