import { useEffect } from "react";
import getSupplier from "../../service/supplier/getSupplier";
import getReviewsBySupplierId from "../../service/supplier/reviews/getReviewsBySupplierId";

const useSupplierData = ({ supplierId, setSupplier, setReviews }) => {
  useEffect(() => {
    const fetchSupplier = async () => {
      try {
        const res = await getSupplier(supplierId);
        setSupplier(res.data.supplier);
      } catch (err) {
      }
    };

    const fetchReviews = async () => {
      try {
        const res = await getReviewsBySupplierId(supplierId);
        setReviews(res.data.reviews);
      } catch (err) {
      }
    };

    fetchSupplier();
    fetchReviews();
  }, [supplierId, setSupplier, setReviews]);
};

export default useSupplierData;
