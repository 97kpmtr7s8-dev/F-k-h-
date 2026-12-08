import type { SahabeOpinion } from '../types/fiqh';
import { OMER_EXTRA_OPINIONS, ALI_EXTRA_OPINIONS } from './sahabe50/omerAli50';
import { AISE_EXTRA_OPINIONS, MESUD_EXTRA_OPINIONS } from './sahabe50/aiseMesud50';
import { IBN_OMER_EXTRA_OPINIONS, IBN_ABBAS_EXTRA_OPINIONS } from './sahabe50/ibnOmerAbbas50';
import { ZEYD_EXTRA_OPINIONS, EBUBEKIR_EXTRA_OPINIONS } from './sahabe50/zeydEbubekir50';
import { OSMAN_EXTRA_OPINIONS, MUAZ_EXTRA_OPINIONS } from './sahabe50/osmanMuaz50';
import { EBU_HUREYRE_EXTRA_OPINIONS } from './sahabe50/ebuHureyre50';

/**
 * Her bir sahâbî için temel 4 görüşe eklenen 46 klasik fıkıh görüşü
 * (Toplam: 11 sahâbî × 50 görüş = 550 sahâbe görüşü, SHB-01..SHB-550).
 */
export const SAHABE_FETVALARI_EK: Record<string, SahabeOpinion[]> = {
  'hz-omer': OMER_EXTRA_OPINIONS,
  'hz-ali': ALI_EXTRA_OPINIONS,
  'hz-aise': AISE_EXTRA_OPINIONS,
  'ibn-mesud': MESUD_EXTRA_OPINIONS,
  'ibn-omer': IBN_OMER_EXTRA_OPINIONS,
  'ibn-abbas': IBN_ABBAS_EXTRA_OPINIONS,
  'zeyd-bin-sabit': ZEYD_EXTRA_OPINIONS,
  'hz-ebubekir': EBUBEKIR_EXTRA_OPINIONS,
  'hz-osman': OSMAN_EXTRA_OPINIONS,
  'muaz-bin-cebel': MUAZ_EXTRA_OPINIONS,
  'ebu-hureyre': EBU_HUREYRE_EXTRA_OPINIONS,
};
