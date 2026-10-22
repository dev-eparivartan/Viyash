/**
 * Verified Molecular Formulas for API Catalog Products
 */
export const PRODUCT_FORMULAS = {
  'albendazole': 'C12H15N3O2S',
  'clorsulon': 'C8H8Cl3N3O4S2',
  'closantel-sodium': 'C22H14Cl2I2N2O2',
  'fenbendazole': 'C15H13N3O2S',
  'triclabendazole': 'C14H9Cl3N2OS',
  'ivermectin': 'C48H74O14',
  'fipronil': 'C12H4Cl2F6N4OS',
  'imidacloprid': 'C9H10ClN5O2',
  'selamectin': 'C43H63NO11',
  'diminazene': 'C14H15N7',
  'toltrazuril': 'C18H14F3N3O4S',
  'ronidazole': 'C6H8N4O4',
  'meloxicam': 'C14H13N3O4S2',
  'carprofen': 'C15H12ClNO2',
  'flunixin': 'C14H10F3NO2',
  'enrofloxacin': 'C19H22FN3O3',
  'marbofloxacin': 'C17H19FN4O4',
  'florfenicol': 'C12H14Cl2FNO4S',
  'toldimphos': 'C9H13NNaO2P',
  'butaphosphan': 'C7H18NO2P',
  'ractopamine': 'C18H23NO3',
  'zilpaterol': 'C14H19N3O2',
  'butorphanol': 'C21H29NO2',
  'buprenorphine': 'C29H41NO4',
  'tramadol': 'C16H25NO2',
  'apixaban': 'C25H25N5O4',
  'rivaroxaban': 'C19H18ClN3O5S',
  'dabigatran': 'C25H25N7O3',
  'edoxaban': 'C24H30ClN7O4S',
  'amlodipine': 'C20H25ClN2O5',
  'metformin': 'C4H11N5',
  'sitagliptin': 'C16H15F6N5O',
  'vildagliptin': 'C17H25N3O2',
  'dapagliflozin': 'C21H25ClO6',
  'capecitabine': 'C15H22FN3O6',
  'lenalidomide': 'C13H13N3O3',
  'imatinib': 'C29H31N7O',
  'pregabalin': 'C8H17NO2',
  'gabapentin': 'C9H17NO2',
  'levetiracetam': 'C8H14N2O2',
  'montelukast': 'C35H36ClNO3S',
  'formoterol': 'C19H24N2O4',
  'linezolid': 'C16H20FN3O4',
  'valacyclovir': 'C13H20N6O4',
  'esomeprazole': 'C17H19N3O3S',
  'pantoprazole': 'C16H15F2N3O4S',
};

const SUBSCRIPT_MAP = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
};

/**
 * Convert numbers in a molecular formula to unicode subscripts
 * Example: "C15H13N3O2S" -> "C₁₅H₁₃N₃O₂S"
 */
export const formatFormula = (formula) => {
  if (!formula) return '';
  return formula.replace(/\d+/g, (match) =>
    match
      .split('')
      .map((char) => SUBSCRIPT_MAP[char] || char)
      .join('')
  );
};
