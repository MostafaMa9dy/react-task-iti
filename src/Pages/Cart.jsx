export default function Cart({
  items,
  HandleIncrement,
  HandleDecrement,
  HandleReset,
  HandleDelete,
}) {
  const cartItems = items.filter(function (item) {
    return item.Count > 0;
  });

  const totalPrice = cartItems.reduce(function (acc, item) {
    return acc + item.Price * item.Count;
  }, 0);

  return (
    <div className="flex flex-col items-center p-10">
      <div className="w-full max-w-2xl border rounded-lg bg-base-100 p-6">
        <h1 className="text-xl font-bold border-b pb-4 mb-4 text-primary">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-10 opacity-50">Your cart is empty</div>
        ) : (
          <div>
            <table className="table w-full mb-6">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map(function (cartItem) {
                  return (
                    <tr key={cartItem.Id}>
                      <td>{cartItem.Name}</td>
                      <td>{cartItem.Price}</td>
                      <td className="flex items-center gap-2">
                        <button
                          onClick={() => HandleDecrement(cartItem.Id)}
                          className="btn "
                        >
                          -
                        </button>
                        <span>{cartItem.Count}</span>
                        <button
                          onClick={() => HandleIncrement(cartItem.Id)}
                          className="btn "
                        >
                          +
                        </button>
                      </td>
                      <td>
                        <button
                          onClick={() => HandleDelete(cartItem.Id)}
                          className="btn   text-error"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="flex justify-between items-center border-t pt-4">
              <span className="font-bold text-lg text-primary">
                Total: {totalPrice} EGP
              </span>
              <button
                onClick={HandleReset}
                className="btn btn-sm btn-error btn-outline"
              >
                Clear All
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
