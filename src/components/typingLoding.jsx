function TypingIndicator() {
  return (
    <div className="flex w-fit items-center gap-1.5 rounded-xl bg-gray-100 px-4 py-3 shadow-sm">
      <span className="h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:-0.3s]"></span>

      <span className="h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:-0.15s]"></span>

      <span className="h-2 w-2 animate-bounce rounded-full bg-gray-500"></span>
    </div>
  );
}

export default TypingIndicator;