import { addReview, deleteReview } from "../../service/reviewService";
import updateSupplier from "../../service/updateSupplier";
import getReviewsBySupplierId from "../../service/getReviewsBySupplierId";

export const handleAddReview = async ({
  newReview,
  supplierId,
  setNewReview,
  setReviews,
}) => {
  try {
    const reviewToSend = {
      ...newReview,
      userId: "6817b942bdec031463f32bcd", 
      supplier: supplierId,
    };

    await addReview(supplierId, reviewToSend);
    alert("Review added!");
    setNewReview({ rank: "", description: "" });

    const res = await getReviewsBySupplierId(supplierId);
    setReviews(res.data.reviews);
  } catch (err) {
    console.error("Failed to add review", err);
    alert("Add review failed.");
  }
};

export const handleDeleteReview = async ({ reviewId, setReviews }) => {
  try {
    await deleteReview(reviewId);
    alert("Review deleted.");
    setReviews((prev) => prev.filter((r) => r._id !== reviewId));
  } catch (err) {
    console.error("Failed to delete review", err);
    alert("Delete review failed.");
  }
};

export const handleChange = ({ field, value, isEditMode, setSupplier }) => {
  if (!isEditMode) return;
  setSupplier((prev) => ({
    ...prev,
    [field]: value,
  }));
};

export const handleSave = async ({
  supplierId,
  supplier,
  setIsSaving,
  setIsEditMode,
}) => {
  if (!supplier) return;
  setIsSaving(true);
  try {
    const updatePayload = {
      name: supplier.name,
      supplierType: supplier.supplierType,
      rank: supplier.rank,
      description: supplier.description,
      image: supplier.image,
    };

    console.log("Saving supplier data:", updatePayload);

    const response = await updateSupplier(supplierId, updatePayload);

    if (response.status >= 200 && response.status < 300) {
      alert("Supplier updated successfully!");
      setIsEditMode(false);
    } else {
      console.error("Unexpected response:", response);
      alert("Failed to save changes.");
    }
  } catch (err) {
    console.error("Save failed", err);
    alert("Failed to save changes.");
  } finally {
    setIsSaving(false);
  }
};
