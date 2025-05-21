import React, { useState } from 'react';
import axios from 'axios';
import { StyledCard, FormBox, Column, Title, StyledButton } from "../Style/AddSupplier.jsx";
import SupplierDetailsLeft from '../components/AddSupplier/SupplierDetailsLeft.jsx';
import SupplierDetailsRight from '../components/AddSupplier/SupplierDetailsRight.jsx';

const AddSupplier = () => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);
  const [supplierType, setSupplierType] = useState('');
  const [description, setDescription] = useState('');
  const [history, setHistory] = useState([]);
  const [eventsList, setEventsList] = useState([]);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!id.trim()) newErrors.id = 'ID is required';
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!supplierType.trim()) newErrors.supplierType = 'Supplier type is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newSupplier = {
      id,
      name,
      image,
      supplierType,
      rank: 0,
      description,
      history
    };

    try {
      const response = await axios.post('http://localhost:3000/AddSupplier', newSupplier);
      console.log('Supplier created:', response.data);
    } catch (error) {
      console.error('Error creating supplier:', error.response?.data || error.message);
    }
  };

  return (
    <StyledCard>
      <Title>Add New Supplier</Title>
      <FormBox component="form">
        <Column>
          <SupplierDetailsLeft
            id={id}
            setId={setId}
            name={name}
            setName={setName}
            image={image}
            setImage={setImage}
            errors={errors}
          />
        </Column>
        <Column right>
          <SupplierDetailsRight
            supplierType={supplierType}
            setSupplierType={setSupplierType}
            description={description}
            setDescription={setDescription}
            history={history}
            setHistory={setHistory}
            eventsList={eventsList}
            setEventsList={setEventsList}
            errors={errors}
          />
        </Column>
      </FormBox>
      <StyledButton onClick={handleSubmit}>Create Supplier</StyledButton>
    </StyledCard>
  );
};

export default AddSupplier;