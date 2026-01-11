import updateSupplier from "../../service/updateSupplier";
import { addReview, deleteReview } from "../../service/reviewService";
import getReviewsBySupplierId from "../../service/getReviewsBySupplierId";

export const handleSupplierChange = (isEditMode, isOwner, setSupplier) => {
  return (field, value) => {
    if (!isEditMode || !isOwner) return;
    setSupplier((prev) => ({ ...prev, [field]: value }));
  };
};

export const handleCancelEdit = (
  setSupplier,
  originalSupplier,
  setIsEditMode
) => {
  setSupplier(originalSupplier);
  setIsEditMode(false);
};

export const handleSaveSupplier = async (
  supplier,
  supplierId,
  isOwner,
  currentUser,
  setIsSaving,
  setIsEditMode,
  setOriginalSupplier
) => {
  if (!supplier || !isOwner) return;
  setIsSaving(true);
  try {
    const idToken = await currentUser.getIdToken();
    await updateSupplier(supplierId, supplier, idToken);
    alert("Supplier updated successfully!");
    setIsEditMode(false);
    setOriginalSupplier(supplier);
  } catch (err) {
    console.error("Save failed", err);
    alert("Failed to save changes.");
  } finally {
    setIsSaving(false);
  }
};

export const handleAddReview = async (
  newReview,
  supplierId,
  currentUser,
  setNewReview,
  setReviews
) => {
  if (!currentUser) return;
  try {
    const idToken = await currentUser.getIdToken();
    const reviewToSend = {
      ...newReview,
      user: currentUser.uid,
      supplier: supplierId,
    };
    await addReview(supplierId, reviewToSend, idToken);
    alert("Review added!");
    setNewReview({ rank: "", description: "" });

    const res = await getReviewsBySupplierId(supplierId);
    setReviews(res.data.reviews);
  } catch (err) {
    console.error("Failed to add review", err);
    alert("Add review failed.");
  }
};

export const handleDeleteReview = async (reviewId, currentUser, setReviews) => {
  if (!currentUser) return;
  try {
    const idToken = await currentUser.getIdToken();
    await deleteReview(reviewId, idToken);
    alert("Review deleted.");
    setReviews((prev) => prev.filter((r) => r._id !== reviewId));
  } catch (err) {
    console.error("Failed to delete review", err);
    alert("Delete review failed.");
  }
};
