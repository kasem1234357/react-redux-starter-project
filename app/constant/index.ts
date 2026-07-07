export const CURRENCY = () => {
  const currency = localStorage.getItem("currency") || "AED";
  return currency;
};
export const MOBILE_VIEW_ENDPOINT = 700
export const COUNTRY = [
  {
    value: "AF",
    label: "Afghanistan",
  },
  {
    value: "AL",
    label: "Albania",
  },
  {
    value: "DZ",
    label: "Algeria",
  },
  {
    value: "AS",
    label: "American Samoa",
  },
  {
    value: "AD",
    label: "Andorra",
  },
  {
    value: "AO",
    label: "Angola",
  },
  {
    value: "AI",
    label: "Anguilla",
  },
  {
    value: "AQ",
    label: "Antarctica",
  },
  {
    value: "AG",
    label: "Antigua and Barbuda",
  },
  {
    value: "AR",
    label: "Argentina",
  },
  {
    value: "AM",
    label: "Armenia",
  },
  {
    value: "AW",
    label: "Aruba",
  },
  {
    value: "AU",
    label: "Australia",
  },
  {
    value: "AT",
    label: "Austria",
  },
  {
    value: "AZ",
    label: "Azerbaijan",
  },
  {
    value: "BS",
    label: "Bahamas",
  },
  {
    value: "BH",
    label: "Bahrain",
  },
  {
    value: "BD",
    label: "Bangladesh",
  },
  {
    value: "BB",
    label: "Barbados",
  },
  {
    value: "BY",
    label: "Belarus",
  },
  {
    value: "BE",
    label: "Belgium",
  },
  {
    value: "BZ",
    label: "Belize",
  },
  {
    value: "BJ",
    label: "Benin",
  },
  {
    value: "BM",
    label: "Bermuda",
  },
  {
    value: "BT",
    label: "Bhutan",
  },
  {
    value: "BO",
    label: "Bolivia",
  },
  {
    value: "BQ",
    label: "Bonaire, Sint Eustatius and Saba",
  },
  {
    value: "BA",
    label: "Bosnia and Herzegovina",
  },
  {
    value: "BW",
    label: "Botswana",
  },
  {
    value: "BV",
    label: "Bouvet Island",
  },
  {
    value: "BR",
    label: "Brazil",
  },
  {
    value: "IO",
    label: "British Indian Ocean Territory",
  },
  {
    value: "BN",
    label: "Brunei Darussalam",
  },
  {
    value: "BG",
    label: "Bulgaria",
  },
  {
    value: "BF",
    label: "Burkina Faso",
  },
  {
    value: "BI",
    label: "Burundi",
  },
  {
    value: "KH",
    label: "Cambodia",
  },
  {
    value: "CM",
    label: "Cameroon",
  },
  {
    value: "CA",
    label: "Canada",
  },
  {
    value: "CV",
    label: "Cape Verde",
  },
  {
    value: "KY",
    label: "Cayman Islands",
  },
  {
    value: "CF",
    label: "Central African Republic",
  },
  {
    value: "TD",
    label: "Chad",
  },
  {
    value: "CL",
    label: "Chile",
  },
  {
    value: "CN",
    label: "China",
  },
  {
    value: "CX",
    label: "Christmas Island",
  },
  {
    value: "CC",
    label: "Cocos (Keeling) Islands",
  },
  {
    value: "CO",
    label: "Colombia",
  },
  {
    value: "KM",
    label: "Comoros",
  },
  {
    value: "CG",
    label: "Congo",
  },
  {
    value: "CK",
    label: "Cook Islands",
  },
  {
    value: "CR",
    label: "Costa Rica",
  },
  {
    value: "HR",
    label: "Croatia",
  },
  {
    value: "CU",
    label: "Cuba",
  },
  {
    value: "CW",
    label: "Curaçao",
  },
  {
    value: "CY",
    label: "Cyprus",
  },
  {
    value: "CZ",
    label: "Czech Republic",
  },
  {
    value: "CI",
    label: "Côte d'Ivoire",
  },
  {
    value: "CD",
    label: "Democratic Republic of the Congo",
  },
  {
    value: "DK",
    label: "Denmark",
  },
  {
    value: "US",
    label: "United States",
  },
  {
    value: "MX",
    label: "Mexico",
  },
  {
    value: "UK",
    label: "United Kingdom",
  },
  {
    value: "FR",
    label: "France",
  },
  {
    value: "DE",
    label: "Germany",
  },
  {
    value: "IN",
    label: "India",
  },
  {
    value: "JP",
    label: "Japan",
  },
  {
    value: "ZA",
    label: "South Africa",
  },
  {
    value: "IT",
    label: "Italy",
  },
  {
    value: "ES",
    label: "Spain",
  },
  {
    value: "AE",
    label: "United Arab Emirates",
  },
  {
    value: "SA",
    label: "Saudi Arabia",
  },
  {
    value: "QA",
    label: "Qatar",
  },
  {
    value: "KW",
    label: "Kuwait",
  },
  {
    value: "OM",
    label: "Oman",
  },
  {
    value: "JO",
    label: "Jordan",
  },
  {
    value: "LB",
    label: "Lebanon",
  },
  {
    value: "SY",
    label: "Syria",
  },
  {
    value: "IQ",
    label: "Iraq",
  },
  {
    value: "IR",
    label: "Iran",
  },
  {
    value: "YE",
    label: "Yemen",
  },
  {
    value: "TR",
    label: "Turkey",
  },
  {
    value: "PS",
    label: "Palestine",
  },
  {
    value: "EG",
    label: "Egypt",
  },
];
export const ORDER_ENUM = [
  { value: 1, label: "Primary" },
  { value: 2, label: "Second" },
  { value: 3, label: "Third" },
  { value: 4, label: "Fourth" },
  { value: 5, label: "Fifth" },
  { value: 6, label: "Sixth" },
  { value: 7, label: "Seventh" },
  { value: 8, label: "Eighth" },
  { value: 9, label: "Ninth" },
  { value: 10, label: "Tenth" },
];