/* Nombres para deducir el género (él/ella, solo/sola) y que la IA concuerde: listas de excepciones;
   si no está en ellas, manda la terminación (-a chica; -o, -e o consonante chico). Ver gender.js */
export const FEM = new Set(('lucia laura loreto carmen isabel raquel ines beatriz pilar rocio consuelo rosario mercedes dolores lourdes soledad nieves luz paz sol maribel ' +
  'abigail noemi belen iris ester esther ruth judith miriam naomi carol mar itziar irati nagore aitziber idoia leire uxue ane irene chloe zoe ' +
  'nicole michelle adele aimee jennifer karen sharon rachel elizabeth susan nancy cindy kelly wendy sandy mary lucy daisy emily amy betty ' +
  'sarah hannah deborah beth kate grace rose alice claire jane anne julie sophie natalie stephanie caroline catherine charlotte josephine madison allison ashley kimberly heather megan ' +
  'mari isis anais lis abril jazmin raquel yasmin ruth eden astrid ingrid sigrid edith gladys mabel nuria inés belén noemí rocío jazmín anaïs').split(' '));
export const MASC = new Set('luca borja josema chema juanma nikola joshua elia isaia jona dani toni rafa santi nacho pepe kike jose noe mati luis noah elijah micah joseph'.split(' '));
