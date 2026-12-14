function transformImportMetaEnv({ types: t }) {
  return {
    visitor: {
      MetaProperty(path) {
        if (path.node.meta.name === "import" && path.node.property.name === "meta") {
          const parent = path.parentPath;
          if (parent.isMemberExpression() && parent.node.property.name === "env") {
            parent.replaceWith(
              t.memberExpression(t.identifier("process"), t.identifier("env"))
            );
          } else {
            path.replaceWith(
              t.objectExpression([
                t.objectProperty(
                  t.identifier("env"),
                  t.memberExpression(t.identifier("process"), t.identifier("env"))
                )
              ])
            );
          }
        }
      }
    }
  };
}

module.exports = function (api) {
  const isTest = api.env("test");
  return {
    presets: [
      ["@babel/preset-env", { targets: { node: "current" } }],
      ["@babel/preset-react", { runtime: "automatic" }]
    ],
    plugins: isTest ? [transformImportMetaEnv] : []
  };
};
