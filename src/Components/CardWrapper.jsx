 

export default function CardWrapper(props) {
  return (
    <div className="flex justify-center p-8">
      <div className="w-full border rounded-xl bg-base-100 overflow-hidden" style={{ maxWidth: props.maxWidth || "700px" }}>
        
         <div className="p-4 bg-base-200 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold text-primary">{props.title}</h2>
          {props.action && <div>{props.action}</div>}
        </div>

         <div>
          {props.children}
        </div>

      </div>
    </div>
  );
}
