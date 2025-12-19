module.exports = function (api) {
    api.cache(true);
    return {
      presets: [
        ["babel-preset-expo", { jsxImportSource: "nativewind" }],
        "nativewind/babel",
      ],
      plugins: [
        'react-native-worklets/plugin',
        // Reanimated plugin must stay last
        'react-native-reanimated/plugin',
      ],
    };
  };