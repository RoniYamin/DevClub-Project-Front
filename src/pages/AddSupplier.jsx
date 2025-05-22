import React, { useState } from 'react';
import axios from 'axios';
import { StyledCard, FormBox, Column, Title, StyledButton } from "../Style/AddSupplier.jsx";
import SupplierDetailsLeft from '../components/AddSupplier/SupplierDetailsLeft.jsx';
import SupplierDetailsRight from '../components/AddSupplier/SupplierDetailsRight.jsx';

const AddSupplier = () => {
    const [name, setName] = useState('');
    const [image, setImage] = useState(null);
    const [Type, setType] = useState('');
    const [description, setDescription] = useState('');
    const [errors, setErrors] = useState({});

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

        const newSupplier = {
            supplierType: Type,
            name,
            rank: 0,
            description,
            history: []
            // image,id
        };

        try {
            const response = await axios.post('http://localhost:3000/supplier', newSupplier);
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
            <StyledButton onClick={handleSubmit}>Create Supplier</StyledButton>
        </StyledCard>
    );
};

export default AddSupplier;