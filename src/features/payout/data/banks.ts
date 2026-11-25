export const BANKS = [
  "BBVA México",
  "Banamex",
  "Santander",
  "Banorte",
  "HSBC",
  "Scotiabank",
  "Inbursa",
  "BanBajío",
  "Banco Azteca",
  "Afirme",
  "Nu México",
  "Mercado Pago",
  "Otro banco",
] as const;

export const BANK_OPTIONS = BANKS.map((bank) => ({ value: bank, label: bank }));

export const OWN_DISTRIBUTOR_ID = "dist-madrilena";
