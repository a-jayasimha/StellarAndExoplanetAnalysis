const fontSelector = document.getElementById("font-selector");
const textColorPicker = document.getElementById("text-color-picker");
const starCard = document.getElementById("star-card");
const analyzeStarButton = document.getElementById("analyze-star-button");
const temperatureInput = document.getElementById("temperature");
const radiusInput = document.getElementById("radius");
const starResults = document.getElementById("star-results");
const spectralClassResult = document.getElementById("spectral-class-result");
const colorResult = document.getElementById("color-result");
const luminosityResult = document.getElementById("luminosity-result");
const analyzePlanetButton = document.getElementById("analyze-planet-button");
const planetMassInput = document.getElementById("planet-mass");
const planetRadiusInput = document.getElementById("planet-radius");
const planetDistanceInput = document.getElementById("planet-distance");
const planetResults = document.getElementById("planet-results");
const massJupiterResult = document.getElementById("mass-jupiter-result");
const radiusJupiterResult = document.getElementById("radius-jupiter-result");
const innerBoundaryResult = document.getElementById("inner-boundary-result");
const outerBoundaryResult = document.getElementById("outer-boundary-result");
const inZoneResult = document.getElementById("in-zone-result");
const habitabilityResult = document.getElementById("habitability-result");

if (fontSelector && textColorPicker && starCard) {
    const applyStyleChoices = () => {
        starCard.style.fontFamily = fontSelector.value;
        starCard.style.color = textColorPicker.value;
    };

    fontSelector.addEventListener("change", applyStyleChoices);
    textColorPicker.addEventListener("input", applyStyleChoices);
    applyStyleChoices();
}

const getSpectralClass = (temperature) => {
    if (temperature >= 30000) {
        return "O";
    }
    if (temperature >= 10000) {
        return "B";
    }
    if (temperature >= 7500) {
        return "A";
    }
    if (temperature >= 6000) {
        return "F";
    }
    if (temperature >= 5200) {
        return "G";
    }
    if (temperature >= 3700) {
        return "K";
    }
    return "M";
};

const getColor = (spectralClass) => {
    if (spectralClass === "O") {
        return "Blue";
    }
    if (spectralClass === "B") {
        return "Blue-white";
    }
    if (spectralClass === "A") {
        return "White";
    }
    if (spectralClass === "F") {
        return "Yellow-white";
    }
    if (spectralClass === "G") {
        return "Yellow";
    }
    if (spectralClass === "K") {
        return "Orange";
    }
    return "Red";
};

const getRelativeLuminosity = (temperature, radius) => {
    const radiusPart = radius * radius;
    const temperatureRatio = temperature / 5778.0;
    const temperaturePart =
        temperatureRatio * temperatureRatio * temperatureRatio * temperatureRatio;

    return radiusPart * temperaturePart;
};

const getInnerBoundary = (luminosity) => Math.sqrt(luminosity / 1.1);

const getOuterBoundary = (luminosity) => Math.sqrt(luminosity / 0.53);

const compareMassToJupiter = (mass) => mass / 317.8;

const compareRadiusToJupiter = (radius) => radius / 11.2;

const isInHabitableZone = (distance, luminosity) => {
    const innerBoundary = getInnerBoundary(luminosity);
    const outerBoundary = getOuterBoundary(luminosity);

    if (distance >= innerBoundary && distance <= outerBoundary) {
        return true;
    } else {
        return false;
    }
};

const isPotentiallyHabitable = (mass, radius, distance, luminosity) => {
    const inZone = isInHabitableZone(distance, luminosity);
    const rockySize = radius <= 1.6;

    if (inZone && rockySize) {
        return true;
    } else {
        return false;
    }
};

const saveStarData = (temperature, radius, luminosity) => {
    localStorage.setItem(
        "starData",
        JSON.stringify({ temperature, radius, luminosity })
    );
};

const getSavedStarData = () => {
    const starData = localStorage.getItem("starData");

    if (!starData) {
        return null;
    }

    return JSON.parse(starData);
};

if (
    analyzeStarButton &&
    temperatureInput &&
    radiusInput &&
    starResults &&
    spectralClassResult &&
    colorResult &&
    luminosityResult
) {
    analyzeStarButton.addEventListener("click", () => {
        const temperature = Number(temperatureInput.value);
        const radius = Number(radiusInput.value);

        if (!temperature || !radius || temperature <= 0 || radius <= 0) {
            spectralClassResult.textContent = "Please enter valid positive numbers.";
            colorResult.textContent = "-";
            luminosityResult.textContent = "-";
            starResults.hidden = false;
            return;
        }

        const spectralClass = getSpectralClass(temperature);
        const color = getColor(spectralClass);
        const luminosity = getRelativeLuminosity(temperature, radius);

        spectralClassResult.textContent = spectralClass;
        colorResult.textContent = color;
        luminosityResult.textContent = luminosity.toFixed(3);
        saveStarData(temperature, radius, luminosity);
        starResults.hidden = false;
    });
}

if (
    analyzePlanetButton &&
    planetMassInput &&
    planetRadiusInput &&
    planetDistanceInput &&
    planetResults &&
    massJupiterResult &&
    radiusJupiterResult &&
    innerBoundaryResult &&
    outerBoundaryResult &&
    inZoneResult &&
    habitabilityResult
) {
    analyzePlanetButton.addEventListener("click", () => {
        const savedStarData = getSavedStarData();
        const mass = Number(planetMassInput.value);
        const radius = Number(planetRadiusInput.value);
        const distance = Number(planetDistanceInput.value);

        if (!savedStarData) {
            massJupiterResult.textContent = "Analyze a star first.";
            radiusJupiterResult.textContent = "-";
            innerBoundaryResult.textContent = "-";
            outerBoundaryResult.textContent = "-";
            inZoneResult.textContent = "-";
            habitabilityResult.textContent = "-";
            planetResults.hidden = false;
            return;
        }

        if (!mass || !radius || !distance || mass <= 0 || radius <= 0 || distance <= 0) {
            massJupiterResult.textContent = "Please enter valid positive numbers.";
            radiusJupiterResult.textContent = "-";
            innerBoundaryResult.textContent = "-";
            outerBoundaryResult.textContent = "-";
            inZoneResult.textContent = "-";
            habitabilityResult.textContent = "-";
            planetResults.hidden = false;
            return;
        }

        const luminosity = savedStarData.luminosity;
        const innerBoundary = getInnerBoundary(luminosity);
        const outerBoundary = getOuterBoundary(luminosity);
        const inZone = isInHabitableZone(distance, luminosity);
        const habitable = isPotentiallyHabitable(mass, radius, distance, luminosity);

        massJupiterResult.textContent = `${compareMassToJupiter(mass).toFixed(3)} Jupiter masses`;
        radiusJupiterResult.textContent = `${compareRadiusToJupiter(radius).toFixed(3)} Jupiter radii`;
        innerBoundaryResult.textContent = `${innerBoundary.toFixed(2)} AU`;
        outerBoundaryResult.textContent = `${outerBoundary.toFixed(2)} AU`;
        inZoneResult.textContent = inZone ? "Yes" : "No";
        habitabilityResult.textContent = habitable ? "Yes" : "No";
        planetResults.hidden = false;
    });
}
