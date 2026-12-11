async function loadRestaurants() {
    try {
        // Fetch restaurant data from JSON file
        let response = await fetch("restaurants.json");
        // Check whether data is loaded successfully
        if (!response.ok) {
            throw new Error("Unable to load restaurant details");
        }
        // Convert response into JSON
        let restaurants = await response.json();
        // Get restaurant list element
        let restaurantList = document.getElementById("restaurantList");
        // Clear previous restaurant details
        restaurantList.innerHTML = "";
        // Display restaurant details
        restaurants.forEach(function(restaurant) {
            let div = document.createElement("div");
            div.className = "restaurant";
            div.innerHTML = `
                <h3>${restaurant.name}</h3>
                <p>
                    Category: ${restaurant.category}
                </p>
                <p>
                    Location: ${restaurant.location}
                </p>
            `;
            restaurantList.appendChild(div);

        });
    }
    catch (error) {
        document.getElementById("restaurantList").innerHTML =
            "<p class='message'>Error: " + error.message + "</p>";
    }
}

Restaurants.json
[
    {
        "name": "Spice Garden",
        "category": "South Indian",
        "location": "Vijayawada"
    },
    {
        "name": "Food Palace",
        "category": "North Indian",
        "location": "Hyderabad"
    },
    {
        "name": "Pizza Corner",
        "category": "Fast Food",
        "location": "Coimbatore"
    },
    {
        "name": "Tasty Bites",
        "category": "Chinese",
        "location": "Chennai"
    },
    {
        "name": "Green Leaf",
        "category": "Vegetarian",
        "location": "Madurai"
    }
]
