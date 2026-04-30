export function useCart(items, setitems) {
  const HandleIncrement = (id) =>
    setitems(
      items.map((product) => (product.Id === id ? { ...product, Count: product.Count + 1 } : product))
    );

  const HandleDecrement = (id) =>
    setitems(
      items.map((product) =>
        product.Id === id ? { ...product, Count: Math.max(0, product.Count - 1) } : product
      )
    );

  const HandleDelete = (id) =>
    setitems(
      items.map((product) => (product.Id === id ? { ...product, IsInCart: false, Count: 0 } : product))
    );

  const HandleReset = () =>
    setitems(items.map((product) => ({ ...product, Count: 0, IsInCart: false })));

  const HandleCartToggle = (id) =>
    setitems(
      items.map((product) =>
        product.Id === id
          ? { ...product, IsInCart: !product.IsInCart, Count: product.IsInCart ? 0 : 1 }
          : product
      )
    );

  const totalCount = items.reduce((acc, product) => acc + product.Count, 0);

  return {
    HandleIncrement,
    HandleDecrement,
    HandleDelete,
    HandleReset,
    HandleCartToggle,
    totalCount,
  };
}
