import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { StyledCard, FormBox, Column, Title, StyledButton } from "../Style/AddSupplier.jsx";
import SupplierDetailsLeft from '../components/AddSupplier/SupplierDetailsLeft.jsx';
import SupplierDetailsRight from '../components/AddSupplier/SupplierDetailsRight.jsx';
import { useAuth } from '../context/AuthContext'; // קבלת המשתמש המחובר

const AddSupplier = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth(); // המשתמש המחובר מ-Firebase

  const [name, setName] = useState('');
  const [image, setImage] = useState(null);
  const [Type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!Type.trim()) newErrors.Type = 'Supplier type is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!currentUser) {
      alert('You must be logged in to create a supplier');
      return;
    }

    setIsSubmitting(true);

    try {
      // מקבלים את ה-ID token של Firebase עבור המשתמש המחובר
      const idToken = await currentUser.getIdToken();

      const newSupplier = {
        supplierType: Type,
        name,
        rank: 0,
        description,
        history: [],
        host: currentUser.uid  
      };

      const response = await axios.post(
        'http://localhost:3000/supplier',
        newSupplier,
        {
          headers: {
            Authorization: `Bearer ${idToken}`  
          }
        }
      );

      console.log('Supplier created:', response.data);

      const newSupplierId = response.data.supplier?._id || response.data._id;

      if (newSupplierId) {
        navigate(`/supplier/${newSupplierId}`);
      } else {
        console.error('No supplier ID returned from server');
        alert('Supplier created but could not navigate to details page');
      }
    } catch (error) {
      console.error('Error creating supplier:', error.response?.data || error.message);
      alert('Failed to create supplier. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <StyledCard>
      <Title>Add New Supplier</Title>
      <FormBox component="form">
        <Column>
          <SupplierDetailsLeft
            name={name}
            setName={setName}
            image={image}
            setImage={setImage}
            errors={errors}
          />
        </Column>
        <Column right>
          <SupplierDetailsRight
            supplierType={Type}
            setSupplierType={setType}
            description={description}
            setDescription={setDescription}
            errors={errors}
          />
        </Column>
      </FormBox>
      <StyledButton
        onClick={handleSubmit}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Creating Supplier...' : 'Create Supplier'}
      </StyledButton>
    </StyledCard>
  );
};

export default AddSupplier;
