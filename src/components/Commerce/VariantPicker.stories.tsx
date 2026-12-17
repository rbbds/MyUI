// Stories for Variant picker. The story code lives in Commerce.cases.tsx (shared with related components).
import meta, * as S from './Commerce.cases';

export default { ...meta, title: 'E-commerce/Variant picker' } as typeof meta;
export const VariantPickers = S.VariantPickers;
export const NamesAndReasons = { ...S.VariantPickerNamesAndReasons, name: 'Names and reasons' };
