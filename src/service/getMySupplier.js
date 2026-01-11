import axios from "axios";

/**
 * Fetches the current user's supplier
 * @param {string} idToken - Firebase ID token of the current user
 * @returns {object|null} - Supplier object or null if none exists
 */
const getMySupplier = async (idToken) => {
  try {
    const response = await axios.get("http://localhost:3000/supplier/my", {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    return response.data.supplier || null;
  } catch (error) {
    console.error("Failed to fetch my supplier:", error);
    return null;
  }
};

export default getMySupplier;
