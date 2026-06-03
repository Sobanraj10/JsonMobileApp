const fetchUIFromServer = async (screenName) => {
    console.log("fetchUIFromServer_screenName:", screenName);

    try {
        // Replace with your real backend API
        const response = await fetch(`https://your-api.com/ui/${screenName}`);
        const json = await response.json();
        return json;
    } catch (error) {
        console.error('Failed to fetch UI:', error);
        return null;
    }
};

export { fetchUIFromServer };