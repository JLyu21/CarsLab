import { useEffect, useMemo, useState } from "react";


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
const PHOTO_CACHE = new Map();
const CURATED_PHOTOS = {
  "toyota corolla": "/car-photos/toyota-corolla.jpg",
  "toyota camry": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/2025_Toyota_Camry_XSE_AWD_in_Heavy_Metal%2C_Front_Right%2C_06-23-2024.jpg/640px-2025_Toyota_Camry_XSE_AWD_in_Heavy_Metal%2C_Front_Right%2C_06-23-2024.jpg",
  "toyota prius": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/2023_Toyota_Prius_Limited_in_Cutting_Edge%2C_front_right.jpg/640px-2023_Toyota_Prius_Limited_in_Cutting_Edge%2C_front_right.jpg",
  "toyota gr86": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/2022_Toyota_GR86_Premium_in_Track_bRed%2C_front_right.jpg/640px-2022_Toyota_GR86_Premium_in_Track_bRed%2C_front_right.jpg",
  "toyota supra": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/2025_Toyota_GR_Supra_3.0_front.jpg/640px-2025_Toyota_GR_Supra_3.0_front.jpg",
  "honda civic": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/2022_Honda_Civic_EX_sedan%2C_front_7.23.22.jpg/640px-2022_Honda_Civic_EX_sedan%2C_front_7.23.22.jpg",
  "honda accord": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/2023_Honda_Accord_EX_sedan%2C_front_left%2C_06-25-2023.jpg/640px-2023_Honda_Accord_EX_sedan%2C_front_left%2C_06-25-2023.jpg",
  "mazda mx-5 miata": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/2019_Mazda_MX-5_Miata_Grand_Touring_RF_in_Soul_Red_Crystal%2C_front_right.jpg/640px-2019_Mazda_MX-5_Miata_Grand_Touring_RF_in_Soul_Red_Crystal%2C_front_right.jpg",
  "nissan z": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/2023_Nissan_Z_Performance_in_Ikazuchi_Yellow%2C_front_right.jpg/640px-2023_Nissan_Z_Performance_in_Ikazuchi_Yellow%2C_front_right.jpg",
  "nissan gt-r": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/2017_Nissan_GT-R_Premium_in_Super_Silver%2C_Front_Right%2C_10-11-2022.jpg/640px-2017_Nissan_GT-R_Premium_in_Super_Silver%2C_Front_Right%2C_10-11-2022.jpg",
  "hyundai ioniq 5": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Hyundai_IONIQ_5_IMG_5856.jpg/640px-Hyundai_IONIQ_5_IMG_5856.jpg",
  "kia ev6": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Kia_EV6_GT-Line_IMG_4235.jpg/640px-Kia_EV6_GT-Line_IMG_4235.jpg",
  "volkswagen golf gti": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/2022_Volkswagen_Golf_GTI_S_in_Oryx_White_Pearl%2C_front_right.jpg/640px-2022_Volkswagen_Golf_GTI_S_in_Oryx_White_Pearl%2C_front_right.jpg",
  "ford mustang": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/2024_Ford_Mustang_GT_5.0_front.jpg/640px-2024_Ford_Mustang_GT_5.0_front.jpg",
  "ford f-150": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/2021_Ford_F-150_Lariat_SuperCrew_4x4%2C_front_2.26.22.jpg/640px-2021_Ford_F-150_Lariat_SuperCrew_4x4%2C_front_2.26.22.jpg",
  "chevrolet camaro": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/2019_Chevrolet_Camaro_SS_coupe%2C_front_6.16.19.jpg/640px-2019_Chevrolet_Camaro_SS_coupe%2C_front_6.16.19.jpg",
  "chevrolet corvette": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2020_Chevrolet_Corvette_C8_Stingray_blue.jpg/640px-2020_Chevrolet_Corvette_C8_Stingray_blue.jpg",
  "dodge challenger hellcat": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/2015_Dodge_Challenger_SRT_Hellcat_%2821207570572%29.jpg/640px-2015_Dodge_Challenger_SRT_Hellcat_%2821207570572%29.jpg",
  "tesla model 3": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/2019_Tesla_Model_3_Performance_AWD_Front.jpg/640px-2019_Tesla_Model_3_Performance_AWD_Front.jpg",
  "tesla model y": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Tesla_Model_Y_1X7A6211.jpg/640px-Tesla_Model_Y_1X7A6211.jpg",
  "tesla model s": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Tesla_Model_S_%28Facelift_ab_04-2016%29_trimmed.jpg/640px-Tesla_Model_S_%28Facelift_ab_04-2016%29_trimmed.jpg",
  "rivian r1t": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Rivian_R1T_Adventure%2C_front_7.11.22.jpg/640px-Rivian_R1T_Adventure%2C_front_7.11.22.jpg",
  "lucid air": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Lucid_Air_IMG_5977.jpg/640px-Lucid_Air_IMG_5977.jpg",
  "bmw m3": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/2021_BMW_M3_Competition_Automatic_3.0_Front.jpg/640px-2021_BMW_M3_Competition_Automatic_3.0_Front.jpg",
  "bmw i4": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/BMW_i4_IMG_6483.jpg/640px-BMW_i4_IMG_6483.jpg",
  "mercedes amg gt": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Mercedes-AMG_GT_R_IMG_0750.jpg/640px-Mercedes-AMG_GT_R_IMG_0750.jpg",
  "audi r8": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Audi_R8_V10_performance_IMG_0451.jpg/640px-Audi_R8_V10_performance_IMG_0451.jpg",
  "audi rs6 avant": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Audi_RS6_Avant_IMG_4217.jpg/640px-Audi_RS6_Avant_IMG_4217.jpg",
  "porsche 911": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/2019_Porsche_911_Carrera_S_3.0_Front.jpg/640px-2019_Porsche_911_Carrera_S_3.0_Front.jpg",
  "porsche taycan": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Porsche_Taycan_4S_IMG_3521.jpg/640px-Porsche_Taycan_4S_IMG_3521.jpg",
  "lamborghini huracan": "/car-photos/lamborghini-huracan.jpg",
  "lamborghini aventador": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Lamborghini_Aventador_LP700-4_Orange.jpg/640px-Lamborghini_Aventador_LP700-4_Orange.jpg",
  "lamborghini revuelto": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Lamborghini_Revuelto_IMG_9451.jpg/640px-Lamborghini_Revuelto_IMG_9451.jpg",
  "lamborghini urus": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Lamborghini_Urus_IMG_4015.jpg/640px-Lamborghini_Urus_IMG_4015.jpg",
  "ferrari roma": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Ferrari_Roma_IMG_4199.jpg/640px-Ferrari_Roma_IMG_4199.jpg",
  "ferrari f8 tributo": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Ferrari_F8_Tributo_Genf_2019_1Y7A5665.jpg/640px-Ferrari_F8_Tributo_Genf_2019_1Y7A5665.jpg",
  "ferrari sf90 stradale": "/car-photos/ferrari-sf90-stradale.jpg",
  "bugatti veyron": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Bugatti_Veyron_16.4_%E2%80%93_Frontansicht_%281%29%2C_5._April_2012%2C_D%C3%BCsseldorf.jpg/640px-Bugatti_Veyron_16.4_%E2%80%93_Frontansicht_%281%29%2C_5._April_2012%2C_D%C3%BCsseldorf.jpg",
  "mclaren 720s": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/McLaren_720S_IMG_0874.jpg/640px-McLaren_720S_IMG_0874.jpg",
  "mclaren artura": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/McLaren_Artura_IMG_7866.jpg/640px-McLaren_Artura_IMG_7866.jpg",
  "rimac nevera": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Rimac_Nevera_IMG_7118.jpg/640px-Rimac_Nevera_IMG_7118.jpg",
};
const VEHICLE_PHOTO_WORDS = [
  "car",
  "automobile",
  "vehicle",
  "sedan",
  "coupe",
  "convertible",
  "roadster",
  "hatchback",
  "wagon",
  "suv",
  "crossover",
  "pickup",
  "truck",
  "supercar",
  "hybrid",
  "electric",
  "front",
  "rear",
  "side",
];
const BAD_PHOTO_WORDS = [
  "logo",
  "badge",
  "emblem",
  "interior",
  "engine",
  "wheel",
  "rim",
  "diagram",
  "map",
  "person",
  "aircraft",
  "motorcycle",
  "bicycle",
  "train",
  "ship",
  "boat",
  "building",
  "flag",
  "poster",
  "advertisement",
  "toy",
  "miniature",
  "license plate",
];


function formatNumber(value) {
  return Number(value).toLocaleString();
}


function formatDelta(value, suffix = "") {
  if (value === 0) {
    return `0${suffix}`;
  }

  return `${value > 0 ? "+" : ""}${formatNumber(value)}${suffix}`;
}


function cleanCarName(name = "") {
  const suffixWords = [
    "Performance Hybrid",
    "Standard Range",
    "Long Range",
    "Dual Motor",
    "Performance",
    "Signature",
    "Ultimate",
    "Premium",
    "Touring",
    "Carbon",
    "Launch",
    "Hybrid",
    "Track",
    "Sport",
    "Base",
    "Core",
    "Eco",
  ];

  let cleanName = name
    .replace(/^(19|20)\d{2}\s+/, "")
    .replace(/\s+/g, " ")
    .trim();

  let removedSuffix = true;

  while (removedSuffix) {
    removedSuffix = false;

    for (const suffixWord of suffixWords) {
      if (cleanName.endsWith(` ${suffixWord}`)) {
        cleanName = cleanName.slice(0, -suffixWord.length).trim();
        removedSuffix = true;
      }
    }
  }

  return cleanName;
}


function importantTokens(name) {
  return cleanCarName(name)
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !["the", "and"].includes(token));
}


function photoText(page) {
  const imageInfo = page.imageinfo?.[0] || {};
  const metadata = imageInfo.extmetadata || {};

  return [
    page.title,
    metadata.ObjectName?.value,
    metadata.ImageDescription?.value,
    metadata.Categories?.value,
  ]
    .filter(Boolean)
    .join(" ")
    .replace(/<[^>]+>/g, " ")
    .toLowerCase();
}


function scorePhotoCandidate(page, carName) {
  const text = photoText(page);
  const tokens = importantTokens(carName);
  const tokenHits = tokens.filter((token) => text.includes(token)).length;
  const hasVehicleWord = VEHICLE_PHOTO_WORDS.some((word) => text.includes(word));
  const hasBadWord = BAD_PHOTO_WORDS.some((word) => text.includes(word));
  const imageUrl = page.imageinfo?.[0]?.thumburl || page.imageinfo?.[0]?.url;

  if (!imageUrl || hasBadWord || tokenHits < Math.min(2, tokens.length)) {
    return 0;
  }

  return tokenHits * 10 + (hasVehicleWord ? 6 : 0);
}


async function searchCommonsPhoto(carName, signal) {
  const cleanName = cleanCarName(carName);
  const search = encodeURIComponent(`"${cleanName}" automobile car`);
  const url =
    "https://commons.wikimedia.org/w/api.php" +
    "?origin=*&action=query&format=json&generator=search&gsrnamespace=6" +
    `&gsrsearch=${search}&gsrlimit=18&prop=imageinfo` +
    "&iiprop=url|extmetadata&iiurlwidth=1200";

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Photo request failed.");
  }

  const data = await response.json();
  const pages = data.query?.pages ? Object.values(data.query.pages) : [];
  const scoredPages = pages
    .map((page) => ({
      page,
      score: scorePhotoCandidate(page, cleanName),
    }))
    .filter((result) => result.score > 0)
    .sort((first, second) => second.score - first.score);

  const bestPage = scoredPages[0]?.page;
  const imageInfo = bestPage?.imageinfo?.[0];

  if (!imageInfo) {
    return null;
  }

  return {
    status: "loaded",
    url: imageInfo.thumburl || imageInfo.url,
    title: bestPage.title.replace(/^File:/, ""),
  };
}


async function searchWikipediaModelPhoto(carName, signal) {
  const cleanName = cleanCarName(carName);
  const pageTitle = encodeURIComponent(cleanName.replace(/\s+/g, "_"));
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${pageTitle}?redirect=true`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  const text = `${data.title || ""} ${data.description || ""} ${data.extract || ""}`.toLowerCase();
  const tokens = importantTokens(cleanName);
  const tokenHits = tokens.filter((token) => text.includes(token)).length;
  const looksLikeVehicle =
    data.thumbnail?.source &&
    data.type !== "disambiguation" &&
    tokenHits >= Math.min(2, tokens.length) &&
    VEHICLE_PHOTO_WORDS.some((word) => text.includes(word));

  if (!looksLikeVehicle) {
    return null;
  }

  return {
    status: "loaded",
    url: data.thumbnail.source,
    title: data.title,
  };
}


function photoKey(car) {
  return cleanCarName(car?.name || "").toLowerCase();
}


function curatedPhotoForCar(car) {
  const key = photoKey(car);
  const match = Object.entries(CURATED_PHOTOS)
    .filter(([modelName]) => key === modelName || key.includes(modelName) || modelName.includes(key))
    .sort((first, second) => second[0].length - first[0].length)[0];

  if (!match) {
    return null;
  }

  return {
    status: "loaded",
    url: match[1],
    title: cleanCarName(car.name),
  };
}


function useCarPhoto(car) {
  const [photo, setPhoto] = useState({ status: "idle", url: "", title: "" });

  useEffect(() => {
    if (!car) {
      setPhoto({ status: "idle", url: "", title: "" });
      return;
    }

    const key = photoKey(car);
    const cachedPhoto = PHOTO_CACHE.get(key);
    const curatedPhoto = curatedPhotoForCar(car);

    if (cachedPhoto) {
      setPhoto(cachedPhoto);
      return;
    }

    if (curatedPhoto) {
      PHOTO_CACHE.set(key, curatedPhoto);
      setPhoto(curatedPhoto);
      return;
    }

    const emptyPhoto = { status: "missing", url: "", title: "" };
    PHOTO_CACHE.set(key, emptyPhoto);
    setPhoto(emptyPhoto);
  }, [car]);

  return photo;
}


function App() {
  const [labStarted, setLabStarted] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [photosEnabled, setPhotosEnabled] = useState(true);
  const [cars, setCars] = useState([]);
  const [primaryCar, setPrimaryCar] = useState(null);
  const [compareCar, setCompareCar] = useState(null);
  const [horsepower, setHorsepower] = useState(300);
  const [weightLbs, setWeightLbs] = useState(3600);
  const [compareHorsepower, setCompareHorsepower] = useState(300);
  const [compareWeightLbs, setCompareWeightLbs] = useState(3600);
  const [prediction, setPrediction] = useState(null);
  const [comparePrediction, setComparePrediction] = useState(null);
  const [loadingCars, setLoadingCars] = useState(true);
  const [predicting, setPredicting] = useState(false);
  const [comparePredicting, setComparePredicting] = useState(false);
  const [search, setSearch] = useState("");
  const [fuelFilter, setFuelFilter] = useState("all");
  const [customCar, setCustomCar] = useState({
    name: "Custom build",
    horsepower: 450,
    torque: 420,
    weight_lbs: 3800,
    drivetrain: "AWD",
    fuel_type: "gasoline",
  });
  const [customPrediction, setCustomPrediction] = useState(null);
  const [customPredicting, setCustomPredicting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if ((!launching && !labStarted) || cars.length > 0) {
      return;
    }

    async function fetchCars() {
      try {
        const response = await fetch(`${API_BASE_URL}/cars`);

        if (!response.ok) {
          throw new Error("Could not load cars from the backend.");
        }

        const carData = await response.json();
        setCars(carData);

        if (carData.length > 0) {
          selectPrimaryCar(carData[0]);
          selectCompareCar(carData[1] || carData[0]);
        }
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoadingCars(false);
      }
    }

    fetchCars();
  }, [launching, labStarted, cars.length]);

  useEffect(() => {
    if (!primaryCar) {
      return;
    }

    const timer = setTimeout(async () => {
      setPredicting(true);
      setError("");

      try {
        const response = await fetch(`${API_BASE_URL}/predict`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            horsepower,
            torque: primaryCar.torque,
            weight_lbs: weightLbs,
            drivetrain: primaryCar.drivetrain,
            fuel_type: primaryCar.fuel_type,
          }),
        });

        if (!response.ok) {
          throw new Error("Could not get a prediction from the backend.");
        }

        const result = await response.json();
        setPrediction(result.zero_to_sixty);
      } catch (predictionError) {
        setError(predictionError.message);
      } finally {
        setPredicting(false);
      }
    }, 420);

    return () => clearTimeout(timer);
  }, [primaryCar, horsepower, weightLbs]);

  useEffect(() => {
    if (!compareCar) {
      return;
    }

    const timer = setTimeout(async () => {
      setComparePredicting(true);
      setError("");

      try {
        const response = await fetch(`${API_BASE_URL}/predict`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            horsepower: compareHorsepower,
            torque: compareCar.torque,
            weight_lbs: compareWeightLbs,
            drivetrain: compareCar.drivetrain,
            fuel_type: compareCar.fuel_type,
          }),
        });

        if (!response.ok) {
          throw new Error("Could not get a comparison prediction from the backend.");
        }

        const result = await response.json();
        setComparePrediction(result.zero_to_sixty);
      } catch (predictionError) {
        setError(predictionError.message);
      } finally {
        setComparePredicting(false);
      }
    }, 420);

    return () => clearTimeout(timer);
  }, [compareCar, compareHorsepower, compareWeightLbs]);

  function selectPrimaryCar(car) {
    setPrimaryCar(car);
    setHorsepower(car.horsepower);
    setWeightLbs(car.weight_lbs);
    setPrediction(null);
  }

  function selectCompareCar(car) {
    setCompareCar(car);
    setCompareHorsepower(car.horsepower);
    setCompareWeightLbs(car.weight_lbs);
    setComparePrediction(null);
  }

  async function predictCustomCar() {
    setCustomPredicting(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          horsepower: Number(customCar.horsepower),
          torque: Number(customCar.torque),
          weight_lbs: Number(customCar.weight_lbs),
          drivetrain: customCar.drivetrain,
          fuel_type: customCar.fuel_type,
        }),
      });

      if (!response.ok) {
        throw new Error("Could not predict the custom car.");
      }

      const result = await response.json();
      setCustomPrediction(result.zero_to_sixty);
    } catch (predictionError) {
      setError(predictionError.message);
    } finally {
      setCustomPredicting(false);
    }
  }

  function updateCustomCar(field, value) {
    setCustomCar((currentCar) => ({
      ...currentCar,
      [field]: value,
    }));
  }

  const filteredCars = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return cars.filter((car) =>
      (fuelFilter === "all" || car.fuel_type === fuelFilter) &&
      `${car.name} ${car.drivetrain} ${car.fuel_type}`.toLowerCase().includes(searchText),
    );
  }, [cars, search, fuelFilter]);

  const visibleCars = useMemo(() => {
    const limit = search.trim() ? 500 : 220;
    return filteredCars.slice(0, limit);
  }, [filteredCars, search]);

  const fuelCounts = useMemo(() => {
    return cars.reduce(
      (counts, car) => {
        counts[car.fuel_type] = (counts[car.fuel_type] || 0) + 1;
        counts.all += 1;
        return counts;
      },
      { all: 0 },
    );
  }, [cars]);

  const horsepowerRange = useMemo(() => {
    if (cars.length === 0) {
      return { min: 100, max: 1200 };
    }

    const values = cars.map((car) => car.horsepower);
    return {
      min: Math.max(50, Math.min(...values) - 50),
      max: Math.max(...values) + 100,
    };
  }, [cars]);

  const weightRange = useMemo(() => {
    if (cars.length === 0) {
      return { min: 1800, max: 7600 };
    }

    const values = cars.map((car) => car.weight_lbs);
    return {
      min: Math.max(1500, Math.min(...values) - 300),
      max: Math.max(...values) + 500,
    };
  }, [cars]);

  const comparison = useMemo(() => {
    if (!primaryCar || !compareCar) {
      return [];
    }

    return [
      {
        label: "Horsepower",
        primary: primaryCar.horsepower,
        compare: compareCar.horsepower,
        unit: " hp",
        higherIsBetter: true,
      },
      {
        label: "Torque",
        primary: primaryCar.torque,
        compare: compareCar.torque,
        unit: " lb-ft",
        higherIsBetter: true,
      },
      {
        label: "Weight",
        primary: primaryCar.weight_lbs,
        compare: compareCar.weight_lbs,
        unit: " lbs",
        higherIsBetter: false,
      },
      {
        label: "Real 0-60",
        primary: primaryCar.zero_to_sixty,
        compare: compareCar.zero_to_sixty,
        unit: "s",
        higherIsBetter: false,
      },
    ];
  }, [primaryCar, compareCar]);

  const primaryScore = useMemo(() => {
    if (!primaryCar) {
      return 0;
    }

    return Math.round((primaryCar.horsepower * 1.7 + primaryCar.torque * 1.2) / (primaryCar.weight_lbs / 1000));
  }, [primaryCar]);

  const compareScore = useMemo(() => {
    if (!compareCar) {
      return 0;
    }

    return Math.round((compareCar.horsepower * 1.7 + compareCar.torque * 1.2) / (compareCar.weight_lbs / 1000));
  }, [compareCar]);

  const predictedDelta = prediction && primaryCar
    ? Number((prediction - primaryCar.zero_to_sixty).toFixed(2))
    : null;

  function enterLab() {
    setLaunching(true);

    setTimeout(() => {
      setLabStarted(true);
      setLaunching(false);
    }, 1450);
  }

  if (!labStarted) {
    return (
      <IntroExperience
        carCount={cars.length}
        launching={launching}
        onEnterLab={enterLab}
      />
    );
  }

  return (
    <main className="app-shell">
      <header className="site-header">
        <div className="brand-lockup">
          <span className="brand-mark">CL</span>
          <div>
            <strong>CarsLab</strong>
            <small>Acceleration intelligence</small>
          </div>
        </div>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#dataset">Dataset</a>
          <a href="#compare">Compare</a>
          <a href="#tune">Tune</a>
          <button
            className={photosEnabled ? "photo-toggle active" : "photo-toggle"}
            onClick={() => setPhotosEnabled((enabled) => !enabled)}
            type="button"
          >
            Photos {photosEnabled ? "on" : "off"}
          </button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">CarsLab command center</p>
          <h1>Predict, compare, and tune real-world acceleration.</h1>
          <p>
            A high-tech vehicle lab powered by FastAPI, React, and a Random Forest
            model trained on 10,000 generated learning rows inspired by gas, hybrid,
            electric, commuter, SUV, sports, and super cars.
          </p>
          <div className="hero-stats">
            <Metric label="Cars" value={cars.length || "..."} />
            <Metric label="AI model" value="Random Forest" />
            <Metric label="Backend" value="FastAPI" />
          </div>
        </div>
        <div className="hero-stage">
          <CarVisual car={primaryCar} photosEnabled={photosEnabled} size="large" />
          <div className="hero-metric">
            <span>Predicted 0-60</span>
            <strong>{prediction ? `${prediction}s` : "..."}</strong>
            <small>
              {predictedDelta === null
                ? "Waiting for telemetry"
                : `${formatDelta(predictedDelta, "s")} vs real`}
            </small>
          </div>
        </div>
      </section>

      {error && <div className="error-banner">{error}</div>}

      <section className="explanation">
        <strong>What affects the prediction?</strong>
        <span>
          The model looks at horsepower, torque, weight, drivetrain, and fuel type.
          More power usually lowers 0-60 time, while extra weight usually raises it.
        </span>
      </section>

      <section className="dashboard">
        <aside className="car-browser" aria-label="Car list">
          <div className="panel-heading" id="dataset">
            <div>
              <p className="eyebrow">Dataset</p>
              <h2>{loadingCars ? "Loading cars" : `${cars.length} cars`}</h2>
            </div>
            <input
              className="search-input"
              type="search"
              placeholder="Search cars"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <div className="filter-pills" aria-label="Filter cars by fuel type">
              {["all", "gasoline", "hybrid", "electric"].map((fuelType) => (
                <button
                  className={fuelFilter === fuelType ? "active" : ""}
                  key={fuelType}
                  onClick={() => setFuelFilter(fuelType)}
                  type="button"
                >
                  <span>{fuelType}</span>
                  <strong>{fuelCounts[fuelType] || 0}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="car-list">
            {visibleCars.map((car) => (
              <button
                className={`car-row ${primaryCar?.name === car.name ? "active" : ""}`}
                key={car.name}
                onClick={() => selectPrimaryCar(car)}
              >
                <CarThumb car={car} />
                <span className="car-row-copy">
                  <strong>{car.name}</strong>
                  <small>
                    {car.drivetrain} / {car.fuel_type}
                  </small>
                </span>
                <span className="car-time">{car.zero_to_sixty}s</span>
              </button>
            ))}
            {filteredCars.length > visibleCars.length && (
              <div className="list-empty">
                Showing {visibleCars.length} of {filteredCars.length}. Search to narrow results.
              </div>
            )}
            {!loadingCars && filteredCars.length === 0 && (
              <div className="list-empty">No cars match that search.</div>
            )}
          </div>
        </aside>

        <section className="workbench">
          {primaryCar ? (
            <>
              <div className="compare-toolbar" id="compare">
                <div>
                  <p className="eyebrow">Advanced comparison</p>
                  <h2>{primaryCar.name}</h2>
                  <p className="toolbar-copy">
                    Real Wikimedia vehicle photos load by make and model. The telemetry
                    panel compares power, torque, weight, acceleration, and a quick
                    power-to-weight score.
                  </p>
                </div>
                <label className="compare-select">
                  <span>Compare with</span>
                  <select
                    value={compareCar?.name || ""}
                    onChange={(event) => {
                      const nextCar = cars.find((car) => car.name === event.target.value);
                      if (nextCar) {
                        selectCompareCar(nextCar);
                      }
                    }}
                  >
                    {cars.map((car) => (
                      <option key={car.name} value={car.name}>
                        {car.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="comparison-grid">
                <CarCard title="Primary car" car={primaryCar} featured photosEnabled={photosEnabled} />
                <CarCard title="Comparison car" car={compareCar} photosEnabled={photosEnabled} />
              </div>

              <section className="intel-panel">
                <div className="intel-heading">
                  <div>
                    <p className="eyebrow">Telemetry advantage</p>
                    <h2>CarsLab comparison matrix</h2>
                  </div>
                  <div className="scoreboard">
                    <ScorePill label="Primary score" value={primaryScore} active={primaryScore >= compareScore} />
                    <ScorePill label="Compare score" value={compareScore} active={compareScore > primaryScore} />
                  </div>
                </div>

                <div className="comparison-matrix">
                  {comparison.map((row) => (
                    <CompareRow key={row.label} row={row} />
                  ))}
                </div>
              </section>

              <div className="tuning-layout" id="tune">
                <section className="prediction-card">
                  <p className="eyebrow">Primary prediction</p>
                  <div className="result-row">
                    <div>
                      <span>Real 0-60 mph</span>
                      <strong>{primaryCar.zero_to_sixty}s</strong>
                    </div>
                    <div>
                      <span>Predicted 0-60 mph</span>
                      <strong>{prediction ? `${prediction}s` : "..."}</strong>
                    </div>
                  </div>
                  <p>
                    {predicting
                      ? "Updating prediction..."
                      : predictedDelta === null
                        ? "Prediction updates when the sliders move."
                        : `${predictedDelta <= 0 ? "Faster" : "Slower"} than the real value by ${Math.abs(predictedDelta).toFixed(2)}s.`}
                  </p>
                </section>

                <section className="tuner-card">
                  <div className="tuner-heading">
                    <div>
                      <p className="eyebrow">What if: primary</p>
                      <h2>{primaryCar.name}</h2>
                    </div>
                    <button className="reset-button" onClick={() => selectPrimaryCar(primaryCar)}>
                      Reset
                    </button>
                  </div>

                  <SliderControl
                    label="Horsepower"
                    value={horsepower}
                    min={horsepowerRange.min}
                    max={horsepowerRange.max}
                    step={5}
                    unit="hp"
                    onChange={setHorsepower}
                  />

                  <SliderControl
                    label="Weight"
                    value={weightLbs}
                    min={weightRange.min}
                    max={weightRange.max}
                    step={25}
                    unit="lbs"
                    onChange={setWeightLbs}
                  />
                </section>
              </div>

              <div className="tuning-layout secondary-tune">
                <section className="prediction-card compare-prediction">
                  <p className="eyebrow">Comparison prediction</p>
                  <div className="result-row">
                    <div>
                      <span>Real 0-60 mph</span>
                      <strong>{compareCar ? `${compareCar.zero_to_sixty}s` : "..."}</strong>
                    </div>
                    <div>
                      <span>Predicted 0-60 mph</span>
                      <strong>{comparePrediction ? `${comparePrediction}s` : "..."}</strong>
                    </div>
                  </div>
                  <p>{comparePredicting ? "Updating comparison prediction..." : "Tune the comparison car independently."}</p>
                </section>

                <section className="tuner-card">
                  <div className="tuner-heading">
                    <div>
                      <p className="eyebrow">What if: comparison</p>
                      <h2>{compareCar?.name || "Choose a car"}</h2>
                    </div>
                    {compareCar && (
                      <button className="reset-button" onClick={() => selectCompareCar(compareCar)}>
                        Reset
                      </button>
                    )}
                  </div>

                  <SliderControl
                    label="Horsepower"
                    value={compareHorsepower}
                    min={horsepowerRange.min}
                    max={horsepowerRange.max}
                    step={5}
                    unit="hp"
                    onChange={setCompareHorsepower}
                  />

                  <SliderControl
                    label="Weight"
                    value={compareWeightLbs}
                    min={weightRange.min}
                    max={weightRange.max}
                    step={25}
                    unit="lbs"
                    onChange={setCompareWeightLbs}
                  />
                </section>
              </div>

              <section className="custom-lab">
                <div className="custom-heading">
                  <div>
                    <p className="eyebrow">Instant custom predictor</p>
                    <h2>Enter any car on the spot</h2>
                  </div>
                  <div className="custom-result">
                    <span>Predicted 0-60</span>
                    <strong>{customPrediction ? `${customPrediction}s` : "--"}</strong>
                  </div>
                </div>
                <div className="custom-grid">
                  <label>
                    <span>Name</span>
                    <input
                      value={customCar.name}
                      onChange={(event) => updateCustomCar("name", event.target.value)}
                    />
                  </label>
                  <label>
                    <span>Horsepower</span>
                    <input
                      type="number"
                      value={customCar.horsepower}
                      onChange={(event) => updateCustomCar("horsepower", event.target.value)}
                    />
                  </label>
                  <label>
                    <span>Torque</span>
                    <input
                      type="number"
                      value={customCar.torque}
                      onChange={(event) => updateCustomCar("torque", event.target.value)}
                    />
                  </label>
                  <label>
                    <span>Weight lbs</span>
                    <input
                      type="number"
                      value={customCar.weight_lbs}
                      onChange={(event) => updateCustomCar("weight_lbs", event.target.value)}
                    />
                  </label>
                  <label>
                    <span>Drivetrain</span>
                    <select
                      value={customCar.drivetrain}
                      onChange={(event) => updateCustomCar("drivetrain", event.target.value)}
                    >
                      <option>FWD</option>
                      <option>RWD</option>
                      <option>AWD</option>
                      <option>4WD</option>
                    </select>
                  </label>
                  <label>
                    <span>Fuel type</span>
                    <select
                      value={customCar.fuel_type}
                      onChange={(event) => updateCustomCar("fuel_type", event.target.value)}
                    >
                      <option value="gasoline">gasoline</option>
                      <option value="hybrid">hybrid</option>
                      <option value="electric">electric</option>
                    </select>
                  </label>
                </div>
                <div className="custom-actions">
                  <button onClick={predictCustomCar} type="button">
                    {customPredicting ? "Predicting..." : "Predict custom car"}
                  </button>
                  <button
                    className="ghost-button"
                    onClick={() => {
                      const car = {
                        name: customCar.name || "Custom build",
                        horsepower: Number(customCar.horsepower),
                        torque: Number(customCar.torque),
                        weight_lbs: Number(customCar.weight_lbs),
                        drivetrain: customCar.drivetrain,
                        fuel_type: customCar.fuel_type,
                        zero_to_sixty: customPrediction || prediction || 0,
                      };
                      selectPrimaryCar(car);
                    }}
                    type="button"
                  >
                    Load as primary
                  </button>
                </div>
              </section>
            </>
          ) : (
            <div className="empty-state">Select a car to begin.</div>
          )}
        </section>
      </section>
    </main>
  );
}


function IntroExperience({ carCount, launching, onEnterLab }) {
  return (
    <main className={`intro-shell ${launching ? "launching" : ""}`}>
      <div className="intro-grid" />
      <div className="intro-orbit">
        <span />
        <span />
        <span />
      </div>

      <section className="intro-panel">
        <div className="intro-copy">
          <p className="eyebrow">CarsLab launch sequence</p>
          <h1>Acceleration intelligence, staged like a vehicle test lab.</h1>
          <p>
            Start with a cinematic systems check, then enter the comparison cockpit
            to inspect photos, tune both cars, and predict 0-60 mph performance.
          </p>

          <div className="intro-actions">
            <button onClick={onEnterLab} type="button" disabled={launching}>
              {launching ? "Initializing lab..." : "Enter CarsLab"}
            </button>
            <span>{carCount || "..."} training rows loaded</span>
          </div>
        </div>

        <div className="intro-console" aria-hidden="true">
          <div className="console-top">
            <span />
            <span />
            <span />
          </div>
          <div className="console-stage">
            <div className="car-scan" />
            <div className="scan-line" />
          </div>
          <div className="console-readouts">
            <IntroReadout label="Dataset" value={carCount || "..."} />
            <IntroReadout label="Model" value="RF" />
            <IntroReadout label="API" value="Live" />
          </div>
        </div>
      </section>

      <div className="launch-curtain" />
    </main>
  );
}


function IntroReadout({ label, value }) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}


function CarCard({ title, car, featured = false, photosEnabled = false }) {
  if (!car) {
    return <div className="car-card empty-card">Choose another car to compare.</div>;
  }

  return (
    <article className={`car-card ${featured ? "featured-card" : ""}`}>
      <div className="card-topline">
        <span>{title}</span>
        <strong>{car.zero_to_sixty}s real</strong>
      </div>
      <CarVisual car={car} photosEnabled={photosEnabled} />
      <div className="card-title-row">
        <h3>{car.name}</h3>
        <span>{cleanCarName(car.name)}</span>
      </div>
      <div className="spec-grid">
        <Spec label="Horsepower" value={`${formatNumber(car.horsepower)} hp`} />
        <Spec label="Torque" value={`${formatNumber(car.torque)} lb-ft`} />
        <Spec label="Weight" value={`${formatNumber(car.weight_lbs)} lbs`} />
        <Spec label="Drivetrain" value={car.drivetrain} />
        <Spec label="Fuel type" value={car.fuel_type} />
        <Spec label="Real 0-60" value={`${car.zero_to_sixty}s`} />
      </div>
    </article>
  );
}


function Metric({ label, value }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}


function ScorePill({ label, value, active }) {
  return (
    <div className={`score-pill ${active ? "active" : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}


function CompareRow({ row }) {
  const maxValue = Math.max(row.primary, row.compare, 1);
  const primaryWidth = `${Math.max(8, (row.primary / maxValue) * 100)}%`;
  const compareWidth = `${Math.max(8, (row.compare / maxValue) * 100)}%`;
  const primaryWins = row.higherIsBetter
    ? row.primary >= row.compare
    : row.primary <= row.compare;
  const delta = Number((row.primary - row.compare).toFixed(2));

  return (
    <div className="compare-row">
      <div className="compare-row-header">
        <strong>{row.label}</strong>
        <span className={primaryWins ? "primary-win" : "compare-win"}>
          {primaryWins ? "Primary advantage" : "Comparison advantage"}
        </span>
      </div>
      <div className="bar-pair">
        <div className="bar-line primary">
          <span style={{ width: primaryWidth }} />
          <strong>
            {formatNumber(row.primary)}
            {row.unit}
          </strong>
        </div>
        <div className="bar-line compare">
          <span style={{ width: compareWidth }} />
          <strong>
            {formatNumber(row.compare)}
            {row.unit}
          </strong>
        </div>
      </div>
      <small>
        Difference: {formatDelta(delta, row.unit)}
      </small>
    </div>
  );
}


function Spec({ label, value }) {
  return (
    <div className="spec">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}


function SliderControl({ label, value, min, max, step, unit, onChange }) {
  return (
    <label className="slider-control">
      <span className="slider-label">
        <span>{label}</span>
        <strong>
          {formatNumber(value)} {unit}
        </strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <span className="range-labels">
        <small>{formatNumber(min)}</small>
        <small>{formatNumber(max)}</small>
      </span>
    </label>
  );
}


function CarThumb({ car }) {
  return (
    <span className={`car-thumb ${fuelClass(car?.fuel_type)}`}>
      <span className="thumb-roof" />
      <span className="thumb-light" />
    </span>
  );
}


function CarVisual({ car, photosEnabled = false, size = "normal" }) {
  const photo = useCarPhoto(photosEnabled ? car : null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [photo.url]);

  return (
    <div className={`car-visual ${fuelClass(car?.fuel_type)} ${size}`}>
      {photo.status === "loaded" && !imageFailed && (
        <img
          className="car-photo"
          src={photo.url}
          alt={`${car.name} real vehicle photo`}
          loading={size === "large" ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            setImageFailed(true);
          }}
        />
      )}
      {(photo.status !== "loaded" || imageFailed) && (
        <div className="image-loader">
          <span>{photosEnabled && imageFailed ? "Visual fallback" : "Fast mode"}</span>
          <strong>{cleanCarName(car?.name || "Vehicle")}</strong>
        </div>
      )}
      <div className="photo-shade" />
      <div className="sun-strip" />
      <div className="road-line" />
      <span className="visual-label">
        {photo.status === "loaded" ? `Photo: ${photo.title}` : car?.fuel_type || "car"}
      </span>
    </div>
  );
}


function fuelClass(fuelType = "gasoline") {
  return `fuel-${fuelType.toLowerCase()}`;
}


export default App;
