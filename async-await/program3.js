// Create an async function that fetches data from a public API using fetch().

async function fetchUserData(userId) {
  const url = `https://typicode.com{userId}`;

  try {
    // 1. Wait for the network request to complete
    const response = await fetch(url);

    // 2. Check if the HTTP status is successful (200-299)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // 3. Wait for the response body to be parsed as JSON
    const data = await response.json();

    console.log("Fetched User:", data.name);
    console.log("Email:", data.email);
    return data;

  } catch (error) {
    // Catches network failures and manually thrown HTTP errors
    console.error("Failed to fetch user data:", error.message);
  }
}

fetchUserData(1);
