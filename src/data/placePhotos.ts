// Photos des « Lieux à découvrir », sous licence libre (Wikimedia Commons).
// La clé = le champ `image` du lieu dans Firestore (cities/{ville}/places).
// Les photos sont affichées depuis les serveurs de Wikimedia, avec le crédit
// exigé par la licence (auteur + licence + lien vers la page de la photo).
// Pour ajouter un lieu : trouver une photo sur commons.wikimedia.org (licence
// CC0, domaine public, CC BY ou CC BY-SA), puis ajouter une entrée ici.

export interface PlacePhoto {
  src: string;
  author: string;
  license: string;
  page: string;
}

export const PLACE_PHOTOS: Record<string, PlacePhoto> = {
  // ── Québec ──
  "quebec-plaines-abraham.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Park_road_with_autumn_trees_on_the_Plains_of_Abraham%2C_Quebec_City.jpg/1280px-Park_road_with_autumn_trees_on_the_Plains_of_Abraham%2C_Quebec_City.jpg",
    author: "Wilfredor",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Park_road_with_autumn_trees_on_the_Plains_of_Abraham,_Quebec_City.jpg",
  },
  "quebec-citadelle.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/La_Citadelle_de_Qu%C3%A9bec%2C_vue_du_ciel.JPG/1280px-La_Citadelle_de_Qu%C3%A9bec%2C_vue_du_ciel.JPG",
    author: "Musée Royal 22e Régiment",
    license: "Domaine public",
    page: "https://commons.wikimedia.org/wiki/File:La_Citadelle_de_Qu%C3%A9bec,_vue_du_ciel.JPG",
  },
  "quebec-vieux-quebec.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Chateau_Frontenac_from_a_street_in_Old_Quebec.jpg/1280px-Chateau_Frontenac_from_a_street_in_Old_Quebec.jpg",
    author: "Wilfredor",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Chateau_Frontenac_from_a_street_in_Old_Quebec.jpg",
  },
  "quebec-chutes-montmorency.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Parc_de_la_Chute-Montmorency_001.jpg/1280px-Parc_de_la_Chute-Montmorency_001.jpg",
    author: "Wilfredor",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Parc_de_la_Chute-Montmorency_001.jpg",
  },
  "quebec-musee-civilisation.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Musee_de_la_Civilisation.JPG/1280px-Musee_de_la_Civilisation.JPG",
    author: "Claude Gagnon",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Musee_de_la_Civilisation.JPG",
  },

  // ── Lévis ──
  "levis-eglise-notre-dame.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Eglise_Notre-Dame-de-la-Victoire_004.jpg/1280px-Eglise_Notre-Dame-de-la-Victoire_004.jpg",
    author: "Jeangagnon",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Eglise_Notre-Dame-de-la-Victoire_004.jpg",
  },
  "levis-fort-numero-un.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Fort_No_1%2C_L%C3%A9vis_-_Casemates_02.jpg/1280px-Fort_No_1%2C_L%C3%A9vis_-_Casemates_02.jpg",
    author: "Bernard Gagnon",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Fort_No_1,_L%C3%A9vis_-_Casemates_02.jpg",
  },
  "levis-traversier.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Ferry_Radisson_in_front_of_L%C3%A9vis_in_autumn.png/1280px-Ferry_Radisson_in_front_of_L%C3%A9vis_in_autumn.png",
    author: "Wilfredor",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Ferry_Radisson_in_front_of_L%C3%A9vis_in_autumn.png",
  },
  "levis-terrasse.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Terrasse_de_Levis_008.JPG/1280px-Terrasse_de_Levis_008.JPG",
    author: "Jeangagnon",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Terrasse_de_Levis_008.JPG",
  },

  // ── Montréal ──
  "montreal-basilique-notre-dame.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Notre-Dame_Basilica_Interior%2C_Montreal%2C_Canada_-_Diliff.jpg/1280px-Notre-Dame_Basilica_Interior%2C_Montreal%2C_Canada_-_Diliff.jpg",
    author: "Diliff",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Notre-Dame_Basilica_Interior,_Montreal,_Canada_-_Diliff.jpg",
  },
  "montreal-mont-royal.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Montreal_-_QC_-_Skyline.jpg/1280px-Montreal_-_QC_-_Skyline.jpg",
    author: "Taxiarchos228",
    license: "CC BY 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Montreal_-_QC_-_Skyline.jpg",
  },
  "montreal-vieux-montreal.jpg": {
    src: "https://upload.wikimedia.org/wikipedia/commons/8/85/Montr%C3%A9al_%28Vieux-Montr%C3%A9al%2C_rue_St_Paul%29_004_L.D.jpg",
    author: "Acrocynus",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Montr%C3%A9al_(Vieux-Montr%C3%A9al,_rue_St_Paul)_004_L.D.jpg",
  },
  "montreal-la-ronde.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Montreal_La_Ronde_from_Cartier_bridge.jpg/1280px-Montreal_La_Ronde_from_Cartier_bridge.jpg",
    author: "MB-one",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Montreal_La_Ronde_from_Cartier_bridge.jpg",
  },
  "montreal-centre-bell.jpg": {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Montr%C3%A9al_-_Centre_Bell_20170815.jpg/1280px-Montr%C3%A9al_-_Centre_Bell_20170815.jpg",
    author: "Pymouss",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Montr%C3%A9al_-_Centre_Bell_20170815.jpg",
  },
};
