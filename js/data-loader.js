// Data Loader Module
// Handles loading and caching of JSON data

let provincesData = [];
let destinationsData = [];
let phrasesData = [];
let dataLoaded = false;

/**
 * Load data from JSON files
 * @returns {Promise<{provinces: Array, destinations: Array, phrases: Array}>}
 */
async function loadData() {
    if (dataLoaded) {
        return { provinces: provincesData, destinations: destinationsData, phrases: phrasesData };
    }

    try {
        const [provincesRes, destinationsRes, phrasesRes] = await Promise.all([
            fetch('data/provinces.json'),
            fetch('data/destinations.json'),
            fetch('data/thai-phrases.json')
        ]);

        if (!provincesRes.ok || !destinationsRes.ok || !phrasesRes.ok) {
            throw new Error('Failed to fetch data files');
        }

        provincesData = await provincesRes.json();
        destinationsData = await destinationsRes.json();
        phrasesData = await phrasesRes.json();
        dataLoaded = true;

        console.log(`✓ Loaded ${provincesData.length} provinces`);
        console.log(`✓ Loaded ${destinationsData.length} destinations`);
        console.log(`✓ Loaded ${phrasesData.length} Thai phrases`);

        return { provinces: provincesData, destinations: destinationsData, phrases: phrasesData };
    } catch (error) {
        console.error('❌ Error loading data:', error);
        showNotification('⚠️ Error loading data. Please refresh the page.', 'error');
        return { provinces: [], destinations: [], phrases: [] };
    }
}

/**
 * Get provinces data
 * @returns {Array}
 */
function getProvinces() {
    return provincesData;
}

/**
 * Get destinations data
 * @returns {Array}
 */
function getDestinations() {
    return destinationsData;
}

/**
 * Get destinations by province
 * @param {string} provinceId
 * @returns {Array}
 */
function getDestinationsByProvince(provinceId) {
    return destinationsData.filter(d => d.provinceId === provinceId);
}

/**
 * Get destination by ID
 * @param {string} id
 * @returns {Object|null}
 */
function getDestinationById(id) {
    return destinationsData.find(d => d.id === id) || null;
}

/**
 * Get open destinations only
 * @returns {Array}
 */
function getOpenDestinations() {
    return destinationsData.filter(d => d.isOpen === true);
}

/**
 * Get Thai phrases data
 * @returns {Array}
 */
function getPhrases() {
    return phrasesData;
}
