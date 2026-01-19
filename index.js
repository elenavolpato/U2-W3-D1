/* ESERCIZIO 1 - CLASS */

class User {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName;
    this.lastName = _lastName;
    this.age = _age;
    this.location = _location;
  }
  compareAge(user) {
    if (this.age > user.age) {
      return `${this.firstName} ${this.lastName} is older then ${user.firstName} ${user.lastName} by ${this.age - user.age} years.`;
    } else if (this.age === user.age) {
      return `${this.firstName} ${this.lastName} and ${user.firstName} ${user.lastName} have the same age `;
    } else {
      return `${user.firstName} ${user.lastName} is older then ${this.firstName} ${this.lastName} by ${user.age - this.age} years.`;
    }
  }
}

const user1 = new User("Luke", "Skywalker", 42, "Tatooine");
const user2 = new User("Chewbacca", "Wookie", 51, "Planet");

console.log(user2.compareAge(user1));

/* ESERCIZIO 2  */

const listOfAnimals = [];

class PetsData {
  constructor(_fullName, _petName, _petSpecies, _petBreed) {
    this.fullName = _fullName;
    this.petName = _petName;
    this.petSpecies = _petSpecies;
    this.petBreed = _petBreed;
  }
  compareOwners(newOwner) {
    const existingOwner = listOfAnimals.find((owner) => owner.fullName === newOwner.fullName);

    if (existingOwner) {
      console.log(`Same owner of ${existingOwner.petName}`);
    } else {
      console.log("New owner registered");
    }
  }
}

const form = document.getElementById("pet-form");

// adds data inserted on the forms to  an array
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const ownerNameInput = document.getElementById("fullName");
  const petNameInput = document.getElementById("petName");
  const petSpeciesInput = document.getElementById("petSpecies");
  const petBreedInput = document.getElementById("petBreed");

  const addedAnimal = new PetsData(ownerNameInput.value, petNameInput.value, petSpeciesInput.value, petBreedInput.value);

  // Check if owner already exists BEFORE adding to array
  if (listOfAnimals.length > 0) {
    listOfAnimals[0].compareOwners(addedAnimal);
  } else {
    console.log("New owner registered");
  }

  //then add it to the array
  listOfAnimals.push(addedAnimal);
  console.log(listOfAnimals);
});

const submitBtn = document.getElementById("submitBtn");

// Check form validity on input
form.addEventListener("input", function () {
  submitBtn.disabled = !form.checkValidity();
});

/* renders breeds dynamically and accordingly to the species - only for dogs, cats and horses */
const catBreeds = {
  abyssinian: "Abyssinian",
  aegean: "Aegean",
  americanBobtail: "American Bobtail",
  americanCurl: "American Curl",
  americanShorthair: "American Shorthair",
  americanWirehair: "American Wirehair",
  aphroditeGiant: "Aphrodite Giant",
  arabianMau: "Arabian Mau",
  asian: "Asian",
  asianSemiLonghair: "Asian Semi-longhair",
  australianMist: "Australian Mist",
  balinese: "Balinese",
  bambino: "Bambino",
  bengal: "Bengal",
  birman: "Birman",
  bombay: "Bombay",
  brazilianShorthair: "Brazilian Shorthair",
  britishLonghair: "British Longhair",
  britishShorthair: "British Shorthair",
  burmese: "Burmese",
  burmilla: "Burmilla",
  californiaSpangled: "California Spangled",
  chantillyTiffany: "Chantilly-Tiffany",
  chartreux: "Chartreux",
  chausie: "Chausie",
  colorpointShorthair: "Colorpoint Shorthair",
  cornishRex: "Cornish Rex",
  cymric: "Cymric",
  cyprus: "Cyprus",
  devonRex: "Devon Rex",
  donskoy: "Donskoy",
  dragonLi: "Dragon Li",
  dwelf: "Dwelf",
  egyptianMau: "Egyptian Mau",
  europeanShorthair: "European Shorthair",
  exoticShorthair: "Exotic Shorthair",
  foldex: "Foldex",
  germanRex: "German Rex",
  havanaBrown: "Havana Brown",
  highlander: "Highlander",
  himalayan: "Himalayan",
  japaneseBobtail: "Japanese Bobtail",
  javanese: "Javanese",
  kanaani: "Kanaani",
  karelianBobtail: "Karelian Bobtail",
  khaoManee: "Khao Manee",
  kinkalow: "Kinkalow",
  korat: "Korat",
  kurilianBobtail: "Kurilian Bobtail",
  lambkin: "Lambkin",
  laPerm: "LaPerm",
  lykoi: "Lykoi",
  maineCoon: "Maine Coon",
  manx: "Manx",
  mekongBobtail: "Mekong Bobtail",
  minskin: "Minskin",
  minuet: "Minuet",
  munchkin: "Munchkin",
  nebelung: "Nebelung",
  nevaMasquerade: "Neva Masquerade",
  norwegianForestCat: "Norwegian Forest Cat",
  ocicat: "Ocicat",
  ojosAzules: "Ojos Azules",
  orientalBicolor: "Oriental Bicolor",
  orientalLonghair: "Oriental Longhair",
  orientalShorthair: "Oriental Shorthair",
  persianModern: "Persian (Modern)",
  persianTraditional: "Persian (Traditional)",
  peterbald: "Peterbald",
  pixieBob: "Pixie-bob",
  ragamuffin: "Ragamuffin",
  ragdoll: "Ragdoll",
  russianBlue: "Russian Blue",
  savannah: "Savannah",
  scottishFold: "Scottish Fold",
  selkirkRex: "Selkirk Rex",
  serengeti: "Serengeti",
  siamese: "Siamese",
  siberian: "Siberian",
  singapura: "Singapura",
  snowshoe: "Snowshoe",
  sokoke: "Sokoke",
  somali: "Somali",
  sphynx: "Sphynx",
  thai: "Thai",
  tonkinese: "Tonkinese",
  toyger: "Toyger",
  turkishAngora: "Turkish Angora",
  turkishVan: "Turkish Van",
  ukrainianLevkoy: "Ukrainian Levkoy",
  yorkChocolate: "York Chocolate",
};

const dogBreeds = {
  labradorRetriever: "Labrador Retriever",
  germanShepherd: "German Shepherd",
  goldenRetriever: "Golden Retriever",
  frenchBulldog: "French Bulldog",
  bulldog: "Bulldog",
  poodle: "Poodle",
  beagle: "Beagle",
  rottweiler: "Rottweiler",
  yorkshireTerrier: "Yorkshire Terrier",
  boxer: "Boxer",
  dachshund: "Dachshund",
  greatDane: "Great Dane",
  siberianHusky: "Siberian Husky",
  dobermanPinscher: "Doberman Pinscher",
  australianShepherd: "Australian Shepherd",
  cavalierKingCharlesSpaniel: "Cavalier King Charles Spaniel",
  shihTzu: "Shih Tzu",
  pomeranian: "Pomeranian",
  bostonTerrier: "Boston Terrier",
  berneseMountainDog: "Bernese Mountain Dog",
  maltese: "Maltese",
  chihuahua: "Chihuahua",
  borderCollie: "Border Collie",
  akita: "Akita",
  pug: "Pug",
  cockerSpaniel: "Cocker Spaniel",
  vizsla: "Vizsla",
  weimaraner: "Weimaraner",
  belgianMalinois: "Belgian Malinois",
  shibaInu: "Shiba Inu",
  bichonFrise: "Bichon Frise",
  newfoundland: "Newfoundland",
  basenji: "Basenji",
  rhodesianRidgeback: "Rhodesian Ridgeback",
  westHighlandWhiteTerrier: "West Highland White Terrier",
  englishSpringerSpaniel: "English Springer Spaniel",
  australianCattleDog: "Australian Cattle Dog",
  samoyed: "Samoyed",
  bullTerrier: "Bull Terrier",
  papillon: "Papillon",
  alaskanMalamute: "Alaskan Malamute",
  italianGreyhound: "Italian Greyhound",
  staffordshireBullTerrier: "Staffordshire Bull Terrier",
  havanese: "Havanese",
  chowChow: "Chow Chow",
  whippet: "Whippet",
  jackRussellTerrier: "Jack Russell Terrier",
  oldEnglishSheepdog: "Old English Sheepdog",
  greatPyrenees: "Great Pyrenees",
};

const horseBreeds = {
  arabian: "Arabian",
  thoroughbred: "Thoroughbred",
  quarterHorse: "American Quarter Horse",
  appaloosa: "Appaloosa",
  andalusian: "Andalusian",
  friesian: "Friesian",
  clydesdale: "Clydesdale",
  shire: "Shire",
  percheron: "Percheron",
  belgianDraft: "Belgian Draft",
  hanoverian: "Hanoverian",
  warmblood: "Warmblood",
  akhalTeke: "Akhal-Teke",
  lipizzaner: "Lipizzaner",
  gypsyVanner: "Gypsy Vanner",
  paintHorse: "American Paint Horse",
  mustang: "Mustang",
  icelandicHorse: "Icelandic Horse",
  pasoFino: "Paso Fino",
  tennesseeWalker: "Tennessee Walking Horse",
  morgan: "Morgan",
  connemaraPony: "Connemara Pony",
  shetlandPony: "Shetland Pony",
  welshPony: "Welsh Pony",
  fjord: "Norwegian Fjord",
  hackney: "Hackney",
  oldenburg: "Oldenburg",
  trakehner: "Trakehner",
  holsteiner: "Holsteiner",
  belgianWarmblood: "Belgian Warmblood",
  dutchWarmblood: "Dutch Warmblood",
  criollo: "Criollo",
  marwari: "Marwari",
  missouriFoxTrotter: "Missouri Fox Trotter",
  rockyMountainHorse: "Rocky Mountain Horse",
  standardbred: "Standardbred",
  haflinger: "Haflinger",
  exmoorPony: "Exmoor Pony",
  dartmoorPony: "Dartmoor Pony",
  newForestPony: "New Forest Pony",
  knabstrupper: "Knabstrupper",
  lusitano: "Lusitano",
  sorraia: "Sorraia",
  selleFrancais: "Selle Français",
  australianStockHorse: "Australian Stock Horse",
  americanSaddlebred: "American Saddlebred",
  kazakhHorse: "Kazakh Horse",
  mongolianHorse: "Mongolian Horse",
};

const speciesSelector = document.getElementById("petSpecies");
const breedSelector = document.getElementById("petBreed");
speciesSelector.addEventListener("change", function (e) {
  renderBreedSelection(e.target.value);
});

const renderBreedSelection = (species) => {
  // Remove previous selector if exists
  const oldSelect = document.getElementById("breedSelect");
  if (oldSelect) oldSelect.remove();
  const oldLabel = document.getElementById("breedLabel");
  if (oldLabel) oldLabel.remove();

  // Mapping of species to breeds
  const breedMap = {
    dog: dogBreeds,
    cat: catBreeds,
    horse: horseBreeds,
  };

  const breeds = breedMap[species];
  //if not the breeds above, it renders a normal input
  if (!breeds) {
    const input = document.createElement("input");

    input.id = "breedSelect";
    input.className = "form-control";

    const label = document.createElement("label");
    label.id = "breedLabel";
    label.htmlFor = "breedSelect";
    label.textContent = `Type ${species} breed: `; // Append label and select to the DOM
    breedSelector.appendChild(label);
    breedSelector.appendChild(input);
  } else {
    // Create select
    const select = document.createElement("select");
    select.id = "breedSelect";
    select.className = "form-select";

    // Fill select with options
    for (const key in breeds) {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = breeds[key]; // prefix added
      select.appendChild(option);
    }

    // Add "Other" option
    const other = document.createElement("option");
    other.value = "other";
    other.textContent = "Other";
    select.appendChild(other);

    const label = document.createElement("label");
    label.id = "breedLabel";
    label.htmlFor = "breedSelect";
    label.textContent = `Select ${species} breed: `; // Append label and select to the DOM
    breedSelector.appendChild(label);
    breedSelector.appendChild(select);
  }
};

renderBreedSelection(" ");
