// Bloc à Bloc word lists: [emoji, article, word, level]. Level 1 is for everyone, level 2 is Champion only.
// le/la words are fine: they're left out of the un/une question.
const W=[
['🍎','une','pomme',1],['🐱','un','chat',1],['🐶','un','chien',1],['🏠','une','maison',1],['🌳','un','arbre',1],
['☀️','un','soleil',1],['⭐','une','étoile',1],['🍄','un','champignon',1],['🪙','une','pièce',1],['🐷','un','cochon',1],
['🐮','une','vache',1],['🐟','un','poisson',1],['🌸','une','fleur',1],['❤️','un','cœur',1],['🎂','un','gâteau',1],
['🚗','une','voiture',1],['🌙','une','lune',1],['🔥','un','feu',1],['🔑','une','clé',1],['🍌','une','banane',1],
['🥚','un','œuf',1],['🐰','un','lapin',1],['🐦','un','oiseau',1],['🍦','une','glace',1],['⚽','un','ballon',1],['📖','un','livre',1],
['🛡️','un','bouclier',2],['⛏️','une','pioche',2],['💎','un','diamant',2],['👑','une','couronne',2],['🐉','un','dragon',2],
['🏰','un','château',2],['🚀','une','fusée',2],['🕷️','une','araignée',2],['💣','une','bombe',2],['🏹','un','arc',2],
['⚡','un','éclair',2],['⛰️','une','montagne',2],['🌋','un','volcan',2],['🦇','une','chauve-souris',2],['🐺','un','loup',2],
['👻','un','fantôme',2],['🗺️','une','carte',2],['🕯️','une','bougie',2],['🐢','une','tortue',2],['🦔','un','hérisson',2],
['🍓','une','fraise',2],['☁️','un','nuage',2],['🐧','un','pingouin',2],['🧟','un','zombie',2],['🐸','une','grenouille',2],
['🦈','un','requin',2],['🗡️','une','épée',2],['🧀','un','fromage',2],['🥖','une','baguette',2],
['🐴','un','cheval',1],['🐭','une','souris',1],['🦆','un','canard',1],['🐑','un','mouton',1],['🐘','un','éléphant',1],['🦁','un','lion',1],
['🐒','un','singe',1],['🦒','une','girafe',1],['🐻','un','ours',1],['🦋','un','papillon',1],['🐔','une','poule',1],['🐯','un','tigre',1],
['🐝','une','abeille',2],['🐍','un','serpent',2],['🦊','un','renard',2],['🐌','un','escargot',2],['🐊','un','crocodile',2],['🦓','un','zèbre',2],
['🐋','une','baleine',2],['🐞','une','coccinelle',2],['🦉','un','hibou',2],['🐐','une','chèvre',2],['🐬','un','dauphin',2],['🐙','une','pieuvre',2]];

// Theme words come up about 60% of the time and replace base words with the same name.
const THEMES={
classique:{words:[]},
noel:{words:[
['🎄','un','sapin',1],['🎁','un','cadeau',1],['🔔','une','cloche',1],['🧦','une','chaussette',1],['🍪','un','biscuit',1],['🍫','un','chocolat',1],
['⛄','un','bonhomme de neige',2],['❄️','un','flocon',2],['🦌','un','renne',2],['🧣','une','écharpe',2],['🧤','un','gant',2],['🛷','une','luge',2],['👼','un','ange',2],
['🎅','le','Père Noël',1],['🌨️','la','neige',1],['🍊','une','clémentine',1],['🧥','un','manteau',1],
['🤶','la','Mère Noël',2],['🧝','un','lutin',2],['🐻‍❄️','un','ours polaire',2],['🪵','une','bûche',2]]},
anniv:{words:[
['🎈','un','ballon',1],['🎁','un','cadeau',1],['🍬','un','bonbon',1],['🎩','un','chapeau',1],['🍕','une','pizza',1],['🧸','un','nounours',1],
['🎉','une','fête',2],['🍭','une','sucette',2],['🤡','un','clown',2],['🪅','une','piñata',2],['💌','une','lettre',2]]},
animaux:{words:[
['🐱','un','chat',1],['🐶','un','chien',1],['🐷','un','cochon',1],['🐮','une','vache',1],['🐟','un','poisson',1],['🐰','un','lapin',1],
['🐦','un','oiseau',1],['🐴','un','cheval',1],['🐭','une','souris',1],['🦆','un','canard',1],['🐑','un','mouton',1],['🐘','un','éléphant',1],
['🦁','un','lion',1],['🐒','un','singe',1],['🦒','une','girafe',1],['🐻','un','ours',1],['🦋','un','papillon',1],['🐔','une','poule',1],
['🐯','un','tigre',1],['🐼','un','panda',1],['🐨','un','koala',1],['🦀','un','crabe',1],
['🐢','une','tortue',2],['🦔','un','hérisson',2],['🐧','un','pingouin',2],['🐸','une','grenouille',2],['🦈','un','requin',2],['🐺','un','loup',2],
['🦇','une','chauve-souris',2],['🐝','une','abeille',2],['🐍','un','serpent',2],['🦊','un','renard',2],['🐌','un','escargot',2],['🐊','un','crocodile',2],
['🦓','un','zèbre',2],['🐋','une','baleine',2],['🐞','une','coccinelle',2],['🦉','un','hibou',2],['🐐','une','chèvre',2],['🐬','un','dauphin',2],
['🐙','une','pieuvre',2],['🦘','un','kangourou',2],['🐪','un','chameau',2],['🦚','un','paon',2],['🦜','un','perroquet',2],['🐜','une','fourmi',2],
['🐿️','un','écureuil',2],['🦩','un','flamant rose',2]]},
cuisine:{words:[
['🥐','un','croissant',1],['🧀','un','fromage',1],['🍕','une','pizza',1],['🥕','une','carotte',1],['🍲','une','soupe',1],['🥚','un','œuf',1],
['🍎','une','pomme',1],['🍌','une','banane',1],['🍓','une','fraise',1],['🥖','une','baguette',1],['🍞','un','pain',1],['🥛','le','lait',1],
['🍐','une','poire',1],['🍋','un','citron',1],['🍅','une','tomate',1],['🍫','un','chocolat',1],['🍦','une','glace',1],['🍪','un','biscuit',1],
['🥞','une','crêpe',1],['🍟','une','frite',1],['🥗','une','salade',1],
['🥧','une','tarte',2],['🧈','le','beurre',2],['🍯','le','miel',2],['🍚','le','riz',2],['🍇','le','raisin',2],['🍉','une','pastèque',2],
['🥒','un','concombre',2],['🥔','une','pomme de terre',2],['🧃','un','jus',2],['🍗','un','poulet',2]]},
ecole:{words:[
['✏️','un','crayon',1],['📖','un','livre',1],['🎒','un','cartable',1],['📏','une','règle',1],['🖊️','un','stylo',1],['📓','un','cahier',1],
['👩‍🏫','une','maîtresse',1],['🏫','une','école',1],['🚌','un','bus',1],['🔔','une','cloche',1],['⚽','un','ballon',1],
['🖌️','un','pinceau',2],['📐','une','équerre',2],['📎','un','trombone',2],['📌','une','punaise',2],['🖥️','un','ordinateur',2],
['🌍','un','globe',2],['🕐','une','horloge',2],['🎨','une','peinture',2],['🗑️','une','poubelle',2],['🧮','un','boulier',2]]}};
