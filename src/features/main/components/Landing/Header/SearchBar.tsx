export const SearchBar = () => {
  return (
    <input
      type="search"
      aria-label="جست‌وجوی محصولات"
      className="h-11 w-full min-w-0 rounded-[10px] bg-light-muted px-3 text-base shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 md:h-10 md:text-sm"
      placeholder="جست‌وجوی رایحه، محصول یا حس‌وحال…"
    />
  );
};
