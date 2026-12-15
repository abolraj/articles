var t = [
  // Line comment
  { match: /\/\/.*/g, type: "cmnt", sub: "todo" },

  // Shebang line
  { match: /#!.*/g, type: "cmnt", sub: "todo" },

  // Block comment
  { match: /\/\*[^]*?\*\//g, type: "cmnt", sub: "todo" },

  // Triple-double GString (interpolated)
  {
    type: "str",
    match: /"""(?:[^"\\]|\\.|"(?!""))*"""/g,
    sub: [
      {
        type: "var",
        match: /\$\{([^{}]|{[^{}]*})*\}/g,
        sub: [{ match: /(?<=\$\{)[^]*(?=\}$)/g, sub: "groovy" }]
      },
      { type: "var", match: /\$[a-zA-Z_]\w*/g }
    ]
  },

  // Triple-single string (no interpolation)
  { match: /'''(?:[^'\\]|\\.|'(?!''))*'''/g, type: "str" },

  // Double-quoted GString (interpolated)
  {
    type: "str",
    match: /"(?:[^"\\]|\\.)*"/g,
    sub: [
      {
        type: "var",
        match: /\$\{([^{}]|{[^{}]*})*\}/g,
        sub: [{ match: /(?<=\$\{)[^]*(?=\}$)/g, sub: "groovy" }]
      },
      { type: "var", match: /\$[a-zA-Z_]\w*/g }
    ]
  },

  // Single-quoted string (no interpolation)
  { match: /'(?:[^'\\]|\\.)*'/g, type: "str" },

  // Annotations (@Override, @CompileStatic, ...) — adjust type name if needed
  { type: "meta", match: /@[a-zA-Z_]\w*/g },

  // Keywords
  {
    type: "kwd",
    match: /\b(abstract|as|assert|boolean|break|byte|case|catch|char|class|const|continue|def|default|do|double|else|enum|extends|final|finally|float|for|goto|if|implements|import|in|instanceof|int|interface|long|native|new|package|private|protected|public|return|short|static|strictfp|super|switch|synchronized|this|threadsafe|throw|throws|trait|transient|try|void|volatile|while)\b/g
  },

  // Booleans / null
  { type: "bool", match: /\b(true|false|null)\b/g },

  // Numbers (uses the built-in ruleset, like the Python version)
  { expand: "num" },

  // Function / method calls (lowercase identifiers followed by "(")
  { type: "func", match: /[a-z_]\w*(?=\s*\()/g },

  // Operators
  { type: "oper", match: /[-/*+<>,=!&|^%?~:]+/g },

  // Class names
  { type: "class", match: /\b[A-Z][\w_]*\b/g }
];

export { t as default };