// Noms des rangs Shiny, choisis selon l'aspect du péché qui domine dans les réponses.
// Thèmes : démons et mythes (jamais de prophète, de Dieu ni de lieu saint), manga/anime, astral, quotidien.
export const SHINY_NAMES = {
  org: ['NARCISSE', 'LUCIFER', 'ICARE', 'ESCANOR', 'VEGETA', 'AIZEN', 'SOLEIL NOIR', 'SUPERNOVA', 'ZÉNITH', 'SOURCE ?', "J'AI RAISON", 'LE DERNIER MOT', 'MIROIR MIROIR', 'GOLDEN FREEZER', 'MONARQUE'],
  ava: ['MAMMON', 'MIDAS', 'CRÉSUS', 'BAN', 'DRAGON D\'OR', 'TROU NOIR FISCAL', 'ÉTOILE D\'OR', 'KRABS', 'LE CENTIME', 'ADDITION SÉPARÉE', 'CAGNOTTE VIDE', 'COFFRE SANS FOND', 'NAMI', 'GRINGOTTS', 'PIÈCE JAUNE'],
  lux: ['ASMODÉE', 'LILITH', 'APHRODITE', 'SUCCUBE', 'GOWTHER', 'JIRAIYA', 'TITAN DÉVIANT', 'VÉNUS', 'NÉBULEUSE ROSE', 'VU À 2H', '« TU DORS ? »', 'VANILLE', 'DERNIER VERRE', 'ÉCLIPSE CHARNELLE', 'SAKURA DE NUIT'],
  env: ['LÉVIATHAN', 'NÉMÉSIS', 'DIANE', 'ŒIL VERT', 'LUNE ROUSSE', 'SASUKE', 'ÉTOILE JALOUSE', 'ET LUI ALORS ?', 'STORY VUE', 'CAPTURE D\'ÉCRAN', 'OMBRE PORTÉE', 'CONTRE-JOUR', 'GAKUSHU', 'MÉDUSE', 'COMÈTE AMÈRE'],
  gou: ['BELZÉBUTH', 'TANTALE', 'GARGANTUA', 'MERLIN', 'MAJIN BUU', 'LUFFY', 'GOJO', 'TROU NOIR', 'GALAXIE AFFAMÉE', 'LA DERNIÈRE FRITE', 'BUFFET À VIE', 'LIVREUR À VIE', 'PANIER INFINI', 'RAB DE RAB', 'GLOUTON ÉTOILÉ'],
  col: ['AMON', 'ARÈS', 'MELIODAS', 'SUKUNA', 'MAHORAGA', 'BAKUGO', 'FURIE', 'SUPERNOVA ROUGE', 'MÉTÉORE', 'TU VAS VOIR', 'KLAXON HUMAIN', 'PORTE CLAQUÉE', 'VOLCAN', 'CERBÈRE', 'BLOQUÉ PARTOUT'],
  par: ['BELPHÉGOR', 'MORPHÉE', 'HYPNOS', 'KING', 'SHIKAMARU', 'RONFLEX', 'NUIT POLAIRE', 'ÉTOILE MORTE', '13H DU MAT', 'PLUS TARD', 'MODE AVION', 'VU, PAS RÉPONDU', 'CANAPÉ ÉTERNEL', 'SIESTE COSMIQUE', 'LUNDI ÉTERNEL']
};

// Mots qui gravitent autour du sceau, tampon et titre de la carte, par péché dominant
export const CARD_FLAVOR = {
  org: { title: 'THE LAST WORD', stamp: 'OBJECTION !', words: ['MAIS…', 'NON.', 'SOURCE ?', 'FAUX.', "J'AI RAISON", 'ET ALORS ?', 'MOI.'] },
  ava: { title: 'THE GOLD DRAGON', stamp: "C'EST À MOI", words: ['MON ARGENT', 'TU ME DOIS', '0,47 €', 'GRATUIT ?', 'RENDS-LE', 'TICKET ?', 'À MOI'] },
  lux: { title: 'THE VELVET SERPENT', stamp: 'VU À 2H', words: ['TU DORS ?', 'HMM…', 'UN VERRE ?', 'CHEZ MOI ?', 'ET APRÈS ?', 'ENCORE', 'OUPS'] },
  env: { title: 'THE GREEN EYE', stamp: 'ET LUI ALORS ?', words: ['POURQUOI LUI', 'PISTON', 'CHANCE', 'BOF', 'SURFAIT', 'COMBIEN ?', 'STORY VUE'] },
  gou: { title: 'THE BOTTOMLESS MAW', stamp: 'ENCORE !', words: ['RAB', 'DESSERT ?', 'MIAM', 'LA DERNIÈRE', 'LIVRAISON', 'TU FINIS ?', 'BUFFET'] },
  col: { title: 'THE BURNING FIST', stamp: 'TU VAS VOIR', words: ['BLOQUÉ', 'QUOI ?!', 'RÉPÈTE', 'DEHORS', 'CLAQUE', 'GRR', 'JAMAIS'] },
  par: { title: 'THE IDLE THRONE', stamp: 'PLUS TARD', words: ['DEMAIN', 'ZZZ', 'FLEMME', '5 MIN', 'MODE AVION', 'LUNDI', 'VU.'] }
};
export const FOLD = ['', 'SINGLE', 'TWOFOLD', 'THREEFOLD', 'FOURFOLD', 'FIVEFOLD', 'SIXFOLD', 'SEVENFOLD'];

// Hachage stable : même réponses, même nom
export function hashStr(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
