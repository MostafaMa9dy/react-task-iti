export default function CartItem({ Name, Price, Count, HandleIncrement, HandleDecrement, HandleDelete }) {
  return (
    <div className="card card-side bg-base-100 shadow-sm mb-4 border border-base-200">
      <div className="card-body p-4 flex-row items-center justify-between">
        <div>
          <h2 className="card-title text-sm">{Name}</h2>
          <p className="text-xs opacity-50">{Price} EGP</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center border rounded overflow-hidden">
            <button onClick={HandleDecrement} className="px-2 bg-base-200 text-sm">-</button>
            <span className="px-3 text-xs">{Count}</span>
            <button onClick={HandleIncrement} className="px-2 bg-base-200 text-sm">+</button>
          </div>
          <button onClick={HandleDelete} className="text-error font-medium hover:opacity-100 opacity-70">Remove</button>
        </div>
      </div>
    </div>
  );
}


