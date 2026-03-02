const countryInput = document.getElementById('country-input');
const searchBtn = document.getElementById('search-btn');
const spinner = document.getElementById('loading-spinner');
const countryInfo = document.getElementById('country-info');
const borderingCountries = document.getElementById('bordering-countries');
const errorMessage = document.getElementById('error-message');

// Hide spinner initially
spinner.classList.add('hidden');

async function searchCountry(countryName) {
    try {
        // Clear previous results
        errorMessage.textContent = "";
        countryInfo.innerHTML = "";
        borderingCountries.innerHTML = "";

        if (!countryName) {
            throw new Error("Please enter a country name.");
        }

        // Show spinner
        spinner.classList.remove('hidden');

        // Fetch main country
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);

        if (!response.ok) {
            throw new Error("Country not found.");
        }

        const data = await response.json();
        const country = data[0];

        // Display main country info
        countryInfo.innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" alt="${country.name.common} flag" width="150">
        `;

        // Handle bordering countries
        if (!country.borders || country.borders.length === 0) {
            borderingCountries.innerHTML = "<p>No bordering countries.</p>";
            return;
        }

        // Fetch each bordering country
        for (let code of country.borders) {
            const borderResponse = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
            const borderData = await borderResponse.json();
            const borderCountry = borderData[0];

            borderingCountries.innerHTML += `
                <div class="border-card">
                    <p>${borderCountry.name.common}</p>
                    <img src="${borderCountry.flags.svg}" 
                         alt="${borderCountry.name.common} flag" 
                         width="80">
                </div>
            `;
        }

    } catch (error) {
        errorMessage.textContent = error.message;
    } finally {
        // Hide spinner
        spinner.classList.add('hidden');
    }
}

// Search button click
searchBtn.addEventListener('click', () => {
    searchCountry(countryInput.value.trim());
});

// Press Enter in input
countryInput.addEventListener('keypress', (event) => {
    if (event.key === "Enter") {
        searchCountry(countryInput.value.trim());
    }
});