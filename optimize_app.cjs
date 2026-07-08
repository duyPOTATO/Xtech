const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace standard functions with useCallback
content = content.replace(
  "const handleNavigate = (view: string, params?: any) => {",
  "const handleNavigate = React.useCallback((view: string, params?: any) => {"
);
content = content.replace(
  "    }\n  };\n\n  const handleViewProduct",
  "    }\n  }, []);\n\n  const handleViewProduct"
);

content = content.replace(
  "const handleViewProduct = (product: Product) => {",
  "const handleViewProduct = React.useCallback((product: Product) => {"
);
content = content.replace(
  "    window.scrollTo(0, 0);\n  };\n\n  const handleAddToCart",
  "    window.scrollTo(0, 0);\n  }, []);\n\n  const handleAddToCart"
);

content = content.replace(
  "const handleAddToCart = (product: Product, quantity: number = 1, selectedVariant?: string) => {",
  "const handleAddToCart = React.useCallback((product: Product, quantity: number = 1, selectedVariant?: string) => {"
);
content = content.replace(
  "    setIsCartOpen(true);\n  };\n\n  const handleUpdateQuantity",
  "    setIsCartOpen(true);\n  }, []);\n\n  const handleUpdateQuantity"
);

content = content.replace(
  "const handleUpdateQuantity = (id: string, selectedVariant: string | undefined, delta: number) => {",
  "const handleUpdateQuantity = React.useCallback((id: string, selectedVariant: string | undefined, delta: number) => {"
);
content = content.replace(
  "      return item;\n    }));\n  };\n\n  const handleRemoveItem",
  "      return item;\n    }));\n  }, []);\n\n  const handleRemoveItem"
);

content = content.replace(
  "const handleRemoveItem = (id: string, selectedVariant: string | undefined) => {",
  "const handleRemoveItem = React.useCallback((id: string, selectedVariant: string | undefined) => {"
);
content = content.replace(
  "      return item;\n    }));\n  };\n\n  const handleRemoveItem = React.useCallback((id: string, selectedVariant: string | undefined) => {\n    setCartItems(prev => prev.filter(item => !(item.id === id && item.selectedVariant === selectedVariant)));\n  };",
  "      return item;\n    }));\n  }, []);\n\n  const handleRemoveItem = React.useCallback((id: string, selectedVariant: string | undefined) => {\n    setCartItems(prev => prev.filter(item => !(item.id === id && item.selectedVariant === selectedVariant)));\n  }, []);"
);

fs.writeFileSync('src/App.tsx', content, 'utf-8');
