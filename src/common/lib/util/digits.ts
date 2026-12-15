const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

// persian / arabic digits -> english digits (for api's and validation)
export const toEnglishDigits = (value:string) =>
  value
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));

// english digits -> persian digits (for display only)
export const toPersianDigits = (value:string) =>
  value.replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
